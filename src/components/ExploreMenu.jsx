
import { useEffect, useRef, useState } from 'react'
import { useCart } from '../hooks/useCart'
import { products } from '../data/products'
import { formatPrice } from '../utils/formatPrice'
import { MAX_QUANTITY } from '../context/cartRules'
import './ExploreMenu.css'

function ExploreMenu({ onClose }) {
  const [activeCategory, setActiveCategory] = useState('burgers')
  const [addedItems, setAddedItems] = useState([])
  const { items, addItem } = useCart()

  // One timer per product, so the "ADDED" confirmation always lasts 1.2 seconds
  // after the LAST click on that product (a second quick click does not cut it short).
  const addedTimers = useRef({})

  // When the panel closes, cancel any timer that is still waiting.
  useEffect(() => {
    const timers = addedTimers.current

    return () => Object.values(timers).forEach(clearTimeout)
  }, [])

  const visibleProducts = products.filter(
    (product) => product.category === activeCategory
  )

  function addToCart(product) {
    // Already at the maximum: nothing is added, so do not show the "ADDED" message.
    const inCart = items.find((item) => item.id === product.id)

    if (inCart && inCart.quantity >= MAX_QUANTITY) return

    addItem(product)

    clearTimeout(addedTimers.current[product.id])

    setAddedItems((previous) =>
      previous.includes(product.id) ? previous : [...previous, product.id]
    )

    addedTimers.current[product.id] = setTimeout(() => {
      setAddedItems((previous) => previous.filter((id) => id !== product.id))
    }, 1200)
  }

  return (
    <div className="explore-overlay" onClick={onClose}>
      <section
        className="explore-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="explore-header">
          <div>
            <p>DISCOVER OUR MENU</p>
            <h2>MADE TO BE ENJOYED.</h2>
          </div>

          <button className="explore-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="explore-categories">
          <button
            className={activeCategory === 'burgers' ? 'active' : ''}
            onClick={() => setActiveCategory('burgers')}
          >
            BURGERS
          </button>

          <button
            className={activeCategory === 'sides' ? 'active' : ''}
            onClick={() => setActiveCategory('sides')}
          >
            SIDES
          </button>

          <button
            className={activeCategory === 'extras' ? 'active' : ''}
            onClick={() => setActiveCategory('extras')}
          >
            EXTRAS
          </button>
        </div>

        <div className={`explore-products ${activeCategory}`}>
          {visibleProducts.map((item) => (
            <article className="explore-card" key={item.id}>
              <div className="explore-card-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="explore-card-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="explore-card-bottom">
                  <strong>{formatPrice(item.price)}</strong>

                  <button
                    className={addedItems.includes(item.id) ? 'added' : ''}
                    onClick={() => addToCart(item)}
                  >
                    {addedItems.includes(item.id) ? 'ADDED ✓' : 'ADD +'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="explore-footer">
          <span>BLACK BUN — THE ART OF THE BURGER</span>
          <button onClick={onClose}>BACK TO WEBSITE</button>
        </div>
      </section>
    </div>
  )
}

export default ExploreMenu
