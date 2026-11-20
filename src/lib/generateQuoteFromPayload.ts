import type { Payload } from 'payload'
import { generateQuote } from './generateQuote'

//Genererar en offert utifrån data i Payload
export async function generateQuoteFromPayload(payload: Payload, quoteId: number) {
  //Hämtar offerten från databasen
  const quote = await payload.findByID({
    collection: 'quotes',
    id: quoteId,
    depth: 0,
  })

  //Kontrollerar att offerten är ett utkast
  if (quote.status !== 'draft') {
    throw new Error('Endast utkast kan genereras')
  }

  //Hämtar ID för kund och tjänst
  const customerId = typeof quote.customer === 'object' ? quote.customer.id : quote.customer

  const serviceId = typeof quote.service === 'object' ? quote.service.id : quote.service

  //Hämtar kunduppgifter
  const customer = await payload.findByID({
    collection: 'customers',
    id: customerId,
  })

  //Hämtar tjänst och pris
  const service = await payload.findByID({
    collection: 'services',
    id: serviceId,
  })

  //Skickar uppgifterna till Gemini
  const quoteText = await generateQuote({
    companyName: customer.companyName,
    serviceName: service.name,
    serviceDescription: service.description || '',
    priceOre: service.priceOre,
  })

  //Sparar AI-texten och priset i offerten
  return await payload.update({
    collection: 'quotes',
    id: quoteId,
    data: {
      quoteText,
      priceOre: service.priceOre,
    },
  })
}
