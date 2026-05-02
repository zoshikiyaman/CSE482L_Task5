function Contact() {
  return (
    <div className="container">
      <div className="contact-text">
        <p>
          Feel free to contact me in the following platforms for academic,
          professional, or collaborative purposes:
        </p>
      </div>

      <div className="container mt-5">
        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <a
              href="https://wa.me/8801713494474"
              className="contact-card-link"
            >
              <div className="card h-100 contact-card">
              <img
                src="/images/whatsapp.png"
                className="card-img-top contact-card-image"
                alt="WhatsApp"
              />
              <div className="card-body">
                <h5 className="card-title">WhatsApp</h5>
                <p className="card-text">
                  Message me for quick questions or collaborations.
                </p>
                <span className="btn btn-primary">
                  Chat on WhatsApp
                </span>
              </div>
            </div>
            </a>
          </div>
          <div className="col-md-4">
            <a
              href="mailto:yoshiki.zaman@northsouth.edu"
              className="contact-card-link"
            >
              <div className="card h-100 contact-card">
              <img
                src="/images/gmail.png"
                className="card-img-top contact-card-image"
                alt="Gmail"
              />
              <div className="card-body">
                <h5 className="card-title">Email</h5>
                <p className="card-text">
                  For formal messages, questions, or resumes.
                  yoshikizbd15@gmail.com
                </p>
                <span className="btn btn-primary">
                  Send Email
                </span>
              </div>
            </div>
            </a>
          </div>
          <div className="col-md-4">
            <a
              href="https://github.com/zoshikiyaman"
              className="contact-card-link"
            >
              <div className="card h-100 contact-card">
              <img
                src="/images/github.png"
                className="card-img-top contact-card-image"
                alt="GitHub"
              />
              <div className="card-body">
                <h5 className="card-title">GitHub</h5>
                <p className="card-text">
                  See my projects, contributions, and code samples.
                </p>
                <span className="btn btn-primary">
                  View GitHub
                </span>
              </div>
            </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
