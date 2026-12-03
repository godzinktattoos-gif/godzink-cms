import {defineField, defineType} from 'sanity'
import {TagIcon} from '@sanity/icons/Tag'
import {GROUPS, aeoFields, seoField} from '../lib/fields'
import {lengthGuide, slugOptions, slugValidation} from '../lib/helpers'

/**
 * Blog categories. Each category gets its own indexable archive page
 * (/blog/category/slug/) with an editable intro, FAQs and SEO – thin, empty
 * archive pages are a common SEO problem, so give each one real content.
 */
export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  icon: TagIcon,
  groups: [GROUPS.content, GROUPS.aeo, GROUPS.seo],
  fields: [
    defineField({name: 'title', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: slugOptions('title'),
      description: 'URL: /blog/category/slug/',
      validation: (rule) => slugValidation(rule),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Short summary shown on the category page and used as the default meta description.',
      validation: (rule) => [rule.required(), lengthGuide(70, 160, 'Description')(rule)],
    }),
    defineField({
      name: 'parent',
      title: 'Parent category',
      type: 'reference',
      to: [{type: 'category'}],
      group: 'content',
      description: 'Optional – for sub-categories (shown in breadcrumbs).',
      options: {
        filter: ({document}) => ({
          filter: '_id != $id && !(_id in path("drafts.**")) && !defined(parent)',
          params: {id: (document._id || '').replace(/^drafts\./, '')},
        }),
      },
    }),
    defineField({name: 'image', type: 'imageWithAlt', group: 'content'}),
    defineField({
      name: 'intro',
      title: 'Intro content',
      type: 'blockContent',
      group: 'content',
      description: '100–300 words above the post list. Gives the archive page unique, rankable content.',
    }),
    defineField({name: 'order', title: 'Menu order', type: 'number', group: 'content', initialValue: 0}),
    defineField({name: 'showInMenu', title: 'Show in blog menu', type: 'boolean', group: 'content', initialValue: true}),
    ...aeoFields({takeaways: false}),
    seoField,
  ],
  orderings: [{title: 'Menu order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}, {field: 'title', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', parent: 'parent.title', media: 'image', slug: 'slug.current'},
    prepare: ({title, parent, media, slug}) => ({title: parent ? `${parent} › ${title}` : title, subtitle: `/blog/category/${slug ?? ''}/`, media}),
  },
})
