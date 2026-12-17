

import './About.css'

function About() {
  return (
    <section className="about" id="about">
    

      <div className="about-image">
        <img
          src="/images/About-burger.jpeg"
          alt="Gourmet burger being prepared"
        />
      </div>

      <div className="about-content">
        <p>OUR STORY</p>

        <h2>MORE THAN JUST BURGERS.</h2>

        <span>
          At Black Bun, we believe a great burger is more than
          just food. It's about bold flavors, quality ingredients
          and unforgettable experiences.

          Every detail matters. From our freshly prepared
          ingredients to the final bite, we bring passion
          to everything we serve.
        </span>

        <button>DISCOVER OUR STORY</button>
      </div>
    </section>
  )
}

export default About
