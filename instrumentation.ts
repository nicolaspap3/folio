import type { Instrumentation } from 'next'

export async function register() {
  // Node runtime only, and not while `next build` is running its workers.
  if (process.env.NEXT_RUNTIME !== 'nodejs' || process.env.NEXT_PHASE === 'phase-production-build') {
    return
  }

  const { startPosthogLogs } = await import('./lib/posthog-logger')
  startPosthogLogs()

  const { startServerErrorTracking } = await import('./lib/analytics/server')
  startServerErrorTracking()
}

export const onRequestError: Instrumentation.onRequestError = async (...args) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || process.env.NEXT_PHASE === 'phase-production-build') {
    return
  }

  const { captureRequestError } = await import('./lib/analytics/server')
  await captureRequestError(...args)
}
