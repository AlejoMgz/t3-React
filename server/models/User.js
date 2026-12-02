import bcrypt from 'bcryptjs'
import { query } from '../config/db.js'

const BCRYPT_ROUNDS = 12

export function toSafeUser(user, favorites = []) {
  if (!user) return null
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone || '',
    city: user.city || '',
    favorites: favorites.map((favorite) => String(favorite)),
    createdAt: user.created_at,
  }
}

export async function findUserByEmail(email, { withPassword = false } = {}) {
  const result = await query('SELECT * FROM users WHERE email = $1 LIMIT 1', [email])
  const user = result.rows[0] || null
  if (!user) return null
  if (!withPassword) delete user.password_hash
  return user
}

export async function findUserById(id) {
  const result = await query('SELECT * FROM users WHERE id = $1 LIMIT 1', [id])
  const user = result.rows[0] || null
  if (user) delete user.password_hash
  return user
}

export async function createUser({ name, email, password, role = 'user', phone = '', city = '' }) {
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS)
  const result = await query(
    `INSERT INTO users (name, email, password_hash, role, phone, city)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [name, email, passwordHash, role, phone, city],
  )
  return result.rows[0]
}

export function verifyPassword(user, password) {
  if (!user?.password_hash) return Promise.resolve(false)
  return bcrypt.compare(password, user.password_hash)
}

export async function updateUserProfile(id, { name, phone, city }) {
  const result = await query(
    `UPDATE users SET name = $1, phone = $2, city = $3, updated_at = now()
     WHERE id = $4 RETURNING *`,
    [name, phone, city, id],
  )
  const user = result.rows[0] || null
  if (user) delete user.password_hash
  return user
}

export async function listUsers({ search = '', role = '' } = {}) {
  const conditions = []
  const params = []
  if (role === 'admin' || role === 'user') {
    params.push(role)
    conditions.push(`role = $${params.length}`)
  }
  if (search) {
    params.push(`%${search}%`)
    conditions.push(`(name ILIKE $${params.length} OR email ILIKE $${params.length})`)
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
  const result = await query(
    `SELECT * FROM users ${where} ORDER BY created_at DESC LIMIT 500`,
    params,
  )
  return result.rows
}

export async function updateUserRole(id, role) {
  const result = await query(
    'UPDATE users SET role = $1, updated_at = now() WHERE id = $2 RETURNING *',
    [role, id],
  )
  const user = result.rows[0] || null
  if (user) delete user.password_hash
  return user
}

export async function deleteUser(id) {
  const result = await query('DELETE FROM users WHERE id = $1 RETURNING id', [id])
  return result.rows[0] || null
}

export async function countUsers() {
  const result = await query('SELECT count(*)::int AS count FROM users')
  return result.rows[0]?.count || 0
}

export async function countAdmins() {
  const result = await query("SELECT count(*)::int AS count FROM users WHERE role = 'admin'")
  return result.rows[0]?.count || 0
}

export async function getRecentUsers(limit = 5) {
  const result = await query('SELECT * FROM users ORDER BY created_at DESC LIMIT $1', [limit])
  return result.rows
}

export async function getFavoriteIds(userId) {
  const result = await query(
    'SELECT product_id FROM favorites WHERE user_id = $1 ORDER BY created_at DESC',
    [userId],
  )
  return result.rows.map((row) => row.product_id)
}

export async function getFavorites(userId) {
  const result = await query(
    `SELECT p.* FROM favorites f
     JOIN products p ON p.id = f.product_id
     WHERE f.user_id = $1
     ORDER BY f.created_at DESC`,
    [userId],
  )
  return result.rows
}

export async function toggleFavorite(userId, productId) {
  const removed = await query(
    'DELETE FROM favorites WHERE user_id = $1 AND product_id = $2 RETURNING product_id',
    [userId, productId],
  )
  if (removed.rows.length > 0) return false

  await query(
    `INSERT INTO favorites (user_id, product_id) VALUES ($1, $2)
     ON CONFLICT (user_id, product_id) DO NOTHING`,
    [userId, productId],
  )
  return true
}

export async function getUserWithFavorites(userId) {
  const user = await findUserById(userId)
  if (!user) return null
  const favorites = await getFavoriteIds(userId)
  return toSafeUser(user, favorites)
}
