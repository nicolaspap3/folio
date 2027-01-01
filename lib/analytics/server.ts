import "server-only";
import { createHash } from "node:crypto";
import type { Instrumentation } from "next";
import { after } from "next/server";
import { cookieStoreFromHeader, PostHog, readPostHogCookie } from "posthog-node";
import {
  environment,
  isSimulatedCookie,
  type AnalyticsEvents,
  type CommonProperties,
  type EventName,
} from "./events";

const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
const appToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();

function createClient(token: string, enableExceptionAutocapture: boolean): PostHog {
  const client = new PostHog(token, {
    host,
    enableExceptionAutocapture,
    // Give up quickly: analytics must never hold up a request.
    requestTimeout: 3000,
    fetchRetryCount: 1,
    beforeSend: (event) => ({
      ...event,
      // `simulated` is only missing on uncaught errors, which belong to no request.
      properties: { simulated: false, ...event.properties, environment },
    }),
  });
  client.on("error", (error) => console.warn("PostHog could not send an event:", error));
  return client;
}

function warnMissing(name: string): undefined {
  if (process.env.NODE_ENV !== "production") {
    console.warn(
      `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`,
    );
  }
}

// One client per process. `undefined` means not created yet, `null` means not configured.
let appClient: PostHog | null | undefined;
let siteViewsClient: PostHog | null | undefined;

function getAppClient(): PostHog | null {
  if (appClient === undefined) {
    if (!appToken) warnMissing("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN");
    appClient = appToken ? createClient(appToken, true) : null;
  }
  return appClient;
}

/** Site views go to their own project. Without its token they are dropped, never mixed in. */
function getSiteViewsClient(): PostHog | null {
  if (siteViewsClient === undefined) {
    const token = process.env.POSTHOG_SITE_VIEWS_PROJECT_TOKEN?.trim();
    if (!token) warnMissing("POSTHOG_SITE_VIEWS_PROJECT_TOKEN");
    siteViewsClient = token ? createClient(token, false) : null;
  }
  return siteViewsClient;
}

/** Called once from instrumentation.ts, so uncaught errors are reported from the start. */
export function startServerErrorTracking(): void {
  getAppClient();
}

/** Sends what is queued after the response, so the user never waits for it. */
function flushAfterResponse(client: PostHog): void {
  try {
    after(() => client.flush());
  } catch {
    // Not inside a request.
    void client.flush();
  }
}

type ServerContext<Name extends EventName> = {
  /** From the request's cookie: `isSimulatedCookie(request.headers.get("cookie"))`. */
  simulated: CommonProperties["simulated"];
} & (Name extends "site_viewed"
  ? // Visitors of published sites are never identified.
    { distinctId?: never }
  : // The Clerk user ID, or the PostHog ID of a signed-out visitor.
    { distinctId: string });

/** Sends one event from the server. Does nothing when PostHog isn't configured. */
export function captureServer<Name extends EventName>(
  event: Name,
  properties: AnalyticsEvents[Name],
  context: ServerContext<Name>,
): void {
  const client = event === "site_viewed" ? getSiteViewsClient() : getAppClient();
  if (!client) return;
  client.capture({
    event,
    distinctId: context.distinctId,
    properties: { ...properties, simulated: context.simulated },
  });
  flushAfterResponse(client);
}

/** The same valid UUID for the same key, every time. */
function stableUuid(key: string): string {
  const hex = createHash("sha256").update(key).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

/**
 * For events that happen once per user. Calling it again with the same user and
 * `occurredAt` is safe: PostHog merges events with the same ID, name, user and day.
 *
 * Waits for PostHog, so call it inside `after`. Returns whether the event arrived.
 */
export async function captureServerOnce<Name extends Exclude<EventName, "site_viewed">>(
  event: Name,
  properties: AnalyticsEvents[Name],
  context: { distinctId: string; simulated: boolean; occurredAt: Date },
): Promise<boolean> {
  const client = getAppClient();
  if (!client) return false;

  const uuid = stableUuid(`${event}:${context.distinctId}`);
  // `flush()` resolves even when sending failed. An event arrived if it left the
  // queue and nothing was reported lost. An unrelated error only means one more try.
  let leftQueue = false;
  let failed = false;
  const stopListening = [
    client.on("flush", (messages: { uuid?: string }[]) => {
      if (messages.some((message) => message.uuid === uuid)) leftQueue = true;
    }),
    client.on("error", () => {
      failed = true;
    }),
  ];
  try {
    client.capture({
      event,
      distinctId: context.distinctId,
      uuid,
      timestamp: context.occurredAt,
      properties: { ...properties, simulated: context.simulated },
    });
    await client.flush();
  } catch {
    // Already logged by the client's own error listener.
    failed = true;
  } finally {
    stopListening.forEach((stop) => stop());
  }
  return leftQueue && !failed;
}

/** Reports errors thrown while rendering, in route handlers and in server actions. */
export const captureRequestError: Instrumentation.onRequestError = async (
  error,
  request,
  context,
) => {
  const client = getAppClient();
  if (!client || !appToken) return;

  const header = request.headers.cookie;
  const cookies = Array.isArray(header) ? header.join("; ") : (header ?? "");
  // Links the error to the visitor's browser events.
  const visitor = readPostHogCookie(cookieStoreFromHeader(cookies), appToken);

  await client.captureExceptionImmediate(error, {
    distinctId: visitor?.distinctId,
    // Signed-out visitors don't get a person profile, as in the browser.
    options: { process_person_profile: visitor?.isIdentified ?? false },
    properties: {
      simulated: isSimulatedCookie(cookies),
      ...(visitor?.sessionId && { $session_id: visitor.sessionId }),
      // No query string: it can hold personal data.
      request_path: request.path.split("?")[0],
      request_method: request.method,
      route_path: context.routePath,
      route_type: context.routeType,
    },
  });
};
