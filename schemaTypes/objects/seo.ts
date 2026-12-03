import {defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'
import {lengthGuide} from '../lib/helpers'
import {SeoInput} from '../../components/SeoInput'

/**
 * Per-document SEO overrides. Everything is optional: the website falls back to
 * the document title / excerpt / main image and the defaults in Site settings.
 */
export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  icon: SearchIcon,
  components: {input: SeoInput},
  options: {collapsible: false},
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta title',
      type: 'string',
      description: 'Shown as the blue link in Google. Put the main keyword first. Leave empty to use the document title. The site name is appended automatically.',
      validation: lengthGuide(30, 60, 'Meta title'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta description',
      type: 'text',
      rows: 3,
      description: 'The snippet under the link in Google. Summarise the page and include a reason to click.',
      validation: lengthGuide(70, 160, 'Meta description'),
    }),
    defineField({
      name: 'focusKeyword',
      title: 'Focus keyword',
      type: 'string',
      description: 'The main search phrase this page should rank for, e.g. "religious tattoo in Noida". Each page should target a different phrase.',
    }),
    defineField({
      name: 'secondaryKeywords',
      title: 'Related keywords',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'Synonyms and long-tail variations. For your planning only – not output as a meta keywords tag.',
    }),
    defineField({
      name: 'ogImage',
      title: 'Social share image',
      type: 'imageWithAlt',
      description: '1200 × 630 px recommended. Falls back to the main image, then the default in Site settings.',
    }),
    defineField({name: 'ogTitle', title: 'Social share title', type: 'string', description: 'Optional – defaults to the meta title.'}),
    defineField({name: 'ogDescription', title: 'Social share description', type: 'text', rows: 2, description: 'Optional – defaults to the meta description.'}),
    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'Only set this if the content is duplicated elsewhere. Leave empty for a self-referencing canonical.',
      validation: (rule) => rule.uri({allowRelative: true, scheme: ['https', 'http']}),
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines (noindex)',
      type: 'boolean',
      initialValue: false,
      description: 'Also removes the page from the sitemap and llms.txt. Use for thank-you pages, landing-page tests, etc.',
    }),
    defineField({name: 'noFollow', title: 'Do not follow links on this page (nofollow)', type: 'boolean', initialValue: false}),
  ],
})
