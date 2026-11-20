import { headers } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@/payload.config'
import GenerateQuoteDashboardButton from '@/components/GenerateQuoteDashboardButton'
import ApproveQuoteDashboardButton from '@/components/ApproveQuoteDashboardButton'
import CreateInvoiceDashboardButton from '@/components/CreateInvoiceDashboardButton'
import '../../../styles.css'

//Formaterar öre till svenska kronor
function formatPrice(ore: number) {
  return new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: 'SEK',
  }).format(ore / 100)
}

//Visar en offert i Quotient
export default async function QuotePage({ params }: { params: Promise<{ id: string }> }) {
  //Hämtar offertens ID
  const { id } = await params
  const quoteId = Number(id)

  if (!Number.isSafeInteger(quoteId) || quoteId <= 0) {
    notFound()
  }

  //Kontrollerar inloggning
  const payload = await getPayload({ config })
  const { user } = await payload.auth({
    headers: await headers(),
  })

  if (!user) {
    redirect('/admin/login')
  }

  //Hämtar offerten
  const quote = await payload.findByID({
    collection: 'quotes',
    id: quoteId,
    user,
    overrideAccess: false,
    depth: 1,
  })

  //Kontrollerar om en faktura redan finns
  const existingInvoices =
    quote.status === 'approved'
      ? await payload.find({
          collection: 'invoices',
          where: {
            quote: {
              equals: quoteId,
            },
          },
          user,
          overrideAccess: false,
          limit: 1,
          depth: 0,
        })
      : null

  const existingInvoice = existingInvoices?.docs[0]

  return (
    <main className="landing">
      {/*Navigation*/}
      <nav className="navigation">
        <a href="/" className="logo">
          <span className="logo-icon">Q</span>
          quotient<span className="logo-dot">.</span>
        </a>

        <div className="nav-links">
          <a href="/dashboard">Dashboard</a>
        </div>
      </nav>

      {/*Offertens innehåll*/}
      <section className="features" style={{ minHeight: '85vh' }}>
        <div className="section-heading">
          <span className="section-label">OFFERT</span>

          <h1 style={{ fontSize: '38px', margin: '20px 0' }}>{quote.title}</h1>

          <p>Status: {quote.status === 'approved' ? 'Godkänd' : 'Utkast'}</p>
        </div>

        <div className="feature-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/*Offertuppgifter*/}
          <h3>Offertuppgifter</h3>

          <p>
            <strong>Pris:</strong> {formatPrice(quote.priceOre)}
          </p>

          <hr style={{ border: '1px solid #edf0f6' }} />

          {/*AI-genererad offerttext*/}
          <h3>Offerttext</h3>

          <div
            style={{
              whiteSpace: 'pre-wrap',
              lineHeight: '1.8',
              marginBottom: '30px',
            }}
          >
            {quote.quoteText || 'Ingen offerttext har genererats ännu.'}
          </div>

          {/*Genererar offert med AI*/}
          {quote.status === 'draft' && <GenerateQuoteDashboardButton quoteId={quoteId} />}

          {/*Godkänner offerten*/}
          {quote.status === 'draft' && quote.quoteText?.trim() && (
            <div style={{ marginTop: '15px' }}>
              <ApproveQuoteDashboardButton quoteId={quoteId} />
            </div>
          )}

          {/*Skapar faktura från godkänd offert*/}
          {quote.status === 'approved' && !existingInvoice && (
            <CreateInvoiceDashboardButton quoteId={quoteId} />
          )}

          {/*Visar fakturan om den redan finns*/}
          {existingInvoice && (
            <a href={`/invoices/${existingInvoice.id}`} className="primary-button">
              Visa faktura →
            </a>
          )}
        </div>
      </section>
    </main>
  )
}
