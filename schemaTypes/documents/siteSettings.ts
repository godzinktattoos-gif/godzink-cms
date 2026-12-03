import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'
import {lengthGuide} from '../lib/helpers'

const DEFAULT_AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot']

/**
 * Global settings singleton: brand, local-business data (the basis of the
 * TattooParlor / LocalBusiness structured data), navigation, SEO defaults,
 * AI-crawler (AEO) policy and tracking.
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'business', title: 'Business & local SEO'},
    {name: 'contact', title: 'Contact'},
    {name: 'navigation', title: 'Navigation'},
    {name: 'seo', title: 'SEO defaults'},
    {name: 'aeo', title: 'AI search (AEO)'},
    {name: 'integrations', title: 'Tracking & verification'},
  ],
  fields: [
    // ---------- General ----------
    defineField({name: 'siteName', title: 'Site name', type: 'string', group: 'general', validation: (rule) => rule.required()}),
    defineField({name: 'tagline', type: 'string', group: 'general'}),
    defineField({
      name: 'siteUrl',
      title: 'Website URL',
      type: 'url',
      group: 'general',
      description: 'Production URL without trailing slash, e.g. https://godzinktattoos.com',
      validation: (rule) => rule.required().uri({scheme: ['https']}),
    }),
    defineField({name: 'language', title: 'Language (BCP-47)', type: 'string', group: 'general', initialValue: 'en-IN'}),
    defineField({name: 'homePage', title: 'Home page', type: 'reference', to: [{type: 'page'}], group: 'general', validation: (rule) => rule.required()}),
    defineField({name: 'logo', type: 'imageWithAlt', group: 'general', description: 'Primary logo (used in Organization structured data – min 112×112 px).'}),
    defineField({name: 'logoLight', title: 'Logo for dark backgrounds', type: 'imageWithAlt', group: 'general'}),
    defineField({name: 'favicon', type: 'image', group: 'general', description: 'Square PNG, at least 512×512 px.'}),

    // ---------- Business / Local SEO ----------
    defineField({
      name: 'businessType',
      title: 'Business type (schema.org)',
      type: 'string',
      group: 'business',
      initialValue: 'TattooParlor',
      options: {list: ['TattooParlor', 'HealthAndBeautyBusiness', 'LocalBusiness']},
    }),
    defineField({name: 'legalName', title: 'Legal name', type: 'string', group: 'business'}),
    defineField({
      name: 'businessDescription',
      title: 'Business description',
      type: 'text',
      rows: 4,
      group: 'business',
      description: 'Factual 2–3 sentence description: who you are, what you do, where. Used in structured data and llms.txt, so AI assistants describe you accurately.',
    }),
    defineField({name: 'foundingDate', title: 'Founded', type: 'date', group: 'business'}),
    defineField({name: 'founder', type: 'reference', to: [{type: 'person'}], group: 'business'}),
    defineField({name: 'address', type: 'postalAddress', group: 'business'}),
    defineField({
      name: 'geo',
      title: 'Map coordinates',
      type: 'geopoint',
      group: 'business',
      description: 'Exact pin of the studio (right-click the pin in Google Maps to copy the coordinates).',
    }),
    defineField({name: 'googleMapsUrl', title: 'Google Maps link', type: 'url', group: 'business'}),
    defineField({name: 'googleBusinessProfileUrl', title: 'Google Business Profile URL', type: 'url', group: 'business'}),
    defineField({name: 'openingHours', title: 'Opening hours', type: 'array', of: [defineArrayMember({type: 'openingHours'})], group: 'business'}),
    defineField({name: 'openingHoursText', title: 'Opening hours (display text)', type: 'string', group: 'business', description: 'e.g. "Open every day: 12:00 PM – 10:00 PM"'}),
    defineField({name: 'priceRange', title: 'Price range', type: 'string', group: 'business', description: 'e.g. ₹₹ or "₹2,000 – ₹50,000"'}),
    defineField({
      name: 'areaServed',
      title: 'Areas served',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      group: 'business',
      description: 'Cities / areas you want to be found for.',
    }),
    defineField({
      name: 'knowsAbout',
      title: 'Expertise topics',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      group: 'business',
      description: 'Topics you are an authority on (schema.org knowsAbout) – helps AI engines associate you with them.',
    }),
    defineField({name: 'paymentAccepted', type: 'array', of: [{type: 'string'}], options: {layout: 'tags'}, group: 'business'}),
    defineField({
      name: 'aggregateRating',
      title: 'Google rating (optional)',
      type: 'object',
      group: 'business',
      description: 'Only fill in with your real, current Google Business Profile rating.',
      options: {columns: 2},
      fields: [
        defineField({name: 'ratingValue', type: 'number', validation: (rule) => rule.min(1).max(5)}),
        defineField({name: 'reviewCount', type: 'number', validation: (rule) => rule.min(0).integer()}),
      ],
    }),

    // ---------- Contact ----------
    defineField({name: 'phone', type: 'string', group: 'contact', description: 'International format, e.g. +91 99104 29698'}),
    defineField({name: 'whatsappNumber', title: 'WhatsApp number', type: 'string', group: 'contact', description: 'Digits only with country code, e.g. 918745829698'}),
    defineField({name: 'whatsappMessage', title: 'WhatsApp pre-filled message', type: 'string', group: 'contact'}),
    defineField({name: 'email', type: 'string', group: 'contact', validation: (rule) => rule.email()}),
    defineField({name: 'bookingLink', title: 'Booking button', type: 'link', group: 'contact'}),
    defineField({name: 'socialLinks', title: 'Social profiles', type: 'array', of: [defineArrayMember({type: 'socialLink'})], group: 'contact', description: 'Output as "sameAs" in structured data – links your brand entity across the web.'}),

    // ---------- Navigation ----------
    defineField({name: 'mainNav', title: 'Main menu', type: 'array', of: [defineArrayMember({type: 'navItem'})], group: 'navigation'}),
    defineField({name: 'headerCta', title: 'Header button', type: 'link', group: 'navigation'}),
    defineField({name: 'footerNav', title: 'Footer menu', type: 'array', of: [defineArrayMember({type: 'navItem'})], group: 'navigation'}),
    defineField({name: 'footerText', type: 'text', rows: 2, group: 'navigation'}),
    defineField({name: 'copyright', type: 'string', group: 'navigation', description: 'Use {year} for the current year.'}),

    // ---------- SEO defaults ----------
    defineField({
      name: 'seoDefaults',
      title: 'Defaults',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({
          name: 'titleTemplate',
          type: 'string',
          initialValue: '%s - Godz Ink Tattoos & Piercings',
          description: '%s is replaced by the page title.',
          validation: (rule) => rule.required().custom((v) => (v && !v.includes('%s') ? 'Must contain %s' : true)),
        }),
        defineField({name: 'homeTitle', title: 'Home page title', type: 'string', validation: lengthGuide(30, 60, 'Title')}),
        defineField({name: 'metaDescription', title: 'Default meta description', type: 'text', rows: 3, validation: lengthGuide(70, 160, 'Description')}),
        defineField({name: 'ogImage', title: 'Default social share image', type: 'imageWithAlt', description: '1200 × 630 px'}),
        defineField({name: 'twitterHandle', type: 'string', description: 'e.g. @godzink'}),
      ],
    }),
    defineField({
      name: 'allowIndexing',
      title: 'Allow search engines to index the site',
      type: 'boolean',
      group: 'seo',
      initialValue: true,
      description: 'Turn OFF only for a staging site – it adds noindex everywhere and blocks robots.txt.',
    }),
    defineField({
      name: 'robotsExtra',
      title: 'Extra robots.txt rules',
      type: 'text',
      rows: 4,
      group: 'seo',
      description: 'Advanced – appended to the generated robots.txt.',
    }),

    // ---------- AEO ----------
    defineField({
      name: 'llmsSummary',
      title: 'llms.txt summary',
      type: 'text',
      rows: 5,
      group: 'aeo',
      description: 'Plain-language brief for AI assistants, published at /llms.txt together with links to your key pages and posts.',
    }),
    defineField({
      name: 'aiCrawlers',
      title: 'AI crawler access',
      type: 'array',
      group: 'aeo',
      description: 'Allowing these bots lets AI assistants read and cite your site. Blocking removes you from their answers.',
      initialValue: DEFAULT_AI_BOTS.map((userAgent) => ({_type: 'aiCrawler', userAgent, allow: true})),
      of: [
        defineArrayMember({
          name: 'aiCrawler',
          type: 'object',
          fields: [
            defineField({name: 'userAgent', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'allow', type: 'boolean', initialValue: true}),
          ],
          preview: {select: {title: 'userAgent', allow: 'allow'}, prepare: ({title, allow}) => ({title, subtitle: allow ? '✅ allowed' : '⛔ blocked'})},
        }),
      ],
    }),

    // ---------- Integrations ----------
    defineField({name: 'gtmId', title: 'Google Tag Manager ID', type: 'string', group: 'integrations', validation: (rule) => rule.regex(/^GTM-[A-Z0-9]+$/, {name: 'GTM-XXXXXXX'})}),
    defineField({name: 'ga4Id', title: 'GA4 Measurement ID', type: 'string', group: 'integrations', validation: (rule) => rule.regex(/^G-[A-Z0-9]+$/, {name: 'G-XXXXXXX'})}),
    defineField({name: 'googleSiteVerification', title: 'Google Search Console verification code', type: 'string', group: 'integrations'}),
    defineField({name: 'bingSiteVerification', title: 'Bing Webmaster verification code', type: 'string', group: 'integrations'}),
    defineField({name: 'indexNowKey', title: 'IndexNow key', type: 'string', group: 'integrations', description: 'Lets the site ping Bing/Yandex instantly when content is published.'}),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
