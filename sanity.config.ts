import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'

import {schemaTypes} from './schemaTypes'
import {structure, defaultDocumentNode} from './structure'
import {SINGLETON_TYPES} from './structure/singletons'
import {apiVersion, dataset, projectId} from './env'

export default defineConfig({
  name: 'default',
  title: 'Godz Ink – Content & SEO',

  projectId,
  dataset,

  plugins: [
    structureTool({structure, defaultDocumentNode}),
    visionTool({defaultApiVersion: apiVersion}),
  ],

  schema: {
    types: schemaTypes,
    // Singletons (Site settings) can't be created from the global "+ Create" menu
    templates: (templates) => [
      ...templates.filter(({schemaType}) => !SINGLETON_TYPES.has(schemaType)),
      {id: 'service-tattoo', title: 'Tattoo style', schemaType: 'service', value: {serviceType: 'tattoo'}},
      {id: 'service-piercing', title: 'Piercing service', schemaType: 'service', value: {serviceType: 'piercing'}},
    ],
  },

  document: {
    // Singletons only get publish / discard / restore – never delete or duplicate
    actions: (input, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? input.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
