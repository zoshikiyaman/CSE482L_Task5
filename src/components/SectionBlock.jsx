function SectionBlock({
  id,
  title,
  description,
  isVisible,
  onToggle,
  children,
}) {
  return (
    <section id={id} className="portfolio-section container">
      <div className="section-header">
        <div>
          <h2 className="section-title">{title}</h2>
          {description ? <p className="section-description">{description}</p> : null}
        </div>
        <button type="button" className="btn btn-outline-light" onClick={onToggle}>
          {isVisible ? `Hide ${title}` : `Show ${title}`}
        </button>
      </div>
      {isVisible ? <div className="section-content">{children}</div> : null}
    </section>
  )
}

export default SectionBlock
