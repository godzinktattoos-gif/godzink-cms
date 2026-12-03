import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentIcon} from '@sanity/icons/Document'
import {GROUPS, aeoFields, seoField} from '../lib/fields'
import {RESERVED_SLUGS, slugOptions, slugValidation} from '../lib/helpers'
import {pageSections} from '../objects/sections'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  groups: [GROUPS.content, GROUPS.aeo, GROUPS.seo, GROUPS.settings],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'content',
      description: 'Internal title, also the default meta title and breadcrumb label.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: slugOptions('title'),
      description: 'URL: /slug/. Changing a live slug? Add a redirect from the old URL.',
      validation: (rule) => slugValidation(rule, RESERVED_SLUGS),
    }),
    defineField({
      name: 'sections',
      title: 'Page sections',
      type: 'array',
      group: 'content',
      of: pageSections.map((s) => defineArrayMember({type: s.name})),
      options: {
        insertMenu: {
          views: [{name: 'list'}, {name: 'grid'}],
        },
      },
    }),
    defineField({
      name: 'body',
      title: 'Simple page content',
      type: 'blockContent',
      group: 'content',
      description: 'For text pages (privacy policy, terms). Rendered after the sections.',
    }),
    ...aeoFields({takeaways: false}),
    seoField,
    defineField({
      name: 'pageType',
      title: 'Page type (schema.org)',
      type: 'string',
      group: 'settings',
      initialValue: 'WebPage',
      description: 'Tells search engines what kind of page this is.',
      options: {
        list: [
          {title: 'Standard page', value: 'WebPage'},
          {title: 'About page', value: 'AboutPage'},
          {title: 'Contact page', value: 'ContactPage'},
          {title: 'Collection / listing page', value: 'CollectionPage'},
          {title: 'FAQ page', value: 'FAQPage'},
        ],
      },
    }),
    defineField({name: 'showInSitemap', type: 'boolean', group: 'settings', initialValue: true}),
    defineField({name: 'showBreadcrumbs', type: 'boolean', group: 'settings', initialValue: true}),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current', noIndex: 'seo.noIndex'},
    prepare: ({title, slug, noIndex}) => ({title, subtitle: `${slug === 'home' ? '/' : `/${slug ?? ''}/`}${noIndex ? '  · noindex' : ''}`}),
  },
})
