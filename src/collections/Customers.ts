import type { CollectionConfig } from 'payload'

export const Customers: CollectionConfig = {
  //Identifierar kundsamlingen i Payload
  slug: 'customers',

  admin: {
    //Visar företagets namn under /admin
    useAsTitle: 'companyName',
  },

  //Definierar vilka uppgifter som sparas
  fields: [
    {
      name: 'companyName',
      type: 'text',
      //Gör fältet obligatoriskt
      required: true,
    },
    {
      name: 'contactName',
      type: 'text',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'orgNumber',
      type: 'text',
      //Sparar företagets organisationsnummer
    },
    {
      name: 'billingAddress',
      type: 'text',
      //Sparar faktureringsadressen
    },
    {
      name: 'postalCode',
      type: 'text',
      //Sparar postnumret
    },
    {
      name: 'city',
      type: 'text',
      //Sparar postorten
    },
    {
      name: 'country',
      type: 'text',
      //Sparar landet
    },
  ],
}
