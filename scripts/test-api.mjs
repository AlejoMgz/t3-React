const base = 'http://localhost:4000/api'

async function request(path, options = {}) {
  const response = await fetch(`${base}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  const body = await response.json().catch(() => ({}))
  return { status: response.status, body }
}

const health = await request('/health')
console.log('health', health.status, health.body.database)

const adminLogin = await request('/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email: 'admin@nexomoto.com', password: 'Admin123!' }),
})
console.log('admin login', adminLogin.status, adminLogin.body.user?.role, adminLogin.body.user?.name)
const adminToken = adminLogin.body.token

const userLogin = await request('/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email: 'usuario@nexomoto.com', password: 'Usuario123!' }),
})
console.log('user login', userLogin.status, userLogin.body.user?.role, userLogin.body.user?.name)
const userToken = userLogin.body.token

const products = await request('/products?limit=100')
console.log('products', products.status, products.body.products?.length, products.body.products?.[0]?.name, products.body.products?.[0]?.image)

const stats = await request('/admin/stats', { headers: { Authorization: `Bearer ${adminToken}` } })
console.log('admin stats', stats.status, JSON.stringify(stats.body.stats && {
  users: stats.body.stats.users,
  products: stats.body.stats.products,
  bikes: stats.body.stats.bikes,
  parts: stats.body.stats.parts,
}))

const forbidden = await request('/admin/stats', { headers: { Authorization: `Bearer ${userToken}` } })
console.log('user -> admin stats', forbidden.status, forbidden.body.message)

const favorites = await request('/favorites', { headers: { Authorization: `Bearer ${userToken}` } })
console.log('favorites', favorites.status, favorites.body.favorites?.length)

const firstProduct = products.body.products?.[0]
const toggleOn = await request(`/favorites/${firstProduct.id}`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${userToken}` },
})
console.log('toggle favorite on', toggleOn.status, toggleOn.body.isFavorite, toggleOn.body.favorites?.length)

const toggleOff = await request(`/favorites/${firstProduct.id}`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${userToken}` },
})
console.log('toggle favorite off', toggleOff.status, toggleOff.body.isFavorite, toggleOff.body.favorites?.length)

const register = await request('/auth/register', {
  method: 'POST',
  body: JSON.stringify({
    name: 'Prueba API',
    email: `prueba.${Date.now()}@nexomoto.com`,
    password: 'Prueba123!',
    phone: '+57 300 000 0000',
    city: 'Bogotá',
  }),
})
console.log('register', register.status, register.body.user?.role, Boolean(register.body.token))
const newUserToken = register.body.token
const profile = await request('/users/me', {
  method: 'PATCH',
  headers: { Authorization: `Bearer ${newUserToken}` },
  body: JSON.stringify({ name: 'Prueba API Editada', phone: '+57 311 111 1111', city: 'Medellín' }),
})
console.log('profile update', profile.status, profile.body.user?.name, profile.body.user?.city)

const invalidRegister = await request('/auth/register', {
  method: 'POST',
  body: JSON.stringify({ name: 'X', email: 'no-es-correo', password: '123' }),
})
console.log('invalid register', invalidRegister.status, Object.keys(invalidRegister.body.errors || {}).join(','))

const invalidProduct = await request('/products/not-a-uuid')
console.log('invalid product id', invalidProduct.status, invalidProduct.body.message)
