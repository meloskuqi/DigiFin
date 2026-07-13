import { useState } from 'react'
import { FileSpreadsheet, Briefcase, Globe, ChevronDown, ExternalLink } from 'lucide-react'

const RESOURCES = [
  {
    Icon: FileSpreadsheet,
    title: 'Shabllone për Buxhetim',
    desc: 'Modele praktike për planifikimin dhe përcjelljen e financave tuaja personale dhe të biznesit.',
    links: [
      {
        label: 'Shabllone buxheti — Google Sheets',
        note: 'Galeria e shablloneve: buxhet mujor dhe vjetor, falas me llogari Google',
        href: 'https://docs.google.com/spreadsheets/u/0/?ftv=1',
      },
      {
        label: 'Shabllone buxheti — Microsoft',
        note: 'Modele profesionale për Excel, për shtëpi dhe biznes',
        href: 'https://create.microsoft.com/en-us/templates/budgets',
      },
      {
        label: 'Wave — Kontabilitet falas',
        note: 'Faturim dhe përcjellje e shpenzimeve për biznese të vogla',
        href: 'https://www.waveapps.com/',
      },
    ],
  },
  {
    Icon: Briefcase,
    title: 'Shabllone për Planifikim Biznesi',
    desc: 'Dokumente të thjeshta për organizimin e idesë dhe hapave praktikë të biznesit tuaj.',
    links: [
      {
        label: 'Business Model Canvas',
        note: 'Modeli më i njohur për të skicuar biznesin tuaj në një faqe',
        href: 'https://www.strategyzer.com/library/the-business-model-canvas',
      },
      {
        label: 'Shabllone plani biznesi — Canva',
        note: 'Modele vizuale që plotësohen lehtë, falas',
        href: 'https://www.canva.com/templates/s/business-plan/',
      },
      {
        label: 'Udhëzues për plan biznesi — SCORE',
        note: 'Shabllone dhe pasqyra financiare hap pas hapi',
        href: 'https://www.score.org/resource/business-planning-financial-statements-template-gallery',
      },
    ],
  },
  {
    Icon: Globe,
    title: 'Mjete të Dobishme Online',
    desc: "Platforma dhe vegla digjitale që mund t'ju ndihmojnë në menaxhimin e biznesit çdo ditë.",
    links: [
      {
        label: 'Canva',
        note: 'Dizajn grafik falas: logo, postime për rrjete sociale, materiale marketingu',
        href: 'https://www.canva.com/',
      },
      {
        label: 'Meta Business Suite',
        note: 'Menaxhoni faqet e biznesit në Facebook dhe Instagram nga një vend',
        href: 'https://business.facebook.com/',
      },
      {
        label: 'Trello',
        note: 'Organizim i detyrave dhe projekteve të biznesit, falas',
        href: 'https://trello.com/',
      },
      {
        label: 'Mailchimp',
        note: 'Email marketing për të mbajtur kontakt me klientët tuaj',
        href: 'https://mailchimp.com/',
      },
    ],
  },
]

function ResourceCard({ resource, index }) {
  const [open, setOpen] = useState(false)
  const { Icon, title, desc, links } = resource
  const panelId = `resource-panel-${index}`

  return (
    <div className={`resource-card ${open ? 'open' : ''}`}>
      <div className="resource-icon" aria-hidden="true">
        <Icon size={24} />
      </div>
      <h3 className="resource-title">{title}</h3>
      <p className="resource-desc">{desc}</p>

      <button
        className="btn btn-outline btn-sm resource-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
      >
        {open ? 'Mbyll' : 'Shiko më shumë'}
        <ChevronDown size={14} className="resource-chevron" />
      </button>

      <div id={panelId} className="resource-links" hidden={!open}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="resource-link"
          >
            <span className="resource-link-text">
              {link.label}
              <span className="resource-link-note">{link.note}</span>
            </span>
            <ExternalLink size={14} className="resource-link-icon" />
          </a>
        ))}
      </div>
    </div>
  )
}

export default function ResourcesSection() {
  return (
    <section className="section resources-section" id="resources">
      <div className="container">
        <div className="reveal">
          <div className="section-label">Burime</div>
          <h2 className="section-title">Burime të Dobishme</h2>
          <p className="section-subtitle">
            Materiale shtesë dhe vegla praktike për të mbështetur mësimin dhe zbatimin e
            njohurive tuaja.
          </p>
        </div>

        <div className="resources-grid">
          {RESOURCES.map((r, i) => (
            <div key={r.title} className="reveal reveal-item" style={{ transitionDelay: `${i * 70}ms` }}>
              <ResourceCard resource={r} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
