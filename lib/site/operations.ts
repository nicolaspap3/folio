import "server-only";
import {
  attributeValues,
  changeElement,
  cleanHtml,
  cleanImageUrl,
  type ElementChange,
  type Removal,
} from "./clean";
import { defaultTheme, themeProblem, type Theme } from "./theme";
import type { PageInfo, Section, Site } from "./types";

/*
 * The only way to change a site, for the editor and the AI alike. Each function
 * cleans what it's given and returns a new site. The old one is never touched,
 * so undo only has to keep it.
 *
 * Arguments can come from a browser or an AI, so they're checked here even
 * where TypeScript already promises a type.
 */

const maxSections = 40;
const maxName = 60;
const maxTitle = 120;
const maxDescription = 300;

/** `error` can be shown to the user. `removed` lists what the filter took out. */
export type Result = { ok: true; site: Site; removed: Removal[] } | { ok: false; error: string };

const done = (site: Site, removed: Removal[] = []): Result => ({ ok: true, site, removed });
const fail = (error: string): Result => ({ ok: false, error });
const noSection = () => fail("That section isn't on the page anymore.");

/** One line of plain text, without control characters. */
function plainText(value: unknown): string {
  return typeof value === "string" ? value.replace(/[\p{Cc}\s]+/gu, " ").trim() : "";
}

function idsIn(sections: readonly Section[]): Set<string> {
  return new Set(sections.flatMap((section) => attributeValues(section.html, "data-id")));
}

/** `Selected work` becomes `selected-work`, or `selected-work-2` if that's taken. */
function sectionId(name: string, sections: readonly Section[]): string {
  const base =
    name
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 40)
      .replace(/^-+|-+$/g, "") || "section";
  let id = base;
  for (let n = 2; sections.some((section) => section.id === id); n++) id = `${base}-${n}`;
  return id;
}

const withSection = (site: Site, index: number, change: Partial<Section>): Site => ({
  ...site,
  sections: site.sections.map((section, i) => (i === index ? { ...section, ...change } : section)),
});

const indexOf = (site: Site, id: string) => site.sections.findIndex((section) => section.id === id);

export function setTheme(site: Site, change: Partial<Theme>): Result {
  const { palette, accent, fonts, corners, mode } = { ...site.theme, ...change };
  const theme = { palette, accent, fonts, corners, mode };
  const problem = themeProblem(theme);
  return problem ? fail(problem) : done({ ...site, theme });
}

export function setPageInfo(site: Site, change: Partial<PageInfo>): Result {
  const info = { ...site.page, ...change };
  const title = plainText(info.title);
  const description = plainText(info.description);
  if (!title) return fail("The page needs a title.");
  if (title.length > maxTitle) return fail(`Keep the title under ${maxTitle} characters.`);
  if (description.length > maxDescription) {
    return fail(`Keep the description under ${maxDescription} characters.`);
  }
  const shareImage = typeof info.shareImage === "string" ? cleanImageUrl(info.shareImage) : null;
  if (info.shareImage && !shareImage) return fail("Images must be uploaded to Folio first.");
  return done({ ...site, page: { title, description, shareImage } });
}

/** Adds a section at `index`, or at the end. */
export function insertSection(
  site: Site,
  input: { name: string; html: string; index?: number },
): Result {
  if (site.sections.length >= maxSections) {
    return fail(`A page can have up to ${maxSections} sections.`);
  }
  const name = plainText(input.name).slice(0, maxName).trim() || "Section";
  const cleaned = cleanHtml(input.html, idsIn(site.sections));
  if (!cleaned.ok) return fail(cleaned.error);
  if (!cleaned.html.trim()) return fail("Nothing was left of this section after cleaning it.");

  const { index = site.sections.length } = input;
  if (!Number.isInteger(index) || index < 0 || index > site.sections.length) {
    return fail("There's no such place on the page.");
  }
  const section = { id: sectionId(name, site.sections), name, html: cleaned.html, hidden: false };
  return done({ ...site, sections: site.sections.toSpliced(index, 0, section) }, cleaned.removed);
}

/** Swaps a section's HTML. It keeps its place, name and id. */
export function replaceSection(site: Site, input: { sectionId: string; html: string }): Result {
  const index = indexOf(site, input.sectionId);
  if (index < 0) return noSection();
  const cleaned = cleanHtml(input.html, idsIn(site.sections.toSpliced(index, 1)));
  if (!cleaned.ok) return fail(cleaned.error);
  if (!cleaned.html.trim()) return fail("Nothing was left of this section after cleaning it.");
  return done(withSection(site, index, { html: cleaned.html }), cleaned.removed);
}

/** Changes one element, found by its `data-id`. */
export function updateElement(site: Site, input: { elementId: string } & ElementChange): Result {
  const { elementId, text, innerHtml, className, href, src, alt, hidden } = input;
  const strings = [text, innerHtml, className, src, alt, href ?? undefined];
  if (strings.some((value) => value !== undefined && typeof value !== "string")) {
    return fail("That change isn't valid.");
  }
  for (const [index, section] of site.sections.entries()) {
    const changed = changeElement(section.html, elementId, {
      text, innerHtml, className, href, src, alt, hidden,
    });
    if (!changed) continue;
    if ("error" in changed) return fail(changed.error);
    return replaceSection(site, { sectionId: site.sections[index].id, html: changed.html });
  }
  return fail("That element isn't on the page anymore.");
}

/** Moves a section to `index`, counted after it's taken out. */
export function moveSection(site: Site, input: { sectionId: string; index: number }): Result {
  const from = indexOf(site, input.sectionId);
  if (from < 0) return noSection();
  const { index } = input;
  if (!Number.isInteger(index) || index < 0 || index >= site.sections.length) {
    return fail("There's no such place on the page.");
  }
  const sections = site.sections.toSpliced(from, 1).toSpliced(index, 0, site.sections[from]);
  return done({ ...site, sections });
}

/** Puts a copy right after the original. Every element in it gets a new `data-id`. */
export function duplicateSection(site: Site, input: { sectionId: string }): Result {
  const index = indexOf(site, input.sectionId);
  if (index < 0) return noSection();
  const { name, html, hidden } = site.sections[index];
  const copy = insertSection(site, { name: `${name.slice(0, maxName - 5)} copy`, html, index: index + 1 });
  return copy.ok ? done(withSection(copy.site, index + 1, { hidden })) : copy;
}

/** Hides a section, or shows it again. `hidden` sets it either way. */
export function toggleSection(site: Site, input: { sectionId: string; hidden?: boolean }): Result {
  const index = indexOf(site, input.sectionId);
  if (index < 0) return noSection();
  const hidden = Boolean(input.hidden ?? !site.sections[index].hidden);
  return done(withSection(site, index, { hidden }));
}

export function deleteSection(site: Site, input: { sectionId: string }): Result {
  const index = indexOf(site, input.sectionId);
  if (index < 0) return noSection();
  return done({ ...site, sections: site.sections.toSpliced(index, 1) });
}

/** Starts a site. Everything in it goes through the functions above. */
export function createSite(input: {
  theme?: Partial<Theme>;
  page: { title: string; description?: string; shareImage?: string | null };
  sections?: readonly { name: string; html: string }[];
}): Result {
  const blank: Site = {
    theme: defaultTheme,
    page: { title: "", description: "", shareImage: null },
    sections: [],
  };
  const removed: Removal[] = [];
  let result = setTheme(blank, input.theme ?? {});
  if (result.ok) result = setPageInfo(result.site, input.page);
  for (const section of input.sections ?? []) {
    if (!result.ok) break;
    result = insertSection(result.site, { name: section.name, html: section.html });
    if (result.ok) removed.push(...result.removed);
  }
  return result.ok ? done(result.site, removed) : result;
}

/**
 * Takes back a site that left the server, such as one kept in the browser.
 * Nothing in it is trusted: it's checked and cleaned like new, but sections
 * and elements keep their ids.
 */
export function restoreSite(value: unknown): Result {
  const broken = () => fail("This site can't be read. Reload the page to start again.");
  const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
  if (!isObject(value) || !isObject(value.theme) || !isObject(value.page)) return broken();
  if (!Array.isArray(value.sections) || value.sections.length > maxSections) return broken();

  const start = createSite({
    theme: value.theme as Partial<Theme>,
    page: value.page as PageInfo,
  });
  if (!start.ok) return start;

  const sections: Section[] = [];
  const ids = new Set<string>();
  for (const given of value.sections as unknown[]) {
    if (!isObject(given)) return broken();
    const { id, hidden } = given;
    if (typeof id !== "string" || id.length > 50 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) return broken();
    if (sections.some((section) => section.id === id)) return broken();
    const cleaned = cleanHtml(given.html, ids);
    if (!cleaned.ok) return fail(cleaned.error);
    attributeValues(cleaned.html, "data-id").forEach((elementId) => ids.add(elementId));
    const name = plainText(given.name).slice(0, maxName).trim() || "Section";
    sections.push({ id, name, html: cleaned.html, hidden: hidden === true });
  }
  return done({ ...start.site, sections });
}
