import { defaultTreeAdapter as tree, parse, type DefaultTreeAdapterTypes as Parsed } from "parse5";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { attacks } from "./attacks";
import { isSafeClass } from "./classes";
import { attributeValues, cleanHtml, cleanImageUrl, cleanUrl } from "./clean";
import { siteCss } from "./css";
import { applyEdit, type SiteEdit } from "./edits";
import {
  createSite,
  deleteSection,
  duplicateSection,
  insertSection,
  moveSection,
  replaceSection,
  restoreSite,
  setPageInfo,
  setTheme,
  toggleSection,
  updateElement,
  type Result,
} from "./operations";
import { renderSite } from "./render";
import { createSampleSite } from "./sample";
import { onAccent, type Theme } from "./theme";
import type { CleanHtml, Site } from "./types";

beforeEach(() => vi.stubEnv("SITE_IMAGES_HOST", "images.test"));

const origin = "https://folio.test";

/** Throws instead of returning an error, for steps that must work. */
function must(result: Result): Site {
  if (!result.ok) throw new Error(result.error);
  return result.site;
}

function errorOf(result: Result): string | null {
  return result.ok ? null : result.error;
}

function clean(html: string): string {
  const result = cleanHtml(html);
  if (!result.ok) throw new Error(result.error);
  return result.html;
}

const withoutIds = (html: string) => html.replace(/ data-id="\w+"/g, "");

const blank = () => must(createSite({ page: { title: "Test" } }));
const withHtml = (html: string) => must(insertSection(blank(), { name: "One", html }));

/*
 * Judges HTML the way a browser would: parse it, then look at every element.
 * This is written apart from the filter, with its own lists, so a mistake in
 * one isn't repeated in the other.
 */
function problemsIn(html: string): string[] {
  const problems: string[] = [];
  const forbidden =
    /^(script|style|iframe|frame|frameset|object|embed|applet|svg|math|template|noscript|form|input|button|select|textarea|base|meta|link|title|video|audio|source|area|map|xmp|animate)$/;
  const attributes =
    /^(data-id|class|href|rel|target|src|alt|width|height|title|lang|dir|hidden|role|aria-label|aria-hidden|open|datetime|start|colspan|rowspan|scope)$/;

  const visit = (nodes: Parsed.ChildNode[]) => {
    for (const node of nodes) {
      if (tree.isCommentNode(node)) problems.push("comment");
      if (!tree.isElementNode(node)) continue;
      const { tagName, attrs } = node;
      if (forbidden.test(tagName)) problems.push(`<${tagName}>`);
      if (node.namespaceURI !== "http://www.w3.org/1999/xhtml") problems.push(`foreign <${tagName}>`);
      for (const { name, value } of attrs) {
        if (!attributes.test(name)) problems.push(`${name} on <${tagName}>`);
        if (name === "href") {
          const url = new URL(value, "https://page.test/");
          if (!/^(https?|mailto|tel):$/.test(url.protocol)) problems.push(`href ${value}`);
          if (url.username || value.startsWith("/")) problems.push(`href ${value}`);
        }
        if (name === "src" && new URL(value, "https://page.test/").origin !== "https://images.test") {
          problems.push(`src ${value}`);
        }
        if (name === "class" && /[\\'"<>;{}&]|\/\*|url|image-set|(^|\s)\S*(^|[\s:!])\[/i.test(value)) {
          problems.push(`class ${value}`);
        }
      }
      visit(node.childNodes);
    }
  };
  const page = parse(`<!DOCTYPE html><html><head></head><body>${html}</body></html>`);
  const body = page.childNodes.flatMap((node) =>
    tree.isElementNode(node) ? node.childNodes.filter((child) => child.nodeName === "body") : [],
  );
  visit(body.flatMap((node) => (tree.isElementNode(node) ? node.childNodes : [])));
  return problems;
}

describe("the check used by these tests", () => {
  // Otherwise a check that never finds anything would pass every test below.
  // These do nothing in a browser as written. They're here because they turn
  // dangerous in filters that search and replace text.
  const unspottable = [
    "script inside a script", "escaped script in text", "script in an attribute",
    "handler in encoded text", "handler on body", "frameset",
  ];
  it.each(Object.entries(attacks).filter(([name]) => !unspottable.includes(name)))(
    "sees the problem in: %s",
    (_, html) => expect(problemsIn(html)).not.toEqual([]),
  );
});

describe("attacks are removed", () => {
  const padded = Object.entries(attacks).map(([name, html]) => [name, `<p>Before</p>${html}`] as const);

  it.each(padded)("insertSection: %s", (_, html) => {
    const site = withHtml(html);
    expect(problemsIn(site.sections[0].html)).toEqual([]);
    expect(site.sections[0].html).toContain("Before");
  });

  it.each(padded)("replaceSection: %s", (_, html) => {
    const site = must(replaceSection(withHtml("<p>x</p>"), { sectionId: "one", html }));
    expect(problemsIn(site.sections[0].html)).toEqual([]);
  });

  it.each(padded)("updateElement: %s", (_, html) => {
    const site = withHtml("<div>x</div>");
    const [elementId] = attributeValues(site.sections[0].html, "data-id");
    const changed = must(updateElement(site, { elementId, innerHtml: html }));
    expect(problemsIn(changed.sections[0].html)).toEqual([]);
    // As plain text it must show up as written, not become tags.
    const typed = must(updateElement(site, { elementId, text: html }));
    expect(attributeValues(typed.sections[0].html, "data-id")).toEqual([elementId]);
  });

  it.each(padded)("createSite and the finished page: %s", async (_, html) => {
    const site = must(createSite({ page: { title: html.slice(0, 100) }, sections: [{ name: html, html }] }));
    const page = (await renderSite(site, { origin })).html;
    const main = page.slice(page.indexOf("<main>") + 6, page.indexOf("</main>"));
    // The renderer's own wrapper is the one place with an `id`.
    expect(problemsIn(main.replace(/<div id="[a-z0-9-]+">/g, "<div>"))).toEqual([]);
    expect(page).not.toMatch(/<script|<iframe/i);
    expect(page.match(/<\/style>/g)).toHaveLength(1);
    expect(page.slice(page.indexOf("<style>"), page.indexOf("</style>"))).not.toContain("evil.example");
  });

  it("removes all of them at once, in any nesting", () => {
    const all = Object.values(attacks);
    expect(problemsIn(clean(all.join("\n")))).toEqual([]);
    for (const wrapper of ["<div>", "<table><tr><td>", "<ul><li>", "<p>", "<a href='https://a.example'>"]) {
      for (const html of all) {
        const result = cleanHtml(wrapper + html);
        // Refusing is fine too. Letting something through is not.
        if (result.ok) expect(problemsIn(result.html)).toEqual([]);
      }
    }
  });

  it("says what was removed", () => {
    const result = cleanHtml(`<p onclick="x()">Hi<script>x()</script><a href="javascript:x()">y</a></p>`);
    expect(result.ok && result.removed).toEqual(
      expect.arrayContaining([
        { kind: "attribute", name: "onclick" },
        { kind: "tag", name: "script" },
        { kind: "link", name: "javascript:x()" },
      ]),
    );
  });

  it("refuses HTML that is too long, and doesn't choke on deep nesting", () => {
    expect(cleanHtml("x".repeat(100_001)).ok).toBe(false);
    const started = performance.now();
    for (const tag of ["<div>", "<b>", "<a href=https://a.example>", "<table><td>", "<p><ul>"]) {
      const result = cleanHtml(tag.repeat(Math.floor(90_000 / tag.length)));
      if (result.ok) expect(problemsIn(result.html)).toEqual([]);
    }
    expect(performance.now() - started).toBeLessThan(10_000);
  });

  it("refuses things that aren't text", () => {
    for (const html of [null, undefined, 1, {}, ["<script>"]]) expect(cleanHtml(html).ok).toBe(false);
  });
});

describe("hostile page info and themes", () => {
  it("escapes the title and description", async () => {
    const site = must(
      setPageInfo(blank(), {
        title: `</title><script>alert(1)</script>`,
        description: `"><script>alert(1)</script>`,
      }),
    );
    const { html } = await renderSite(site, { origin });
    expect(html).not.toContain("<script");
    expect(html).toContain("&lt;/title&gt;&lt;script&gt;");
  });

  it("only takes a share image from our storage", () => {
    expect(errorOf(setPageInfo(blank(), { shareImage: "https://evil.example/x.png" }))).toMatch(/uploaded/);
    expect(must(setPageInfo(blank(), { shareImage: "https://images.test/x.png" })).page.shareImage).toBe(
      "https://images.test/x.png",
    );
  });

  it.each([
    { accent: "red;}body{display:none" },
    { accent: "#fff" },
    { accent: "#F2542D\n}" },
    { fonts: "constructor" },
    { palette: "__proto__" },
    { corners: "toString" },
    { mode: "url(x)" },
  ])("refuses the theme %o", (change) => {
    expect(setTheme(blank(), change as unknown as Partial<Theme>).ok).toBe(false);
  });

  it("drops theme keys it doesn't know", () => {
    const site = must(setTheme(blank(), { accent: "#3047F0", extra: "x" } as Partial<Theme>));
    expect(Object.keys(site.theme).sort()).toEqual(["accent", "corners", "fonts", "mode", "palette"]);
  });
});

describe("safe content survives", () => {
  it.each([
    `<h1 class="font-display text-4xl md:text-[78px] hover:text-accent/80 tracking-[-.03em]">Hi <em>there</em></h1>`,
    `<a href="https://github.com/mayaokafor" rel="noopener" target="_blank">GitHub</a>`,
    `<a href="https://linkedin.com/in/mayaokafor?a=1&amp;b=2" rel="noopener">LinkedIn</a>`,
    `<a href="mailto:maya@okafor.dev">Email</a>`,
    `<a href="tel:+351210000000">Call</a>`,
    `<a href="#work">Work</a>`,
    `<img src="https://images.test/maya.jpg" alt="Maya &amp; team" width="400" height="300">`,
    `<div class="grid grid-cols-[1fr_2fr] bg-linear-to-br w-[calc(100%-2rem)] bg-(--site-bg) @md:flex min-[900px]:p-4"></div>`,
    `<details open=""><summary>Question</summary><p>Answer</p></details>`,
    `<table><tbody><tr><th scope="row">A</th><td colspan="2">B</td></tr></tbody></table>`,
    `<p>1 &lt; 2 &amp; “quotes” Ελληνικά 🎉</p>`,
    `<pre>\n\nTwo lines down</pre>`,
  ])("keeps %s", (html) => expect(withoutIds(clean(html))).toBe(html));

  it("keeps the text of tags it takes away", () => {
    expect(withoutIds(clean(`<form><button>Say hello</button></form><blink>Hi</blink>`))).toBe("Say helloHi");
  });

  it("protects links to other sites", () => {
    expect(clean(`<a href="https://a.example" rel="opener">x</a>`)).toContain(`rel="noopener"`);
  });

  it("changes nothing the second time", () => {
    for (const html of [...Object.values(attacks), ...createSampleSite().sections.map((s) => s.html)]) {
      const once = clean(html);
      expect(clean(once)).toBe(once);
    }
  });

  it("removes nothing from the sample except layout-only whitespace", () => {
    for (const { html } of createSampleSite().sections) {
      const result = cleanHtml(html);
      expect(result.ok && result.removed).toEqual([]);
    }
  });

  it("removes every image until our storage is set up", () => {
    vi.stubEnv("SITE_IMAGES_HOST", "");
    expect(cleanImageUrl("https://images.test/x.png")).toBeNull();
    vi.stubEnv("SITE_IMAGES_HOST", "images.test; script-src *");
    expect(cleanImageUrl("https://images.test/x.png")).toBeNull();
  });

  it("puts links in their normal form", () => {
    expect(cleanUrl("  HTTPS://GitHub.com/a ")).toBe("https://github.com/a");
    expect(cleanUrl("github.com/a")).toBeNull();
  });
});

describe("classes", () => {
  it.each([
    "p-4", "-mt-2", "!p-4", "p-4!", "md:hover:bg-accent/20", "group-hover:underline", "*:p-2",
    "text-[clamp(44px,6vw,80px)]", "bg-[radial-gradient(circle_at_top,var(--site-accent),transparent)]",
    "shadow-[0_10px_30px_-10px_rgb(0_0_0/0.4)]", "grid-cols-[repeat(2,minmax(0,1fr))]", "aspect-[16/10]",
    "max-[700px]:hidden", "@[30rem]:flex", "before:absolute",
  ])("allows %s", (name) => expect(isSafeClass(name)).toBe(true));

  it.each([
    "bg-[url(x)]", "bg-[_url(x)]", "bg-[calc(url(x))]", "bg-[src(x)]", "bg-[u\\72l(x)]", "[color:red]", "-[color:red]",
    "md:[color:red]", "[&_p]:p-2", "supports-[display:grid]:p-2", "group-[.x]:p-2", "w-[calc(1px]", "w-[1px", "w-1px]",
    "w-[1px/*]", "content-['x']", "bg-[--theme(--x)]", "bg-[attr(x)]", "a".repeat(201),
  ])("drops %s", (name) => expect(isSafeClass(name)).toBe(false));
});

describe("changing a site", () => {
  const three = () =>
    must(
      createSite({
        page: { title: "Test" },
        sections: ["One", "Two", "Three"].map((name) => ({ name, html: `<p class="p-1">${name}</p>` })),
      }),
    );
  const order = (site: Site) => site.sections.map((section) => section.id).join(" ");
  const allIds = (site: Site) => site.sections.flatMap((s) => attributeValues(s.html, "data-id"));

  it("never changes the site it was given", () => {
    const site = three();
    const before = structuredClone(site);
    const [elementId] = allIds(site);
    const results = [
      setTheme(site, { mode: "dark" }),
      setPageInfo(site, { title: "New" }),
      insertSection(site, { name: "New", html: "<p>x</p>", index: 0 }),
      replaceSection(site, { sectionId: "one", html: "<p>x</p>" }),
      updateElement(site, { elementId, text: "New" }),
      moveSection(site, { sectionId: "one", index: 2 }),
      duplicateSection(site, { sectionId: "one" }),
      toggleSection(site, { sectionId: "one" }),
      deleteSection(site, { sectionId: "one" }),
    ];
    for (const result of results) expect(must(result)).not.toEqual(before);
    expect(site).toEqual(before);
  });

  it("gives sections readable, unique ids", () => {
    let site = blank();
    for (const name of ["Selected work", "Selected work", "Café", "Έργα", "<script>"]) {
      site = must(insertSection(site, { name, html: "<p>x</p>" }));
    }
    expect(order(site)).toBe("selected-work selected-work-2 cafe section script");
  });

  it("inserts, moves, hides and deletes", () => {
    const site = three();
    expect(order(must(insertSection(site, { name: "New", html: "<p>x</p>", index: 1 })))).toBe("one new two three");
    expect(order(must(moveSection(site, { sectionId: "one", index: 2 })))).toBe("two three one");
    expect(order(must(moveSection(site, { sectionId: "three", index: 0 })))).toBe("three one two");
    expect(order(must(deleteSection(site, { sectionId: "two" })))).toBe("one three");
    const hidden = must(toggleSection(site, { sectionId: "two" }));
    expect(hidden.sections[1].hidden).toBe(true);
    expect(must(toggleSection(hidden, { sectionId: "two" })).sections[1].hidden).toBe(false);
  });

  it("duplicates with new element ids", () => {
    const site = must(duplicateSection(three(), { sectionId: "one" }));
    expect(order(site)).toBe("one one-copy two three");
    expect(new Set(allIds(site)).size).toBe(4);
  });

  it("keeps element ids when a section is rewritten, and never shares them between sections", () => {
    const site = three();
    const [first, second] = allIds(site);
    const html = `<div data-id="${first}">a</div><p data-id="${first}">b</p><p data-id="${second}">c</p><p data-id="A B">d</p>`;
    const ids = allIds(must(replaceSection(site, { sectionId: "one", html })));
    expect(ids[0]).toBe(first);
    expect(ids.every((id) => /^[a-z0-9]{6,16}$/.test(id))).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("changes one element", () => {
    const site = withHtml(
      `<p class="p-1">Hi</p><a href="https://a.example">Link</a><img src="https://images.test/a.png" alt="A">`,
    );
    const [p, a, img] = attributeValues(site.sections[0].html, "data-id");
    const after = (change: Parameters<typeof updateElement>[1]) =>
      withoutIds(must(updateElement(site, change)).sections[0].html);

    expect(after({ elementId: p, text: "1 < 2 <b>" })).toContain(`<p class="p-1">1 &lt; 2 &lt;b&gt;</p>`);
    expect(after({ elementId: p, innerHtml: "So <b>bold</b>" })).toContain("So <b>bold</b>");
    expect(after({ elementId: p, className: "text-center" })).toContain(`<p class="text-center">`);
    expect(after({ elementId: p, hidden: true })).toContain(`hidden=""`);
    expect(after({ elementId: a, href: "#one" })).toContain(`<a href="#one">`);
    expect(after({ elementId: a, href: null })).toContain(`<a>Link</a>`);
    expect(after({ elementId: img, src: "https://images.test/b.png", alt: "B" })).toContain(
      `<img src="https://images.test/b.png" alt="B">`,
    );
    for (const bad of [
      { elementId: a, href: "javascript:alert(1)" },
      { elementId: p, href: "https://a.example" },
      { elementId: img, src: "https://evil.example/x.png" },
      { elementId: img, text: "x" },
      { elementId: p, alt: "x" },
      { elementId: p, text: 5 as unknown as string },
      { elementId: "nothere", text: "x" },
    ]) {
      expect(errorOf(updateElement(site, bad))).toBeTruthy();
    }
  });

  it("explains what's wrong instead of changing anything", () => {
    const site = three();
    const gone = { sectionId: "gone" };
    for (const result of [
      replaceSection(site, { ...gone, html: "<p>x</p>" }),
      moveSection(site, { ...gone, index: 0 }),
      duplicateSection(site, gone),
      toggleSection(site, gone),
      deleteSection(site, gone),
      moveSection(site, { sectionId: "one", index: 3 }),
      moveSection(site, { sectionId: "one", index: -1 }),
      moveSection(site, { sectionId: "one", index: 0.5 }),
      insertSection(site, { name: "x", html: "<p>x</p>", index: 9 }),
      insertSection(site, { name: "x", html: "<script>x</script>" }),
      setPageInfo(site, { title: "  " }),
      setPageInfo(site, { title: "x".repeat(121) }),
    ]) {
      expect(errorOf(result)).toBeTruthy();
    }
  });

  it("limits how many sections a page has", () => {
    let site = blank();
    for (let n = 0; n < 40; n++) site = must(insertSection(site, { name: "A", html: "<p>x</p>" }));
    expect(insertSection(site, { name: "A", html: "<p>x</p>" }).ok).toBe(false);
    expect(duplicateSection(site, { sectionId: "a" }).ok).toBe(false);
  });
});

describe("a site that comes back from a browser", () => {
  /** The sample, with one thing about it changed. */
  const tampered = (change: (site: Record<string, never> & { sections: Record<string, unknown>[] }) => void) => {
    const copy = JSON.parse(JSON.stringify(createSampleSite()));
    change(copy);
    return restoreSite(copy);
  };

  it("is the same site when nobody touched it", () => {
    const site = must(toggleSection(createSampleSite(), { sectionId: "about" }));
    expect(must(restoreSite(JSON.parse(JSON.stringify(site))))).toEqual(site);
  });

  it("is cleaned again", () => {
    for (const html of Object.values(attacks)) {
      const result = tampered((site) => (site.sections[0].html = `<p>x</p>${html}`));
      if (result.ok) expect(problemsIn(result.site.sections[0].html)).toEqual([]);
    }
  });

  it("never shares element ids between sections", () => {
    const site = must(tampered(({ sections }) => (sections[1].html = sections[0].html)));
    const ids = site.sections.flatMap((section) => attributeValues(section.html, "data-id"));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("is refused when it isn't a site", () => {
    const results = [
      ...[null, 5, "x", [], {}, { theme: {}, page: {}, sections: {} }].map(restoreSite),
      tampered(({ sections }) => (sections[0].id = '"><script>')),
      tampered(({ sections }) => (sections[0].id = sections[1].id)),
      tampered(({ sections }) => (sections[0].html = 5)),
      tampered(({ sections }) => sections.splice(0, 1, null as never)),
      tampered((site) => Object.assign(site.theme, { accent: "red;}" })),
    ];
    for (const result of results) expect(errorOf(result)).toBeTruthy();
  });

  it("only runs the functions the editor may use", () => {
    const site = createSampleSite();
    const ok = applyEdit(site, { use: "setTheme", input: { mode: "dark" } });
    expect(must(ok).theme.mode).toBe("dark");
    for (const bad of [
      null,
      {},
      { use: "constructor", input: {} },
      { use: "toString", input: {} },
      { use: "setTheme" },
      { use: "setTheme", input: null },
      { use: "moveSection", input: { sectionId: "work", index: "1" } },
    ]) {
      expect(errorOf(applyEdit(site, bad as unknown as SiteEdit))).toBeTruthy();
    }
  });
});

describe("the finished page", () => {
  /** How a class is written in a CSS selector. */
  const selector = (name: string) => `.${name.replace(/[^\w-]/g, "\\$&")}`;

  it("has styles for every class in the sample", async () => {
    const site = createSampleSite();
    const css = await siteCss(site);
    const names = new Set(
      site.sections.flatMap((s) => attributeValues(s.html, "class")).flatMap((value) => value.split(" ")),
    );
    expect(names.size).toBeGreaterThan(80);
    expect([...names].filter((name) => !css.includes(selector(name)))).toEqual([]);
  });

  it("never mixes up the classes of two sites", async () => {
    const [a, b] = await Promise.all([
      siteCss(withHtml(`<p class="p-[11px]">x</p>`)),
      siteCss(withHtml(`<p class="p-[22px]">x</p>`)),
    ]);
    expect(a).toContain("11px");
    expect(a).not.toContain("22px");
    expect(b).not.toContain("11px");
  });

  it("only knows the theme's colors", async () => {
    const css = await siteCss(withHtml(`<p class="bg-red-500 text-accent">x</p>`));
    expect(css).not.toContain("bg-red-500");
    expect(css).toContain("var(--site-accent)");
  });

  it("changes look with the theme, without touching sections or classes", async () => {
    const site = createSampleSite();
    const dark = must(setTheme(site, { mode: "dark", accent: "#3047F0", fonts: "swiss", corners: "sharp" }));
    expect(dark.sections).toBe(site.sections);
    expect(await siteCss(dark)).toBe(await siteCss(site));
    const { html } = await renderSite(dark, { origin });
    for (const part of ["--site-bg:#0C0C0D", "--site-accent:#3047F0", "--site-corners:0", "color-scheme:dark", "Inter Tight"]) {
      expect(html).toContain(part);
    }
    expect(html).not.toContain("Fraunces");
  });

  it("leaves out hidden sections and their styles", async () => {
    const site = must(toggleSection(withHtml(`<p class="p-[11px]">Secret</p>`), { sectionId: "one" }));
    const { html } = await renderSite(site, { origin });
    expect(html).not.toContain("Secret");
    expect(html).not.toContain("11px");
  });

  it("has a policy without scripts, and no way around it", async () => {
    const { html, policy } = await renderSite(createSampleSite(), { origin });
    expect(policy).toContain("default-src 'none'");
    expect(policy).toContain("img-src https://images.test");
    expect(policy).not.toMatch(/script-src|unsafe|\*/);
    expect(html).not.toContain("<script");
    expect(html.indexOf("Content-Security-Policy")).toBeLessThan(html.indexOf("<style>"));
  });

  it("won't put CSS on a page if it loads something, even if the filter missed it", async () => {
    const site = withHtml("<p>x</p>");
    const forged = `<p class="bg-[url(https://evil.example/x)]">x</p>` as CleanHtml;
    await expect(siteCss({ sections: [{ ...site.sections[0], html: forged }] })).rejects.toThrow();
  });

  it("picks readable text for the accent", () => {
    expect(onAccent("#FFC83D")).toBe("#111111");
    expect(onAccent("#3047F0")).toBe("#FFFFFF");
  });
});
