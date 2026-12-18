
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/formatPrice'
import { MAX_QUANTITY } from '../context/cartRules'
import './Cart.css'

function Cart({ onClose, onCheckout }) {
  const {
    items,
    totalItems,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart()

  return (
    <aside className="cart">
      <div className="cart-header">
        <div>
          <h2>YOUR CART</h2>
          <p>{totalItems} {totalItems === 1 ? 'PRODUCT' : 'PRODUCTS'}</p>
        </div>

        <button className="close-cart" onClick={onClose}>
          ×
        </button>
      </div>

      {items.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>

                <div className="quantity-controls">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    disabled={item.quantity >= MAX_QUANTITY}
                    onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>
                </div>

                <span>{formatPrice(item.price * item.quantity)}</span>

                <button
                  className="remove-button"
                  onClick={() => removeItem(item.id)}
                >
                  REMOVE
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="cart-footer">
        <div className="cart-subtotal">
          <h3>SUBTOTAL</h3>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <button
          className="checkout-button"
          disabled={items.length === 0}
          onClick={onCheckout}
        >
          CHECKOUT
        </button>
      </div>
    </aside>
  )
}

export default Cart
