import { createContext } from 'react'

// The context object lives in its own file (not in CartProvider.jsx) so that
// CartProvider.jsx exports only a component, which keeps React "fast refresh" working.
// Components should not read this directly: use the useCart() hook.
export const CartContext = createContext(null)
