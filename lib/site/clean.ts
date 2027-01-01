import "server-only";
import { defaultTreeAdapter as tree, html as spec, parseFragment, serialize } from "parse5";
import type { DefaultTreeAdapterTypes as Parsed } from "parse5";
import { isSafeClass } from "./classes";
import { imagesHost } from "./images";
import type { CleanHtml } from "./types";

/*
 * The filter every change goes through. It parses HTML the way a browser does,
 * then writes a new document with only what's on the lists below. Anything not
 * listed is dropped, so a trick we've never heard of is dropped too.
 */

const maxLength = 100_000;
const maxDepth = 60;
const maxPasses = 4;
const maxReported = 100;

const keptTags = new Set([
  "div", "section", "article", "aside", "header", "footer", "nav", "address",
  "h1", "h2", "h3", "h4", "h5", "h6", "p", "blockquote", "pre", "hr", "br",
  "ul", "ol", "li", "dl", "dt", "dd", "figure", "figcaption", "details", "summary",
  "table", "caption", "thead", "tbody", "tfoot", "tr", "th", "td",
  "a", "img", "span", "strong", "b", "em", "i", "u", "s", "small", "mark",
  "sub", "sup", "code", "kbd", "abbr", "cite", "q", "time",
]);

/** Dropped with everything inside. Other unknown tags only lose the tag, so the user's text survives. */
const droppedTags = new Set([
  "script", "style", "iframe", "frame", "frameset", "object", "embed", "applet", "param",
  "svg", "math", "template", "noscript", "noembed", "noframes", "xmp", "plaintext",
  "input", "textarea", "select", "datalist", "audio", "video", "source", "track", "canvas",
  "map", "area", "link", "meta", "base", "title", "head",
]);

const voidTags = new Set(["br", "hr", "img"]);

/** Returns the value to keep, or null to drop the attribute. */
type Check = (value: string) => string | null;
const text: Check = (value) => value.slice(0, 500);
const flag: Check = () => "";
const digits: Check = (value) => (/^\d{1,5}$/.test(value) ? value : null);
const oneOf = (...values: string[]): Check => (value) =>
  values.includes(value.toLowerCase()) ? value.toLowerCase() : null;

/** `class`, `href`, `src` and `data-id` have rules of their own in `cleanAttributes`. */
const anyTag: Record<string, Check> = {
  title: text,
  lang: (value) => (/^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i.test(value) ? value : null),
  dir: oneOf("ltr", "rtl", "auto"),
  hidden: flag,
  role: oneOf("img", "list", "listitem", "presentation", "none"),
  "aria-label": text,
  "aria-hidden": oneOf("true", "false"),
};
const cell: Record<string, Check> = {
  colspan: digits,
  rowspan: digits,
  scope: oneOf("row", "col", "rowgroup", "colgroup"),
};
const byTag: Record<string, Record<string, Check>> = {
  a: { target: oneOf("_blank") },
  img: { alt: text, width: digits, height: digits },
  ol: { start: digits },
  time: { datetime: text },
  details: { open: flag },
  td: cell,
  th: cell,
};

/** Something the filter took out. */
export type Removal = {
  kind: "tag" | "attribute" | "link" | "image" | "class" | "depth";
  /** The tag or attribute name, the address or the class. Untrusted text. */
  name: string;
};

export type CleanResult =
  | { ok: true; html: CleanHtml; removed: Removal[] }
  | { ok: false; error: string };

/** A link we allow, in its normal form, or null. */
export function cleanUrl(value: string): string | null {
  const url = value.trim();
  if (url.length > 2000) return null;
  if (url.startsWith("#")) return /^#[a-z0-9][a-z0-9_-]*$/i.test(url) ? url : null;
  // Parsing removes the tabs, newlines and odd capitals that hide `javascript:` from a text search.
  const parsed = URL.parse(url);
  if (!parsed) return null;
  if (!["https:", "http:", "mailto:", "tel:"].includes(parsed.protocol)) return null;
  // `https://github.com@evil.com` goes to evil.com.
  if (parsed.username || parsed.password) return null;
  return parsed.href;
}

/** An image address in our own storage, or null. */
export function cleanImageUrl(value: string): string | null {
  const host = imagesHost();
  const parsed = URL.parse(value.trim());
  if (!host || !parsed || parsed.href.length > 2000) return null;
  if (parsed.protocol !== "https:" || parsed.host !== host) return null;
  return parsed.username || parsed.password ? null : parsed.href;
}

const escapeText = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Makes text safe to put in HTML, between tags or inside a quoted attribute. */
export const escapeHtml = (value: string) => escapeText(value).replaceAll('"', "&quot;");

const validId = /^[a-z0-9]{6,16}$/;

function newId(taken: ReadonlySet<string>): string {
  for (;;) {
    const id = crypto.randomUUID().replaceAll("-", "").slice(0, 10);
    if (!taken.has(id)) return id;
  }
}

/** One pass: parses the HTML and writes it again from the allowed parts. */
function rebuild(source: string, otherIds: ReadonlySet<string>, report: (removal: Removal) => void): string {
  const ids = new Set(otherIds);

  function cleanAttributes(tag: string, element: Parsed.Element): string | null {
    const given = new Map(element.attrs.map((attr) => [attr.name, attr.value]));
    const kept: [string, string][] = [];

    let id = given.get("data-id") ?? "";
    if (!validId.test(id) || ids.has(id)) id = newId(ids);
    ids.add(id);
    kept.push(["data-id", id]);

    for (const [name, value] of given) {
      // `rel` is ours to set, below.
      if (name === "data-id" || name === "rel") continue;
      if (name === "class") {
        const names = value.split(/\s+/).filter(Boolean);
        const safe = names.filter(isSafeClass);
        names.filter((n) => !isSafeClass(n)).forEach((n) => report({ kind: "class", name: n }));
        if (safe.length) kept.push(["class", safe.join(" ")]);
      } else if (name === "href" && tag === "a") {
        const url = cleanUrl(value);
        if (url === null) report({ kind: "link", name: value });
        else {
          kept.push(["href", url]);
          if (/^https?:/.test(url)) kept.push(["rel", "noopener"]);
        }
      } else if (name === "src" && tag === "img") {
        const url = cleanImageUrl(value);
        if (url !== null) kept.push(["src", url]);
      } else {
        const specific = Object.hasOwn(byTag, tag) ? byTag[tag] : {};
        const check = Object.hasOwn(specific, name)
          ? specific[name]
          : Object.hasOwn(anyTag, name)
            ? anyTag[name]
            : null;
        const safe = check?.(value) ?? null;
        if (safe === null) report({ kind: "attribute", name });
        else kept.push([name, safe]);
      }
    }

    if (tag === "img" && !kept.some(([name]) => name === "src")) {
      report({ kind: "image", name: given.get("src") ?? "" });
      return null;
    }
    return kept.map(([name, value]) => ` ${name}="${escapeHtml(value)}"`).join("");
  }

  function write(nodes: Parsed.ChildNode[], depth: number): string {
    let out = "";
    for (const node of nodes) {
      if (tree.isTextNode(node)) {
        out += escapeText(node.value);
        continue;
      }
      // Comments and doctypes go.
      if (!tree.isElementNode(node)) continue;
      const tag = node.tagName;
      if (droppedTags.has(tag) || node.namespaceURI !== spec.NS.HTML) {
        report({ kind: "tag", name: tag });
        continue;
      }
      if (depth >= maxDepth) {
        report({ kind: "depth", name: tag });
        continue;
      }
      if (!keptTags.has(tag)) {
        report({ kind: "tag", name: tag });
        out += write(node.childNodes, depth + 1);
        continue;
      }
      const attributes = tag === "br" ? "" : cleanAttributes(tag, node);
      if (attributes === null) continue;
      out += `<${tag}${attributes}>`;
      if (voidTags.has(tag)) continue;
      const inner = write(node.childNodes, depth + 1);
      // Browsers skip a newline right after <pre>, so a real one needs a second.
      out += `${tag === "pre" && inner.startsWith("\n") ? "\n" : ""}${inner}</${tag}>`;
    }
    return out;
  }

  return write(parseFragment(source).childNodes, 0);
}

/**
 * Cleans the HTML of one section. Elements keep their `data-id` unless it's
 * malformed, repeated or in `otherIds` (the ids in the site's other sections).
 */
export function cleanHtml(html: unknown, otherIds: ReadonlySet<string> = new Set()): CleanResult {
  if (typeof html !== "string") return { ok: false, error: "The section has no HTML." };
  if (html.length > maxLength) return { ok: false, error: "This section is too long." };

  const removed = new Map<string, Removal>();
  const report = ({ kind, name }: Removal) => {
    const short = name.length > 120 ? `${name.slice(0, 120)}…` : name;
    if (removed.size < maxReported) removed.set(`${kind} ${short}`, { kind, name: short });
  };

  // Taking a tag out can make the rest parse differently. Only HTML that the
  // filter leaves exactly as it is counts as clean.
  let current = html;
  for (let pass = 0; pass < maxPasses; pass++) {
    const next = rebuild(current, otherIds, report);
    if (next === current) return { ok: true, html: next as CleanHtml, removed: [...removed.values()] };
    // Our own ids make it longer, so check again before parsing it again.
    if (next.length > maxLength * 2) return { ok: false, error: "This section is too long." };
    current = next;
  }
  return { ok: false, error: "This HTML is too tangled to clean safely." };
}

function* elementsIn(nodes: Parsed.ChildNode[]): Generator<Parsed.Element> {
  for (const node of nodes) {
    if (!tree.isElementNode(node)) continue;
    yield node;
    yield* elementsIn(node.childNodes);
  }
}

/** Every value of one attribute, in page order. */
export function attributeValues(html: CleanHtml, name: "data-id" | "class"): string[] {
  return [...elementsIn(parseFragment(html).childNodes)].flatMap(
    (element) => element.attrs.find((attr) => attr.name === name)?.value ?? [],
  );
}

/** What to change on one element. Anything left out stays as it is. */
export type ElementChange = {
  /** Replaces the content with plain text. */
  text?: string;
  /** Replaces the content with HTML, for bold words and links inside text. */
  innerHtml?: string;
  /** Replaces all classes. */
  className?: string;
  /** For links. Null removes the address. */
  href?: string | null;
  /** For images. */
  src?: string;
  alt?: string;
  hidden?: boolean;
};

/**
 * Applies a change to the element with this `data-id`. The result is an
 * ordinary string: it still has to go through `cleanHtml`. Null if the element
 * isn't in this HTML.
 */
export function changeElement(
  html: CleanHtml,
  id: string,
  change: ElementChange,
): { html: string } | { error: string } | null {
  const fragment = parseFragment(html);
  const element = elementsIn(fragment.childNodes).find((el) =>
    el.attrs.some((attr) => attr.name === "data-id" && attr.value === id),
  );
  if (!element) return null;

  const set = (name: string, value: string | null) => {
    element.attrs = element.attrs.filter((attr) => attr.name !== name);
    if (value !== null) element.attrs.push({ name, value });
  };
  const isImage = element.tagName === "img";

  if (change.text !== undefined || change.innerHtml !== undefined) {
    if (voidTags.has(element.tagName)) return { error: "This element can't hold text." };
    const inner = change.text === undefined ? change.innerHtml! : escapeText(change.text);
    element.childNodes = parseFragment(inner).childNodes;
  }
  if (change.className !== undefined) set("class", change.className);
  if (change.href !== undefined) {
    if (element.tagName !== "a") return { error: "Only links can have an address." };
    const url = change.href === null ? null : cleanUrl(change.href);
    if (change.href !== null && url === null) {
      return { error: "Links must start with https://, http://, mailto:, tel: or #." };
    }
    set("href", url);
  }
  if (change.src !== undefined) {
    if (!isImage) return { error: "Only images can have a picture." };
    const url = cleanImageUrl(change.src);
    if (url === null) return { error: "Images must be uploaded to Folio first." };
    set("src", url);
  }
  if (change.alt !== undefined) {
    if (!isImage) return { error: "Only images can have a description." };
    set("alt", change.alt);
  }
  if (change.hidden !== undefined) set("hidden", change.hidden ? "" : null);

  return { html: serialize(fragment) };
}
