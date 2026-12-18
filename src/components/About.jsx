
import { useState } from 'react'
import './About.css'

const stories = {
  beginning: {
    number: '01',
    title: 'OUR BEGINNING',
    text: 'Black Bun started with a simple idea: making the classic burger something extraordinary. A place where flavor, creativity and passion come together.',
  },
  philosophy: {
    number: '02',
    title: 'OUR PHILOSOPHY',
    text: 'We believe great food is about more than ingredients. It is about creativity, attention to detail and creating memorable experiences with every bite.',
  },
  ingredients: {
    number: '03',
    title: 'OUR INGREDIENTS',
    text: 'Every great burger starts with quality ingredients. From carefully selected components to thoughtful preparation, every detail matters.',
  },
}

function About() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeStory, setActiveStory] = useState('beginning')

  const currentStory = stories[activeStory]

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

        <button
          className="story-menu-button"
          onClick={() => setIsOpen(true)}
        >
          DISCOVER OUR STORY <span>⋯</span>
        </button>
      </div>

      {isOpen && (
        <div
          className="story-overlay"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="story-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="story-close"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>

            <div className="story-panel-header">
              <p>THE BLACK BUN EXPERIENCE</p>
              <h2>OUR STORY</h2>
              <span>MORE THAN JUST A BURGER.</span>
            </div>

            <div className="story-panel-content">
              <div className="story-options">
                {Object.entries(stories).map(([key, story]) => (
                  <button
                    key={key}
                    className={
                      activeStory === key ? 'active' : ''
                    }
                    onClick={() => setActiveStory(key)}
                  >
                    <span>{story.number}</span>
                    {story.title}
                  </button>
                ))}
              </div>

              <div className="story-description">
                <p>{currentStory.number} / 03</p>
                <h3>{currentStory.title}</h3>
                <span>{currentStory.text}</span>
              </div>
            </div>

            <div className="story-panel-footer">
              <span>BLACK BUN — THE ART OF THE BURGER</span>
              <span>EST. 2026</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default About
