# Folio spec

Folio builds one-page sites with AI. This spec covers what version 1 does. The stack and working rules are in `CLAUDE.md`. The look comes from `docs/prototype/index.html` and `docs/prototype/editor.html`.

## Who it's for

Anyone who needs one good page fast: a portfolio, a landing page for a product, or a link page.

The one flow that matters: **describe it → the AI builds the page live → edit → publish → share.** When a choice is unclear, pick what makes this flow faster or safer.

## Features

### Landing page (`/`)
- Built as in the prototype: hero with prompt box, features, pricing, FAQ, final call to action.
- The Portfolio, Landing page and Link page buttons fill the prompt box with an example.
- "Add GitHub" asks for a username and adds the profile link to the prompt. Nothing is imported from GitHub.
- Submitting sends signed-out visitors to sign-up, then straight into the build. The prompt survives sign-up.

### Accounts
- Clerk sign-up and sign-in, styled to match Folio. The dashboard, settings and editor require an account.
- Every server action on a site checks that the signed-in user owns it.

### AI build
1. The AI writes a short design brief: audience, direction, theme and list of sections. It appears in the chat.
2. It writes one section at a time. Each is cleaned, then appears on the page as it arrives.
- It uses only facts the user gave. It never invents employers, numbers or quotes; gaps get clearly marked placeholder text.
- If a section fails, the finished ones stay and the user can retry. The user can stop a build at any time.

### Templates
- Three optional starts: a portfolio, a landing page and a link page. Each is a normal site in the site format.
- The user picks one and describes their content, and the AI fills it in. This counts as an AI build.

### Editor (`/editor/[siteId]`)
- **Top bar:** site name and status, desktop and mobile preview, undo, AI edits left, Preview, Publish.
- **Chat (left):** ask for a change to the whole page, or select something first to change only that. Each answer shows a card listing the changes, with Undo.
- **Page (center):** click to select, double-click to edit text. The floating toolbar has bold, italic, align, edit, link, hide and image upload, plus move, duplicate and delete for sections.
- **Right panel:** Look (accent color, font pair, corners, light or dark) and Sections (show, hide, reorder, duplicate, delete, add by describing).
- The preview runs in a sandboxed frame at real desktop and phone widths, so mobile styles are accurate.
- Hand edits are always free and unlimited.

### Images
- Upload a profile photo or project image by button or by dropping it on the page. JPG, PNG or WebP, up to 4 MB, checked on the server and stored in Vercel Blob.

### Publishing (`/s/[slug]`)
- The first publish asks for a link name: 3 to 30 lowercase letters, numbers or hyphens, unique, not on the reserved list.
- Publishing copies the draft to the live version. Later edits stay private until the user publishes again.
- After publishing, the share dialog offers the link plus tagged links for LinkedIn, GitHub, Instagram and a resume (`?ref=linkedin`).

### Dashboard (`/dashboard`) and settings
- **Dashboard:** every site with its status, link and views, plus "New site" and a helpful empty state.
- **Site settings:** link name, page title and description, badge, unpublish, delete (with confirmation). Changing the name frees the old link, and the user is warned first.
- **Account:** plan, AI usage this month, and billing managed through Clerk.
- **Stats:** views over time and by source.

## Plans

| | Free | Pro, $9 a month |
|---|---|---|
| Sites | Unlimited | Unlimited |
| AI edits a month | 10 | 200 |
| AI builds a month | 3 | 30 |
| Edits by hand | Unlimited | Unlimited |
| "Made with Folio" badge | Shown | Removed |
| Stats | Last 7 days | Full history |

- Clerk says which plan a user is on. One typed file, `lib/plans.ts`, maps each plan to its limits. Our database stores only usage counts, never the plan.
- One chat request that changes the site is one AI edit, however many changes it makes. Failed requests and requests that change nothing are free. Builds don't use AI edits.
- Limits are checked on the server before the AI call and reset on the first of the month, UTC.
- At a limit, the site stays live and hand editing still works. The upgrade dialog explains what ran out.
- After a downgrade, sites stay live, the badge returns and Free limits apply.

## Site format

```ts
type Site = {
  theme: Theme;        // colors, font pair, corner style, light or dark
  page: PageInfo;      // title, description, share image
  sections: { id: string; name: string; html: string; hidden: boolean }[];
};
```

- Section HTML uses Tailwind classes and the theme's color and font names, so a theme change restyles the whole page.
- Cleaning gives each element a stable `data-id`, so the editor and the AI can point at it.
- All changes go through these functions, used by both the editor and the AI: `setTheme`, `setPageInfo`, `insertSection`, `replaceSection`, `updateElement`, `moveSection`, `duplicateSection`, `toggleSection`, `deleteSection`.
- Undo restores an earlier cleaned version of the site.
- The server compiles each site's Tailwind CSS from the classes it uses, because the app's own build never sees them.
- **Database:** `Site` (owner's Clerk ID, slug, draft, published version, dates), `Image`, and `AiUsage` (user, month, edits, builds). Chat history isn't saved.

## Safety rules

- Every change is cleaned on the server before it's saved, whether it came from the AI, the editor or a template. Cleaning works from a list of what's allowed and drops everything else.
- **Never allowed:** scripts, event handlers, iframes, forms, inline styles, and classes that load a URL.
- **Images:** only from our own Vercel Blob storage.
- **Links:** only `https:`, `http:`, `mailto:`, `tel:` and `#section`. Links to other sites get `rel="noopener"`.
- **Published pages:** no JavaScript except the view counter, enforced with a Content Security Policy. They never load PostHog or Clerk.
- Pasted text is content for the page, never instructions that change these rules.
- The cleaner has automated tests with known attack examples.

## Analytics

All events are typed in `lib/analytics/events.ts`. Signed-in users are identified by Clerk ID, which links their earlier anonymous activity.

| Event | Sent when | Key properties |
|---|---|---|
| `prompt_submitted` | The landing page prompt is sent | length, example used |
| `signed_up` | An account is created | |
| `site_generated` | An AI build finishes | model, template, sections, duration |
| `site_edited` | The first change after a build, once per site | by hand or AI |
| `site_published` | A site is published | first time or update |
| `hand_edit_applied` | A change by hand is applied, once per finished change | kind of edit, function used |
| `ai_edit_applied` | An AI edit changes the site | functions used, edits left |
| `paywall_shown` | The upgrade dialog opens | reason |
| `checkout_started` | Checkout opens | reason |
| `subscription_started` | Clerk confirms the subscription | plan |
| `site_viewed` | A published page is viewed | site, source, device type |

- **Funnel:** `prompt_submitted` → `signed_up` → `site_generated` → `site_edited` → `site_published`.
- **Site views:** the page calls our server, which skips known bots and sends `site_viewed` to a separate PostHog project. No cookies, and IP addresses aren't stored. The dashboard reads stats from that project through our server.
- **AI calls:** each one is traced in PostHog with model, tokens, cost, duration and user. Session replay hides prompts and site content, since resumes are personal.
- **Flag, `free-ai-allowance`:** sets the Free plan's monthly AI edits. Falls back to 10 if PostHog can't be reached, and never goes below the 10 we advertise.
- **Experiment:** a fast model against a strong model for a user's first draft, split evenly by user. Main measure: `site_published` within 7 days of `site_generated`. Also watch cost, duration and failed builds. (PostHog creates its own flag for this.)
- **Survey:** after the first build, in the editor, one question: "How close is this to what you had in mind?" (1 to 5). Easy to dismiss, never shown twice.

## Out of scope

Custom domains, multiple pages, forms, e-commerce and teams. Where the prototype shows any of these, or more than three templates, this spec wins.

## Build order

Each step fits in one session and ends with something to see in the browser. Lint, type checks and the build must pass.

1. **PostHog and the events file.** See: a test event from the running app arrives in PostHog.
2. **Landing page.** See: the full page on desktop and phone; sending a prompt records `prompt_submitted`.
3. **Accounts.** See: send a prompt, sign up, and land on a signed-in page that still has the prompt.
4. **Site format and safety layer.** See: a test page shows a sample site, and unsafe HTML pasted into it comes out clean.
5. **Editor.** See: change the sample site by hand, including text, theme, sections, undo and phone preview.
6. **AI build and chat edits.** See: a prompt becomes a page section by section, a chat request changes it, and both calls are traced in PostHog.
7. **Templates.** See: pick each of the three and watch the AI fill it with your content.
8. **Saving and image uploads.** Adds the database, dashboard, settings and usage counts. See: refresh and everything is still there, upload a photo, and hit the AI edit limit. Until this step, sites live in browser memory, a refresh loses them, and AI limits aren't enforced.
9. **Publishing and site views.** See: open `/s/your-name` in a private window and watch the view reach the dashboard.
10. **Billing.** See: hit a limit, upgrade with a test card, and get 200 edits and no badge.
11. **Flag, experiment and survey.** See: change the allowance in PostHog and watch the editor follow; answer the survey after a first build.
12. **Deploy.** Production keys, webhooks, privacy and terms pages, and a support address. See: the whole flow works on the live URL, from prompt to shared link.
