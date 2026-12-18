
import { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import './Menu.css'
import burgers from '../data/burgers'

function Menu() {
  const { dispatch } = useContext(CartContext)
  const [addedItem, setAddedItem] = useState(null)

  function handleAddToCart(burger) {
    dispatch({
      type: 'ADD_ITEM',
      payload: burger,
    })

    setAddedItem(burger.id)

    setTimeout(() => {
      setAddedItem(null)
    }, 1200)
  }

  return (
    <section className="menu" id="menu">
      <div className="menu-heading">
        <p>OUR SELECTION</p>
        <h2>THE MENU</h2>
        <span>
          Crafted with passion. Served with flavor.
        </span>
      </div>

      <div className="menu-grid">
        {burgers.map((burger) => (
          <article className="burger-card" key={burger.id}>
            <img src={burger.image} alt={burger.name} />

            <div className="burger-info">
              <h3>{burger.name}</h3>
              <p>{burger.description}</p>

              <span>
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(burger.price)}
              </span>

              <button
                className={`order-button ${
                  addedItem === burger.id ? 'added' : ''
                }`}
                onClick={() => handleAddToCart(burger)}
              >
                {addedItem === burger.id ? 'ADDED ✓' : 'ADD TO ORDER'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Menu
