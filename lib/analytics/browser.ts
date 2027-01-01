import posthog from "posthog-js";
import {
  environment,
  isSimulatedCookie,
  type AnalyticsEvents,
  type BrowserEventName,
  type CommonProperties,
} from "./events";

/** Added to every browser event by `before_send` in instrumentation-client.ts. */
export function browserCommonProperties(): CommonProperties {
  return { environment, simulated: isSimulatedCookie(document.cookie) };
}

/** Sends one event from the browser. Does nothing when PostHog isn't configured. */
export function captureBrowser<Name extends BrowserEventName>(
  event: Name,
  properties: AnalyticsEvents[Name],
): void {
  posthog.capture(event, properties);
}

/** Links this browser's events, including earlier signed-out ones, to a Clerk user ID. */
export function identifyUser(userId: string): void {
  if (!posthog.__loaded) return;
  // Someone else was signed in here before. Keep the two people apart.
  if (posthog._isIdentified() && posthog.get_distinct_id() !== userId) posthog.reset();
  posthog.identify(userId);
}

/** After signing out, starts a new anonymous visitor. Does nothing for one who never signed in. */
export function forgetUser(): void {
  if (posthog.__loaded && posthog._isIdentified()) posthog.reset();
}

/** Reports an error that our own code caught. Uncaught errors are reported automatically. */
export function captureBrowserError(error: unknown): void {
  posthog.captureException(error);
}
