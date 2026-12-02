import { countProducts, createProduct } from '../models/Product.js'
import { createUser, findUserByEmail } from '../models/User.js'
import { demoUsers, seedProducts } from '../data/seedData.js'

export async function seedDatabase({ silent = false } = {}) {
  let createdUsers = 0
  for (const demo of demoUsers) {
    const existing = await findUserByEmail(demo.email)
    if (!existing) {
      await createUser({
        name: demo.name,
        email: demo.email,
        phone: demo.phone,
        city: demo.city,
        password: demo.password,
        role: demo.role,
      })
      createdUsers += 1
    }
  }

  let createdProducts = 0
  const productCount = await countProducts()
  if (productCount === 0) {
    for (const product of seedProducts) {
      await createProduct(product)
      createdProducts += 1
    }
  }

  if (!silent) {
    if (createdUsers > 0) {
      console.log(`[seed] ${createdUsers} usuario(s) de demostración creado(s).`)
    }
    if (createdProducts > 0) {
      console.log(`[seed] ${createdProducts} producto(s) iniciales cargados al catálogo.`)
    }
    console.log('[seed] Admin:    admin@nexomoto.com / Admin123!')
    console.log('[seed] Usuario:  usuario@nexomoto.com / Usuario123!')
  }

  return { createdUsers, createdProducts }
}
