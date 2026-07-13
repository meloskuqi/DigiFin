import { ArrowRight, Download, Sparkles, CheckCircle } from 'lucide-react'
import { MANUAL_PDF_URL, availableModules } from '../data/modules'
import { useProgress } from '../context/ProgressContext'

export default function Hero() {
  const { percent, completedCount, totalCount, availableCount, isCompleted } = useProgress()

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const isManualReady = !MANUAL_PDF_URL.startsWith('PDF_LINK')
  const previewModules = availableModules.slice(0, 2)

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={12} />
              DIGIFIN
            </div>

            <h1 className="hero-title">
              Modulet e<br />
              <span className="hero-title-accent">Trajnimit</span>
            </h1>

            <p className="hero-desc">
              Zhvillo aftësitë e tua financiare dhe digjitale hap pas hapi. Zgjidh modulin
              që të intereson dhe mëso në ritmin tënd.
            </p>

            <div className="hero-actions">
              <button
                className="btn btn-primary"
                onClick={() => scrollTo('modules')}
              >
                Shiko Modulet
                <ArrowRight size={16} />
              </button>

              {isManualReady ? (
                <a
                  href={MANUAL_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Download size={16} />
                  Shkarko Manualin
                </a>
              ) : (
                <button
                  className="btn btn-outline"
                  onClick={() => scrollTo('manual')}
                >
                  <Download size={16} />
                  Shkarko Manualin
                </button>
              )}
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-card-group">
              <div className="hero-card hero-card-main">
                <div className="hero-stat">{totalCount}</div>
                <div className="hero-stat-label">Module Trajnimi</div>
                <div className="hero-progress">
                  <div className="progress-labels">
                    <span>Progresi juaj</span>
                    <span>
                      {completedCount}/{availableCount} · {percent}%
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${percent}%` }} />
                  </div>
                </div>
                <div className="hero-modules-preview">
                  {previewModules.map((m) => (
                    <div
                      key={m.id}
                      className={`hero-module-dot ${isCompleted(m.id) ? 'done' : ''}`}
                    >
                      {isCompleted(m.id) ? (
                        <CheckCircle size={11} className="hero-module-check" />
                      ) : (
                        <div className="hero-module-dot-mark" />
                      )}
                      {m.title}
                    </div>
                  ))}
                </div>
              </div>

              <div className="hero-card hero-card-float">
                <div className="hero-stat">100%</div>
                <div className="hero-stat-label">Falas</div>
              </div>

              <div className="hero-card hero-card-accent">
                <div className="hero-stat">∞</div>
                <div className="hero-stat-label">Akses 24/7</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
