import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { connectDatabase, databaseLabel, disconnectDatabase } from './config/db.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import productRoutes from './routes/products.js'
import favoriteRoutes from './routes/favorites.js'
import adminRoutes from './routes/admin.js'
import { seedDatabase } from './utils/seedDatabase.js'

const app = express()
const PORT = Number(process.env.PORT) || 4000

app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:', 'http:'],
        fontSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        workerSrc: ["'self'", 'blob:'],
        manifestSrc: ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false,
  }),
)
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
    credentials: false,
  }),
)
app.use(express.json({ limit: '1mb' }))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Nexo Moto API',
    database: databaseLabel(),
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/products', productRoutes)
app.use('/api/favorites', favoriteRoutes)
app.use('/api/admin', adminRoutes)

app.use('/api', (req, res) => {
  res.status(404).json({ message: `Ruta no encontrada: ${req.method} ${req.originalUrl}` })
})

const distPath = path.resolve(process.cwd(), 'dist')
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath))
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next()
    return res.sendFile(path.join(distPath, 'index.html'))
  })
}

// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  if (error?.code === '23505') {
    return res.status(409).json({
      message: 'Ya existe un registro con esos datos.',
      errors: { email: 'Este correo ya está registrado.' },
    })
  }
  if (error?.code === '23514' || error?.code === '22P02' || error?.code === '22001') {
    return res.status(400).json({ message: 'Revisa los datos enviados e inténtalo de nuevo.' })
  }
  if (error?.code === '23503') {
    return res.status(400).json({ message: 'La operación hace referencia a un registro que no existe.' })
  }

  console.error('[api] Error no controlado:', error)
  return res.status(500).json({ message: 'Ocurrió un error en el servidor. Inténtalo de nuevo.' })
})

let server = null

async function start() {
  try {
    await connectDatabase()
    if (process.env.SEED_DEMO !== 'false') {
      await seedDatabase({ silent: process.env.NODE_ENV === 'production' })
    }
    server = app.listen(PORT, () => {
      console.log(`[api] Nexo Moto API escuchando en http://localhost:${PORT}`)
      if (fs.existsSync(distPath)) {
        console.log('[api] Build de producción detectado: servido desde /dist')
      }
    })
  } catch (error) {
    console.error('[api] No se pudo iniciar el servidor:', error)
    process.exit(1)
  }
}

let shuttingDown = false
const shutdown = async (signal) => {
  if (shuttingDown) return
  shuttingDown = true
  console.log(`\n[api] Cerrando por ${signal}...`)
  try {
    if (server) await new Promise((resolve) => server.close(resolve))
    await disconnectDatabase()
  } catch (error) {
    console.error('[api] Error al cerrar:', error)
  }
  process.exit(0)
}
process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

start()
