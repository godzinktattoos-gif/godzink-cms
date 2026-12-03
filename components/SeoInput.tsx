import {useEffect, useState} from 'react'
import {useClient, useFormValue, type ObjectInputProps} from 'sanity'
import {Badge, Box, Card, Flex, Stack, Text} from '@sanity/ui'
import {pathFor} from '../lib/paths'
import {apiVersion, siteUrl} from '../env'

type SeoValue = {metaTitle?: string; metaDescription?: string; focusKeyword?: string; noIndex?: boolean}
type DocValue = {
  _type?: string
  title?: string
  name?: string
  slug?: {current?: string}
  serviceType?: string
  excerpt?: string
  shortDescription?: string
  description?: string
}

const TITLE_MAX = 60
const DESC_MAX = 160

function truncate(s: string, n: number) {
  return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s
}

function Check({ok, children}: {ok: boolean; children: React.ReactNode}) {
  return (
    <Flex gap={2} align="center">
      <Badge tone={ok ? 'positive' : 'caution'} fontSize={0}>
        {ok ? '✓' : '!'}
      </Badge>
      <Text size={1}>{children}</Text>
    </Flex>
  )
}

/**
 * Renders the normal SEO fields plus a live Google result preview and a short
 * keyword checklist, so editors can see exactly how a page will appear in search.
 */
export function SeoInput(props: ObjectInputProps) {
  const value = (props.value || {}) as SeoValue
  const doc = (useFormValue([]) || {}) as DocValue
  const client = useClient({apiVersion})
  const [template, setTemplate] = useState('%s - Godz Ink Tattoos & Piercings')
  const [homeId, setHomeId] = useState<string | undefined>()

  useEffect(() => {
    let alive = true
    client
      .fetch<{titleTemplate?: string; homeId?: string} | null>(`*[_id == "siteSettings"][0]{"titleTemplate": seoDefaults.titleTemplate, "homeId": homePage._ref}`)
      .then((s) => {
        if (!alive || !s) return
        if (s.titleTemplate) setTemplate(s.titleTemplate)
        setHomeId(s.homeId)
      })
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [client])

  const docId = (useFormValue(['_id']) as string | undefined)?.replace(/^drafts\./, '')
  const baseTitle = value.metaTitle || doc.title || doc.name || 'Untitled'
  const isHome = !!homeId && docId === homeId
  const fullTitle = isHome && value.metaTitle ? value.metaTitle : template.includes('%s') ? template.replace('%s', baseTitle) : baseTitle
  const description = value.metaDescription || doc.excerpt || doc.shortDescription || doc.description || ''
  const path = pathFor({_type: doc._type, slug: doc.slug, serviceType: doc.serviceType, isHome})
  const url = `${siteUrl}${path}`
  const kw = (value.focusKeyword || '').trim().toLowerCase()
  const slug = doc.slug?.current || ''

  return (
    <Stack gap={4}>
      <Card padding={4} radius={3} shadow={1} tone={value.noIndex ? 'caution' : 'default'}>
        <Stack gap={3}>
          <Flex justify="space-between" align="center">
            <Text size={1} weight="semibold" muted>
              Google preview
            </Text>
            {value.noIndex && <Badge tone="caution">noindex – hidden from search</Badge>}
          </Flex>
          <Text size={1} muted style={{wordBreak: 'break-all'}}>
            {url}
          </Text>
          <Text size={3} style={{color: '#1a0dab'}}>
            {truncate(fullTitle, TITLE_MAX + 5)}
          </Text>
          <Text size={1} style={{color: '#4d5156'}}>
            {description ? truncate(description, DESC_MAX) : <em>No description yet – Google will pick text from the page.</em>}
          </Text>
        </Stack>
      </Card>

      {kw && (
        <Card padding={3} radius={2} border>
          <Stack gap={2}>
            <Text size={1} weight="semibold">
              Focus keyword: “{value.focusKeyword}”
            </Text>
            <Box>
              <Stack gap={2}>
                <Check ok={fullTitle.toLowerCase().includes(kw)}>In the meta title</Check>
                <Check ok={description.toLowerCase().includes(kw)}>In the meta description</Check>
                <Check ok={slug.includes(kw.replace(/\s+/g, '-'))}>In the URL slug</Check>
                <Check ok={fullTitle.length <= TITLE_MAX}>Title fits ({fullTitle.length}/{TITLE_MAX})</Check>
                <Check ok={description.length >= 70 && description.length <= DESC_MAX}>
                  Description length ({description.length}/{DESC_MAX})
                </Check>
              </Stack>
            </Box>
          </Stack>
        </Card>
      )}

      {props.renderDefault(props)}
    </Stack>
  )
}
