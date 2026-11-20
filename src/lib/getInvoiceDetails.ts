import type { Payload } from 'payload'

//Hämtar alla uppgifter för en faktura
export async function getInvoiceDetails(payload: Payload, invoiceId: number) {
  //Hämtar fakturan
  const invoice = await payload.findByID({
    collection: 'invoices',
    id: invoiceId,
    depth: 0,
  })

  //Hämtar offertens ID
  const quoteId = typeof invoice.quote === 'object' ? invoice.quote.id : invoice.quote

  //Hämtar offerten
  const quote = await payload.findByID({
    collection: 'quotes',
    id: quoteId,
    depth: 0,
  })

  //Hämtar kundens ID
  const customerId = typeof quote.customer === 'object' ? quote.customer.id : quote.customer

  //Hämtar kunduppgifterna
  const customer = await payload.findByID({
    collection: 'customers',
    id: customerId,
  })

  //Hämtar säljarens företagsuppgifter
  const company = await payload.findGlobal({
    slug: 'company-settings',
  })

  //Returnerar alla uppgifter
  return {
    invoice,
    quote,
    customer,
    company,
  }
}
