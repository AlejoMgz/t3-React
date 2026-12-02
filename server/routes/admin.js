import { Router } from 'express'
import { countAdmins, countUsers, getRecentUsers, toSafeUser } from '../models/User.js'
import {
  countProducts,
  getCategoryStats,
  getLowStockProducts,
  toPublicProduct,
} from '../models/Product.js'
import { requireAdmin, requireAuth } from '../middleware/auth.js'

const router = Router()

router.get('/stats', requireAuth, requireAdmin, async (req, res) => {
  const [totalUsers, totalAdmins, totalProducts, recentUsers, lowStock, categoryRows] =
    await Promise.all([
      countUsers(),
      countAdmins(),
      countProducts(),
      getRecentUsers(5),
      getLowStockProducts(6),
      getCategoryStats(),
    ])

  const byCategory = categoryRows.reduce((accumulator, row) => {
    accumulator[row.category] = { count: row.count, stock: row.stock }
    return accumulator
  }, {})

  const bikeCategories = ['deportiva', 'urbana', 'alto-cc', 'bajo-cc']
  const bikes = bikeCategories.reduce((total, category) => total + (byCategory[category]?.count || 0), 0)
  const parts = totalProducts - bikes

  return res.json({
    stats: {
      users: totalUsers,
      admins: totalAdmins,
      products: totalProducts,
      bikes,
      parts,
      lowStock: lowStock.length,
      byCategory,
      recentUsers: recentUsers.map((user) => toSafeUser(user)),
      lowStockProducts: lowStock.map(toPublicProduct),
    },
  })
})

export default router
