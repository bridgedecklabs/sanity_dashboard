import {defineType, defineField} from 'sanity'

export const resource = defineType({
  name: 'resource',
  title: 'Resource',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'title'},
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description (SEO)',
      type: 'text',
      description: 'Keep under 160 characters',
    }),
    defineField({
      name: 'type',
      title: 'Resource Type',
      type: 'string',
      options: {
        list: [
          {title: 'Template', value: 'template'},
          {title: 'Checklist', value: 'checklist'},
          {title: 'Guide', value: 'guide'},
          {title: 'Calculator', value: 'calculator'},
        ],
      },
    }),
    defineField({
      name: 'downloadUrl',
      title: 'Download URL',
      type: 'url',
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'isFree',
      title: 'Free Resource',
      type: 'boolean',
    }),
  ],
})