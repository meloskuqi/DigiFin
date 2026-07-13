import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Ballina', section: null },
  { label: 'Modulet', section: 'modules' },
  { label: 'Manuali', section: 'manual' },
  { label: 'Burime', section: 'resources' },
  { label: 'Rreth Platformës', section: 'about' },
]

const SECTION_IDS = ['modules', 'manual', 'resources', 'about']

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  // Shadow on scroll + scroll-spy for active nav highlighting
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      if (location.pathname !== '/') {
        setActiveSection(null)
        return
      }
      let current = null
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      setActiveSection(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  // Close the mobile menu when the route changes
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const handleNav = useCallback(
    (section) => {
      setOpen(false)
      if (location.pathname !== '/') {
        navigate('/', { state: section ? { scrollTo: section } : null })
        return
      }
      if (section) {
        const el = document.getElementById(section)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [location.pathname, navigate],
  )

  const isActive = (item) =>
    isHome && (item.section ? activeSection === item.section : activeSection === null)

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-inner">
          <button
            className="header-logo-btn"
            onClick={() => handleNav(null)}
            aria-label="Digital Democracy Initiative - Ballina"
          >
            <img src="/ddi-mark.svg" alt="" className="logo-dots" />
            <div className="logo-text">
              <span className="logo-name ddi-name">
                Digital Democracy
                <br />
                Initiative
              </span>
            </div>
          </button>

          <nav className="nav" aria-label="Navigimi kryesor">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                className={`nav-link ${isActive(item) ? 'active' : ''}`}
                onClick={() => handleNav(item.section)}
                aria-current={isActive(item) ? 'true' : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            className="hamburger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Mbyll menunë' : 'Hap menunë'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${open ? 'open' : ''}`} aria-hidden={!open}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            className={`mobile-nav-link ${isActive(item) ? 'active' : ''}`}
            onClick={() => handleNav(item.section)}
            tabIndex={open ? 0 : -1}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  )
}
