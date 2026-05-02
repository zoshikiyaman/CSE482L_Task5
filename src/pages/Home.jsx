import { useState } from 'react'
import ContactCard from '../components/ContactCard'
import ContactForm from '../components/ContactForm'
import PortfolioCarousel from '../components/PortfolioCarousel'
import SectionBlock from '../components/SectionBlock'

const sectionDefaults = {
  about: true,
  education: true,
  projects: true,
  contact: true,
}

const educationItems = [
  {
    title: 'Sir John Wilson School',
    image: '/images/sjws.png',
    alt: 'Sir John Wilson School campus',
    body: 'Play Group - A level. O level - 2020. A level - 2022.',
  },
  {
    title: 'North South University',
    image: '/images/nsu.jpg',
    alt: 'North South University campus',
    body: 'CSE: 2023 to Present.',
  },
]

const contactItems = [
  {
    title: 'WhatsApp',
    description: 'Message me for quick questions or collaborations.',
    href: 'https://wa.me/8801713494474',
    buttonLabel: 'Chat on WhatsApp',
    image: '/images/whatsapp.png',
    alt: 'WhatsApp logo',
  },
  {
    title: 'Email',
    description:
      'For formal messages, questions, or resumes: yoshikizbd15@gmail.com',
    href: 'mailto:yoshiki.zaman@northsouth.edu',
    buttonLabel: 'Send Email',
    image: '/images/gmail.png',
    alt: 'Gmail logo',
  },
  {
    title: 'GitHub',
    description: 'See my projects, contributions, and code samples.',
    href: 'https://github.com/zoshikiyaman',
    buttonLabel: 'View GitHub',
    image: '/images/github.png',
    alt: 'GitHub logo',
  },
]

const projectItems = [
  {
    title: 'CSE311 Project - Movie Streaming Service',
    description:
      'A dynamic website that allows users to browse and stream movies. The website includes user authentication, movie search, and a personalized watchlist.',
    tech: 'PHP, HTML, CSS',
    link: 'https://github.com/HrickRomit/Movie_Streaming_app',
    slides: [
      '/images/movie_db1.png',
      '/images/movie_db2.png',
      '/images/movie_db3.png',
    ],
  },
  {
    title: 'CSE482 Project - Personal Portfolio Website',
    description:
      'A personal portfolio website that showcases my skills, projects, and experience in a responsive format.',
    tech: 'HTML, CSS, Bootstrap',
    link: 'https://github.com/zoshikiyaman/CSE482L_Task1',
    slides: [
      '/images/portfolio1.png',
      '/images/portfolio2.png',
      '/images/portfolio3.png',
    ],
  },
]

function EducationCard({ title, image, alt, body }) {
  return (
    <div className="col-md-6">
      <div className="card info-card h-100">
        <img src={image} className="card-img-top education-image" alt={alt} />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{body}</p>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <PortfolioCarousel slides={project.slides} title={project.title} />
      <div className="project-details">
        <h3 className="section-card-title">{project.title}</h3>
        <p className="section-card-copy">{project.description}</p>
        <p className="project-tech">
          <strong>Technologies:</strong> {project.tech}
        </p>
        <div className="project-actions">
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            View Repository
          </a>
        </div>
      </div>
    </div>
  )
}

function Home({ onNavigate }) {
  const [sectionVisibility, setSectionVisibility] = useState(sectionDefaults)

  function toggleSection(sectionName) {
    setSectionVisibility((currentVisibility) => {
      return {
        ...currentVisibility,
        [sectionName]: !currentVisibility[sectionName],
      }
    })
  }

  return (
    <div>
      <section id="home" className="container hero-section">
        <div className="row align-items-center g-4">
          <div className="col-lg-6 col-12">
            <h1>
              Hello there! <br />
              I am Yoshiki Zaman. <br />
              Student at North South University <br />
              and aspiring Web Developer.
            </h1>
            <p className="hero-copy">
              This React version now brings the whole portfolio into one page
              with modular components, state-driven interactions, and a real
              validated form.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-danger d-inline-flex align-items-center gap-2 mt-3"
                onClick={() => onNavigate('about')}
              >
                Learn more about me
                <img src="/images/open_icon.png" alt="" width="20" />
              </button>
            </div>
          </div>

          <div className="col-lg-6 col-12 text-center">
            <img
              src="/images/home_image.png"
              alt="Portrait illustration for the portfolio home page"
              className="img-fluid shadow p-1 mb-5 bg-body-tertiary rounded home-image"
            />
          </div>
        </div>
      </section>

      <SectionBlock
        id="about"
        title="About"
        description="A quick overview of my background and learning journey."
        isVisible={sectionVisibility.about}
        onToggle={() => toggleSection('about')}
      >
        <p className="about-body">
          I am Yoshiki Zaman, a student at North South University. I am
          currently learning web development and improving my skills in HTML,
          CSS, JavaScript, and programming. This portfolio website is part of
          my CSE482 lab work, where I present my background, skills, and
          current projects while growing into a future web developer.
        </p>
      </SectionBlock>

      <SectionBlock
        id="education"
        title="Education"
        description="The schools that shaped my academic path."
        isVisible={sectionVisibility.education}
        onToggle={() => toggleSection('education')}
      >
        <div className="row g-4">
          {educationItems.map((item) => (
            <EducationCard key={item.title} {...item} />
          ))}
        </div>
      </SectionBlock>

      <SectionBlock
        id="projects"
        title="Projects"
        description="A couple of portfolio pieces with reusable carousel components."
        isVisible={sectionVisibility.projects}
        onToggle={() => toggleSection('projects')}
      >
        <div className="project-grid">
          {projectItems.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </SectionBlock>

      <SectionBlock
        id="contact"
        title="Contact"
        description="Reach out directly or use the form below."
        isVisible={sectionVisibility.contact}
        onToggle={() => toggleSection('contact')}
      >
        <div className="row g-4">
          {contactItems.map((item) => (
            <div className="col-md-4" key={item.title}>
              <ContactCard {...item} />
            </div>
          ))}
        </div>
        <div className="form-wrapper">
          <ContactForm />
        </div>
      </SectionBlock>
    </div>
  )
}

export default Home
