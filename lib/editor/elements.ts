import type { Section } from "@/lib/site/types";

/*
 * Looks things up in a site's HTML, in the browser. Parsing this way never
 * runs or loads anything. To change an element, use the site functions.
 */

const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");

export function findElement(
  sections: readonly Section[],
  id: string,
): { className: string; href: string } | null {
  for (const { html } of sections) {
    if (!html.includes(`data-id="${id}"`)) continue;
    const element = parse(html).querySelector(`[data-id="${CSS.escape(id)}"]`);
    if (element) {
      return { className: element.className, href: element.getAttribute("href") ?? "" };
    }
  }
  return null;
}

export type HiddenElement = { id: string; text: string; sectionId: string };

/** Elements hidden one by one. Sections are hidden as a whole, so they aren't in here. */
export function hiddenElements(sections: readonly Section[]): HiddenElement[] {
  return sections.flatMap((section) => {
    if (!section.html.includes("hidden=")) return [];
    return [...parse(section.html).querySelectorAll("[data-id][hidden]")].map((element) => ({
      id: element.getAttribute("data-id") ?? "",
      text: element.textContent?.replace(/\s+/g, " ").trim() || element.getAttribute("alt") || "Image",
      sectionId: section.id,
    }));
  });
}
