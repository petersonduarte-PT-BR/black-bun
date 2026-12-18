
import { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import './Checkout.css'

function Checkout({ onBack }) {
  const { state } = useContext(CartContext)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  })

  const [orderConfirmed, setOrderConfirmed] = useState(false)

  const subtotal = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setOrderConfirmed(true)
  }

  if (orderConfirmed) {
    return (
      <section className="checkout-page">
        <div className="confirmation">
          <h1>THANK YOU!</h1>
          <p>Your demo order has been confirmed.</p>
          <p>This is a portfolio demonstration. No real order was placed.</p>
          <button onClick={onBack}>BACK TO HOME</button>
        </div>
      </section>
    )
  }

  return (
    <section className="checkout-page">
      <button className="back-button" onClick={onBack}>
        ← BACK TO CART
      </button>

      <div className="checkout-heading">
        <p>ALMOST THERE</p>
        <h1>CHECKOUT</h1>
        <span>Complete your details below.</span>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>DELIVERY INFORMATION</h2>

          <label>
            Full Name
            <input
              type="text"
              name="name"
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

          {state.items.map((item) => (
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
