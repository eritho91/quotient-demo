'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

//Godkänner en offert direkt från Quotient
export default function ApproveQuoteDashboardButton({ quoteId }: { quoteId: number }) {
  const router = useRouter()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  //Uppdaterar offertens status i Payload
  async function approveQuote() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`/api/quotes/${quoteId}`, {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: 'approved',
        }),
      })

      if (!response.ok) {
        throw new Error('Kunde inte godkänna offerten')
      }

      //Uppdaterar sidan med den nya statusen
      router.refresh()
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
        onClick={approveQuote}
        disabled={loading}
        style={{
          border: 'none',
          cursor: loading ? 'wait' : 'pointer',
        }}
      >
        {loading ? 'Godkänner...' : '✓ Godkänn offert'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '12px' }}>{error}</p>}
    </div>
  )
}
