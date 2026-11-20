import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',

  lockDocuments: false,

  admin: {
    useAsTitle: 'name',
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'priceOre',
      label: 'Pris i öre (exkl. moms)',
      type: 'number',
      required: true,
      min: 0,
    },
  ],
}
