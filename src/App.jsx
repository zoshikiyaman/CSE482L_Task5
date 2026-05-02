import { useEffect, useState } from 'react'
import SiteNavbar from './components/SiteNavbar'
import Home from './pages/Home'

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.body.setAttribute('data-theme', theme)
  }, [theme])

  function handleThemeToggle() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
  }

  function handleNavigate(sectionId) {
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <SiteNavbar
        theme={theme}
        onToggleTheme={handleThemeToggle}
        onNavigate={handleNavigate}
      />
      <main className="site-shell">
        <Home onNavigate={handleNavigate} />
      </main>
    </>
  )
}

export default App
