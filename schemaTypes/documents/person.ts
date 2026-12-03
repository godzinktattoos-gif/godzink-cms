import {defineArrayMember, defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'
import {GROUPS, seoField} from '../lib/fields'
import {slugOptions, slugValidation} from '../lib/helpers'

/**
 * Artists and blog authors. Detailed, verifiable bios (experience, previous studios,
 * social profiles) are E-E-A-T signals for Google and help AI engines trust and cite you.
 */
export const person = defineType({
  name: 'person',
  title: 'Artist / author',
  type: 'document',
  icon: UserIcon,
  groups: [GROUPS.content, GROUPS.seo],
  fields: [
    defineField({name: 'name', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'slug', type: 'slug', group: 'content', options: slugOptions('name'), description: 'URL: /artists/slug/', validation: (rule) => slugValidation(rule)}),
    defineField({name: 'role', title: 'Role / job title', type: 'string', group: 'content', description: 'e.g. Founder & Lead Tattoo Artist'}),
    defineField({name: 'image', title: 'Photo', type: 'imageWithAlt', group: 'content'}),
    defineField({name: 'shortBio', title: 'Short bio', type: 'text', rows: 3, group: 'content', description: 'One or two sentences – shown in author boxes under blog posts.'}),
    defineField({name: 'bio', title: 'Full bio', type: 'blockContent', group: 'content'}),
    defineField({name: 'quote', title: 'Signature quote', type: 'text', rows: 3, group: 'content'}),
    defineField({name: 'yearsExperience', title: 'Years of experience', type: 'number', group: 'content', validation: (rule) => rule.min(0).integer()}),
    defineField({name: 'careerStartYear', title: 'Tattooing since (year)', type: 'number', group: 'content'}),
    defineField({
      name: 'previousStudios',
      title: 'Previous studios / experience',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          name: 'experience',
          type: 'object',
          fields: [
            defineField({name: 'studio', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'city', type: 'string'}),
            defineField({name: 'url', type: 'url'}),
          ],
          preview: {select: {title: 'studio', subtitle: 'city'}},
        }),
      ],
    }),
    defineField({
      name: 'specialties',
      title: 'Specialties',
      type: 'array',
      group: 'content',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'e.g. Realism, Religious tattoos, Cover-ups (schema.org knowsAbout).',
    }),
    defineField({name: 'credentials', type: 'array', group: 'content', of: [{type: 'string'}], description: 'Certifications, awards, conventions, guest spots.'}),
    defineField({name: 'socialLinks', title: 'Social profiles', type: 'array', group: 'content', of: [defineArrayMember({type: 'socialLink'})]}),
    defineField({name: 'isArtist', title: 'Show on the artists page', type: 'boolean', group: 'content', initialValue: true}),
    seoField,
  ],
  preview: {select: {title: 'name', subtitle: 'role', media: 'image'}},
})
