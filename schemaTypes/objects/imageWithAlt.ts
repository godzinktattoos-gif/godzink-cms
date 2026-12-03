import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'

/**
 * Image with required alt text. Alt text is one of the strongest image-SEO and
 * accessibility signals, and AI answer engines read it to understand the picture.
 */
export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description:
        'Describe what is in the image for search engines and screen readers, e.g. "Black and grey lion and cobra half-sleeve tattoo on a shoulder". Avoid "image of…".',
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as {asset?: unknown} | undefined
          if (parent?.asset && !alt) return 'Alt text is required for SEO and accessibility'
          if (alt && alt.length > 150) return {message: 'Keep alt text under ~125 characters', level: 'warning'} as never
          return true
        }),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      description: 'Optional visible caption.',
    }),
  ],
  preview: {
    select: {media: 'asset', title: 'alt', subtitle: 'caption'},
    prepare: ({media, title, subtitle}) => ({media, title: title || '⚠ Missing alt text', subtitle}),
  },
})
