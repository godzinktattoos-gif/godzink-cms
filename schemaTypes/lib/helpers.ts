import type {SlugRule, StringRule, TextRule} from 'sanity'

/** Reserved top-level paths the website uses for its own routes – pages can't take these slugs. */
export const RESERVED_SLUGS = ['blog', 'tattoos', 'piercing', 'artists', 'portfolio', 'api', 'studio', 'sitemap.xml', 'robots.txt', 'llms.txt', 'feed']

/** Lower-case, hyphenated, ASCII slug (good for URLs and SEO). */
export function slugify(input: string): string {
  return input
    .toString()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}

export const slugOptions = (source = 'title') => ({source, maxLength: 96, slugify})

/** Slugs must be lower-case kebab-case so URLs stay clean and stable. */
export const slugValidation = (rule: SlugRule, reserved: string[] = []) =>
  rule.required().custom((value) => {
    const current = value?.current
    if (!current) return 'Slug is required'
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(current)) return 'Use lower-case letters, numbers and single hyphens only (e.g. "tattoo-aftercare-guide")'
    if (reserved.includes(current)) return `"${current}" is reserved by the website – pick another slug`
    return true
  })

/** Soft length guidance (warnings, never blocks publishing). */
export const lengthGuide =
  (min: number, max: number, label: string) =>
  (rule: StringRule | TextRule) =>
    rule.custom((value?: string) => {
      if (!value) return true
      const n = value.trim().length
      if (n < min) return {message: `${label}: ${n} characters – aim for ${min}–${max}`, level: 'warning'} as never
      if (n > max) return {message: `${label}: ${n} characters – will likely be truncated (aim for ${min}–${max})`, level: 'warning'} as never
      return true
    })

export const wordCount = (s = '') => s.trim().split(/\s+/).filter(Boolean).length

/** Guidance for "answer-first" summaries used by AI answer engines and featured snippets. */
export const answerLengthGuide = (rule: TextRule) =>
  rule.custom((value?: string) => {
    if (!value) return true
    const n = wordCount(value)
    if (n < 25) return {message: `${n} words – direct answers work best at 40–60 words`, level: 'warning'} as never
    if (n > 80) return {message: `${n} words – keep the direct answer under ~60 words; put detail in the body`, level: 'warning'} as never
    return true
  })
