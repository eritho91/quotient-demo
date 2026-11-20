import type { CollectionConfig } from 'payload'
import { generateQuoteFromPayload } from '../lib/generateQuoteFromPayload'
import { createInvoiceFromQuote } from '../lib/createInvoiceFromQuote'

export const Quotes: CollectionConfig = {
  //Identifierar offertsamlingen i Payload
  slug: 'quotes',

  //Stänger av dokumentlåsning
  lockDocuments: false,

  admin: {
    //Visar offertens titel under /admin
    useAsTitle: 'title',
  },

  //Definierar egna API-endpoints
  endpoints: [
    {
      //Endpoint för att generera offerter med AI
      path: '/:id/generate',
      method: 'post',

      handler: async (req) => {
        //Kontrollerar att användaren är inloggad
        if (!req.user) {
          return Response.json({ error: 'Inte behörig' }, { status: 401 })
        }

        //Hämtar offertens ID
        const quoteId = Number(req.routeParams?.id)

        if (!Number.isSafeInteger(quoteId) || quoteId <= 0) {
          return Response.json({ error: 'Ogiltigt offert-ID' }, { status: 400 })
        }

        try {
          //Genererar och sparar offerten med AI
          const quote = await generateQuoteFromPayload(req.payload, quoteId)

          return Response.json(quote)
        } catch (error) {
          req.payload.logger.error(error)

          return Response.json({ error: 'Kunde inte generera offerten' }, { status: 500 })
        }
      },
    },
    {
      //Endpoint för att skapa faktura från godkänd offert
      path: '/:id/create-invoice',
      method: 'post',

      handler: async (req) => {
        //Kontrollerar att användaren är inloggad
        if (!req.user) {
          return Response.json({ error: 'Inte behörig' }, { status: 401 })
        }

        //Hämtar offertens ID
        const quoteId = Number(req.routeParams?.id)

        if (!Number.isSafeInteger(quoteId) || quoteId <= 0) {
          return Response.json({ error: 'Ogiltigt offert-ID' }, { status: 400 })
        }

        try {
          //Skapar fakturautkast med hjälp av AI
          const invoice = await createInvoiceFromQuote(req.payload, quoteId)

          //Returnerar den skapade fakturan
          return Response.json(invoice, { status: 201 })
        } catch (error) {
          req.payload.logger.error(error)

          return Response.json({ error: 'Kunde inte skapa fakturan' }, { status: 500 })
        }
      },
    },
  ],

  //Definierar vilka uppgifter som sparas
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'customer',
      type: 'relationship',
      //Kopplar offerten till en kund
      relationTo: 'customers',
      required: true,
    },
    {
      name: 'service',
      type: 'relationship',
      //Kopplar offerten till en tjänst
      relationTo: 'services',
      required: true,
    },
    {
      name: 'priceOre',
      type: 'number',
      //Sparar priset i öre
      required: true,
      min: 0,
    },
    {
      name: 'quoteText',
      type: 'textarea',
      //Sparar offerttexten som AI genererar
    },
    {
      name: 'generateQuoteButton',
      type: 'ui',

      //Visar knappen för att generera offerter
      admin: {
        components: {
          Field: '/components/GenerateQuoteButton#GenerateQuoteButton',
        },
      },
    },
    {
      name: 'createInvoiceButton',
      type: 'ui',

      //Visar knappen för att skapa fakturor
      admin: {
        components: {
          Field: '/components/CreateInvoiceButton#CreateInvoiceButton',
        },
      },
    },
    {
      name: 'status',
      type: 'select',
      //Definierar möjliga statusvärden
      options: [
        { label: 'Utkast', value: 'draft' },
        { label: 'Godkänd', value: 'approved' },
      ],
      defaultValue: 'draft',
      required: true,
    },
  ],
}
