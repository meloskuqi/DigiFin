import ModuleCard from './ModuleCard'
import { modules } from '../data/modules'

export default function ModulesSection() {
  return (
    <section className="section modules-section" id="modules">
      <div className="container">
        <div className="modules-header reveal">
          <div className="section-label">Trajnimet</div>
          <h2 className="section-title">Zgjidh modulin që dëshiron të ndjekësh</h2>
          <p className="section-subtitle">
            Secili modul përfshin video mësimore, materiale praktike dhe ushtrime për të
            konsoliduar njohuritë e fituara.
          </p>
        </div>
        <div className="modules-grid">
          {modules.map((m, i) => (
            <div key={m.id} className="reveal reveal-item" style={{ transitionDelay: `${i * 70}ms` }}>
              <ModuleCard module={m} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
