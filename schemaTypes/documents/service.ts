import {defineArrayMember, defineField, defineType} from 'sanity'
import {SparklesIcon} from '@sanity/icons/Sparkles'
import {GROUPS, aeoFields, seoField} from '../lib/fields'
import {slugOptions, slugValidation} from '../lib/helpers'

/**
 * Tattoo styles and piercing services. Each one can have its own landing page
 * (/tattoos/religious-tattoos/, /piercing/nose-piercing/) targeting "<service> in Noida"
 * searches, with Service structured data, FAQs and a portfolio.
 */
export const service = defineType({
  name: 'service',
  title: 'Service / style',
  type: 'document',
  icon: SparklesIcon,
  groups: [GROUPS.content, GROUPS.aeo, GROUPS.seo, GROUPS.settings],
  fields: [
    defineField({name: 'title', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({
      name: 'serviceType',
      title: 'Type',
      type: 'string',
      group: 'content',
      initialValue: 'tattoo',
      options: {list: [{title: 'Tattoo style', value: 'tattoo'}, {title: 'Piercing', value: 'piercing'}], layout: 'radio', direction: 'horizontal'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: slugOptions('title'),
      description: 'URL: /tattoos/slug/ or /piercing/slug/',
      validation: (rule) => slugValidation(rule),
    }),
    defineField({name: 'headline', title: 'Tagline', type: 'string', group: 'content', description: 'e.g. "Minimal design. Maximum meaning."'}),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Shown on cards (Find Your Style) and as the fallback meta description.',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'image', type: 'imageWithAlt', group: 'content'}),
    defineField({name: 'body', title: 'Landing page content', type: 'blockContent', group: 'content'}),
    defineField({
      name: 'portfolio',
      title: 'Portfolio pieces',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'reference', to: [{type: 'portfolioItem'}]})],
      description: 'Optional – otherwise pieces tagged with this style are shown.',
    }),
    defineField({
      name: 'pricing',
      type: 'object',
      group: 'content',
      options: {columns: 2},
      fields: [
        defineField({name: 'priceFrom', title: 'Starting price (₹)', type: 'number', validation: (rule) => rule.min(0)}),
        defineField({name: 'priceTo', title: 'Up to (₹)', type: 'number', validation: (rule) => rule.min(0)}),
        defineField({name: 'priceNote', title: 'Pricing note', type: 'string', description: 'e.g. "Final price after consultation"'}),
        defineField({name: 'duration', title: 'Typical session length', type: 'string', description: 'e.g. 1–3 hours'}),
      ],
    }),
    defineField({
      name: 'sharedFaqs',
      title: 'Shared FAQs',
      type: 'array',
      group: 'aeo',
      of: [defineArrayMember({type: 'reference', to: [{type: 'faq'}]})],
      description: 'Re-use questions from the FAQ library (in addition to the service-specific FAQs below).',
    }),
    ...aeoFields(),
    seoField,
    defineField({name: 'order', title: 'Display order', type: 'number', group: 'settings', initialValue: 0}),
    defineField({name: 'featured', title: 'Featured on home page', type: 'boolean', group: 'settings', initialValue: false}),
    defineField({name: 'hasLandingPage', title: 'Has its own page', type: 'boolean', group: 'settings', initialValue: true, description: 'Turn off to show it only as a card.'}),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'serviceType', direction: 'desc'}, {field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', type: 'serviceType', media: 'image', headline: 'headline'},
    prepare: ({title, type, media, headline}) => ({title, media, subtitle: `${type === 'piercing' ? 'Piercing' : 'Tattoo style'}${headline ? ` · ${headline}` : ''}`}),
  },
})
