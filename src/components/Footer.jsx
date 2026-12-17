
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>BLACK BUN</h2>
          <p>Not just a burger. An experience.</p>
        </div>

        <div className="footer-links">
          <h3>EXPLORE</h3>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
        </div>

        <div className="footer-contact">
          <h3>CONTACT</h3>
          <p>hello@blackbun.com</p>
          <p>+1 (555) 123-4567</p>
          <p>Open daily: 11 AM – 10 PM</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 BLACK BUN. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  )
}

export default Footer
