import {defineCliConfig} from 'sanity/cli'
import {dataset, projectId} from './env'

export default defineCliConfig({
  api: {projectId, dataset},
  // Hosted Studio URL: https://<studioHost>.sanity.studio
  studioHost: process.env.SANITY_STUDIO_HOSTNAME || 'godzink',
  deployment: {autoUpdates: true},
  typegen: {
    path: './lib/**/*.ts',
    schema: './schema.json',
    generates: './sanity.types.ts',
  },
})
