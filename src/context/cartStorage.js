import { getProductById } from '../data/products'
import { MAX_QUANTITY } from './cartRules'

// Same key and same data shape as before, so carts saved by earlier versions keep working:
// { items: [{ id, name, description, price, image, quantity }] }
export const STORAGE_KEY = 'black-bun-cart'

export function createEmptyCart() {
  return { items: [] }
}

// Turns a stored quantity into a whole number between 1 and MAX_QUANTITY.
// Returns null when the value cannot be trusted (the item is then discarded).
function toQuantity(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return null
  if (typeof value === 'string' && value.trim() === '') return null

  const quantity = Math.floor(Number(value)) // 2.7 -> 2, "3" -> 3, "abc" -> NaN

  if (!Number.isFinite(quantity) || quantity < 1) return null

  return Math.min(quantity, MAX_QUANTITY)
}

/**
 * Validates ONE cart item and returns a clean copy, or null if it cannot be trusted.
 * Only the known fields are kept, in the same order the app has always saved them.
 * The reducer also uses this for ADD_ITEM, so the same rules apply everywhere.
 */
export function sanitizeItem(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null

  const { id, name, description, price, image } = raw
  const quantity = toQuantity(raw.quantity)

  if (typeof id !== 'string' || id.trim() === '') return null
  if (typeof name !== 'string' || name.trim() === '') return null
  if (typeof image !== 'string' || image === '') return null
  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) return null
  if (quantity === null) return null

  return {
    id,
    name,
    description: typeof description === 'string' ? description : '',
    price,
    image,
    quantity,
  }
}

/**
 * Validates a whole stored cart. Anything that is not a { items: [...] } object
 * becomes an empty cart. Invalid items are dropped and duplicated ids are merged
 * (quantities are added together, never above MAX_QUANTITY).
 */
export function sanitizeCart(data) {
  if (data === null || typeof data !== 'object' || !Array.isArray(data.items)) {
    return createEmptyCart()
  }

  const itemsById = new Map()

  for (const rawItem of data.items) {
    const item = sanitizeItem(rawItem)
    if (!item) continue

    const existing = itemsById.get(item.id)

    if (existing) {
      existing.quantity = Math.min(existing.quantity + item.quantity, MAX_QUANTITY)
    } else {
      itemsById.set(item.id, item)
    }
  }

  return { items: [...itemsById.values()] }
}

/**
 * Matches every saved item with the product catalog (data/products.js).
 * - A product that no longer exists is dropped.
 * - Name, description, price and image are refreshed from the catalog, so a saved
 *   cart never shows an outdated price. Only the quantity is kept from storage.
 * The saved data keeps the same shape as always.
 */
function refreshFromCatalog(cart) {
  const items = []

  for (const item of cart.items) {
    const product = getProductById(item.id)

    if (!product) continue

    items.push({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      quantity: item.quantity,
    })
  }

  return { items }
}

/**
 * Reads the saved cart. It never throws: corrupted JSON, an unexpected shape or
 * blocked storage (private mode, browser settings) all give an empty cart
 * instead of a blank page.
 */
export function loadCart() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)

    if (saved === null) return createEmptyCart()

    return refreshFromCatalog(sanitizeCart(JSON.parse(saved)))
  } catch {
    return createEmptyCart()
  }
}

let hasWarned = false

/**
 * Saves the cart. It never throws: if the browser refuses (storage full or
 * blocked) the cart keeps working in memory for the current visit.
 */
export function saveCart(cart) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  } catch (error) {
    if (!hasWarned) {
      hasWarned = true
      console.warn('Black Bun: the cart could not be saved to localStorage.', error)
    }
  }
}
