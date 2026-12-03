import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

export const LINKABLE_TYPES = [{type: 'page'}, {type: 'post'}, {type: 'category'}, {type: 'service'}, {type: 'person'}]

/** A button / menu link: either an internal document reference (never breaks when slugs change) or a URL. */
export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'linkType',
      title: 'Link to',
      type: 'string',
      initialValue: 'internal',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          {title: 'Page on this site', value: 'internal'},
          {title: 'URL / path', value: 'external'},
        ],
      },
    }),
    defineField({
      name: 'internal',
      title: 'Page',
      type: 'reference',
      to: LINKABLE_TYPES,
      hidden: ({parent}) => parent?.linkType !== 'internal',
      validation: (rule) =>
        rule.custom((value, ctx) => ((ctx.parent as {linkType?: string})?.linkType === 'internal' && !value ? 'Choose a page' : true)),
    }),
    defineField({
      name: 'href',
      title: 'URL or path',
      type: 'url',
      description: 'e.g. /contact/#booking, https://wa.me/91…, tel:+91…, mailto:…',
      hidden: ({parent}) => parent?.linkType !== 'external',
      validation: (rule) =>
        rule
          .uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']})
          .custom((value, ctx) => ((ctx.parent as {linkType?: string})?.linkType === 'external' && !value ? 'Enter a URL' : true)),
    }),
    defineField({name: 'openInNewTab', title: 'Open in new tab', type: 'boolean', initialValue: false}),
    defineField({
      name: 'nofollow',
      title: 'rel="nofollow"',
      type: 'boolean',
      initialValue: false,
      description: 'Only for paid/untrusted external links.',
      hidden: ({parent}) => parent?.linkType !== 'external',
    }),
  ],
  preview: {
    select: {title: 'label', href: 'href', ref: 'internal.title', type: 'linkType'},
    prepare: ({title, href, ref, type}) => ({title, subtitle: type === 'internal' ? `→ ${ref ?? '(no page)'}` : href}),
  },
})
