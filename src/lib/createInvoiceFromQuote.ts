import type { Payload } from 'payload'
import { GoogleGenAI } from '@google/genai'

//Skapar ett fakturautkast från en godkänd offert
export async function createInvoiceFromQuote(payload: Payload, quoteId: number) {
  //Hämtar offerten från databasen
  const quote = await payload.findByID({
    collection: 'quotes',
    id: quoteId,
    depth: 0,
  })

  //Kontrollerar att offerten är godkänd
  if (quote.status !== 'approved') {
    throw new Error('Offerten måste vara godkänd')
  }

  //Kontrollerar att priset är giltigt
  if (!Number.isSafeInteger(quote.priceOre) || quote.priceOre < 0) {
    throw new Error('Ogiltigt pris')
  }

  //Kontrollerar om en faktura redan finns
  const existing = await payload.find({
    collection: 'invoices',
    where: {
      quote: {
        equals: quoteId,
      },
    },
    limit: 1,
  })

  if (existing.docs.length > 0) {
    throw new Error('Det finns redan en faktura för offerten')
  }

  //Hämtar tjänstens ID
  const serviceId = typeof quote.service === 'object' ? quote.service.id : quote.service

  //Hämtar tjänsten från databasen
  const service = await payload.findByID({
    collection: 'services',
    id: serviceId,
  })

  //Beräknar moms på 25 procent för vår demotjänst
  const vatOre = Math.round(quote.priceOre * 0.25)

  //Beräknar totalbelopp inklusive moms
  const totalOre = quote.priceOre + vatOre

  //Kontrollerar att beloppen är giltiga heltal
  if (!Number.isSafeInteger(vatOre) || !Number.isSafeInteger(totalOre)) {
    throw new Error('Ogiltigt fakturabelopp')
  }

  //Sätter fakturadatum till dagens datum
  const invoiceDate = new Date()

  //Sätter förfallodatum till 30 dagar senare
  const dueDate = new Date(invoiceDate)
  dueDate.setUTCDate(dueDate.getUTCDate() + 30)

  //Hämtar API-nyckeln
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY saknas')
  }

  //Skapar Gemini-klienten
  const ai = new GoogleGenAI({ apiKey })

  //Låter AI skriva fakturabeskrivningen
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: `
      Skriv en kort och professionell fakturabeskrivning på svenska.

      Tjänst: ${service.name}
      Beskrivning: ${service.description || ''}
      Godkänd offert: ${quote.quoteText || ''}

      Använd endast informationen ovan.
      Ta inte med priser, moms, datum eller betalningsvillkor.
      Beskriv endast den utförda tjänsten utifrån offerten.
      Returnera endast fakturabeskrivningen.
    `,
  })

  //Kontrollerar att AI returnerade text
  const invoiceText = response.text?.trim()

  if (!invoiceText) {
    throw new Error('Gemini returnerade ingen text')
  }

  //Skapar fakturautkastet i Payload
  return await payload.create({
    collection: 'invoices',
    data: {
      title: `Faktura - ${quote.title}`,
      quote: quoteId,
      amountOre: quote.priceOre,
      vatOre,
      totalOre,
      invoiceDate: invoiceDate.toISOString(),
      dueDate: dueDate.toISOString(),
      invoiceText,
      status: 'draft',
    },
  })
}
