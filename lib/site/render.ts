import "server-only";
import { createHash } from "node:crypto";
import { escapeHtml } from "./clean";
import { bodyClasses, siteCss } from "./css";
import { fontFaces, type FontName } from "./fonts.generated";
import { imagesHost } from "./images";
import { corners, fontPairs, themeColors } from "./theme";
import type { Site, Theme } from "./types";

const serifs: FontName[] = [
  "Cormorant Garamond", "EB Garamond", "Fraunces", "Playfair Display", "Young Serif",
];

function fontStack(font: FontName): string {
  if (font === "JetBrains Mono") return `"${font}", ui-monospace, monospace`;
  return serifs.includes(font) ? `"${font}", Georgia, serif` : `"${font}", system-ui, sans-serif`;
}

/** The theme's colors, fonts and corners, as the variables that classes use. */
function themeVariables(theme: Theme): string {
  const { display, body } = fontPairs[theme.fonts];
  const variables = Object.entries(themeColors(theme)).map(([name, color]) => `--site-${name}:${color}`);
  variables.push(
    `--site-display:${fontStack(display)}`,
    `--site-body:${fontStack(body)}`,
    `--site-corners:${corners[theme.corners]}`,
    `color-scheme:${theme.mode}`,
  );
  return `:root{${variables.join(";")}}`;
}

/** Browsers only download the files whose characters are on the page. */
function fontFaceCss(font: FontName, origin: string, family: string = font): string[] {
  return fontFaces[font].map(
    ({ file, style, weight, range }) =>
      `@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};font-display:swap;` +
      `src:url("${origin}/site-fonts/${file}") format("woff2");unicode-range:${range}}`,
  );
}

/** Headline fonts under names like `Preview Syne`, for showing font pairs inside Folio itself. */
export function previewFontsCss(origin: string): string {
  const fonts = new Set<FontName>(Object.values(fontPairs).map((pair) => pair.display));
  return [...fonts]
    .flatMap((font) => fontFaceCss(font, origin, `Preview ${font}`))
    .filter((face) => face.includes("font-style:normal"))
    .join("\n");
}

/** What a page is made of. Kept apart so the editor only swaps what a change touched. */
export type SiteParts = {
  /** Font files. Setting these again makes text flash, even when nothing changed. */
  fonts: string;
  variables: string;
  classes: string;
  /** The visible sections, for inside <main>. */
  body: string;
};

/** `origin` is where our fonts are served from. */
export async function renderParts(site: Site, origin: string): Promise<SiteParts> {
  const { display, body } = fontPairs[site.theme.fonts];
  const sections = site.sections
    .filter((section) => !section.hidden)
    .map((section) => `<div id="${escapeHtml(section.id)}">${section.html}</div>`);
  return {
    fonts: [...new Set<FontName>([display, body])].flatMap((font) => fontFaceCss(font, origin)).join("\n"),
    variables: themeVariables(site.theme),
    classes: await siteCss(site),
    body: sections.join("\n"),
  };
}

export type RenderedSite = {
  /** A complete document without any JavaScript. */
  html: string;
  /** The same policy as the one in the document, to send as a header. */
  policy: string;
};

/**
 * Turns a site into a page. `origin` is where our fonts are served from, such
 * as `https://folio.example`. It's spelled out because a sandboxed preview has
 * no origin of its own.
 */
export async function renderSite(site: Site, options: { origin: string }): Promise<RenderedSite> {
  const { origin } = new URL(options.origin);
  // Browsers turn \r\n into \n before they check the hash.
  const parts = await renderParts(site, origin);
  const css = `${parts.variables}\n${parts.fonts}\n${parts.classes}`.replace(/\r\n?/g, "\n");
  const host = imagesHost();

  // If something unsafe ever got past the filter, the browser still refuses to run or load it.
  const policy = [
    "default-src 'none'",
    `style-src 'sha256-${createHash("sha256").update(css).digest("base64")}'`,
    `font-src ${origin}`,
    `img-src ${host ? `https://${host}` : "'none'"}`,
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");

  const { title, description, shareImage } = site.page;
  const head = [
    '<meta charset="utf-8">',
    `<meta http-equiv="Content-Security-Policy" content="${escapeHtml(policy)}">`,
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escapeHtml(title)}</title>`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    '<meta property="og:type" content="website">',
  ];
  if (description) {
    head.push(
      `<meta name="description" content="${escapeHtml(description)}">`,
      `<meta property="og:description" content="${escapeHtml(description)}">`,
    );
  }
  if (shareImage) {
    head.push(
      `<meta property="og:image" content="${escapeHtml(shareImage)}">`,
      '<meta name="twitter:card" content="summary_large_image">',
    );
  }
  head.push(`<style>${css}</style>`);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
${head.join("\n")}
</head>
<body class="${bodyClasses}">
<main>
${parts.body}
</main>
</body>
</html>
`;
  return { html, policy };
}
