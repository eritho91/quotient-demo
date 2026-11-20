import type { CollectionConfig } from 'payload'
import { getInvoiceDetails } from '../lib/getInvoiceDetails'

export const Invoices: CollectionConfig = {
  //Identifierar fakturasamlingen i Payload
  slug: 'invoices',

  //Stänger av dokumentlåsning
  lockDocuments: false,

  admin: {
    //Visar fakturans titel under /admin
    useAsTitle: 'title',

    //Visar knappen på fakturans redigeringssida
    components: {
      edit: {
        beforeDocumentControls: ['/components/ViewInvoiceButton'],
      },
    },
  },

  //Kräver inloggning för att hantera fakturor
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  //Skapar en API-endpoint för fakturauppgifter
  endpoints: [
    {
      path: '/:id/details',
      method: 'get',

      handler: async (req) => {
        //Kontrollerar att användaren är inloggad
        if (!req.user) {
          return Response.json({ error: 'Inte behörig' }, { status: 401 })
        }

        //Hämtar fakturans ID från URL:en
        const invoiceId = Number(req.routeParams?.id)

        //Kontrollerar att ID är giltigt
        if (!Number.isSafeInteger(invoiceId) || invoiceId <= 0) {
          return Response.json({ error: 'Ogiltigt faktura-ID' }, { status: 400 })
        }

        try {
          //Hämtar faktura, offert, kund och säljare
          const details = await getInvoiceDetails(req.payload, invoiceId)

          //Returnerar alla fakturauppgifter
          return Response.json(details)
        } catch (error) {
          //Loggar felet på servern
          req.payload.logger.error(error)

          return Response.json({ error: 'Kunde inte hämta fakturauppgifter' }, { status: 500 })
        }
      },
    },
  ],

  //Tilldelar ett demonummer när fakturan godkänns
  hooks: {
    beforeChange: [
      async ({ data, operation, originalDoc, req }) => {
        //Numrerar endast när en faktura godkänns
        if (operation !== 'update' || data.status !== 'approved' || originalDoc?.invoiceNumber) {
          return data
        }

        //Hämtar aktuellt år
        const year = new Date().getFullYear()

        //Hittar det senaste demonumret
        const existing = await req.payload.find({
          collection: 'invoices',
          where: {
            invoiceNumber: {
              like: `DEMO-${year}-`,
            },
          },
          sort: '-invoiceNumber',
          limit: 1,
          depth: 0,
        })

        //Beräknar nästa nummer
        const lastNumber = existing.docs[0]?.invoiceNumber
        const lastSequence = lastNumber ? Number(lastNumber.split('-').pop()) : 0

        if (!Number.isSafeInteger(lastSequence)) {
          throw new Error('Ogiltig fakturanummerserie')
        }

        //Sparar nästa demonummer
        data.invoiceNumber = `DEMO-${year}-${String(lastSequence + 1).padStart(4, '0')}`

        return data
      },
    ],
  },

  //Definierar vilka uppgifter som sparas
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'quote',
      type: 'relationship',
      //Kopplar fakturan till en offert
      relationTo: 'quotes',
      required: true,
    },
    {
      name: 'invoiceNumber',
      type: 'text',
      //Sparar fakturanumret
      unique: true,
    },
    {
      name: 'invoiceDate',
      type: 'date',
      //Sparar fakturadatum
    },
    {
      name: 'dueDate',
      type: 'date',
      //Sparar förfallodatum
    },
    {
      name: 'amountOre',
      type: 'number',
      //Belopp exklusive moms
      required: true,
      min: 0,
    },
    {
      name: 'vatOre',
      type: 'number',
      //Sparar momsbeloppet i öre
      min: 0,
    },
    {
      name: 'totalOre',
      type: 'number',
      //Sparar totalbeloppet inklusive moms
      min: 0,
    },
    {
      name: 'invoiceText',
      type: 'textarea',
      //Sparar fakturabeskrivningen som AI genererar
    },
    {
      name: 'status',
      type: 'select',
      //Definierar fakturans status
      options: [
        { label: 'Utkast', value: 'draft' },
        { label: 'Godkänd', value: 'approved' },
      ],
      //Ny faktura får automatiskt status utkast
      defaultValue: 'draft',
      required: true,
    },
  ],
}
