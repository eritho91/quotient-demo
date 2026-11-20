'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

//Definierar uppgifterna som fakturasidan behöver
type InvoiceDetails = {
  invoice: {
    title: string
    invoiceNumber?: string
    invoiceDate?: string
    dueDate?: string
    amountOre: number
    vatOre?: number
    totalOre?: number
    invoiceText?: string
    status: string
  }
  customer: {
    companyName: string
    orgNumber?: string
    billingAddress?: string
    postalCode?: string
    city?: string
  }
  company: {
    companyName: string
    orgNumber: string
    vatNumber?: string
    email: string
    address: string
    postalCode: string
    city: string
    bankgiro?: string
  }
}

//Formaterar öre till svenska kronor
function formatPrice(ore: number) {
  return new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: 'SEK',
  }).format(ore / 100)
}

//Formaterar datum
function formatDate(date?: string) {
  return date ? new Date(date).toLocaleDateString('sv-SE') : '-'
}

export default function InvoicePage() {
  //Hämtar fakturans ID från URL:en
  const { id } = useParams<{ id: string }>()

  const [details, setDetails] = useState<InvoiceDetails | null>(null)
  const [error, setError] = useState('')

  //Hämtar fakturauppgifterna från Payload
  useEffect(() => {
    async function loadInvoice() {
      try {
        const response = await fetch(`/api/invoices/${id}/details`, {
          credentials: 'same-origin',
        })

        if (!response.ok) {
          throw new Error('Kunde inte hämta fakturan')
        }

        const data = await response.json()
        setDetails(data)
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Ett fel uppstod')
      }
    }

    loadInvoice()
  }, [id])

  if (error) return <p>{error}</p>
  if (!details) return <p>Laddar faktura...</p>

  const { invoice, customer, company } = details

  return (
    <main
      style={{
        maxWidth: '800px',
        margin: '40px auto',
        padding: '40px',
        backgroundColor: 'white',
        color: '#222',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/*Döljer utskriftsknappen vid utskrift*/}
      {/*Anpassar fakturan för utskrift*/}
      <style>{`
  @media print {
    .no-print {
      display: none;
    }

    main {
      margin: 0 !important;
      padding: 0 !important;
      max-width: none !important;
    }
  }

  @page {
    size: A4;
    margin: 20mm;
  }
`}</style>
      <button
        className="no-print"
        onClick={() => window.print()}
        style={{
          backgroundColor: '#222',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          padding: '12px 20px',
          cursor: 'pointer',
          marginBottom: '30px',
        }}
      >
        Skriv ut / Spara som PDF
      </button>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '60px',
        }}
      >
        <h1>Quotient</h1>

        <div style={{ textAlign: 'right' }}>
          <h2>FAKTURA</h2>
          <p>Fakturanummer: {invoice.invoiceNumber || 'Ej tilldelat'}</p>
        </div>
      </header>

      <section style={{ display: 'flex', justifyContent: 'space-between', gap: '30px' }}>
        <div>
          <h3>Från</h3>
          <p>{company.companyName}</p>
          <p>{company.address}</p>
          <p>
            {company.postalCode} {company.city}
          </p>
          <p>Org.nr: {company.orgNumber}</p>
          <p>Momsnr: {company.vatNumber || '-'}</p>
          <p>{company.email}</p>
        </div>

        <div>
          <h3>Till</h3>
          <p>{customer.companyName}</p>
          <p>{customer.billingAddress}</p>
          <p>
            {customer.postalCode} {customer.city}
          </p>
          <p>Org.nr: {customer.orgNumber}</p>
        </div>
      </section>

      <section style={{ marginTop: '40px' }}>
        <p>Fakturadatum: {formatDate(invoice.invoiceDate)}</p>
        <p>Förfallodatum: {formatDate(invoice.dueDate)}</p>
        <p className="no-print">Status: {invoice.status === 'approved' ? 'Godkänd' : 'Utkast'}</p>
      </section>

      <hr style={{ margin: '30px 0' }} />

      <section>
        <h3>{invoice.title}</h3>
        <p style={{ whiteSpace: 'pre-wrap' }}>{invoice.invoiceText}</p>
      </section>

      <hr style={{ margin: '30px 0' }} />

      <section style={{ textAlign: 'right' }}>
        <p>Belopp exkl. moms: {formatPrice(invoice.amountOre)}</p>
        <p>Moms: {formatPrice(invoice.vatOre ?? 0)}</p>

        <h2
          style={{
            marginTop: '20px',
            fontSize: '26px',
            fontWeight: 'bold',
          }}
        >
          Totalt: {formatPrice(invoice.totalOre ?? invoice.amountOre)}
        </h2>
      </section>

      <footer style={{ marginTop: '60px' }}>
        <p>Bankgiro: {company.bankgiro || '-'}</p>
        <p>Genererad med Quotient</p>
      </footer>
    </main>
  )
}
