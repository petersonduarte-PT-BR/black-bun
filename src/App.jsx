
import { useLayoutEffect, useRef, useState } from 'react'
import { useCart } from './hooks/useCart'
import Footer from './components/Footer'
import About from './components/About'
import BestSellers from './components/BestSellers'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import ExploreMenu from './components/ExploreMenu'
import './App.css'

// Checkout form fields. They live here (and not inside <Checkout>) because <Checkout>
// is removed from the screen when the user goes back to the cart; keeping them in App
// means what the user typed survives that round trip.
// Memory only: this is personal data, so it is never written to localStorage.
const EMPTY_CHECKOUT_FORM = {
  name: '',
  email: '',
  address: '',
  city: '',
  zip: '',
}

function App() {
  const { totalItems } = useCart()

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isExploreOpen, setIsExploreOpen] = useState(false)
  const [checkoutForm, setCheckoutForm] = useState(EMPTY_CHECKOUT_FORM)

  // Refs hold values that must survive re-renders WITHOUT causing a re-render.
  const homeScrollY = useRef(0) // where the home page was scrolled when checkout opened
  const wasCheckoutOpen = useRef(false)

  // Opening checkout replaces the whole page, so the browser would keep the old scroll
  // offset and show the checkout half-scrolled. Instead: jump to the top for checkout,
  // and put the home page back where the user left it when they come back.
  // behavior: 'instant' is needed because index.css sets "scroll-behavior: smooth",
  // which would otherwise animate the jump.
  useLayoutEffect(() => {
    if (isCheckoutOpen) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    } else if (wasCheckoutOpen.current) {
      window.scrollTo({ top: homeScrollY.current, left: 0, behavior: 'instant' })
    }

    wasCheckoutOpen.current = isCheckoutOpen
  }, [isCheckoutOpen])

  function openCheckout() {
    homeScrollY.current = window.scrollY
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  function backToCart() {
    setIsCheckoutOpen(false)
    setIsCartOpen(true)
  }

  function backToHome() {
    setIsCheckoutOpen(false)
  }

  function resetCheckoutForm() {
    setCheckoutForm(EMPTY_CHECKOUT_FORM)
  }

  if (isCheckoutOpen) {
    return (
      <Checkout
        formData={checkoutForm}
        setFormData={setCheckoutForm}
        onBackToCart={backToCart}
        onBackToHome={backToHome}
        onOrderPlaced={resetCheckoutForm}
      />
    )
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
            onCheckout={openCheckout}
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
