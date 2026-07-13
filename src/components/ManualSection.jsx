import { Download, BookMarked } from 'lucide-react'
import { MANUAL_PDF_URL } from '../data/modules'

export default function ManualSection() {
  const isReady = !MANUAL_PDF_URL.startsWith('PDF_LINK')

  return (
    <section className="section-sm manual-section" id="manual">
      <div className="container">
        <div className="manual-inner reveal">
          <div>
            <div className="manual-label">
              <BookMarked size={11} style={{ display: 'inline', marginRight: 6 }} />
              Manual
            </div>
            <h2 className="manual-title">Manuali i Projektit</h2>
            <p className="manual-desc">
              Shkarko manualin e plotë me udhëzime praktike për edukimin financiar dhe
              përdorimin e mjeteve digjitale. Dokumenti përfshin të gjitha modulet e
              platformës dhe ushtrime shtesë.
            </p>
          </div>

          {isReady ? (
            <a
              href={MANUAL_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn manual-btn"
            >
              <Download size={18} />
              Shkarko Manualin (PDF)
            </a>
          ) : (
            <div className="manual-pending">
              <button className="btn manual-btn" disabled>
                <Download size={18} />
                Shkarko Manualin (PDF)
              </button>
              <span className="manual-pending-note">Disponibël së shpejti</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
