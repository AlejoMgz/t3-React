const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')
const TOKEN_KEY = 'nexomoto-token'

export class ApiError extends Error {
  constructor(message, status = 0, errors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors || {}
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { Accept: 'application/json' }
  const token = getToken()

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  if (auth && token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError(
      'No pudimos conectar con el servidor. Verifica que el backend esté en ejecución.',
      0,
    )
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    if (response.status === 401 && token) {
      window.dispatchEvent(new Event('nexomoto:unauthorized'))
    }
    throw new ApiError(
      data?.message || 'Ocurrió un error inesperado. Inténtalo de nuevo.',
      response.status,
      data?.errors,
    )
  }

  return data
}

function toQuery(params = {}) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value))
    }
  }
  const serialized = query.toString()
  return serialized ? `?${serialized}` : ''
}

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: credentials, auth: false }),
  register: (payload) => request('/auth/register', { method: 'POST', body: payload, auth: false }),
  me: () => request('/auth/me'),

  // Perfil
  updateProfile: (payload) => request('/users/me', { method: 'PATCH', body: payload }),

  // Catálogo
  getProducts: (params) => request(`/products${toQuery(params)}`, { auth: false }),
  getProduct: (id) => request(`/products/${id}`, { auth: false }),

  // Favoritos
  getFavorites: () => request('/favorites'),
  toggleFavorite: (productId) => request(`/favorites/${productId}`, { method: 'POST' }),

  // Administración
  getUsers: (params) => request(`/users${toQuery(params)}`),
  updateUserRole: (id, role) => request(`/users/${id}/role`, { method: 'PATCH', body: { role } }),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),
  getAdminStats: () => request('/admin/stats'),
  createProduct: (payload) => request('/products', { method: 'POST', body: payload }),
  updateProduct: (id, payload) => request(`/products/${id}`, { method: 'PUT', body: payload }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),
}
