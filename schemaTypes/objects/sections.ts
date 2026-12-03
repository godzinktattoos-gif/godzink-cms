import {defineArrayMember, defineField, defineType} from 'sanity'
import {BlockElementIcon} from '@sanity/icons/BlockElement'
import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {CommentIcon} from '@sanity/icons/Comment'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {ImagesIcon} from '@sanity/icons/Images'
import {PlayIcon} from '@sanity/icons/Play'
import {RocketIcon} from '@sanity/icons/Rocket'
import {StarIcon} from '@sanity/icons/Star'
import {ThListIcon} from '@sanity/icons/ThList'
import {UserIcon} from '@sanity/icons/User'
import {TextIcon} from '@sanity/icons/Text'

/**
 * Page-builder sections. Each one maps to a block of the original Elementor site,
 * so editors can add, remove and re-order everything on a page.
 * Every section has an optional anchor id (for #links) and a hide toggle.
 */
const common = [
  defineField({name: 'eyebrow', title: 'Eyebrow / kicker', type: 'string', description: 'Small text above the heading, e.g. "Meet the Artist".'}),
  defineField({name: 'heading', type: 'string'}),
  defineField({name: 'intro', type: 'text', rows: 3}),
]
const meta = [
  defineField({
    name: 'anchorId',
    title: 'Anchor id',
    type: 'string',
    description: 'Optional, e.g. "faq" → /page/#faq',
    validation: (rule) => rule.regex(/^[a-z0-9-]+$/, {name: 'kebab-case'}),
  }),
  defineField({name: 'hidden', title: 'Hide this section', type: 'boolean', initialValue: false}),
]
const preview = (fallback: string) => ({
  select: {title: 'heading', subtitle: 'eyebrow', hidden: 'hidden'},
  prepare: ({title, subtitle, hidden}: {title?: string; subtitle?: string; hidden?: boolean}) => ({
    title: `${hidden ? '🚫 ' : ''}${title || fallback}`,
    subtitle: `${fallback}${subtitle ? ` · ${subtitle}` : ''}`,
  }),
})

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero',
  type: 'object',
  icon: RocketIcon,
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow / kicker', type: 'string'}),
    defineField({
      name: 'heading',
      title: 'Heading (H1)',
      type: 'string',
      description: 'The page\'s single H1. Include the main keyword naturally, e.g. "Custom Tattoo Studio in Noida".',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'subheading', type: 'text', rows: 3}),
    defineField({name: 'primaryCta', title: 'Primary button', type: 'link'}),
    defineField({name: 'secondaryCta', title: 'Secondary button', type: 'link'}),
    defineField({
      name: 'backgroundImages',
      title: 'Background image / slideshow',
      type: 'array',
      of: [defineArrayMember({type: 'imageWithAlt'})],
      options: {layout: 'grid'},
    }),
    defineField({name: 'offersHeading', title: 'Offers heading', type: 'string', description: 'e.g. "Limited Period Offer"'}),
    defineField({
      name: 'offers',
      title: 'Offers to show',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'offer'}]})],
      description: 'Only active offers inside their date range are displayed.',
    }),
    ...meta,
  ],
  preview: preview('Hero'),
})

export const textImageSection = defineType({
  name: 'textImageSection',
  title: 'Text + image',
  type: 'object',
  icon: TextIcon,
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow / kicker', type: 'string'}),
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'body', type: 'blockContent'}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({name: 'videoUrl', title: 'Or video (YouTube URL)', type: 'url'}),
    defineField({
      name: 'mediaPosition',
      type: 'string',
      initialValue: 'right',
      options: {list: ['left', 'right'], layout: 'radio', direction: 'horizontal'},
    }),
    defineField({name: 'cta', title: 'Button', type: 'link'}),
    ...meta,
  ],
  preview: preview('Text + image'),
})

export const servicesSection = defineType({
  name: 'servicesSection',
  title: 'Services / styles grid',
  type: 'object',
  icon: ThListIcon,
  fields: [
    ...common,
    defineField({
      name: 'mode',
      title: 'Which services',
      type: 'string',
      initialValue: 'tattoo',
      options: {
        layout: 'radio',
        list: [
          {title: 'All tattoo styles', value: 'tattoo'},
          {title: 'All piercing services', value: 'piercing'},
          {title: 'Hand-picked', value: 'manual'},
        ],
      },
    }),
    defineField({
      name: 'services',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'service'}]})],
      hidden: ({parent}) => parent?.mode !== 'manual',
    }),
    defineField({name: 'layout', type: 'string', initialValue: 'alternating', options: {list: ['alternating', 'cards', 'list']}}),
    defineField({name: 'cta', title: 'Button', type: 'link'}),
    ...meta,
  ],
  preview: preview('Services grid'),
})

export const featuresSection = defineType({
  name: 'featuresSection',
  title: 'Features / why choose us',
  type: 'object',
  icon: BulbOutlineIcon,
  fields: [
    ...common,
    defineField({
      name: 'items',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'feature',
          type: 'object',
          fields: [
            defineField({name: 'icon', type: 'imageWithAlt'}),
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'text', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title', subtitle: 'text', media: 'icon'}},
        }),
      ],
    }),
    ...meta,
  ],
  preview: preview('Features'),
})

export const gallerySection = defineType({
  name: 'gallerySection',
  title: 'Portfolio gallery',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    ...common,
    defineField({
      name: 'source',
      type: 'string',
      initialValue: 'manual',
      options: {
        layout: 'radio',
        list: [
          {title: 'Hand-picked pieces', value: 'manual'},
          {title: 'Latest featured pieces', value: 'featured'},
          {title: 'Pieces of one style', value: 'style'},
        ],
      },
    }),
    defineField({
      name: 'items',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'portfolioItem'}]})],
      hidden: ({parent}) => parent?.source !== 'manual',
    }),
    defineField({name: 'style', type: 'reference', to: [{type: 'service'}], hidden: ({parent}) => parent?.source !== 'style'}),
    defineField({name: 'limit', type: 'number', initialValue: 12, hidden: ({parent}) => parent?.source === 'manual'}),
    defineField({
      name: 'layout',
      type: 'string',
      initialValue: 'grid',
      options: {list: ['grid', 'masonry', 'carousel', 'vertical-marquee']},
    }),
    defineField({name: 'cta', title: 'Button', type: 'link'}),
    ...meta,
  ],
  preview: preview('Gallery'),
})

export const testimonialsSection = defineType({
  name: 'testimonialsSection',
  title: 'Testimonials',
  type: 'object',
  icon: CommentIcon,
  fields: [
    ...common,
    defineField({
      name: 'items',
      description: 'Leave empty to show all testimonials marked "featured".',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'testimonial'}]})],
    }),
    defineField({name: 'backgroundImage', type: 'imageWithAlt'}),
    ...meta,
  ],
  preview: preview('Testimonials'),
})

export const faqSection = defineType({
  name: 'faqSection',
  title: 'FAQ',
  type: 'object',
  icon: HelpCircleIcon,
  fields: [
    ...common,
    defineField({
      name: 'faqs',
      title: 'Questions',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'faq'}]})],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'emitSchema',
      title: 'Output FAQPage structured data',
      type: 'boolean',
      initialValue: true,
      description: 'Turn off if the same questions already appear on another page, so only one page claims them.',
    }),
    ...meta,
  ],
  preview: preview('FAQ'),
})

export const ctaSection = defineType({
  name: 'ctaSection',
  title: 'Call to action',
  type: 'object',
  icon: BlockElementIcon,
  fields: [
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'text', type: 'text', rows: 2}),
    defineField({name: 'cta', title: 'Button', type: 'link', validation: (rule) => rule.required()}),
    defineField({name: 'secondaryCta', title: 'Secondary button', type: 'link'}),
    ...meta,
  ],
  preview: preview('Call to action'),
})

export const artistSection = defineType({
  name: 'artistSection',
  title: 'Artist spotlight',
  type: 'object',
  icon: UserIcon,
  fields: [
    ...common,
    defineField({name: 'person', type: 'reference', to: [{type: 'person'}], validation: (rule) => rule.required()}),
    defineField({name: 'videoUrl', title: 'Video (YouTube URL)', type: 'url'}),
    defineField({name: 'videoTitle', title: 'Video title', type: 'string', description: 'Used for VideoObject structured data.'}),
    defineField({name: 'cta', title: 'Button', type: 'link'}),
    ...meta,
  ],
  preview: preview('Artist spotlight'),
})

export const contactSection = defineType({
  name: 'contactSection',
  title: 'Contact details + form + map',
  type: 'object',
  icon: EnvelopeIcon,
  description: 'Phone, address and hours come from Site settings, so they are always consistent (NAP consistency matters for local SEO).',
  fields: [
    ...common,
    defineField({name: 'showDetails', title: 'Show phone / address / hours', type: 'boolean', initialValue: true}),
    defineField({name: 'showForm', title: 'Show booking form', type: 'boolean', initialValue: true}),
    defineField({name: 'formHeading', type: 'string', hidden: ({parent}) => !parent?.showForm}),
    defineField({name: 'showMap', title: 'Show Google map', type: 'boolean', initialValue: true}),
    ...meta,
  ],
  preview: preview('Contact'),
})

export const videoSection = defineType({
  name: 'videoSection',
  title: 'Video',
  type: 'object',
  icon: PlayIcon,
  fields: [
    ...common,
    defineField({name: 'url', title: 'YouTube URL', type: 'url', validation: (rule) => rule.required()}),
    defineField({name: 'videoTitle', title: 'Video title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'uploadDate', type: 'date'}),
    defineField({name: 'transcript', type: 'text', rows: 6, description: 'Recommended – makes the video readable by search and AI engines.'}),
    ...meta,
  ],
  preview: preview('Video'),
})

export const postsSection = defineType({
  name: 'postsSection',
  title: 'Latest blog posts',
  type: 'object',
  icon: DocumentsIcon,
  fields: [
    ...common,
    defineField({name: 'category', type: 'reference', to: [{type: 'category'}], description: 'Optional – only posts in this category.'}),
    defineField({name: 'limit', type: 'number', initialValue: 3, validation: (rule) => rule.min(1).max(12)}),
    defineField({name: 'cta', title: 'Button', type: 'link'}),
    ...meta,
  ],
  preview: preview('Latest posts'),
})

export const socialSection = defineType({
  name: 'socialSection',
  title: 'Instagram / social feed',
  type: 'object',
  icon: StarIcon,
  fields: [
    ...common,
    defineField({name: 'cta', title: 'Button', type: 'link'}),
    defineField({name: 'items', type: 'array', of: [defineArrayMember({type: 'reference', to: [{type: 'portfolioItem'}]})]}),
    ...meta,
  ],
  preview: preview('Social feed'),
})

export const pageSections = [
  heroSection,
  textImageSection,
  servicesSection,
  featuresSection,
  gallerySection,
  testimonialsSection,
  faqSection,
  ctaSection,
  artistSection,
  contactSection,
  videoSection,
  postsSection,
  socialSection,
]
