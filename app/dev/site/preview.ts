import "server-only";
import type { Removal } from "@/lib/site/clean";
import { insertSection, setTheme } from "@/lib/site/operations";
import { renderSite } from "@/lib/site/render";
import { createSampleSite } from "@/lib/site/sample";
import type { Mode } from "@/lib/site/theme";

export type PreviewInput = { mode: Mode; pasted: string };

export type Preview = {
  /** The whole rendered page. */
  document: string;
  /** What became of the pasted HTML, if there was any. */
  pasted: { html: string; removed: Removal[] } | { error: string } | null;
};

/** The sample site, with the pasted HTML as its first section. */
export async function loadPreview(input: PreviewInput, host: string | null): Promise<Preview> {
  let site = createSampleSite();
  const themed = setTheme(site, { mode: input.mode });
  if (themed.ok) site = themed.site;

  let pasted: Preview["pasted"] = null;
  if (input.pasted.trim()) {
    const result = insertSection(site, { name: "Pasted", html: input.pasted, index: 0 });
    if (result.ok) {
      site = result.site;
      pasted = { html: site.sections[0].html, removed: result.removed };
    } else {
      pasted = { error: result.error };
    }
  }

  const { html } = await renderSite(site, { origin: `http://${host ?? "localhost:3000"}` });
  return { document: html, pasted };
}
