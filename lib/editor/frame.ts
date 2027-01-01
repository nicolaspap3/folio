import "server-only";
import { escapeHtml } from "@/lib/site/clean";
import { bodyClasses } from "@/lib/site/css";
import { imagesHost } from "@/lib/site/images";

/**
 * The empty page inside the editor's frame. Our script fills it with the site.
 * The frame has no origin of its own, and this policy lets it run that one
 * script and nothing else, so a site could never run code in here.
 */
export function frameDocument(origin: string): string {
  const host = imagesHost();
  const script = `${origin}/editor-frame.js`;
  const policy = [
    "default-src 'none'",
    `script-src ${script}`,
    `font-src ${origin}`,
    `img-src ${host ? `https://${host}` : "'none'"}`,
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${escapeHtml(policy)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your page</title>
</head>
<body class="${bodyClasses}">
<main></main>
<script src="${escapeHtml(script)}"></script>
</body>
</html>`;
}
