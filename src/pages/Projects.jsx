const movieSlides = [
  '/images/movie_db1.png',
  '/images/movie_db2.png',
  '/images/movie_db3.png',
]

const portfolioSlides = [
  '/images/portfolio1.png',
  '/images/portfolio2.png',
  '/images/portfolio3.png',
]

function Carousel({ id, slides }) {
  return (
    <div id={id} className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={`${id}-${index}`}
            type="button"
            data-bs-target={`#${id}`}
            data-bs-slide-to={index}
            className={index === 0 ? 'active' : ''}
            aria-current={index === 0 ? 'true' : undefined}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div
            key={slide}
            className={`carousel-item${index === 0 ? ' active' : ''}`}
          >
            <img
              src={slide}
              className="d-block w-100 project-carousel-image"
              alt={`Project screenshot ${index + 1}`}
            />
          </div>
        ))}
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target={`#${id}`}
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target={`#${id}`}
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  )
}

function Projects() {
  return (
    <div className="container">
      <div className="projects-title">
        <h1>
          <u>Projects</u>
        </h1>
      </div>

      <div className="project-text">
        <p>Here are some of the projects I have worked on during my academic journey:</p>
      </div>

      <div className="container my-4">
        <Carousel id="movieProjectsCarousel" slides={movieSlides} />
      </div>

      <div className="project1-description">
        <ol>
          <li className="project-list-item">
            Project 1: CSE311 Project - Movie Streaming Service
            <ul>
              <li>
                Description: A dynamic website that allows users to browse and
                stream movies. The website includes features such as user
                authentication, movie search, and a personalized watchlist.
              </li>
              <li>Technologies Used: PHP, HTML, CSS</li>
              <li>
                Feel free to check it out anytime:{' '}
                <a
                  href="https://github.com/HrickRomit/Movie_Streaming_app"
                  target="_blank"
                  rel="noreferrer"
                >
                  click here
                </a>
              </li>
            </ul>
          </li>
        </ol>
      </div>

      <div className="container my-4">
        <Carousel id="portfolioProjectsCarousel" slides={portfolioSlides} />
      </div>

      <div className="project2-description">
        <ol start="2">
          <li className="project-list-item">
            Project 2: CSE482 Project - Personal Portfolio Website
            <ul>
              <li>
                Description: A personal portfolio website that showcases my
                skills, projects, and experience. The website is designed to be
                responsive and visually appealing, providing an overview of my
                academic and professional background.
              </li>
              <li>Technologies Used: HTML, CSS, Bootstrap</li>
              <li>
                Feel free to check it out anytime:{' '}
                <a
                  href="https://github.com/zoshikiyaman/CSE482L_Task1"
                  target="_blank"
                  rel="noreferrer"
                >
                  click here
                </a>
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </div>
  )
}

export default Projects
