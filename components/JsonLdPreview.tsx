import {useEffect, useState} from 'react'
import {useClient} from 'sanity'
import {Box, Button, Card, Flex, Spinner, Stack, Text} from '@sanity/ui'
import {Code} from '@sanity/ui/code'
import {CATEGORY_QUERY, PAGE_QUERY, PERSON_QUERY, POST_QUERY, SERVICE_QUERY, SETTINGS_QUERY} from '../lib/queries'
import {jsonLdForDocument, type DocLike, type SettingsLike} from '../lib/structured-data'
import {apiVersion} from '../env'

type Props = {document: {displayed: {_id?: string; _rev?: string; _type?: string; slug?: {current?: string}; serviceType?: string}}}

const QUERY_BY_TYPE: Record<string, string> = {
  page: PAGE_QUERY,
  post: POST_QUERY,
  category: CATEGORY_QUERY,
  service: SERVICE_QUERY,
  person: PERSON_QUERY,
}

/**
 * "Structured data" tab: runs the website's own queries + JSON-LD builder against the
 * current draft, so editors can see (and test) the exact schema.org output.
 */
export function JsonLdPreview({document}: Props) {
  const doc = document.displayed
  const client = useClient({apiVersion}).withConfig({perspective: 'drafts'})
  const [json, setJson] = useState<string>()
  const [error, setError] = useState<string>()

  useEffect(() => {
    let alive = true
    async function run() {
      try {
        const settings = (await client.fetch(SETTINGS_QUERY)) as (SettingsLike & {homePageId?: string}) | null
        if (!settings) throw new Error('Fill in and publish Site settings first.')
        let data: DocLike | null
        if (doc._type === 'siteSettings') {
          data = null
        } else {
          const slug = doc.slug?.current
          if (!slug) throw new Error('Add a slug to preview structured data.')
          data = await client.fetch(QUERY_BY_TYPE[doc._type || ''], {slug, serviceType: doc.serviceType || 'tattoo'})
        }
        const homeId = settings.homePageId
        const graph = data
          ? jsonLdForDocument(settings, {...data, isHome: !!homeId && (doc._id || '').replace(/^drafts\./, '') === homeId})
          : jsonLdForDocument(settings, {_type: 'page', slug: '', isHome: true})
        if (alive) {
          setJson(JSON.stringify(graph, null, 2))
          setError(undefined)
        }
      } catch (e) {
        if (alive) setError(e instanceof Error ? e.message : String(e))
      }
    }
    run()
    return () => {
      alive = false
    }
  }, [client, doc._id, doc._rev, doc._type, doc.slug?.current, doc.serviceType])

  if (error)
    return (
      <Box padding={4}>
        <Card padding={4} tone="caution" radius={2}>
          <Text size={1}>{error}</Text>
        </Card>
      </Box>
    )
  if (!json)
    return (
      <Flex padding={5} justify="center">
        <Spinner />
      </Flex>
    )

  return (
    <Box padding={4}>
      <Stack gap={4}>
        <Flex gap={2} align="center" wrap="wrap">
          <Text size={1} muted style={{flex: 1}}>
            JSON-LD the website outputs for this document (draft values). Test it with Google's Rich Results Test or validator.schema.org.
          </Text>
          <Button text="Copy" mode="ghost" fontSize={1} onClick={() => navigator.clipboard?.writeText(json)} />
          <Button
            text="Schema validator ↗"
            mode="ghost"
            fontSize={1}
            as="a"
            href="https://validator.schema.org/"
            target="_blank"
            rel="noreferrer"
          />
        </Flex>
        <Card padding={3} radius={2} tone="transparent" border overflow="auto">
          <Code language="json" size={1}>
            {json}
          </Code>
        </Card>
      </Stack>
    </Box>
  )
}
