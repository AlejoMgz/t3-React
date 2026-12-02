import { Router } from 'express'
import {
  getFavorites,
  toggleFavorite,
} from '../models/User.js'
import { getProductById, toPublicProduct } from '../models/Product.js'
import { requireAuth } from '../middleware/auth.js'
import { isUuid } from '../utils/ids.js'

const router = Router()

router.use(requireAuth)

router.get('/', async (req, res) => {
  const favorites = await getFavorites(req.user.id)
  return res.json({ favorites: favorites.map(toPublicProduct) })
})

router.post('/:productId', async (req, res) => {
  const { productId } = req.params
  if (!isUuid(productId)) {
    return res.status(400).json({ message: 'Identificador de producto inválido.' })
  }

  const product = await getProductById(productId)
  if (!product) {
    return res.status(404).json({ message: 'El producto no existe.' })
  }

  const isFavorite = await toggleFavorite(req.user.id, productId)
  const favorites = await getFavorites(req.user.id)

  return res.json({
    message: isFavorite ? 'Producto agregado a favoritos.' : 'Producto eliminado de favoritos.',
    isFavorite,
    favorites: favorites.map(toPublicProduct),
  })
})

export default router
