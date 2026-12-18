
import { useContext, useState } from 'react'
import { CartContext } from './context/CartContext'
import Footer from './components/Footer'
import About from './components/About'
import BestSellers from './components/BestSellers'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import ExploreMenu from './components/ExploreMenu'
import './App.css'

function App() {
  const { state } = useContext(CartContext)

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isExploreOpen, setIsExploreOpen] = useState(false)

  const totalItems = state.items.reduce(
    (total, item) => total + item.quantity,
    0
  )

  if (isCheckoutOpen) {
    return <Checkout onBack={() => setIsCheckoutOpen(false)} />
  }

  return (
    <>
      <header>
        <h2>BLACK BUN</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
        </nav>

        <button onClick={() => setIsCartOpen(true)}>
          CART ({totalItems})
        </button>
      </header>

      {isCartOpen && (
        <>
          <div
            className="cart-overlay"
            onClick={() => setIsCartOpen(false)}
          ></div>

          <Cart
            onClose={() => setIsCartOpen(false)}
            onCheckout={() => {
              setIsCartOpen(false)
              setIsCheckoutOpen(true)
            }}
          />
        </>
      )}

      <main>
        <section id="home" className="hero">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/videos/burger-hero.mp4" type="video/mp4" />
          </video>

          <div className="hero-overlay"></div>

          <div className="hero-content">
            <p>THE ART OF THE BURGER</p>

            <h1>
              NOT JUST A BURGER.
              <br />
              AN EXPERIENCE.
            </h1>

            <p>
              Bold flavors. Fresh ingredients.
              Made for those who expect more.
            </p>

            <button onClick={() => setIsExploreOpen(true)}>
              Explore Our Menu
            </button>
          </div>
        </section>

        <BestSellers onExplore={() => setIsExploreOpen(true)} />

        <About />
      </main>

      <Footer />

      {isExploreOpen && (
        <ExploreMenu onClose={() => setIsExploreOpen(false)} />
      )}
    </>
  )
}

export default App
