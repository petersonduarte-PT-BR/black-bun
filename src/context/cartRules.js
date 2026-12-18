// Business rules for the shopping cart.
// They live in their own tiny module so the reducer, the localStorage loader and the
// UI all read the SAME value instead of each repeating a "magic number".

/**
 * Maximum quantity of a single product in the cart.
 *
 * This rule is enforced in three places, so it cannot be bypassed:
 *  1. CartContext (reducer): ADD_ITEM and INCREASE_QUANTITY stop at this number.
 *  2. cartStorage: quantities read from localStorage are clamped to this number.
 *  3. Cart.jsx: the "+" button is disabled once a product reaches this number.
 */
export const MAX_QUANTITY = 99
