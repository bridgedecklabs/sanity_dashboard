import {defineType, defineField} from 'sanity'

export const vcDirectory = defineType({
  name: 'vcDirectory',
  title: 'VC Directory',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'VC Firm Name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'name'},
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description (SEO)',
      type: 'text',
      description: 'Keep under 160 characters',
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
    }),
    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'focusSectors',
      title: 'Focus Sectors',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Fintech', value: 'fintech'},
          {title: 'SaaS', value: 'saas'},
          {title: 'AI/ML', value: 'ai-ml'},
          {title: 'Healthtech', value: 'healthtech'},
          {title: 'Edtech', value: 'edtech'},
          {title: 'Ecommerce', value: 'ecommerce'},
          {title: 'Deep Tech', value: 'deep-tech'},
          {title: 'Climate', value: 'climate'},
        ],
      },
    }),
    defineField({
      name: 'stagesFunded',
      title: 'Stages Funded',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Pre-Seed', value: 'pre-seed'},
          {title: 'Seed', value: 'seed'},
          {title: 'Series A', value: 'series-a'},
          {title: 'Series B', value: 'series-b'},
          {title: 'Growth', value: 'growth'},
        ],
      },
    }),
    defineField({
      name: 'ticketSize',
      title: 'Ticket Size',
      type: 'string',
      description: 'e.g. $100K - $500K',
    }),
    defineField({
      name: 'geographyFocus',
      title: 'Geography Focus',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'India', value: 'india'},
          {title: 'Southeast Asia', value: 'sea'},
          {title: 'Global', value: 'global'},
          {title: 'USA', value: 'usa'},
          {title: 'Europe', value: 'europe'},
        ],
      },
    }),
    defineField({
      name: 'about',
      title: 'About',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'portfolioCompanies',
      title: 'Notable Portfolio Companies',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'isActive',
      title: 'Actively Investing',
      type: 'boolean',
    }),
  ],
})