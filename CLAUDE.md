# Folio

An AI site builder for one-page sites: portfolios, landing pages and link pages. A user describes what they need or pastes a resume, an AI agent designs and writes the page section by section, the user edits it by hand or by asking, and one click publishes it.

## Stack

- Next.js (App Router), TypeScript (strict), Tailwind
- Prisma ORM (current stable version) with Prisma Postgres
- Clerk for auth and billing
- PostHog for events, error tracking, session replay, LLM analytics, feature flags, experiments and surveys
- OpenAI through the OpenAI SDK
- Vercel Blob for images, deployed on Vercel
- No UI component library, no editor library

## Working

- Before you say a step is done, make sure lint, type checks and the build pass.

## Design

`docs/prototype/index.html` and `docs/prototype/editor.html` are the visual source of truth. Copy their colors, fonts (Geist and Newsreader), spacing and components. Screens without a prototype reuse the same tokens. Never invent a new look.

## Product quality

Treat this as a real product with paying users, not a demo.

- The prototype sets the look, not the limits. If a screen or state is missing (loading, empty, error, success, 404, phone sizes), design it in the same style.
- Small touches that make it feel finished are your call: helpful empty states, clear error messages, confirmations before deleting, keyboard focus, sensible defaults.
- New features are not. If something outside the spec would help, suggest it and wait.
- At the end of each step, list in a line or two what you added that I didn't ask for.

## Sites

- A site is a list of sections (each with a name and its HTML), plus a theme and page info. Section HTML uses Tailwind classes and the theme's colors and fonts.
- Every change to a site is cleaned before it's saved: no scripts, event handlers, iframes or forms, and images only from our own storage. Normal links to other sites (GitHub, LinkedIn) are fine.
- The editor and the AI change a site through the same small set of functions. Nothing edits a site any other way.
- Published sites live at `/s/their-name` and load no JavaScript except the view counter.

## Rules (ask before changing these)

- Plans and limits come from Clerk, never from our database.
- All analytics events are defined in one typed file. Nothing sends an event by typing its name somewhere else.
- Published sites never load PostHog or Clerk. Our server sends each view to PostHog as `site_viewed`, in a separate PostHog project.
- Every AI call is traced in PostHog.
- Never commit secrets. Keep `.env.example` up to date.
- Before using Clerk, PostHog or Prisma, read their installed skill or current docs. Don't rely on memory.

## Spec

The spec and the build order are in `docs/spec.md`. Before you start a step, read that step there.

<!-- posthog:setup:start -->
## PostHog

This folder sends data to PostHog project 428731 on https://eu.posthog.com, set in `posthog.json`. Start PostHog tasks with these commands:

- Adding tracking for a new feature: `hog skills read instrument-product-analytics`
- Feature flags and experiments: `hog skills read instrument-feature-flags`, `hog skills read instrument-experiments`
- Debugging errors (error tracking): `hog skills read instrument-error-tracking`
- Logs, metrics, and tracing (APM): `hog skills read instrument-logs`, `hog skills read instrument-metrics`, `hog skills read instrument-tracing`
- Querying data from other tools (data warehouse): `hog skills read instrument-data-warehouse`
- Tracking how agents use an MCP server (MCP analytics): `hog skills read instrument-mcp-analytics`
- Checking metrics or answering product questions: pass the HogQL on stdin, as in `hog query run - < query.sql` (see `hog skills search query data` for how to write HogQL)
- Sending PostHog's browser requests through the app's own domain (reverse proxy): `hog skills read instrument-reverse-proxy`
- Anything else: `hog skills search <keywords>`
<!-- posthog:setup:end -->
