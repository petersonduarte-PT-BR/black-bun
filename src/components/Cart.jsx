
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import './Cart.css'

function Cart({ onClose, onCheckout }) {
  const { state, dispatch } = useContext(CartContext)

  const subtotal = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)

  return (
    <aside className="cart">
      <div className="cart-header">
        <div>
          <h2>YOUR CART</h2>
          <p>{state.items.length} PRODUCTS</p>
        </div>

        <button className="close-cart" onClick={onClose}>
          ×
        </button>
      </div>

      {state.items.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {state.items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      dispatch({
                        type: 'DECREASE_QUANTITY',
                        payload: item.id,
                      })
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch({
                        type: 'INCREASE_QUANTITY',
                        payload: item.id,
                      })
                    }
                  >
                    +
                  </button>
                </div>

                <span>{formatPrice(item.price * item.quantity)}</span>

                <button
                  className="remove-button"
                  onClick={() =>
                    dispatch({
                      type: 'REMOVE_ITEM',
                      payload: item.id,
                    })
                  }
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
          disabled={state.items.length === 0}
          onClick={onCheckout}
        >
          CHECKOUT
        </button>
      </div>
    </aside>
  )
}

export default Cart
