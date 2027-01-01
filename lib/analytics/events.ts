/**
 * Every analytics event Folio sends, with its properties. Nothing else in the
 * app names an event. To send one, use:
 *
 * - `captureBrowser` from `lib/analytics/browser.ts` in client components
 * - `captureServer` from `lib/analytics/server.ts` in server code
 *
 * Both helpers are typed from `AnalyticsEvents`, so a wrong name or property
 * fails the type check. Never put prompts, site content, names or emails in a
 * property.
 */

export type TemplateName = "portfolio" | "landing_page" | "link_page";

/** The functions that can change a site. See "Site format" in docs/spec.md. */
export type SiteFunction =
  | "setTheme"
  | "setPageInfo"
  | "insertSection"
  | "replaceSection"
  | "updateElement"
  | "moveSection"
  | "duplicateSection"
  | "toggleSection"
  | "deleteSection";

/** What the user ran into, or wanted, when the upgrade dialog or checkout opened. */
export type UpgradeReason = "ai_edits" | "ai_builds" | "badge" | "stats";

/** What someone changed by hand in the editor. */
export type HandEditKind =
  | "text"
  | "bold"
  | "italic"
  | "align"
  | "link"
  | "element_hide"
  | "element_show"
  | "accent"
  | "fonts"
  | "corners"
  | "mode"
  | "section_move"
  | "section_duplicate"
  | "section_hide"
  | "section_show"
  | "section_delete";

type NoProperties = Record<string, never>;

export type AnalyticsEvents = {
  /** The landing page prompt is sent. */
  prompt_submitted: {
    prompt_length: number;
    /** The example button that filled the prompt box, if one did. */
    example_used: TemplateName | null;
  };
  /** An account is created. Sent once per account, by `lib/account/record-sign-up.ts`. */
  signed_up: NoProperties;
  /** An AI build finishes. */
  site_generated: {
    model: string;
    template: TemplateName | null;
    section_count: number;
    duration_ms: number;
  };
  /** The first change after a build. Sent once per site. */
  site_edited: {
    edited_by: "hand" | "ai";
  };
  /** A site is published. */
  site_published: {
    publish_type: "first" | "update";
  };
  /**
   * A change by hand is applied. Sent once per finished change: when typing
   * ends, not on each keystroke. Undo isn't a change.
   */
  hand_edit_applied: {
    edit_kind: HandEditKind;
    function_used: SiteFunction;
  };
  /** An AI edit changes the site. */
  ai_edit_applied: {
    functions_used: SiteFunction[];
    edits_left: number;
  };
  /** The upgrade dialog opens. */
  paywall_shown: {
    reason: UpgradeReason;
  };
  /** Checkout opens. */
  checkout_started: {
    /** `direct` when checkout opens without the upgrade dialog, such as from pricing. */
    reason: UpgradeReason | "direct";
  };
  /** Clerk confirms the subscription. */
  subscription_started: {
    plan: "pro";
  };
  /** A published page is viewed. Server only, and sent to its own PostHog project. */
  site_viewed: {
    site_id: string;
    source: string;
    device_type: "desktop" | "mobile" | "tablet";
  };
};

export type EventName = keyof AnalyticsEvents;

/** Published sites never load PostHog, so the browser can't send `site_viewed`. */
export type BrowserEventName = Exclude<EventName, "site_viewed">;

/** Carried by every event, including pageviews and errors that PostHog captures itself. */
export type CommonProperties = {
  environment: "dev" | "prod";
  /** True for traffic from our AI test users. */
  simulated: boolean;
};

/** Set in next.config.ts: `prod` only on the live Vercel deployment. */
export const environment: CommonProperties["environment"] =
  process.env.NEXT_PUBLIC_APP_ENVIRONMENT === "prod" ? "prod" : "dev";

/**
 * An AI test user sets the cookie `folio_simulated=1` before its first page
 * load. A cookie, because the browser and the server can both read it.
 */
export function isSimulatedCookie(cookieHeader: string | null | undefined): boolean {
  return (cookieHeader ?? "")
    .split(";")
    .some((cookie) => cookie.trim() === "folio_simulated=1");
}
