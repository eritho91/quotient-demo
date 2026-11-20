'use client'

import { useDocumentInfo } from '@payloadcms/ui'

//Öppnar fakturan i en ny flik
export default function ViewInvoiceButton() {
  //Hämtar fakturans ID från Payload
  const { id } = useDocumentInfo()

  if (!id) return null

  return (
    <a href={`/invoices/${id}`} target="_blank" rel="noopener noreferrer">
      Visa faktura
    </a>
  )
}
