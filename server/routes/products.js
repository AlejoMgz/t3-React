import { Router } from 'express'
import {
  createProduct,
  deleteProduct,
  getProductById,
  listProducts,
  toPublicProduct,
  updateProduct,
} from '../models/Product.js'
import { requireAdmin, requireAuth } from '../middleware/auth.js'
import { hasErrors, validateProduct } from '../utils/validation.js'
import { isUuid } from '../utils/ids.js'

const router = Router()

router.get('/', async (req, res) => {
  const { category, search, featured, sort, limit } = req.query
  const products = await listProducts({
    category: typeof category === 'string' ? category : undefined,
    search: typeof search === 'string' ? search : '',
    featured: featured === 'true',
    sort: typeof sort === 'string' ? sort : 'newest',
    limit: Math.min(Math.max(Number(limit) || 60, 1), 100),
  })
  return res.json({ products: products.map(toPublicProduct) })
})

router.get('/:id', async (req, res) => {
  const { id } = req.params
  if (!isUuid(id)) {
    return res.status(400).json({ message: 'Identificador de producto inválido.' })
  }

  const product = await getProductById(id)
  if (!product) {
    return res.status(404).json({ message: 'El producto no existe.' })
  }
  return res.json({ product: toPublicProduct(product) })
})

router.post('/', requireAuth, requireAdmin, async (req, res) => {
  const { errors, data } = validateProduct(req.body)
  if (hasErrors(errors)) {
    return res.status(400).json({
      message: 'Revisa los datos del producto e inténtalo de nuevo.',
      errors,
    })
  }

  const product = await createProduct(data)
  return res.status(201).json({
    message: 'Producto creado correctamente.',
    product: toPublicProduct(product),
  })
})

router.put('/:id', requireAuth, requireAdmin, async (req, res) => {
  const { id } = req.params
  if (!isUuid(id)) {
    return res.status(400).json({ message: 'Identificador de producto inválido.' })
  }

  const { errors, data } = validateProduct(req.body)
  if (hasErrors(errors)) {
    return res.status(400).json({
      message: 'Revisa los datos del producto e inténtalo de nuevo.',
      errors,
    })
  }

  const product = await updateProduct(id, data)
  if (!product) {
    return res.status(404).json({ message: 'El producto no existe.' })
  }

  return res.json({
    message: 'Producto actualizado correctamente.',
    product: toPublicProduct(product),
  })
})

router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  const { id } = req.params
  if (!isUuid(id)) {
    return res.status(400).json({ message: 'Identificador de producto inválido.' })
  }

  const product = await deleteProduct(id)
  if (!product) {
    return res.status(404).json({ message: 'El producto no existe.' })
  }

  return res.json({ message: 'Producto eliminado correctamente.' })
})

export default router
