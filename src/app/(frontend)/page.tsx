import React from 'react'
import './styles.css'

//Startsidan för Quotient
export default function HomePage() {
  return (
    <main className="landing">
      {/*Navigation*/}
      <nav className="navigation">
        <a href="/" className="logo">
          <span className="logo-icon">Q</span>
          quotient<span className="logo-dot">.</span>
        </a>

        <div className="nav-links">
          <a href="#features">Funktioner</a>
          <a href="#how-it-works">Så fungerar det</a>
          <a href="/admin" className="nav-button">
            Öppna appen <span>↗</span>
          </a>
        </div>
      </nav>

      {/*Huvudsektion*/}
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            SMARTARE FÖRETAGANDE MED AI
          </div>

          <h1>
            Från offert till faktura.
            <br />
            <span className="gradient-text">På ett smartare sätt.</span>
          </h1>

          <p className="hero-description">
            Slipp onödig administration. Skapa professionella offerter och fakturor med hjälp av AI,
            och lägg mer tid på det som verkligen driver ditt företag framåt.
          </p>

          <div className="hero-actions">
            <a href="/admin/collections/quotes" className="primary-button">
              Skapa din första offert <span>→</span>
            </a>

            <a href="#how-it-works" className="secondary-button">
              Se hur det fungerar <span>↓</span>
            </a>
          </div>

          <div className="hero-meta">
            <span className="meta-dot"></span>
            Drivs av Gemini AI
            <span className="meta-divider"></span>
            Byggt för små och växande företag
          </div>
        </div>

        {/*Förhandsvisning av tjänsten*/}
        <div className="preview">
          <div className="preview-top">
            <div className="window-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span>QUOTIENT / WORKSPACE</span>
            <span className="preview-top-icon">✦</span>
          </div>

          <div className="preview-body">
            <div className="preview-heading">
              <div>
                <span className="small-label">ÖVERSIKT</span>
                <h3>Dina dokument</h3>
                <p>Från idé till betald faktura.</p>
              </div>
              <div className="demo-tag">DEMO</div>
            </div>

            <div className="document-card">
              <div className="document-top">
                <span className="document-icon">↗</span>
                <span className="document-status">Godkänd</span>
              </div>
              <span className="small-label">OFFERT</span>
              <h4>Företagswebbplats</h4>
              <p>Acme AB</p>

              <div className="document-divider"></div>

              <div className="document-bottom">
                <div>
                  <span className="small-label">BELOPP EXKL. MOMS</span>
                  <strong>15 000 kr</strong>
                </div>
                <span className="document-arrow">→</span>
              </div>
            </div>

            <div className="conversion-label">
              <span className="conversion-symbol">✦</span>
              Skapa faktura med AI
              <span>↓</span>
            </div>

            <div className="document-card invoice-card">
              <div className="document-top">
                <span className="document-icon invoice-icon">▤</span>
                <span className="invoice-status">Faktura skapad</span>
              </div>

              <span className="small-label">FAKTURA</span>
              <h4>DEMO-2026-0002</h4>
              <p>Acme AB</p>

              <div className="document-divider"></div>

              <div className="invoice-row">
                <span>Belopp exkl. moms</span>
                <span>15 000 kr</span>
              </div>
              <div className="invoice-row">
                <span>Moms 25 %</span>
                <span>3 750 kr</span>
              </div>
              <div className="invoice-total">
                <strong>Totalt</strong>
                <strong>18 750 kr</strong>
              </div>
            </div>

            <div className="preview-footnote">
              <span>✦</span> Ett smartare arbetsflöde, från början till slut.
            </div>
          </div>
        </div>
      </section>

      {/*Funktioner*/}
      <section className="features" id="features">
        <div className="section-heading">
          <span className="section-label">VAD DU KAN GÖRA</span>
          <h2>Mindre administration. Mer möjligheter.</h2>
          <p>Smarta verktyg för det dagliga arbetet, samlade på ett ställe.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">✦</div>
            <h3>AI-genererade offerter</h3>
            <p>
              Välj kund och tjänst. Låt AI skriva ett professionellt offertförslag som du enkelt kan
              granska och godkänna.
            </p>
            <a href="/admin/collections/quotes">
              Hantera offerter <span>→</span>
            </a>
          </article>

          <article className="feature-card">
            <div className="feature-icon">▤</div>
            <h3>Smidig fakturering</h3>
            <p>
              Omvandla godkända offerter till fakturor med AI-genererade beskrivningar,
              momsberäkning och fakturanummer.
            </p>
            <a href="/admin/collections/invoices">
              Hantera fakturor <span>→</span>
            </a>
          </article>

          <article className="feature-card">
            <div className="feature-icon">↗</div>
            <h3>Utskrift och PDF</h3>
            <p>
              Presentera professionella fakturor med alla viktiga uppgifter och spara dem som PDF
              direkt i webbläsaren.
            </p>
            <a href="/admin/collections/invoices">
              Visa fakturor <span>→</span>
            </a>
          </article>
        </div>
      </section>

      {/*Arbetsflöde*/}
      <section className="workflow" id="how-it-works">
        <div className="workflow-heading">
          <span className="section-label">EN ENKLARE PROCESS</span>
          <h2>Tre steg. Ett smartare arbetsflöde.</h2>
          <p>Från kundförfrågan till färdig faktura.</p>
        </div>

        <div className="steps">
          <div className="step">
            <span className="step-number">01</span>
            <h3>Välj kund och tjänst</h3>
            <p>Utgå från uppgifterna som redan finns registrerade i systemet.</p>
          </div>

          <div className="step">
            <span className="step-number">02</span>
            <h3>Generera och godkänn</h3>
            <p>Gemini hjälper dig skriva offerten. Du granskar och godkänner resultatet.</p>
          </div>

          <div className="step">
            <span className="step-number">03</span>
            <h3>Skapa fakturan</h3>
            <p>Generera fakturan, kontrollera beloppen och spara dokumentet som PDF.</p>
          </div>
        </div>
      </section>

      {/*Avslutande sektion*/}
      <section className="cta-section">
        <div className="cta-box">
          <span className="section-label">REDO ATT BÖRJA?</span>
          <h2>Låt AI ta hand om det repetitiva.</h2>
          <p>Upptäck ett enklare sätt att arbeta med offerter och fakturering.</p>
          <a href="/admin" className="primary-button">
            Utforska Quotient <span>→</span>
          </a>
        </div>
      </section>

      {/*Sidfot*/}
      <footer className="landing-footer">
        <a href="/" className="logo">
          <span className="logo-icon">Q</span>
          quotient<span className="logo-dot">.</span>
        </a>

        <p>AI-powered quotes & invoicing.</p>

        <span>© 2026 Quotient · Demo</span>
      </footer>
    </main>
  )
}
