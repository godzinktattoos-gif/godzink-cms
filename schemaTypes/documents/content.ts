import {defineArrayMember, defineField, defineType} from 'sanity'
import {CommentIcon} from '@sanity/icons/Comment'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {ImageIcon} from '@sanity/icons/Image'
import {TagsIcon} from '@sanity/icons/Tags'
import {TransferIcon} from '@sanity/icons/Transfer'
import {slugOptions, slugValidation} from '../lib/helpers'

const PLACEMENTS = ['Forearm', 'Full sleeve', 'Half sleeve', 'Upper arm', 'Shoulder', 'Chest', 'Back', 'Thigh', 'Calf', 'Hand', 'Wrist', 'Neck', 'Ankle', 'Rib', 'Other']

/** A single tattoo / piercing photo. Individual, well-described images rank in Google Images and image-based AI answers. */
export const portfolioItem = defineType({
  name: 'portfolioItem',
  title: 'Portfolio piece',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required(), description: 'e.g. "Lion & cobra half-sleeve"'}),
    defineField({name: 'slug', type: 'slug', options: slugOptions('title'), validation: (rule) => slugValidation(rule)}),
    defineField({name: 'image', type: 'imageWithAlt', validation: (rule) => rule.required()}),
    defineField({name: 'moreImages', title: 'More angles / healed photos', type: 'array', of: [defineArrayMember({type: 'imageWithAlt'})], options: {layout: 'grid'}}),
    defineField({name: 'styles', title: 'Styles', type: 'array', of: [defineArrayMember({type: 'reference', to: [{type: 'service'}]})]}),
    defineField({name: 'artist', type: 'reference', to: [{type: 'person'}]}),
    defineField({name: 'placement', type: 'string', options: {list: PLACEMENTS}}),
    defineField({name: 'description', type: 'text', rows: 3, description: 'The story or idea behind the piece – unique text helps it rank.'}),
    defineField({name: 'sessions', title: 'Number of sessions', type: 'number'}),
    defineField({name: 'completedAt', title: 'Completed on', type: 'date'}),
    defineField({name: 'tags', type: 'array', of: [{type: 'string'}], options: {layout: 'tags'}}),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
  ],
  orderings: [{title: 'Newest', name: 'completedDesc', by: [{field: 'completedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'image.alt', media: 'image'}},
})

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({name: 'name', title: 'Client name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'location', type: 'string'}),
    defineField({name: 'quote', type: 'text', rows: 6, validation: (rule) => rule.required()}),
    defineField({name: 'rating', type: 'number', options: {list: [5, 4, 3, 2, 1]}, description: 'Only if the client actually gave a star rating.'}),
    defineField({name: 'source', type: 'string', options: {list: ['Google', 'Instagram', 'Facebook', 'Justdial', 'In person']}}),
    defineField({name: 'sourceUrl', title: 'Link to original review', type: 'url'}),
    defineField({name: 'date', type: 'date'}),
    defineField({name: 'photo', type: 'imageWithAlt'}),
    defineField({name: 'service', title: 'Service / style', type: 'reference', to: [{type: 'service'}]}),
    defineField({name: 'featured', type: 'boolean', initialValue: true}),
  ],
  preview: {select: {title: 'name', subtitle: 'quote', media: 'photo'}},
})

/**
 * Reusable FAQ library. A short, direct answer is what featured snippets, voice
 * assistants and AI overviews quote – put detail in the optional long answer.
 */
export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    defineField({name: 'question', type: 'string', validation: (rule) => rule.required(), description: 'Write it as people ask it, ending with "?"'}),
    defineField({
      name: 'answer',
      title: 'Short answer',
      type: 'text',
      rows: 4,
      description: 'Lead with the direct answer (yes / no / the number), in 1–3 sentences (≈ 30–60 words). Used in FAQPage structured data.',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'details', title: 'Longer answer (optional)', type: 'blockContent'}),
    defineField({
      name: 'topic',
      type: 'string',
      options: {list: ['Booking', 'Pain', 'Pricing', 'Aftercare', 'Safety & age', 'Design', 'Cover-ups', 'Piercing', 'General']},
    }),
    defineField({name: 'order', type: 'number', initialValue: 0}),
  ],
  orderings: [{title: 'Order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'question', subtitle: 'topic'}},
})

export const offer = defineType({
  name: 'offer',
  title: 'Offer',
  type: 'document',
  icon: TagsIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required(), description: 'e.g. "On Religious Tattoos"'}),
    defineField({name: 'discountValue', title: 'Discount', type: 'number', validation: (rule) => rule.required().min(0)}),
    defineField({
      name: 'discountType',
      type: 'string',
      initialValue: 'percent',
      options: {list: [{title: '% off', value: 'percent'}, {title: '₹ off', value: 'amount'}], layout: 'radio', direction: 'horizontal'},
    }),
    defineField({name: 'description', type: 'text', rows: 2}),
    defineField({name: 'services', title: 'Applies to', type: 'array', of: [defineArrayMember({type: 'reference', to: [{type: 'service'}]})]}),
    defineField({name: 'validFrom', type: 'datetime'}),
    defineField({name: 'validThrough', type: 'datetime', description: 'The offer disappears from the site automatically after this date.'}),
    defineField({name: 'active', type: 'boolean', initialValue: true}),
    defineField({name: 'terms', type: 'text', rows: 2}),
  ],
  preview: {
    select: {title: 'title', value: 'discountValue', type: 'discountType', active: 'active'},
    prepare: ({title, value, type, active}) => ({
      title: `${type === 'amount' ? `₹${value}` : `${value}%`} off – ${title}`,
      subtitle: active ? 'Active' : 'Inactive',
    }),
  },
})

/** SEO-safe redirects (301/308) – add one whenever a published URL changes or a page is removed. */
export const redirect = defineType({
  name: 'redirect',
  title: 'Redirect',
  type: 'document',
  icon: TransferIcon,
  fields: [
    defineField({
      name: 'source',
      title: 'From (old path)',
      type: 'string',
      description: 'Path only, e.g. /old-page/',
      validation: (rule) => rule.required().regex(/^\/\S*$/, {name: 'path starting with /'}),
    }),
    defineField({
      name: 'destination',
      title: 'To (new path or URL)',
      type: 'string',
      validation: (rule) => rule.required().regex(/^(\/\S*|https?:\/\/\S+)$/, {name: 'path or URL'}),
    }),
    defineField({name: 'permanent', title: 'Permanent (301/308)', type: 'boolean', initialValue: true, description: 'Keep ON for SEO – it passes ranking signals to the new URL.'}),
    defineField({name: 'note', type: 'string'}),
  ],
  preview: {
    select: {source: 'source', destination: 'destination', permanent: 'permanent'},
    prepare: ({source, destination, permanent}) => ({title: `${source} → ${destination}`, subtitle: permanent ? 'Permanent' : 'Temporary'}),
  },
})
