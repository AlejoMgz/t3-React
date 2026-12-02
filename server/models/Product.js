import { query } from '../config/db.js'

export const PRODUCT_CATEGORIES = [
  'deportiva',
  'urbana',
  'alto-cc',
  'bajo-cc',
  'repuesto',
  'accesorio',
]

export function toPublicProduct(product) {
  if (!product) return null
  return {
    id: product.id,
    name: product.name,
    brand: product.brand,
    category: product.category,
    price: Number(product.price),
    cc: product.cc === null ? null : Number(product.cc),
    year: product.year === null ? null : Number(product.year),
    stock: Number(product.stock),
    image: product.image || '',
    description: product.description || '',
    featured: Boolean(product.featured),
    createdAt: product.created_at,
  }
}

export async function listProducts({ category, search, featured, sort, limit = 60 } = {}) {
  const conditions = []
  const params = []

  if (category && PRODUCT_CATEGORIES.includes(category)) {
    params.push(category)
    conditions.push(`category = $${params.length}`)
  }
  if (featured === true || featured === 'true') {
    conditions.push('featured = true')
  }
  if (search && search.trim()) {
    params.push(`%${search.trim()}%`)
    conditions.push(
      `(name ILIKE $${params.length} OR brand ILIKE $${params.length} OR description ILIKE $${params.length})`,
    )
  }

  const sortOptions = {
    'price-asc': 'price ASC',
    'price-desc': 'price DESC',
    newest: 'created_at DESC',
    name: 'name ASC',
  }
  const orderBy = sortOptions[sort] || sortOptions.newest
  const safeLimit = Math.min(Math.max(Number(limit) || 60, 1), 100)
  params.push(safeLimit)

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
  const result = await query(
    `SELECT * FROM products ${where} ORDER BY ${orderBy} LIMIT $${params.length}`,
    params,
  )
  return result.rows
}

export async function getProductById(id) {
  const result = await query('SELECT * FROM products WHERE id = $1 LIMIT 1', [id])
  return result.rows[0] || null
}

export async function createProduct(data) {
  const result = await query(
    `INSERT INTO products (name, brand, category, price, cc, year, stock, image, description, featured)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING *`,
    [
      data.name,
      data.brand,
      data.category,
      data.price,
      data.cc,
      data.year,
      data.stock,
      data.image || '',
      data.description || '',
      Boolean(data.featured),
    ],
  )
  return result.rows[0]
}

export async function updateProduct(id, data) {
  const result = await query(
    `UPDATE products SET
       name = $1, brand = $2, category = $3, price = $4, cc = $5, year = $6,
       stock = $7, image = $8, description = $9, featured = $10, updated_at = now()
     WHERE id = $11
     RETURNING *`,
    [
      data.name,
      data.brand,
      data.category,
      data.price,
      data.cc,
      data.year,
      data.stock,
      data.image || '',
      data.description || '',
      Boolean(data.featured),
      id,
    ],
  )
  return result.rows[0] || null
}

export async function deleteProduct(id) {
  const result = await query('DELETE FROM products WHERE id = $1 RETURNING id', [id])
  return result.rows[0] || null
}

export async function countProducts() {
  const result = await query('SELECT count(*)::int AS count FROM products')
  return result.rows[0]?.count || 0
}

export async function getLowStockProducts(limit = 6) {
  const result = await query(
    'SELECT * FROM products WHERE stock <= 3 ORDER BY stock ASC, name ASC LIMIT $1',
    [limit],
  )
  return result.rows
}

export async function getCategoryStats() {
  const result = await query(
    `SELECT category, count(*)::int AS count, coalesce(sum(stock), 0)::int AS stock
     FROM products GROUP BY category`,
  )
  return result.rows
}
