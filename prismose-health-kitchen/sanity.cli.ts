import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '514vf6p0',
    dataset: 'production'
  },
  deployment: {
    appId: 'z2669w41cplzs4npmes8ngmm',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  }
})
