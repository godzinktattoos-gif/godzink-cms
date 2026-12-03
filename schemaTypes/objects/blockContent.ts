import {defineArrayMember, defineField, defineType} from 'sanity'
import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {PlayIcon} from '@sanity/icons/Play'
import {LinkIcon} from '@sanity/icons/Link'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {LINKABLE_TYPES} from './link'

/**
 * Rich text for blog posts and long-form pages.
 * - Only H2–H4 are offered: the page title is the single H1, which keeps the heading outline clean for SEO.
 * - Internal links are references, so they never break when a slug changes.
 * - "Question & answer" blocks are picked up as FAQ structured data by the website (AEO).
 */
export const blockContent = defineType({
  name: 'blockContent',
  title: 'Content',
  type: 'array',
  icon: BlockContentIcon,
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Paragraph', value: 'normal'},
        {title: 'Heading 2', value: 'h2'},
        {title: 'Heading 3', value: 'h3'},
        {title: 'Heading 4', value: 'h4'},
        {title: 'Quote', value: 'blockquote'},
      ],
      lists: [
        {title: 'Bullets', value: 'bullet'},
        {title: 'Numbered', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italic', value: 'em'},
          {title: 'Underline', value: 'underline'},
          {title: 'Strike', value: 'strike-through'},
        ],
        annotations: [
          defineArrayMember({
            name: 'internalLink',
            title: 'Internal link',
            type: 'object',
            icon: LinkIcon,
            fields: [defineField({name: 'reference', type: 'reference', to: LINKABLE_TYPES, validation: (rule) => rule.required()})],
          }),
          defineArrayMember({
            name: 'externalLink',
            title: 'External link',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                type: 'url',
                validation: (rule) => rule.required().uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
              }),
              defineField({name: 'openInNewTab', title: 'Open in new tab', type: 'boolean', initialValue: true}),
              defineField({name: 'nofollow', title: 'rel="nofollow"', type: 'boolean', initialValue: false}),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({type: 'imageWithAlt'}),
    defineArrayMember({
      name: 'callout',
      title: 'Callout / tip',
      type: 'object',
      icon: BulbOutlineIcon,
      fields: [
        defineField({
          name: 'tone',
          type: 'string',
          initialValue: 'tip',
          options: {list: ['tip', 'info', 'warning', 'success'], layout: 'radio', direction: 'horizontal'},
        }),
        defineField({name: 'title', type: 'string'}),
        defineField({name: 'text', type: 'text', rows: 3, validation: (rule) => rule.required()}),
      ],
      preview: {select: {title: 'title', subtitle: 'text', tone: 'tone'}, prepare: ({title, subtitle, tone}) => ({title: `${tone?.toUpperCase()}: ${title || ''}`, subtitle})},
    }),
    defineArrayMember({
      name: 'qaBlock',
      title: 'Question & answer',
      type: 'object',
      icon: HelpCircleIcon,
      description: 'Rendered as a visible Q&A and added to FAQPage structured data.',
      fields: [
        defineField({name: 'question', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'answer', type: 'text', rows: 4, validation: (rule) => rule.required()}),
      ],
      preview: {select: {title: 'question', subtitle: 'answer'}},
    }),
    defineArrayMember({
      name: 'videoEmbed',
      title: 'Video (YouTube)',
      type: 'object',
      icon: PlayIcon,
      fields: [
        defineField({name: 'url', title: 'YouTube URL', type: 'url', validation: (rule) => rule.required()}),
        defineField({name: 'title', type: 'string', description: 'Used for VideoObject structured data.', validation: (rule) => rule.required()}),
        defineField({name: 'description', type: 'text', rows: 2}),
        defineField({name: 'uploadDate', type: 'date', description: 'Needed for video rich results.'}),
        defineField({name: 'transcript', type: 'text', rows: 6, description: 'Optional – transcripts make video content readable to search and AI engines.'}),
      ],
      preview: {select: {title: 'title', subtitle: 'url'}},
    }),
    defineArrayMember({type: 'link', title: 'Button'}),
  ],
})
