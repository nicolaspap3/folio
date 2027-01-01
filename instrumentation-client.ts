import posthog from "posthog-js";
import { browserCommonProperties } from "@/lib/analytics/browser";

// Leave a missing token unset and the client uninitialized rather than passing an empty or placeholder key.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();

// Published sites (/s/*) never load PostHog; their views are sent from the server.
const isPublishedSite = window.location.pathname.startsWith("/s/");

if (isPublishedSite) {
  // Intentionally no PostHog on published sites.
} else if (token) {
  posthog.init(token, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.includes("eu.")
      ? "https://eu.posthog.com"
      : "https://us.posthog.com",
    defaults: "2026-08-30",
    // Captures unhandled exceptions for Error Tracking
    capture_exceptions: true,
    // Runs on every event, including pageviews and errors
    before_send: (event) =>
      event && {
        ...event,
        properties: { ...event.properties, ...browserCommonProperties() },
      },
    debug: process.env.NODE_ENV === "development",
  });
} else if (process.env.NODE_ENV === "development") {
  console.error(
    "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured"
  );
}
