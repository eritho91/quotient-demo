
'use client'

import { useDocumentInfo } from '@payloadcms/ui'
import { useState } from 'react'

export function CreateInvoiceButton() {
  //Hämtar ID för offerten som är öppen
  const { id } = useDocumentInfo()

  //Håller reda på om AI arbetar
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  //Skapar en faktura från offerten
  async function handleCreateInvoice() {
    if (!id || loading) return

    setLoading(true)
    setError('')

    try {
      //Anropar vår endpoint för fakturering
      const response = await fetch(
        `/api/quotes/${id}/create-invoice`,
        {
          method: 'POST',
          credentials: 'same-origin',
        },
      )

      //Kontrollerar att fakturan skapades
      if (!response.ok) {
        throw new Error('Kunde inte skapa fakturan')
      }

      //Hämtar den skapade fakturan
      const invoice = await response.json()

      //Öppnar fakturan i Payload
      window.location.assign(
        `/admin/collections/invoices/${invoice.id}`,
      )
    } catch (error) {
      //Visar felmeddelande
      setError(
        error instanceof Error ? error.message : 'Ett fel uppstod',
      )
    } finally {
      setLoading(false)
    }
  }

  //Kräver att offerten redan är sparad
  if (!id) {
    return <p>Spara offerten innan du skapar fakturan.</p>
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleCreateInvoice}
        disabled={loading}
      >
        {loading ? 'Skapar faktura...' : 'Skapa faktura med AI'}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  )
}
