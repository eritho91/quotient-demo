import React from 'react'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@/payload.config'
import '../../../styles.css'

//Skapar en ny offert i Payload
async function createQuote(formData: FormData) {
  'use server'

  //Kontrollerar att användaren är inloggad
  const payload = await getPayload({ config })
  const { user } = await payload.auth({
    headers: await headers(),
  })

  if (!user) {
    redirect('/admin/login')
  }

  //Hämtar formulärets uppgifter
  const title = String(formData.get('title') || '').trim()
  const customerId = Number(formData.get('customer'))
  const serviceId = Number(formData.get('service'))

  //Kontrollerar att uppgifterna är giltiga
  if (
    !title ||
    !Number.isSafeInteger(customerId) ||
    customerId <= 0 ||
    !Number.isSafeInteger(serviceId) ||
    serviceId <= 0
  ) {
    throw new Error('Ogiltiga offertuppgifter')
  }

  //Kontrollerar att kunden finns
  await payload.findByID({
    collection: 'customers',
    id: customerId,
    user,
    overrideAccess: false,
  })

  //Hämtar tjänstens pris
  const service = await payload.findByID({
    collection: 'services',
    id: serviceId,
    user,
    overrideAccess: false,
  })

  if (!Number.isSafeInteger(service.priceOre) || service.priceOre < 0) {
    throw new Error('Ogiltigt tjänstepris')
  }

  //Sparar offerten som utkast
  const quote = await payload.create({
    collection: 'quotes',
    user,
    overrideAccess: false,
    data: {
      title,
      customer: customerId,
      service: serviceId,
      priceOre: service.priceOre,
      status: 'draft',
    },
  })

  //Öppnar den nya offerten
  redirect(`/admin/collections/quotes/${quote.id}`)
}

//Formulär för nya offerter
export default async function NewQuotePage() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({
    headers: await headers(),
  })

  if (!user) {
    redirect('/admin/login')
  }

  //Hämtar kunder och tjänster från Payload
  const [customers, services] = await Promise.all([
    payload.find({
      collection: 'customers',
      user,
      overrideAccess: false,
      limit: 100,
      sort: 'companyName',
    }),
    payload.find({
      collection: 'services',
      user,
      overrideAccess: false,
      limit: 100,
      sort: 'name',
    }),
  ])

  //Gemensam stil för formulärfält
  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '15px',
    border: '1px solid #dce2ed',
    borderRadius: '10px',
    fontSize: '15px',
    backgroundColor: 'white',
    color: '#15233b',
    marginTop: '8px',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontWeight: 700,
    fontSize: '14px',
    marginBottom: '25px',
  }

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
          <a href="/admin" className="nav-button">
            Administration ↗
          </a>
        </div>
      </nav>

      {/*Offertformulär*/}
      <section className="features" style={{ minHeight: '85vh' }}>
        <div className="section-heading">
          <span className="section-label">NY OFFERT</span>

          <h1 style={{ fontSize: '42px', margin: '20px 0' }}>Skapa en offert.</h1>

          <p>Välj kund och tjänst för att skapa ett nytt offertutkast.</p>
        </div>

        <div
          className="feature-card"
          style={{
            maxWidth: '620px',
            margin: '0 auto',
            padding: '40px',
          }}
        >
          <form action={createQuote}>
            {/*Offertens titel*/}
            <label style={labelStyle}>
              Offertens titel
              <input
                name="title"
                type="text"
                placeholder="Ex. Ny webbplats åt Acme AB"
                style={inputStyle}
                required
              />
            </label>

            {/*Välj kund*/}
            <label style={labelStyle}>
              Kund
              <select name="customer" style={inputStyle} defaultValue="" required>
                <option value="" disabled>
                  Välj kund
                </option>

                {customers.docs.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.companyName}
                  </option>
                ))}
              </select>
            </label>

            {/*Välj tjänst*/}
            <label style={labelStyle}>
              Tjänst
              <select name="service" style={inputStyle} defaultValue="" required>
                <option value="" disabled>
                  Välj tjänst
                </option>

                {services.docs.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </select>
            </label>

            {/*Sparar offerten*/}
            <button
              type="submit"
              className="primary-button"
              style={{
                width: '100%',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Skapa offert →
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
