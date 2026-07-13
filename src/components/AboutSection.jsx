export default function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-inner">
          <div className="reveal">
            <div className="section-label">Rreth Nesh</div>
            <h2 className="section-title">Rreth DigiFin</h2>
            <p className="section-subtitle">
              DigiFin është një platformë mësimore e krijuar për të mbështetur gratë
              ndërmarrëse me njohuri praktike në edukimin financiar, planifikimin e
              biznesit dhe përdorimin e mjeteve digjitale.
            </p>
          </div>

          <div className="about-visual reveal" aria-label="Statistikat e platformës">
            <div className="about-visual-title">Platforma në numra</div>
            <div className="about-stat-grid">
              <div className="about-stat-card">
                <div className="about-stat-num">6</div>
                <div className="about-stat-lbl">Module Trajnimi</div>
              </div>
              <div className="about-stat-card">
                <div className="about-stat-num">100%</div>
                <div className="about-stat-lbl">Falas</div>
              </div>
              <div className="about-stat-card">
                <div className="about-stat-num">∞</div>
                <div className="about-stat-lbl">Akses 24/7</div>
              </div>
              <div className="about-stat-card">
                <div className="about-stat-num">SQ</div>
                <div className="about-stat-lbl">Gjuhë Shqipe</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
