import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Play,
  FileText,
  FileDown,
  Download,
  CheckCircle,
  Circle,
  Hourglass,
  BookOpen,
  Calculator,
  Tag,
  CreditCard,
  Globe,
} from 'lucide-react'
import { modules, availableModules } from '../data/modules'
import { useProgress } from '../context/ProgressContext'
import usePageTitle from '../hooks/usePageTitle'

const ICON_MAP = {
  BookOpen,
  Calculator,
  Tag,
  FileText,
  CreditCard,
  Globe,
}

function getEmbedUrl(url) {
  if (!url || url.startsWith('VIDEO_LINK')) return null
  const ytWatch = url.match(/youtube\.com\/watch\?v=([^&]+)/)
  const ytShort = url.match(/youtu\.be\/([^?]+)/)
  const ytEmbed = url.match(/youtube\.com\/embed\/([^?]+)/)
  const ytId = ytWatch?.[1] || ytShort?.[1] || ytEmbed?.[1]
  if (ytId) return `https://www.youtube.com/embed/${ytId}?rel=0`
  const vimeoId = url.match(/vimeo\.com\/(\d+)/)?.[1]
  if (vimeoId) return `https://player.vimeo.com/video/${vimeoId}`
  const driveId = url.match(/drive\.google\.com\/file\/d\/([^/?]+)/)?.[1]
  if (driveId) return `https://drive.google.com/file/d/${driveId}/preview`
  return null
}

function isPlaceholder(url) {
  return (
    !url ||
    url.startsWith('VIDEO_LINK') ||
    url.startsWith('PDF_LINK') ||
    url.startsWith('WORKSHEET_LINK')
  )
}

function VideoSection({ module }) {
  const embedUrl = getEmbedUrl(module.videoUrl)
  const placeholder = isPlaceholder(module.videoUrl)

  return (
    <div className="detail-card">
      <div className="detail-card-title">
        <Play size={16} />
        Video Mësimore
      </div>
      <div className="video-wrapper">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={`${module.title} - Video`}
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        ) : (
          <div className="video-placeholder-inner">
            <div className="video-play-circle">
              <Play size={26} style={{ marginLeft: 3 }} />
            </div>
            {placeholder ? (
              <p className="video-placeholder-text">
                Videoja do të shtohet së shpejti.
              </p>
            ) : (
              <a
                href={module.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <Play size={14} />
                Shiko Videon
              </a>
            )}
          </div>
        )}
      </div>
      {!embedUrl && !placeholder && (
        <div style={{ marginTop: 14 }}>
          <a
            href={module.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <Play size={14} />
            Hap Videon
          </a>
        </div>
      )}
    </div>
  )
}

function MaterialItem({ href, icon: Icon, label, sublabel, placeholder }) {
  if (placeholder) {
    return (
      <div className="material-item disabled">
        <Icon size={18} className="material-item-icon" />
        <span className="material-item-text">
          {label}
          <span className="material-item-sub">Disponibël së shpejti</span>
        </span>
        <Download size={14} style={{ color: 'var(--text-muted)' }} />
      </div>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      download
      className="material-item"
    >
      <Icon size={18} className="material-item-icon" />
      <span className="material-item-text">
        {label}
        {sublabel && <span className="material-item-sub">{sublabel}</span>}
      </span>
      <Download size={14} style={{ color: 'var(--text-muted)' }} />
    </a>
  )
}

export default function ModuleDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const module = modules.find((m) => m.slug === slug)
  const { isCompleted, toggle } = useProgress()

  usePageTitle(
    module
      ? module.comingSoon
        ? 'Së shpejti – DigiFin'
        : `${module.title} – DigiFin`
      : 'Moduli nuk u gjet – DigiFin',
  )

  useEffect(() => {
    const target = location.state?.scrollTo
    if (target) {
      window.history.replaceState({}, '')
      requestAnimationFrame(() => {
        const el = document.getElementById(target)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [slug, location.state])

  if (!module) {
    return (
      <div className="module-detail-page">
        <div className="container">
          <div className="not-found-page">
            <h2>Moduli nuk u gjet</h2>
            <p>Ky modul nuk ekziston ose adresa URL është e gabuar.</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Kthehu në Ballina
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (module.comingSoon) {
    return (
      <div className="module-detail-page">
        <div className="container">
          <div className="not-found-page">
            <div className="not-found-icon" aria-hidden="true">
              <Hourglass size={30} />
            </div>
            <h2>Ky modul publikohet së shpejti</h2>
            <p>
              Moduli {String(module.id).padStart(2, '0')} është në përgatitje. Kthehuni
              së shpejti për ta ndjekur.
            </p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Kthehu në Ballina
            </button>
          </div>
        </div>
      </div>
    )
  }

  const Icon = ICON_MAP[module.iconName] || BookOpen
  const done = isCompleted(module.id)
  const index = availableModules.findIndex((m) => m.id === module.id)
  const prevModule = index > 0 ? availableModules[index - 1] : null
  const nextModule =
    index < availableModules.length - 1 ? availableModules[index + 1] : null

  return (
    <div className="module-detail-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={16} />
          Kthehu te modulet
        </button>

        <div className="module-hero-card">
          <div className="module-hero-icon" aria-hidden="true">
            <Icon size={28} />
          </div>
          <div>
            <div className="module-hero-badges">
              <div className="module-hero-badge">
                Moduli {String(module.id).padStart(2, '0')}
              </div>
              {done && (
                <div className="module-hero-badge badge-done">
                  <CheckCircle size={11} />
                  E përfunduar
                </div>
              )}
            </div>
            <h1 className="module-hero-title">{module.title}</h1>
            <p className="module-hero-desc">{module.fullDescription}</p>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-main">
            <VideoSection module={module} />

            <div className="detail-card">
              <div className="detail-card-title">
                <CheckCircle size={16} />
                Çka do të mësoni
              </div>
              <ul className="outcomes-list">
                {module.outcomes.map((outcome, i) => (
                  <li key={i} className="outcome-item">
                    <div className="outcome-check" aria-hidden="true">
                      <CheckCircle size={11} />
                    </div>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="detail-sidebar">
            <div className="detail-card" id="materials">
              <div className="detail-card-title">
                <FileDown size={16} />
                Materiale &amp; Dokumente
              </div>
              <div className="materials-list">
                <MaterialItem
                  href={module.pdfUrl}
                  icon={FileText}
                  label="Shkarko Materialin PDF"
                  sublabel="Materiali kryesor i modulit"
                  placeholder={isPlaceholder(module.pdfUrl)}
                />
                <MaterialItem
                  href={module.worksheetUrl}
                  icon={FileDown}
                  label="Shkarko Ushtrimin / Fletën e Punës"
                  sublabel="Ushtrime praktike"
                  placeholder={isPlaceholder(module.worksheetUrl)}
                />
              </div>
            </div>

            <div className="detail-card progress-card">
              <div className="detail-card-title">
                <CheckCircle size={16} />
                Progresi juaj
              </div>
              <p className="progress-card-text">
                {done
                  ? 'E keni përfunduar këtë modul. Punë e shkëlqyer!'
                  : 'Kur të keni përfunduar videon dhe materialet, shënojeni modulin si të përfunduar.'}
              </p>
              <button
                className={`btn complete-btn ${done ? 'is-done' : 'btn-primary'}`}
                onClick={() => toggle(module.id)}
                aria-pressed={done}
              >
                {done ? (
                  <>
                    <CheckCircle size={16} />
                    E përfunduar
                  </>
                ) : (
                  <>
                    <Circle size={16} />
                    Shëno si të përfunduar
                  </>
                )}
              </button>
            </div>

            <div className="detail-card detail-info-card">
              <div className="detail-card-title">
                Informacion i Modulit
              </div>
              <div>
                <div className="info-row">
                  <span className="info-label">Moduli</span>
                  <span className="info-value">#{module.id}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Gjuha</span>
                  <span className="info-value">Shqip</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Niveli</span>
                  <span className="info-value">Fillestar</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Çmimi</span>
                  <span className="info-value free">Falas</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Akses</span>
                  <span className="info-value">24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav className="module-pager" aria-label="Navigimi mes moduleve">
          {prevModule ? (
            <button
              className="module-pager-link prev"
              onClick={() => navigate(`/modules/${prevModule.slug}`)}
            >
              <ArrowLeft size={16} />
              <span>
                <span className="module-pager-label">Moduli i mëparshëm</span>
                <span className="module-pager-title">{prevModule.title}</span>
              </span>
            </button>
          ) : (
            <span />
          )}
          {nextModule ? (
            <button
              className="module-pager-link next"
              onClick={() => navigate(`/modules/${nextModule.slug}`)}
            >
              <span>
                <span className="module-pager-label">Moduli tjetër</span>
                <span className="module-pager-title">{nextModule.title}</span>
              </span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </div>
  )
}
