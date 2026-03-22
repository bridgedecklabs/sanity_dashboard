import {defineType, defineField} from 'sanity'

export const startup = defineType({
  name: 'startup',
  title: 'Startup',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Startup Name',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'funding',
      title: 'Funding',
      type: 'number',
    }),
  ],
})