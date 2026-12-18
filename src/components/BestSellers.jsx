
import { bestSellerIds, getProductById } from '../data/products'
import { formatPrice } from '../utils/formatPrice'
import './BestSellers.css'

const burgers = bestSellerIds.map(getProductById)

function BestSellers({ onExplore }) {
  return (
    <section className="best-sellers" id="menu">
      <div className="best-sellers-heading">
        <p>THE BLACK BUN SELECTION</p>
        <h2>THE CROWD FAVORITES.</h2>
        <span>
          Three signatures. One unforgettable experience.
        </span>
      </div>

      <div className="best-sellers-grid">
        {burgers.map((burger) => (
          <article className="best-seller-card" key={burger.id}>
            <div className="best-seller-image">
              <img src={burger.image} alt={burger.name} />
            </div>

            <div className="best-seller-info">
              <h3>{burger.name}</h3>
              <p>{burger.description}</p>
              <strong>{formatPrice(burger.price)}</strong>
            </div>
          </article>
        ))}
      </div>

      <div className="best-sellers-action">
        <button onClick={onExplore}>
          DISCOVER THE MENU
        </button>
      </div>
    </section>
  )
}

export default BestSellers
