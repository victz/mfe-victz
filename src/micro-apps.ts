import { registerMicroApps, start } from 'qiankun'

const MICRO_APP_CONTAINER = '#micro-app-container'

const microApps = [
  {
    name: 'admin',
    entry: import.meta.env.VITE_ADMIN_ENTRY ?? '//localhost:5174',
    container: MICRO_APP_CONTAINER,
    activeRule: '/admin',
    props: {
      basename: '/admin',
    },
  },
  {
    name: 'portal',
    entry: import.meta.env.VITE_PORTAL_ENTRY ?? '//localhost:5175',
    container: MICRO_APP_CONTAINER,
    activeRule: '/portal',
    props: {
      basename: '/portal',
    },
  },
]

let microAppsStarted = false

export function startMicroApps() {
  if (microAppsStarted) {
    return
  }

  microAppsStarted = true

  registerMicroApps(microApps)

  start({
    prefetch: 'all',
    sandbox: {
      experimentalStyleIsolation: true,
    },
  })
}
