import React from 'react'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@/payload.config'
import '../styles.css'

//Formaterar belopp från öre till kronor
function formatPrice(ore: number) {
  return new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: 'SEK',
  }).format(ore / 100)
}

//Dashboard med information från Payload
export default async function DashboardPage() {
  //Hämtar Payload och kontrollerar inloggning
  const payload = await getPayload({ config })
  const { user } = await payload.auth({
    headers: await headers(),
  })

  //Kräver inloggning
  if (!user) {
    redirect('/admin/login')
  }

  //Hämtar statistik och de senaste dokumenten
  const [customers, services, quotes, invoices, latestQuotes, latestInvoices] = await Promise.all([
    payload.count({
      collection: 'customers',
      user,
      overrideAccess: false,
    }),
    payload.count({
      collection: 'services',
      user,
      overrideAccess: false,
    }),
    payload.count({
      collection: 'quotes',
      user,
      overrideAccess: false,
    }),
    payload.count({
      collection: 'invoices',
      user,
      overrideAccess: false,
    }),
    payload.find({
      collection: 'quotes',
      user,
      overrideAccess: false,
      sort: '-createdAt',
      limit: 3,
      depth: 0,
    }),
    payload.find({
      collection: 'invoices',
      user,
      overrideAccess: false,
      sort: '-createdAt',
      limit: 3,
      depth: 0,
    }),
  ])

  //Statistik från databasen
  const statistics = [
    { title: 'Kunder', count: customers.totalDocs },
    { title: 'Tjänster', count: services.totalDocs },
    { title: 'Offerter', count: quotes.totalDocs },
    { title: 'Fakturor', count: invoices.totalDocs },
  ]

  return (
    <main className="landing">
      {/*Navigation*/}
      <nav className="navigation">
        <a href="/" className="logo">
          <span className="logo-icon">Q</span>
          quotient<span className="logo-dot">.</span>
        </a>

        <div className="nav-links">
          <a href="/">Startsida</a>
          <a href="/admin" className="nav-button">
            Administration ↗
          </a>
        </div>
      </nav>

      {/*Dashboard*/}
      <section className="features" style={{ minHeight: '85vh' }}>
        <div className="section-heading">
          <span className="section-label">WORKSPACE</span>
          <h1 style={{ fontSize: '42px', margin: '20px 0' }}>Välkommen till Quotient.</h1>
          <p>Hantera dina kunder, tjänster, offerter och fakturor från ett och samma ställe.</p>
        </div>

        {/*Statistik*/}
        <div
          style={{
            maxWidth: '1170px',
            margin: '0 auto 50px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
          }}
        >
          {statistics.map((item) => (
            <div
              key={item.title}
              className="feature-card"
              style={{ textAlign: 'center', padding: '25px' }}
            >
              <p style={{ minHeight: 0, marginBottom: '10px' }}>{item.title}</p>
              <h2 style={{ fontSize: '36px', margin: 0 }}>{item.count}</h2>
            </div>
          ))}
        </div>

        {/*Snabblänkar*/}
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">♙</div>
            <h3>Kunder</h3>
            <p>Hantera företagskunder och kontaktuppgifter.</p>
            <a href="/admin/collections/customers">Visa kunder →</a>
          </article>

          <article className="feature-card">
            <div className="feature-icon">▦</div>
            <h3>Tjänster</h3>
            <p>Administrera tjänster, priser och beskrivningar.</p>
            <a href="/admin/collections/services">Visa tjänster →</a>
          </article>

          <article className="feature-card">
            <div className="feature-icon">✦</div>
            <h3>Offerter</h3>
            <p>Skapa och hantera offerter med Gemini AI.</p>
            <a href="/admin/collections/quotes">Hantera offerter →</a>
          </article>

          <article className="feature-card">
            <div className="feature-icon">▤</div>
            <h3>Fakturor</h3>
            <p>Hantera fakturor och skapa PDF.</p>
            <a href="/admin/collections/invoices">Hantera fakturor →</a>
          </article>
        </div>

        {/*Senaste offerter och fakturor*/}
        <div style={{ maxWidth: '1170px', margin: '70px auto 0' }}>
          <h2 style={{ fontSize: '27px', marginBottom: '25px' }}>Senaste dokumenten</h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 1fr))',
              gap: '25px',
            }}
          >
            {/*Senaste offerterna*/}
            <div className="feature-card">
              <h3>Senaste offerter</h3>

              {latestQuotes.docs.length === 0 && <p>Inga offerter finns ännu.</p>}

              {latestQuotes.docs.map((quote) => (
                <a
                  key={quote.id}
                  href={`/admin/collections/quotes/${quote.id}`}
                  style={{
                    display: 'block',
                    padding: '16px 0',
                    borderBottom: '1px solid #edf0f6',
                  }}
                >
                  <strong>{quote.title}</strong>

                  <span
                    style={{
                      display: 'block',
                      marginTop: '7px',
                      color: '#8793a8',
                      fontSize: '13px',
                    }}
                  >
                    {formatPrice(quote.priceOre)} ·{' '}
                    {quote.status === 'approved' ? 'Godkänd' : 'Utkast'}
                  </span>
                </a>
              ))}
            </div>

            {/*Senaste fakturorna*/}
            <div className="feature-card">
              <h3>Senaste fakturor</h3>

              {latestInvoices.docs.length === 0 && <p>Inga fakturor finns ännu.</p>}

              {latestInvoices.docs.map((invoice) => (
                <a
                  key={invoice.id}
                  href={`/invoices/${invoice.id}`}
                  style={{
                    display: 'block',
                    padding: '16px 0',
                    borderBottom: '1px solid #edf0f6',
                  }}
                >
                  <strong>{invoice.title}</strong>

                  <span
                    style={{
                      display: 'block',
                      marginTop: '7px',
                      color: '#8793a8',
                      fontSize: '13px',
                    }}
                  >
                    {formatPrice(invoice.totalOre ?? invoice.amountOre)} ·{' '}
                    {invoice.status === 'approved' ? 'Godkänd' : 'Utkast'}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
