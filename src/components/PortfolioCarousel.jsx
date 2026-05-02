import { useState } from 'react'

function PortfolioCarousel({ slides, title }) {
  const [activeIndex, setActiveIndex] = useState(0)

  function showPrevious() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? slides.length - 1 : currentIndex - 1,
    )
  }

  function showNext() {
    setActiveIndex((currentIndex) =>
      currentIndex === slides.length - 1 ? 0 : currentIndex + 1,
    )
  }

  return (
    <div className="carousel portfolio-carousel">
      <div className="carousel-frame">
        <img
          src={slides[activeIndex]}
          className="d-block w-100 project-carousel-image"
          alt={`${title} screenshot ${activeIndex + 1}`}
        />
        <button
          type="button"
          className="btn btn-light carousel-arrow carousel-arrow-left"
          onClick={showPrevious}
          aria-label="Previous slide"
        >
          &#8592;
        </button>
        <button
          type="button"
          className="btn btn-light carousel-arrow carousel-arrow-right"
          onClick={showNext}
          aria-label="Next slide"
        >
          &#8594;
        </button>
        <div className="carousel-indicators custom-indicators">
          {slides.map((slide, index) => (
            <button
              key={slide}
              type="button"
              className={index === activeIndex ? 'active' : ''}
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
            ></button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PortfolioCarousel
