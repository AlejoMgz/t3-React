import jwt from 'jsonwebtoken'
import { findUserById } from '../models/User.js'

const JWT_SECRET = () => process.env.JWT_SECRET || 'nexomoto-dev-secret-change-me'

export function signToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role },
    JWT_SECRET(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
  )
}

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || ''
    if (!header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Debes iniciar sesión para continuar.' })
    }

    const token = header.slice(7).trim()
    if (!token) {
      return res.status(401).json({ message: 'Sesión no válida. Inicia sesión de nuevo.' })
    }

    const payload = jwt.verify(token, JWT_SECRET())
    const user = await findUserById(payload.sub)
    if (!user) {
      return res.status(401).json({ message: 'La cuenta ya no existe.' })
    }

    req.user = user
    return next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Tu sesión expiró. Inicia sesión de nuevo.' })
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Sesión no válida. Inicia sesión de nuevo.' })
    }
    return next(error)
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'No tienes permisos de administrador para esta acción.' })
  }
  return next()
}
