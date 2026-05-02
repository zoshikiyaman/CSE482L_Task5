function ContactCard({ title, description, href, buttonLabel, image, alt }) {
  return (
    <a href={href} className="contact-card-link">
      <div className="card h-100 contact-card">
        <img src={image} className="card-img-top contact-card-image" alt={alt} />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <span className="btn btn-primary">{buttonLabel}</span>
        </div>
      </div>
    </a>
  )
}

export default ContactCard
