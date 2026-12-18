
import { useState, useContext } from 'react'
import { CartContext } from '../context/CartContext'
import './ExploreMenu.css'

const categories = {
  burgers: [
    {
      id: 'classic',
      name: 'THE CLASSIC',
      description: 'Classic beef, fresh lettuce, tomato and house sauce.',
      price: 12.90,
      image: '/images/classic-burger.jpg',
    },
    {
      id: 'bacon',
      name: 'SMOKE & BACON',
      description: 'Smoky bacon, melted cheese and signature sauce.',
      price: 15.90,
      image: '/images/bacon-burger.jpg',
    },
    {
      id: 'chicken',
      name: 'CRISPY CHICKEN',
      description: 'Crispy chicken, fresh lettuce and creamy sauce.',
      price: 13.90,
      image: '/images/chicken-burger.jpg',
    },
  ],

  sides: [
    {
      id: 'fries',
      name: 'GOLDEN FRIES',
      description: 'Golden and crispy classic french fries.',
      price: 5.90,
      image: '/images/french-fries.jpg',
    },
    {
      id: 'onion',
      name: 'ONION RINGS',
      description: 'Crispy golden onion rings.',
      price: 6.90,
      image: '/images/onion-rings.jpg',
    },
  ],

  extras: [
    {
      id: 'cheese',
      name: 'EXTRA CHEESE',
      description: 'Add an extra layer of melted cheese.',
      price: 2.00,
      image: '/images/extra-cheese.jpg',
    },
    {
      id: 'bacon-extra',
      name: 'EXTRA BACON',
      description: 'More smoky and crispy bacon.',
      price: 2.50,
      image: '/images/bacon-extra.jpg',
    },
  ],
}

function ExploreMenu({ onClose }) {
  const [activeCategory, setActiveCategory] = useState('burgers')
  const [addedItems, setAddedItems] = useState([])
  const { dispatch } = useContext(CartContext)

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)

  function addToCart(item) {
    dispatch({
      type: 'ADD_ITEM',
      payload: item,
    })

    setAddedItems((prev) => [...prev, item.id])

    setTimeout(() => {
      setAddedItems((prev) => prev.filter((id) => id !== item.id))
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

        <div className="explore-products">
          {categories[activeCategory].map((item) => (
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
