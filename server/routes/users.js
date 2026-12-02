import { Router } from 'express'
import {
  deleteUser,
  getFavoriteIds,
  listUsers,
  toSafeUser,
  updateUserProfile,
  updateUserRole,
} from '../models/User.js'
import { requireAdmin, requireAuth } from '../middleware/auth.js'
import { hasErrors, validateProfile } from '../utils/validation.js'
import { isUuid } from '../utils/ids.js'

const router = Router()

router.patch('/me', requireAuth, async (req, res) => {
  const { errors, data } = validateProfile(req.body)
  if (hasErrors(errors)) {
    return res.status(400).json({
      message: 'Revisa los datos del perfil e inténtalo de nuevo.',
      errors,
    })
  }

  const user = await updateUserProfile(req.user.id, data)
  if (!user) {
    return res.status(404).json({ message: 'El usuario no existe.' })
  }

  return res.json({
    message: 'Perfil actualizado correctamente.',
    user: toSafeUser(user, await getFavoriteIds(user.id)),
  })
})

router.get('/', requireAuth, requireAdmin, async (req, res) => {
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : ''
  const role = typeof req.query.role === 'string' ? req.query.role : ''

  const users = await listUsers({ search, role })
  return res.json({ users: users.map((user) => toSafeUser(user)) })
})

router.patch('/:id/role', requireAuth, requireAdmin, async (req, res) => {
  const { id } = req.params
  const { role } = req.body || {}

  if (!isUuid(id)) {
    return res.status(400).json({ message: 'Identificador de usuario inválido.' })
  }
  if (role !== 'admin' && role !== 'user') {
    return res.status(400).json({ message: 'El rol debe ser "admin" o "user".' })
  }
  if (id === req.user.id) {
    return res.status(400).json({ message: 'No puedes cambiar tu propio rol de administrador.' })
  }

  const user = await updateUserRole(id, role)
  if (!user) {
    return res.status(404).json({ message: 'El usuario no existe.' })
  }

  return res.json({
    message: `El rol de ${user.name} ahora es ${role === 'admin' ? 'administrador' : 'usuario'}.`,
    user: toSafeUser(user),
  })
})

router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  const { id } = req.params

  if (!isUuid(id)) {
    return res.status(400).json({ message: 'Identificador de usuario inválido.' })
  }
  if (id === req.user.id) {
    return res.status(400).json({ message: 'No puedes eliminar tu propia cuenta desde el panel.' })
  }

  const user = await deleteUser(id)
  if (!user) {
    return res.status(404).json({ message: 'El usuario no existe.' })
  }

  return res.json({ message: 'Usuario eliminado correctamente.' })
})

export default router
