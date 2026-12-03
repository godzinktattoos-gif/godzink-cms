import {defineArrayMember, defineField, defineType} from 'sanity'
import {ClockIcon} from '@sanity/icons/Clock'
import {PinIcon} from '@sanity/icons/Pin'
import {ShareIcon} from '@sanity/icons/Share'
import {MenuIcon} from '@sanity/icons/Menu'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/

/** schema.org OpeningHoursSpecification */
export const openingHours = defineType({
  name: 'openingHours',
  title: 'Opening hours',
  type: 'object',
  icon: ClockIcon,
  fields: [
    defineField({
      name: 'days',
      type: 'array',
      of: [{type: 'string'}],
      options: {list: DAYS, layout: 'grid'},
      validation: (rule) => rule.required().min(1),
    }),
    defineField({name: 'opens', type: 'string', description: '24h format, e.g. 12:00', validation: (rule) => rule.required().regex(TIME, {name: 'HH:MM'})}),
    defineField({name: 'closes', type: 'string', description: '24h format, e.g. 22:00', validation: (rule) => rule.required().regex(TIME, {name: 'HH:MM'})}),
  ],
  preview: {
    select: {days: 'days', opens: 'opens', closes: 'closes'},
    prepare: ({days, opens, closes}) => ({
      title: Array.isArray(days) && days.length === 7 ? 'Every day' : (days || []).map((d: string) => d.slice(0, 3)).join(', '),
      subtitle: `${opens ?? '?'} – ${closes ?? '?'}`,
    }),
  },
})

/** schema.org PostalAddress */
export const postalAddress = defineType({
  name: 'postalAddress',
  title: 'Address',
  type: 'object',
  icon: PinIcon,
  options: {columns: 2},
  fields: [
    defineField({name: 'streetAddress', title: 'Street address', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'addressLocality', title: 'Locality / sector', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'addressRegion', title: 'City / region', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'state', title: 'State', type: 'string'}),
    defineField({name: 'postalCode', title: 'PIN code', type: 'string'}),
    defineField({name: 'addressCountry', title: 'Country code', type: 'string', initialValue: 'IN', validation: (rule) => rule.length(2)}),
  ],
})

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social profile',
  type: 'object',
  icon: ShareIcon,
  fields: [
    defineField({
      name: 'platform',
      type: 'string',
      options: {list: ['Instagram', 'Facebook', 'YouTube', 'X / Twitter', 'Pinterest', 'LinkedIn', 'Google Business Profile', 'Justdial', 'Other']},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'url', type: 'url', validation: (rule) => rule.required()}),
    defineField({name: 'handle', type: 'string', description: 'Optional, e.g. @godz__ink'}),
  ],
  preview: {select: {title: 'platform', subtitle: 'url'}},
})

export const navItem = defineType({
  name: 'navItem',
  title: 'Menu item',
  type: 'object',
  icon: MenuIcon,
  fields: [
    defineField({name: 'link', type: 'link', validation: (rule) => rule.required()}),
    defineField({name: 'children', title: 'Sub-menu', type: 'array', of: [defineArrayMember({type: 'link'})]}),
  ],
  preview: {
    select: {title: 'link.label', children: 'children'},
    prepare: ({title, children}) => ({title, subtitle: children?.length ? `${children.length} sub-items` : undefined}),
  },
})

/** Inline question & answer (post / category / service specific). */
export const qaPair = defineType({
  name: 'qaPair',
  title: 'Question & answer',
  type: 'object',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'question',
      type: 'string',
      description: 'Phrase it the way people search or ask an assistant, e.g. "How long does a tattoo take to heal?"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'answer',
      type: 'text',
      rows: 4,
      description: 'Start with the direct answer in the first sentence, then add detail.',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {select: {title: 'question', subtitle: 'answer'}},
})
