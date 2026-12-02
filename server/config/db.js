import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const schemaPath = path.resolve(__dirname, '..', 'db', 'schema.sql')

let pool = null
let pglite = null
let mode = 'none'

function databaseUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.NEON_DATABASE_URL || ''
}

function isLocalUrl(uri) {
  try {
    const parsed = new URL(uri)
    return ['localhost', '127.0.0.1', '::1'].includes(parsed.hostname)
  } catch {
    return false
  }
}

async function runSchema() {
  const schema = fs.readFileSync(schemaPath, 'utf8')
  if (mode === 'postgres') {
    await pool.query(schema)
    return
  }
  await pglite.exec(schema)
}

/**
 * Conecta PostgreSQL. En producción se usa Neon (DATABASE_URL).
 * En desarrollo, si no hay DATABASE_URL, se usa PGlite: PostgreSQL embebido
 * en WASM con persistencia local en server/.data/pglite. Así el proyecto
 * funciona sin instalar un servidor de base de datos.
 */
export async function connectDatabase() {
  const uri = databaseUrl()

  if (uri) {
    const { default: pg } = await import('pg')
    pool = new pg.Pool({
      connectionString: uri,
      max: Number(process.env.PG_POOL_MAX) || 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 15000,
      ssl: isLocalUrl(uri) ? undefined : { rejectUnauthorized: false },
    })
    await pool.query('SELECT 1')
    mode = 'postgres'
    await runSchema()
    const host = (() => {
      try {
        return new URL(uri).hostname
      } catch {
        return 'PostgreSQL'
      }
    })()
    console.log(`[db] PostgreSQL conectado · ${host} · esquema verificado`)
    if (process.env.NODE_ENV !== 'production') {
      console.log('[db] Base de datos externa configurada mediante DATABASE_URL')
    }
    return
  }

  const { PGlite } = await import('@electric-sql/pglite')
  const dataDir = path.resolve(process.cwd(), 'server', '.data', 'pglite')
  fs.mkdirSync(path.dirname(dataDir), { recursive: true })
  pglite = new PGlite(dataDir)
  await pglite.waitReady
  mode = 'pglite'
  await runSchema()
  console.log('[db] PGlite (PostgreSQL embebido) iniciado · datos en server/.data/pglite')
  console.log('[db] Para usar Neon define DATABASE_URL en el archivo .env')
}

export async function query(text, params = []) {
  if (mode === 'postgres') {
    return pool.query(text, params)
  }
  if (mode === 'pglite') {
    const result = await pglite.query(text, params)
    return { rows: result.rows, rowCount: result.affectedRows ?? result.rows.length }
  }
  throw new Error('La base de datos no está conectada.')
}

export async function disconnectDatabase() {
  if (pool) {
    await pool.end()
    pool = null
  }
  if (pglite) {
    await pglite.close()
    pglite = null
  }
  mode = 'none'
}

export function databaseLabel() {
  if (mode === 'postgres') return 'Neon PostgreSQL'
  if (mode === 'pglite') return 'PGlite local'
  return 'sin conexión'
}
