
import './Menu.css'

const burgers = [
  {
    name: 'The Classic',
    description: 'Juicy beef, melted cheddar, lettuce and our signature sauce.',
    price: '$12.90',
    image: '/images/classic-burger.jpeg',
  },
  {
    name: 'Smoke & Bacon',
    description: 'Smoky bacon, double cheddar and caramelized onions.',
    price: '$15.90',
    image: '/images/bacon-burger.jpeg',
  },
  {
    name: 'Crispy Chicken',
    description: 'Crispy chicken, fresh lettuce and creamy house sauce.',
    price: '$13.90',
    image: '/images/chicken-burger.jpeg',
  },
]

function Menu() {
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
          <article className="burger-card" key={burger.name}>
            <img src={burger.image} alt={burger.name} />

            <div className="burger-info">
              <h3>{burger.name}</h3>
              <p>{burger.description}</p>
              <span>{burger.price}</span>
<button className="order-button">
  ADD TO ORDER
</button>






            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Menu
