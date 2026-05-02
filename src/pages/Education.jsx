function Education() {
  return (
    <div className="container">
      <div className="education-title">
        <h1>
          <u>Education</u>
        </h1>
      </div>

      <div className="container my-4">
        <div className="row g-3">
          <div className="col-md-6">
            <div className="card">
              <img src="/images/sjws.png" className="card-img-top" alt="School" />
              <div className="card-body">
                <h5 className="card-title">Sir John Wilson School</h5>
                <p className="card-text">
                  Play Group - A level. O level - 2020. A level - 2022.
                </p>
                <a href="#" className="btn btn-primary">
                  Learn more
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card">
              <img
                src="/images/nsu.jpg"
                className="card-img-top"
                alt="University"
              />
              <div className="card-body">
                <h5 className="card-title">North South University</h5>
                <p className="card-text">CSE: 2023 to Present.</p>
                <a href="#" className="btn btn-primary">
                  Learn more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Education
