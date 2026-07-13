import { useNavigate, useLocation } from 'react-router-dom'
import { SUPPORTERS, IMPLEMENTERS } from '../data/partners'

const NAV_ITEMS = [
  { label: 'Ballina', section: null },
  { label: 'Modulet', section: 'modules' },
  { label: 'Manuali', section: 'manual' },
  { label: 'Burime', section: 'resources' },
  { label: 'Rreth Platformës', section: 'about' },
]

export default function Footer() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNav = (section) => {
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
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-logo-mark" aria-hidden="true">DF</div>
            <div className="footer-logo-name">DigiFin</div>
            <div className="footer-logo-sub">Platformë për Edukim Financiar dhe Digjital</div>
            <div className="footer-tagline">
              Një iniciativë edukative në mbështetje të grave ndërmarrëse.
            </div>
          </div>

          <div>
            <div className="footer-link-heading">Navigim</div>
            <div className="footer-links">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  className="footer-link"
                  onClick={() => handleNav(item.section)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {(SUPPORTERS.length > 0 || IMPLEMENTERS.length > 0) && (
          <div className="footer-partners">
            {SUPPORTERS.length > 0 && (
              <div className="footer-partner-group">
                <div className="footer-partner-heading">Ky projekt mbështetet nga:</div>
                <div className="footer-partner-logos">
                  {SUPPORTERS.map((p) => (
                    <div key={p.src} className="footer-partner-logo-chip">
                      <img src={p.src} alt={p.name} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            )}
            {IMPLEMENTERS.length > 0 && (
              <div className="footer-partner-group">
                <div className="footer-partner-heading">Implementohet nga:</div>
                <div className="footer-partner-logos">
                  {IMPLEMENTERS.map((p) => (
                    <div key={p.src} className="footer-partner-logo-chip">
                      <img src={p.src} alt={p.name} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} DigiFin. Të gjitha të drejtat e rezervuara.</span>
          <span>Platformë Edukative</span>
        </div>
      </div>
    </footer>
  )
}
