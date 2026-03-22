import {defineType, defineField} from 'sanity'

export const glossary = defineType({
  name: 'glossary',
  title: 'Glossary',
  type: 'document',
  fields: [
    defineField({
      name: 'term',
      title: 'Term',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'term'},
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description (SEO)',
      type: 'text',
      description: 'Keep under 160 characters',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Investment Terms', value: 'investment'},
          {title: 'Startup Terms', value: 'startup'},
          {title: 'Due Diligence', value: 'due-diligence'},
          {title: 'Legal Terms', value: 'legal'},
          {title: 'Financial Terms', value: 'financial'},
        ],
      },
    }),
    defineField({
      name: 'definition',
      title: 'Definition',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'relatedTerms',
      title: 'Related Terms',
      type: 'array',
      of: [{type: 'string'}],
    }),
  ],
})