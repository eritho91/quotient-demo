import type { GlobalConfig } from 'payload'

export const CompanySettings: GlobalConfig = {
  //Identifierar företagets inställningar
  slug: 'company-settings',

  //Stänger av dokumentlåsning
  lockDocuments: false,

  //Kräver inloggning för att läsa och ändra uppgifter
  access: {
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
  },

  //Definierar företagets faktureringsuppgifter
  fields: [
    {
      name: 'companyName',
      type: 'text',
      required: true,
    },
    {
      name: 'orgNumber',
      type: 'text',
      required: true,
    },
    {
      name: 'vatNumber',
      type: 'text',
      //Företagets momsregistreringsnummer
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'address',
      type: 'text',
      required: true,
    },
    {
      name: 'postalCode',
      type: 'text',
      required: true,
    },
    {
      name: 'city',
      type: 'text',
      required: true,
    },
    {
      name: 'bankgiro',
      type: 'text',
      //Betalningsuppgifter för fakturan
    },
  ],
}
