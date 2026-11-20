'use client'

import { useDocumentInfo } from '@payloadcms/ui'
import { useState } from 'react'

export function GenerateQuoteButton() {
  //Hämtar ID för offerten som är öppen
  const { id } = useDocumentInfo()

  //Håller reda på om AI arbetar
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  //Startar offertgenereringen
  async function handleGenerate() {
    if (!id || loading) return

    setLoading(true)
    setError('')

    try {
      //Anropar vår AI-endpoint
      const response = await fetch(`/api/quotes/${id}/generate`, {
        method: 'POST',
        credentials: 'same-origin',
      })

      //Kontrollerar att anropet lyckades
      if (!response.ok) {
        throw new Error('Kunde inte generera offerten')
      }

      //Uppdaterar sidan för att visa AI-texten
      window.location.reload()
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Ett fel uppstod')
      setLoading(false)
    }
  }

  //Kräver att offerten redan är sparad
  if (!id) {
    return <p>Spara offerten innan du genererar text.</p>
  }

  return (
    <div>
      <button type="button" onClick={handleGenerate} disabled={loading}>
        {loading ? 'Genererar...' : 'Generera offert med AI'}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  )
}
