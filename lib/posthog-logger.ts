import { SeverityNumber, type Logger } from '@opentelemetry/api-logs'
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs'

// Server-only (Node runtime). Exports only the lines emitted through `posthogLogger`;
// the app's own console/logging output is not routed here.

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim().replace(/\/+$/, '')

let loggerProvider: LoggerProvider | undefined
let logger: Logger | undefined

if (token && host) {
  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ 'service.name': 'folio' }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }),
      }),
    ],
  })
  // Take the logger from the provider we built, not the global `logs` API.
  logger = loggerProvider.getLogger('folio-server')
} else if (process.env.NODE_ENV !== 'production') {
  const missing = [
    !token && 'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN',
    !host && 'NEXT_PUBLIC_POSTHOG_HOST',
  ].filter(Boolean)
  for (const name of missing) {
    console.warn(
      `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`,
    )
  }
}

type LogAttributes = Record<string, string | number | boolean>

function emit(severityNumber: SeverityNumber, severityText: string, body: string, attributes?: LogAttributes) {
  try {
    logger?.emit({ body, severityNumber, severityText, attributes })
  } catch {
    // Logging must never affect the app.
  }
}

export const posthogLogger = {
  info: (body: string, attributes?: LogAttributes) => emit(SeverityNumber.INFO, 'INFO', body, attributes),
  warn: (body: string, attributes?: LogAttributes) => emit(SeverityNumber.WARN, 'WARN', body, attributes),
  error: (body: string, attributes?: LogAttributes) => emit(SeverityNumber.ERROR, 'ERROR', body, attributes),
}

// Flush only at shutdown, with a short bounded wait and errors swallowed.
async function flushPosthogLogs(timeoutMs = 2000): Promise<void> {
  if (!loggerProvider) return
  try {
    await Promise.race([
      loggerProvider.forceFlush(),
      new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
    ])
  } catch {
    // ignore
  }
}

export function startPosthogLogs() {
  // Emit and move on: never wait on delivery before the server starts serving.
  posthogLogger.info('folio server started', {
    'deployment.environment': process.env.NODE_ENV ?? 'unknown',
  })

  let shuttingDown = false
  const onShutdown = (signal: 'SIGTERM' | 'SIGINT') => {
    if (shuttingDown) return
    shuttingDown = true
    posthogLogger.info('folio server shutting down', { signal })
    void flushPosthogLogs().then(() => {
      // Our listener replaced the default signal behaviour; restore it if nothing else handles the signal.
      if (process.listenerCount(signal) === 0) process.kill(process.pid, signal)
    })
  }
  process.once('SIGTERM', () => onShutdown('SIGTERM'))
  process.once('SIGINT', () => onShutdown('SIGINT'))
}
