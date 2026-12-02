import { Router } from 'express'
import {
  createUser,
  findUserByEmail,
  getUserWithFavorites,
  toSafeUser,
  verifyPassword,
} from '../models/User.js'
import { requireAuth, signToken } from '../middleware/auth.js'
import { hasErrors, validateLogin, validateRegister } from '../utils/validation.js'

const router = Router()

router.post('/register', async (req, res) => {
  const { errors, data } = validateRegister(req.body)
  if (hasErrors(errors)) {
    return res.status(400).json({
      message: 'Revisa los datos del formulario e inténtalo de nuevo.',
      errors,
    })
  }

  const existing = await findUserByEmail(data.email)
  if (existing) {
    return res.status(409).json({
      message: 'Ya existe una cuenta registrada con este correo.',
      errors: { email: 'Este correo ya está en uso. Inicia sesión o usa otro correo.' },
    })
  }

  const user = await createUser({
    name: data.name,
    email: data.email,
    phone: data.phone,
    city: data.city,
    password: data.password,
    role: 'user',
  })

  return res.status(201).json({
    message: 'Cuenta creada correctamente.',
    token: signToken(user),
    user: toSafeUser(user),
  })
})

router.post('/login', async (req, res) => {
  const { errors, data } = validateLogin(req.body)
  if (hasErrors(errors)) {
    return res.status(400).json({
      message: 'Revisa los datos del formulario e inténtalo de nuevo.',
      errors,
    })
  }

  const user = await findUserByEmail(data.email, { withPassword: true })
  if (!user || !(await verifyPassword(user, data.password))) {
    return res.status(401).json({
      message: 'Correo o contraseña incorrectos. Verifica tus datos e inténtalo de nuevo.',
    })
  }

  return res.json({
    message: 'Sesión iniciada correctamente.',
    token: signToken(user),
    user: await getUserWithFavorites(user.id),
  })
})

router.get('/me', requireAuth, async (req, res) => {
  return res.json({ user: await getUserWithFavorites(req.user.id) })
})

export default router
