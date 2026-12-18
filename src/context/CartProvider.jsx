import { useEffect, useReducer } from 'react'
import { CartContext } from './cartContext'
import { MAX_QUANTITY } from './cartRules'
import { loadCart, sanitizeItem, saveCart } from './cartStorage'

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      // sanitizeItem keeps only the known product fields and rejects invalid products.
      const product = sanitizeItem({ ...action.payload, quantity: 1 })

      if (!product) return state

      const existingItem = state.items.find((item) => item.id === product.id)

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
              : item
          ),
        }
      }

      return {
        ...state,
        items: [...state.items, product],
      }
    }

    case 'INCREASE_QUANTITY':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
            : item
        ),
      }

    case 'DECREASE_QUANTITY':
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (item) => item.id !== action.payload
        ),
      }

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
      }

    default:
      return state
  }
}

export function CartProvider({ children }) {
  // The third argument runs once, on the first render: it reads the saved cart
  // from localStorage and validates it (see cartStorage.js).
  const [state, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    saveCart(state)
  }, [state])

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}
