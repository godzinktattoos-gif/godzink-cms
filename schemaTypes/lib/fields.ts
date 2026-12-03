import {defineField} from 'sanity'
import {answerLengthGuide} from './helpers'

/** Standard field groups so every document has the same tabs. */
export const GROUPS = {
  content: {name: 'content', title: 'Content', default: true},
  aeo: {name: 'aeo', title: 'Answers (AEO)'},
  seo: {name: 'seo', title: 'SEO'},
  settings: {name: 'settings', title: 'Settings'},
}

/**
 * Answer-Engine-Optimisation fields. AI assistants (ChatGPT, Perplexity, Google AI
 * Overviews, Gemini, Claude) lift short, self-contained answers, bullet takeaways and
 * Q&A pairs. The website renders these visibly AND as structured data.
 */
export const aeoFields = (opts: {takeaways?: boolean; faqs?: boolean} = {}) => [
  defineField({
    name: 'answerSummary',
    title: 'Direct answer / TL;DR',
    type: 'text',
    rows: 4,
    group: 'aeo',
    description:
      'A 40–60 word, self-contained answer to the main question this page targets. Shown at the top of the page and marked "speakable" for voice assistants. Write it so it makes sense quoted on its own.',
    validation: answerLengthGuide,
  }),
  ...(opts.takeaways === false
    ? []
    : [
        defineField({
          name: 'keyTakeaways',
          title: 'Key takeaways',
          type: 'array',
          group: 'aeo',
          of: [{type: 'string'}],
          description: '3–5 one-line facts. Rendered as a bullet list near the top.',
          validation: (rule) => rule.max(7),
        }),
      ]),
  ...(opts.faqs === false
    ? []
    : [
        defineField({
          name: 'faqs',
          title: 'FAQs',
          type: 'array',
          group: 'aeo',
          of: [{type: 'qaPair'}],
          description: 'Real questions customers ask. Output as FAQPage structured data.',
        }),
      ]),
]

export const seoField = defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'})
