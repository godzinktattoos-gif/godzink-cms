import type {DefaultDocumentNodeResolver, StructureResolver} from 'sanity/structure'
import {CogIcon} from '@sanity/icons/Cog'
import {ComposeIcon} from '@sanity/icons/Compose'
import {DocumentIcon} from '@sanity/icons/Document'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {ImageIcon} from '@sanity/icons/Image'
import {CommentIcon} from '@sanity/icons/Comment'
import {SparklesIcon} from '@sanity/icons/Sparkles'
import {TagIcon} from '@sanity/icons/Tag'
import {TagsIcon} from '@sanity/icons/Tags'
import {TransferIcon} from '@sanity/icons/Transfer'
import {UserIcon} from '@sanity/icons/User'
import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {JsonLdPreview} from '../components/JsonLdPreview'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Godz Ink')
    .items([
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings')),
      S.divider(),

      S.documentTypeListItem('page').title('Pages').icon(DocumentIcon),

      S.listItem()
        .title('Blog')
        .icon(ComposeIcon)
        .child(
          S.list()
            .title('Blog')
            .items([
              S.documentTypeListItem('post').title('All posts').icon(DocumentsIcon),
              S.listItem()
                .title('Posts by category')
                .icon(TagIcon)
                .child(
                  S.documentTypeList('category')
                    .title('Choose a category')
                    .child((categoryId) =>
                      S.documentList()
                        .title('Posts')
                        .schemaType('post')
                        .filter('_type == "post" && $categoryId in categories[]._ref')
                        .params({categoryId})
                        .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
                    ),
                ),
              S.listItem()
                .title('Drafts & scheduled')
                .icon(ComposeIcon)
                .child(
                  S.documentList()
                    .title('Unpublished / future posts')
                    .schemaType('post')
                    .filter('_type == "post" && (_id in path("drafts.**") || publishedAt > now())'),
                ),
              S.divider(),
              S.documentTypeListItem('category').title('Categories').icon(TagIcon),
              S.documentTypeListItem('person').title('Authors & artists').icon(UserIcon),
            ]),
        ),

      S.listItem()
        .title('Services')
        .icon(SparklesIcon)
        .child(
          S.list()
            .title('Services')
            .items([
              S.listItem()
                .title('Tattoo styles')
                .child(
                  S.documentList()
                    .title('Tattoo styles')
                    .schemaType('service')
                    .filter('_type == "service" && serviceType == "tattoo"')
                    .defaultOrdering([{field: 'order', direction: 'asc'}])
                    .initialValueTemplates([S.initialValueTemplateItem('service-tattoo')]),
                ),
              S.listItem()
                .title('Piercing')
                .child(
                  S.documentList()
                    .title('Piercing')
                    .schemaType('service')
                    .filter('_type == "service" && serviceType == "piercing"')
                    .defaultOrdering([{field: 'order', direction: 'asc'}])
                    .initialValueTemplates([S.initialValueTemplateItem('service-piercing')]),
                ),
              S.divider(),
              S.documentTypeListItem('offer').title('Offers').icon(TagsIcon),
            ]),
        ),

      S.documentTypeListItem('portfolioItem').title('Portfolio').icon(ImageIcon),
      S.documentTypeListItem('testimonial').title('Testimonials').icon(CommentIcon),
      S.documentTypeListItem('faq').title('FAQ library').icon(HelpCircleIcon),
      S.divider(),
      S.documentTypeListItem('redirect').title('Redirects').icon(TransferIcon),
    ])

/** Every SEO-relevant document gets a "Structured data" tab showing the JSON-LD the site will output. */
const JSONLD_TYPES = new Set(['page', 'post', 'category', 'service', 'person', 'siteSettings'])

export const defaultDocumentNode: DefaultDocumentNodeResolver = (S, {schemaType}) =>
  JSONLD_TYPES.has(schemaType)
    ? S.document().views([S.view.form(), S.view.component(JsonLdPreview).title('Structured data').icon(EarthGlobeIcon)])
    : S.document().views([S.view.form()])
