import { PRODUCT_CATEGORIES } from '../models/Product.js'

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function toNumber(value) {
  if (value === '' || value === null || value === undefined) return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : NaN
}

export function validateRegister(payload = {}) {
  const errors = {}
  const name = cleanText(payload.name)
  const email = cleanText(payload.email).toLowerCase()
  const password = typeof payload.password === 'string' ? payload.password : ''
  const phone = cleanText(payload.phone)
  const city = cleanText(payload.city)

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Ingresa tu nombre completo (entre 2 y 80 caracteres).'
  }
  if (!EMAIL_REGEX.test(email) || email.length > 140) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }
  if (password.length < 8) {
    errors.password = 'La contraseña debe tener al menos 8 caracteres.'
  } else if (password.length > 72) {
    errors.password = 'La contraseña no puede superar 72 caracteres.'
  } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.password = 'La contraseña debe incluir al menos una letra y un número.'
  }
  if (phone && !/^[+\d\s()-]{7,30}$/.test(phone)) {
    errors.phone = 'Ingresa un teléfono válido (solo números, espacios, +, - o paréntesis).'
  }
  if (city.length > 80) {
    errors.city = 'La ciudad no puede superar 80 caracteres.'
  }

  return { errors, data: { name, email, password, phone, city } }
}

export function validateLogin(payload = {}) {
  const errors = {}
  const email = cleanText(payload.email).toLowerCase()
  const password = typeof payload.password === 'string' ? payload.password : ''

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }
  if (!password) {
    errors.password = 'Ingresa tu contraseña.'
  }

  return { errors, data: { email, password } }
}

export function validateProfile(payload = {}) {
  const errors = {}
  const name = cleanText(payload.name)
  const phone = cleanText(payload.phone)
  const city = cleanText(payload.city)

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Ingresa tu nombre completo (entre 2 y 80 caracteres).'
  }
  if (phone && !/^[+\d\s()-]{7,30}$/.test(phone)) {
    errors.phone = 'Ingresa un teléfono válido (solo números, espacios, +, - o paréntesis).'
  }
  if (city.length > 80) {
    errors.city = 'La ciudad no puede superar 80 caracteres.'
  }

  return { errors, data: { name, phone, city } }
}

export function validateProduct(payload = {}) {
  const errors = {}
  const name = cleanText(payload.name)
  const brand = cleanText(payload.brand)
  const category = cleanText(payload.category)
  const description = cleanText(payload.description)
  const image = cleanText(payload.image)
  const price = toNumber(payload.price)
  const stock = toNumber(payload.stock)
  const cc = toNumber(payload.cc)
  const year = toNumber(payload.year)

  if (name.length < 2 || name.length > 120) {
    errors.name = 'El nombre debe tener entre 2 y 120 caracteres.'
  }
  if (!brand || brand.length > 60) {
    errors.brand = 'Ingresa una marca válida (máximo 60 caracteres).'
  }
  if (!PRODUCT_CATEGORIES.includes(category)) {
    errors.category = 'Selecciona una categoría válida.'
  }
  if (!Number.isFinite(price) || price < 0) {
    errors.price = 'Ingresa un precio válido.'
  }
  if (!Number.isFinite(stock) || stock < 0 || !Number.isInteger(stock)) {
    errors.stock = 'El stock debe ser un número entero mayor o igual a 0.'
  }
  if (cc !== null && (!Number.isFinite(cc) || cc < 0 || cc > 3000)) {
    errors.cc = 'La cilindrada debe estar entre 0 y 3000 cc.'
  }
  if (year !== null && (!Number.isFinite(year) || year < 1950 || year > 2100 || !Number.isInteger(year))) {
    errors.year = 'Ingresa un año válido entre 1950 y 2100.'
  }
  if (description.length > 700) {
    errors.description = 'La descripción no puede superar 700 caracteres.'
  }
  if (image && !/^(https?:\/\/|\/)/.test(image)) {
    errors.image = 'Usa una ruta (/img/...) o una URL que inicie con http/https.'
  }

  const needsCc = ['deportiva', 'urbana', 'alto-cc', 'bajo-cc'].includes(category)
  if (needsCc && (!cc || cc <= 0)) {
    errors.cc = 'Las motos deben registrar su cilindrada.'
  }

  return {
    errors,
    data: {
      name,
      brand,
      category,
      price: Number.isFinite(price) ? price : 0,
      stock: Number.isFinite(stock) ? stock : 0,
      cc: cc === null ? null : cc,
      year: year === null ? null : year,
      image,
      description,
      featured: Boolean(payload.featured),
    },
  }
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}
