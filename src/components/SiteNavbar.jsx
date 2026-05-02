const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function SiteNavbar({ theme, onToggleTheme, onNavigate }) {
  return (
    <nav className="navbar navbar-expand-lg portfolio-navbar">
      <div className="container-fluid">
        <button
          type="button"
          className="navbar-brand nav-button"
          onClick={() => onNavigate('home')}
        >
          Home
        </button>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#portfolioNavbar"
          aria-controls="portfolioNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="portfolioNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navItems.slice(1).map((item) => (
              <li className="nav-item" key={item.id}>
                <button
                  type="button"
                  className="nav-link nav-button"
                  onClick={() => onNavigate(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn theme-toggle"
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default SiteNavbar
