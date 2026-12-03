import {defineArrayMember, defineField, defineType} from 'sanity'
import {ComposeIcon} from '@sanity/icons/Compose'
import {GROUPS, aeoFields, seoField} from '../lib/fields'
import {lengthGuide, slugOptions, slugValidation} from '../lib/helpers'

export const post = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  icon: ComposeIcon,
  groups: [GROUPS.content, GROUPS.aeo, GROUPS.seo, GROUPS.settings],
  fields: [
    defineField({
      name: 'title',
      title: 'Title (H1)',
      type: 'string',
      group: 'content',
      description: 'Clear and specific. Questions work well for AEO, e.g. "How Long Does a Tattoo Take to Heal?"',
      validation: (rule) => [rule.required(), lengthGuide(20, 70, 'Title')(rule)],
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: slugOptions('title'),
      description: 'URL: /blog/slug/. Short, keyword-rich, no dates or stop-words.',
      validation: (rule) => slugValidation(rule),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Shown on blog cards; also the fallback meta description.',
      validation: (rule) => [rule.required(), lengthGuide(70, 160, 'Excerpt')(rule)],
    }),
    defineField({name: 'mainImage', title: 'Featured image', type: 'imageWithAlt', group: 'content', validation: (rule) => rule.required()}),
    defineField({
      name: 'categories',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
      description: 'The FIRST category is the primary one – used for breadcrumbs and "articleSection".',
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: 'tags',
      type: 'array',
      group: 'content',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'Free-form topics (used for related posts and "keywords" in structured data).',
    }),
    defineField({
      name: 'author',
      type: 'reference',
      group: 'content',
      to: [{type: 'person'}],
      description: 'A real, credible author with a bio strengthens E-E-A-T.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'reviewedBy',
      title: 'Expert reviewer',
      type: 'reference',
      group: 'content',
      to: [{type: 'person'}],
      description: 'Optional – e.g. the lead artist for aftercare / safety content.',
    }),
    defineField({name: 'body', type: 'blockContent', group: 'content', validation: (rule) => rule.required()}),

    ...aeoFields(),

    seoField,

    defineField({
      name: 'publishedAt',
      title: 'Published',
      type: 'datetime',
      group: 'settings',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Last meaningfully updated',
      type: 'datetime',
      group: 'settings',
      description: 'Set when you revise the content (not for typo fixes). Shown as "Updated on" and used as dateModified – freshness matters to Google and AI engines.',
    }),
    defineField({
      name: 'articleType',
      title: 'Article type (schema.org)',
      type: 'string',
      group: 'settings',
      initialValue: 'BlogPosting',
      options: {
        list: [
          {title: 'Blog post', value: 'BlogPosting'},
          {title: 'Article / guide', value: 'Article'},
          {title: 'Studio news', value: 'NewsArticle'},
        ],
      },
    }),
    defineField({
      name: 'howToSteps',
      title: 'How-to steps',
      type: 'array',
      group: 'aeo',
      description: 'Optional – for step-by-step guides (e.g. aftercare routine). Rendered as a numbered list and HowTo structured data.',
      of: [
        defineArrayMember({
          name: 'howToStep',
          type: 'object',
          fields: [
            defineField({name: 'name', title: 'Step title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'text', type: 'text', rows: 3, validation: (rule) => rule.required()}),
            defineField({name: 'image', type: 'imageWithAlt'}),
          ],
          preview: {select: {title: 'name', subtitle: 'text', media: 'image'}},
        }),
      ],
    }),
    defineField({
      name: 'relatedPosts',
      type: 'array',
      group: 'settings',
      of: [defineArrayMember({type: 'reference', to: [{type: 'post'}]})],
      description: 'Optional – otherwise related posts are picked by category and tags.',
      validation: (rule) => rule.max(4).unique(),
    }),
    defineField({
      name: 'relatedServices',
      title: 'Related services / styles',
      type: 'array',
      group: 'settings',
      of: [defineArrayMember({type: 'reference', to: [{type: 'service'}]})],
      description: 'Internal links from the post to service pages – good for SEO and conversions.',
    }),
    defineField({name: 'featured', title: 'Featured post', type: 'boolean', group: 'settings', initialValue: false}),
  ],
  orderings: [
    {title: 'Newest first', name: 'publishedDesc', by: [{field: 'publishedAt', direction: 'desc'}]},
    {title: 'Recently updated', name: 'updatedDesc', by: [{field: 'updatedAt', direction: 'desc'}]},
    {title: 'Title A–Z', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', media: 'mainImage', date: 'publishedAt', category: 'categories.0.title', author: 'author.name'},
    prepare: ({title, media, date, category, author}) => ({
      title,
      media,
      subtitle: [date ? new Date(date).toLocaleDateString('en-IN') : 'No date', category, author].filter(Boolean).join(' · '),
    }),
  },
})
