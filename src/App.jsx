import Footer from './components/Footer'
import About from './components/About'
import Menu from './components/Menu'
import './App.css'

function App() {
  return (
    <>
      <header>
        <h2>BLACK BUN</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
        </nav>

        <button>Order Now</button>
      </header>

      <main>
        {/* HERO SECTION */}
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

            <button>Explore Our Menu</button>
          </div>
        </section>

        {/* MENU SECTION */}
        <Menu />

        {/* ABOUT SECTION */}
        <About />

      </main>
      <Footer />
    </>
  )
}

export default App
