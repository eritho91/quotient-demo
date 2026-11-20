'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

//Skapar en faktura från en godkänd offert
export default function CreateInvoiceDashboardButton({ quoteId }: { quoteId: number }) {
  const router = useRouter()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  //Anropar vår befintliga faktura-endpoint
  async function createInvoice() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`/api/quotes/${quoteId}/create-invoice`, {
        method: 'POST',
        credentials: 'same-origin',
      })

      if (!response.ok) {
        throw new Error('Kunde inte skapa fakturan')
      }

      //Hämtar den skapade fakturan
      const invoice = await response.json()

      //Öppnar fakturan i Quotient
      router.push(`/invoices/${invoice.id}`)
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Ett fel uppstod')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button
        type="button"
        className="primary-button"
        onClick={createInvoice}
        disabled={loading}
        style={{
          border: 'none',
          cursor: loading ? 'wait' : 'pointer',
        }}
      >
        {loading ? 'Skapar faktura...' : '✦ Skapa faktura med AI'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '12px' }}>{error}</p>}
    </div>
  )
}
