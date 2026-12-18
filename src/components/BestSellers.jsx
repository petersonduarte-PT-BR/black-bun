
import './BestSellers.css'

const burgers = [
  {
    id: 'classic',
    name: 'THE CLASSIC',
    description: 'Classic beef, fresh lettuce, tomato and house sauce.',
    price: 12.90,
    image: '/images/classic-burger.jpeg',
  },
  {
    id: 'bacon',
    name: 'SMOKE & BACON',
    description: 'Smoky bacon, melted cheese and signature sauce.',
    price: 15.90,
    image: '/images/bacon-burger.jpeg',
  },
  {
    id: 'chicken',
    name: 'CRISPY CHICKEN',
    description: 'Crispy chicken, fresh lettuce and creamy sauce.',
    price: 13.90,
    image: '/images/chicken-burger.jpeg',
  },
]

function BestSellers({ onExplore }) {
  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)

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
