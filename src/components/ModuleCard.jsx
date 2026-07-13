import { useNavigate } from 'react-router-dom'
import { ArrowRight, FileDown, CheckCircle, Hourglass, BookOpen, Calculator, Tag, FileText, CreditCard, Globe } from 'lucide-react'
import { useProgress } from '../context/ProgressContext'

const ICON_MAP = {
  BookOpen,
  Calculator,
  Tag,
  FileText,
  CreditCard,
  Globe,
}

export default function ModuleCard({ module }) {
  const navigate = useNavigate()
  const { isCompleted } = useProgress()
  const Icon = ICON_MAP[module.iconName] || BookOpen
  const done = isCompleted(module.id)

  if (module.comingSoon) {
    return (
      <article className="module-card coming-soon" aria-label={`Moduli ${module.id} — së shpejti`}>
        <div className="module-card-top">
          <div className="module-num">Moduli {String(module.id).padStart(2, '0')}</div>
        </div>

        <div className="module-icon" aria-hidden="true">
          <Hourglass size={22} />
        </div>

        <h3 className="module-title">Së Shpejti</h3>
        <p className="module-desc">
          Ky modul është në përgatitje dhe do të publikohet së shpejti në platformë.
        </p>

        <div className="module-actions">
          <span className="coming-soon-chip">
            <Hourglass size={12} />
            Në përgatitje
          </span>
        </div>
      </article>
    )
  }

  return (
    <article className={`module-card ${done ? 'completed' : ''}`}>
      <div className="module-card-top">
        <div className="module-num">Moduli {String(module.id).padStart(2, '0')}</div>
        {done && (
          <div className="module-completed-chip">
            <CheckCircle size={12} />
            E përfunduar
          </div>
        )}
      </div>

      <div className="module-icon" aria-hidden="true">
        <Icon size={22} />
      </div>

      <h3 className="module-title">{module.title}</h3>
      <p className="module-desc">{module.description}</p>

      <div className="module-actions">
        <button
          className="btn btn-primary btn-sm"
          onClick={() => navigate(`/modules/${module.slug}`)}
        >
          Shiko Modulin
          <ArrowRight size={14} />
        </button>
        <button
          className="btn-link"
          onClick={() => navigate(`/modules/${module.slug}`, { state: { scrollTo: 'materials' } })}
        >
          <FileDown size={14} />
          Materiale &amp; Dokumente
        </button>
      </div>
    </article>
  )
}
