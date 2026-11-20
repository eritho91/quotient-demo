
'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

//Genererar offerttext med Gemini
export default function GenerateQuoteDashboardButton({
  quoteId,
}: {
  quoteId: number
}) {
  const router = useRouter()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  //Anropar vår befintliga AI-endpoint
  async function generateQuote() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`/api/quotes/${quoteId}/generate`, {
        method: 'POST',
        credentials: 'same-origin',
      })

      if (!response.ok) {
        throw new Error('Kunde inte generera offerten')
      }

      //Uppdaterar sidan med den genererade texten
      router.refresh()
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Ett fel uppstod',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button
        type="button"
        className="primary-button"
        onClick={generateQuote}
        disabled={loading}
        style={{ border: 'none', cursor: loading ? 'wait' : 'pointer' }}
      >
        {loading ? 'Genererar offert...' : '✦ Generera med AI'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '12px' }}>{error}</p>}
    </div>
  )
}
