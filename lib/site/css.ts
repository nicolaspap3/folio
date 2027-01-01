import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { compile } from "tailwindcss";
import { attributeValues } from "./clean";
import type { Site } from "./types";

/*
 * Makes the CSS for one site. The app's own build never sees the classes in a
 * site, so Tailwind runs here, on the server, for just those classes.
 *
 * Colors, fonts and corners are variables that render.ts fills in from the
 * theme, so this CSS stays the same when the theme changes.
 */

// Also listed in next.config.ts, so these files are there after a deploy.
const tailwind = path.join(process.cwd(), "node_modules/tailwindcss");
const stylesheets: Record<string, Promise<string> | undefined> = {};

const input = `
@layer theme, base, utilities;
@import "theme.css" layer(theme);
@import "preflight.css" layer(base);
@import "utilities.css" layer(utilities);

@theme inline {
  --color-*: initial;
  --color-bg: var(--site-bg);
  --color-surface: var(--site-surface);
  --color-fg: var(--site-fg);
  --color-muted: var(--site-muted);
  --color-line: var(--site-line);
  --color-accent: var(--site-accent);
  --color-on-accent: var(--site-on-accent);
  --color-black: #000;
  --color-white: #fff;

  --font-*: initial;
  --font-display: var(--site-display);
  --font-body: var(--site-body);
  --font-sans: var(--site-body);
  --font-mono: ui-monospace, Menlo, Consolas, monospace;

  --radius-xs: calc(0.125rem * var(--site-corners));
  --radius-sm: calc(0.25rem * var(--site-corners));
  --radius-md: calc(0.375rem * var(--site-corners));
  --radius-lg: calc(0.5rem * var(--site-corners));
  --radius-xl: calc(0.75rem * var(--site-corners));
  --radius-2xl: calc(1rem * var(--site-corners));
  --radius-3xl: calc(1.5rem * var(--site-corners));
  --radius-4xl: calc(2rem * var(--site-corners));
}

@layer base {
  html {
    -webkit-text-size-adjust: 100%;
  }
  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }
  :focus-visible {
    outline: 2px solid var(--site-accent);
    outline-offset: 3px;
  }
}
`;

/** On <body>, so a section without colors of its own still follows the theme. */
export const bodyClasses = "bg-bg font-body text-fg antialiased";

async function loadStylesheet(id: string) {
  if (!["theme.css", "preflight.css", "utilities.css"].includes(id)) {
    throw new Error(`Unexpected stylesheet: ${id}`);
  }
  const content = await (stylesheets[id] ??= readFile(path.join(tailwind, id), "utf8"));
  return { path: id, base: "", content };
}

export async function siteCss(site: Pick<Site, "sections">): Promise<string> {
  const classes = new Set(bodyClasses.split(" "));
  for (const section of site.sections) {
    if (section.hidden) continue;
    for (const value of attributeValues(section.html, "class")) {
      value.split(" ").forEach((name) => classes.add(name));
    }
  }

  // A compiler remembers every class it has seen, so sharing one would mix up sites.
  const compiler = await compile(input, { loadStylesheet });
  const css = compiler.build([...classes].sort());

  // The class filter already stops these. If one ever gets through, no page is better than that page.
  if (/url\(|src\(|image-set\(|@import|<\//i.test(css)) {
    throw new Error("A site's CSS tried to load something or leave its style tag.");
  }
  return css;
}
