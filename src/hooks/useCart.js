import { useContext } from 'react'
import { CartContext } from '../context/cartContext'

/**
 * The one way components talk to the cart. It returns the cart items, two values
 * calculated from them, and the actions, so no component needs to know the reducer's
 * action names or repeat the subtotal math.
 */
export function useCart() {
  const context = useContext(CartContext)

  if (context === null) {
    throw new Error('useCart must be used inside <CartProvider>.')
  }

  const { state, dispatch } = context
  const items = state.items

  return {
    items,
    totalItems: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + item.price * item.quantity, 0),

    addItem: (product) => dispatch({ type: 'ADD_ITEM', payload: product }),
    increaseQuantity: (id) => dispatch({ type: 'INCREASE_QUANTITY', payload: id }),
    decreaseQuantity: (id) => dispatch({ type: 'DECREASE_QUANTITY', payload: id }),
    removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
  }
}
