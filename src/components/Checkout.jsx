
import { useState } from 'react'
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/formatPrice'
import './Checkout.css'

// The form data is owned by App (see App.jsx) so it survives going back to the cart.
function Checkout({
  formData,
  setFormData,
  onBackToCart,
  onBackToHome,
  onOrderPlaced,
}) {
  const { items, subtotal, clearCart } = useCart()

  const [orderConfirmed, setOrderConfirmed] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    // The demo order is "placed": empty the cart (state and localStorage)
    // and forget the typed details, then show the confirmation.
    clearCart()
    onOrderPlaced()
    setOrderConfirmed(true)
  }

  if (orderConfirmed) {
    return (
      <section className="checkout-page">
        <div className="confirmation">
          <h1>THANK YOU!</h1>
          <p>Your demo order has been confirmed.</p>
          <p>This is a portfolio demonstration. No real order was placed.</p>
          <button onClick={onBackToHome}>BACK TO HOME</button>
        </div>
      </section>
    )
  }

  return (
    <section className="checkout-page">
      <button className="back-button" onClick={onBackToCart}>
        ← BACK TO CART
      </button>

      <div className="checkout-heading">
        <p>ALMOST THERE</p>
        <h1>CHECKOUT</h1>
        <span>Complete your details below.</span>
        <p className="checkout-demo-notice">
          Demo only — no real order will be placed or payment processed.
        </p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>DELIVERY INFORMATION</h2>

          <label>
            Full Name
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </label>

          <label>
            Street Address
            <input
              type="text"
              name="address"
              autoComplete="street-address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Your street address"
              required
            />
          </label>

          <div className="checkout-row">
            <label>
              City
              <input
                type="text"
                name="city"
                autoComplete="address-level2"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                required
              />
            </label>

            <label>
              ZIP Code
              <input
                type="text"
                name="zip"
                autoComplete="postal-code"
                value={formData.zip}
                onChange={handleChange}
                placeholder="ZIP Code"
                required
              />
            </label>
          </div>

          <button className="place-order-button" type="submit">
            PLACE DEMO ORDER
          </button>
        </form>

        <div className="order-summary">
          <h2>YOUR ORDER</h2>

          {items.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <strong>
                {formatPrice(item.price * item.quantity)}
              </strong>
            </div>
          ))}

          <div className="summary-total">
            <span>SUBTOTAL</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Checkout
