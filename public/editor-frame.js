// @ts-check

/*
 * Runs inside the editor's preview frame, and only there. Published sites never
 * load it. It shows the page, reports what the user clicks, and lets them type
 * in it. It changes nothing for good: typed text goes to the editor, which
 * sends it through the site functions and comes back with a new page.
 *
 * The messages are described in lib/editor/messages.ts.
 */
(() => {
  /** @typedef {import("../lib/editor/messages").Target} Target */
  /** @typedef {import("../lib/editor/messages").ToFrame} ToFrame */
  /** @typedef {import("../lib/editor/messages").FromFrame} FromFrame */

  const main = /** @type {HTMLElement} */ (document.querySelector("main"));
  const root = document.documentElement;

  const sheets = {
    fonts: new CSSStyleSheet(),
    variables: new CSSStyleSheet(),
    classes: new CSSStyleSheet(),
  };
  const editorSheet = new CSSStyleSheet();
  // The prototype's outlines. They keep their thickness when the page is scaled down.
  editorSheet.replaceSync(`
    :root { --folio-px: calc(1px / var(--folio-scale, 1)); }
    body:focus { outline: none; }
    body:focus-visible { outline: calc(3 * var(--folio-px)) solid #47e07b; outline-offset: calc(-3 * var(--folio-px)); }
    :root:not([data-folio-preview]) main { cursor: pointer; user-select: none; -webkit-user-select: none; }
    [data-folio-hover]:not([data-folio-selected]) {
      outline: calc(1.5 * var(--folio-px)) solid rgba(71, 224, 123, .7) !important;
      outline-offset: calc(-1 * var(--folio-px)) !important;
    }
    [data-folio-selected] {
      outline: calc(2 * var(--folio-px)) solid #47e07b !important;
      outline-offset: calc(2 * var(--folio-px)) !important;
      scroll-margin: 24px;
    }
    main > [data-folio-selected] { outline-offset: calc(-2 * var(--folio-px)) !important; }
    [contenteditable] {
      outline-style: dashed !important;
      cursor: text;
      user-select: text;
      -webkit-user-select: text;
    }
  `);
  document.adoptedStyleSheets = [sheets.fonts, sheets.variables, sheets.classes, editorSheet];

  /** What's on screen now, so a change only touches what's different. @type {Record<string, string | null>} */
  const shown = { fonts: "", variables: "", classes: "", body: null };

  let previewing = false;
  /** @type {Target | null} */
  let selected = null;
  /** @type {Element | null} */
  let hovered = null;
  /** @type {{ element: HTMLElement, id: string, before: string } | null} */
  let editing = null;
  /** A page that arrived while the user was typing. @type {Extract<ToFrame, { type: "render" }> | null} */
  let waiting = null;
  /** Typed text the server hasn't answered yet, so an older page can't wipe it. @type {Map<number, { id: string, html: string }>} */
  const unsaved = new Map();
  let edits = 0;

  /** @param {FromFrame} message */
  const send = (message) => window.parent.postMessage(message, "*");

  // ---- Finding things ----

  /** @param {Element} element */
  const idOf = (element) => element.getAttribute("data-id") ?? "";

  /** @param {Element} element */
  const hasOwnText = (element) =>
    [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());

  /** @param {Element} element @returns {HTMLElement | null} */
  const sectionOf = (element) => element.closest("main > div");

  /**
   * What a click on this element means: the image, the whole block of text
   * around it, or else its section. A link inside a sentence counts by itself.
   * @param {EventTarget | null} node
   * @returns {{ element: HTMLElement, target: Target } | null}
   */
  function pick(node) {
    const from = node instanceof Element ? node : null;
    const section = from && sectionOf(from);
    if (!from || !section) return null;
    if (from instanceof HTMLImageElement) {
      return { element: from, target: { kind: "image", id: idOf(from) } };
    }
    /** @type {Element | null} */
    let text = null;
    for (let at = from; at !== section && at.parentElement; at = at.parentElement) {
      if (hasOwnText(at)) text = at;
    }
    const link = from.closest("a");
    if (link && text && text !== link && text.contains(link) && hasOwnText(link)) text = link;
    if (text instanceof HTMLElement) return { element: text, target: { kind: "text", id: idOf(text) } };
    return { element: section, target: { kind: "section", id: section.id } };
  }

  /** @param {Target | null} target @returns {HTMLElement | null} */
  function find(target) {
    if (!target) return null;
    const element =
      target.kind === "section"
        ? document.getElementById(target.id)
        : main.querySelector(`[data-id="${CSS.escape(target.id)}"]`);
    return element instanceof HTMLElement && !element.closest("[hidden]") ? element : null;
  }

  // ---- Describing the selection ----

  /** @param {Element} element */
  function rectOf(element) {
    const { top, left, width, height } = element.getBoundingClientRect();
    return { top, left, width, height };
  }

  /** @param {HTMLElement} element */
  function labelOf(element) {
    if (element instanceof HTMLImageElement) return "Image";
    if (/^H[1-6]$/.test(element.tagName)) return "Heading";
    if (!element.closest("a")) return "Text";
    const { backgroundColor, borderTopWidth, paddingLeft } = getComputedStyle(element);
    const boxed = !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(backgroundColor) || parseFloat(borderTopWidth) > 0;
    return boxed && parseFloat(paddingLeft) > 0 ? "Button" : "Link";
  }

  /** @param {HTMLElement} element @param {CSSStyleDeclaration} style */
  function canAlign(element, style) {
    if (!/^(block|flow-root|list-item|table-cell)$/.test(style.display)) return false;
    const range = document.createRange();
    range.selectNodeContents(element);
    const text = range.getBoundingClientRect();
    const room = element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const severalLines = text.height > parseFloat(style.fontSize) * 1.8;
    return severalLines || room - text.width > 2;
  }

  function reportSelection() {
    const element = find(selected);
    const section = element && sectionOf(element);
    if (!selected || !element || !section) {
      selected = null;
      send({ type: "selected", selected: null });
      return;
    }
    const style = getComputedStyle(element);
    const rtl = style.direction === "rtl";
    /** @type {Record<string, "left" | "center" | "right">} */
    const aligns = { center: "center", right: "right", left: "left", end: rtl ? "left" : "right" };
    const link = element.closest("a");
    send({
      type: "selected",
      selected: {
        ...selected,
        label: labelOf(element),
        sectionId: section.id,
        linkId: link ? idOf(link) : null,
        rect: rectOf(element),
        bold: Number(style.fontWeight) >= 600,
        italic: style.fontStyle !== "normal",
        align: aligns[style.textAlign] ?? (rtl ? "right" : "left"),
        canAlign: canAlign(element, style),
      },
    });
  }

  let moving = 0;
  /** At most once per frame: scrolling fires far more often than that. */
  function reportMove() {
    if (moving) return;
    moving = requestAnimationFrame(() => {
      moving = 0;
      const element = find(selected);
      if (element) send({ type: "moved", rect: rectOf(element) });
    });
  }

  // ---- Selecting ----

  function markSelection() {
    main.querySelectorAll("[data-folio-selected]").forEach((el) => el.removeAttribute("data-folio-selected"));
    find(selected)?.setAttribute("data-folio-selected", "");
  }

  /** @param {Target | null} target @param {boolean} [reveal] */
  function select(target, reveal) {
    selected = target;
    markSelection();
    if (reveal) find(selected)?.scrollIntoView({ block: "nearest", behavior: "instant" });
    reportSelection();
  }

  /** @param {Element | null} element */
  function hover(element) {
    if (element === hovered) return;
    hovered?.removeAttribute("data-folio-hover");
    hovered = element;
    hovered?.setAttribute("data-folio-hover", "");
  }

  /** Moves the selection to the next or previous text or image. @param {1 | -1} step */
  function selectNext(step) {
    const all = [...main.querySelectorAll("[data-id]")].filter((element) => {
      const picked = pick(element);
      return picked?.element === element && element.getClientRects().length > 0;
    });
    const from = find(selected);
    const next = !from
      ? all[0]
      : step > 0
        ? all.find((el) => from.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)
        : all.findLast((el) => {
            const position = from.compareDocumentPosition(el);
            return position & Node.DOCUMENT_POSITION_PRECEDING;
          });
    const picked = next && pick(next);
    if (picked) select(picked.target, true);
  }

  // ---- Typing ----

  /**
   * Puts the cursor where the user clicked, or selects everything.
   * @param {HTMLElement} element @param {{ x: number, y: number } | null} point
   */
  function placeCursor(element, point) {
    let range = document.createRange();
    range.selectNodeContents(element);
    if (point) {
      const at = document.caretPositionFromPoint?.(point.x, point.y);
      if (at && element.contains(at.offsetNode)) {
        range = document.createRange();
        range.setStart(at.offsetNode, at.offset);
      } else {
        const fallback = document.caretRangeFromPoint?.(point.x, point.y);
        if (fallback && element.contains(fallback.startContainer)) range = fallback;
      }
    }
    const selection = getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }

  /** @param {{ x: number, y: number } | null} point */
  function startEditing(point) {
    const element = find(selected);
    if (editing || !element || selected?.kind !== "text") return;
    editing = { element, id: selected.id, before: element.innerHTML };
    hover(null);
    // Not "plaintext-only": there, Shift + Enter adds a newline that HTML doesn't show.
    // The listeners below keep formatting and pasted HTML out instead.
    element.contentEditable = "true";
    element.addEventListener("blur", stopEditing);
    element.focus({ preventScroll: true });
    placeCursor(element, point);
    send({ type: "editing", on: true });
  }

  function stopEditing() {
    if (!editing) return;
    const { element, id, before } = editing;
    // First, because the steps below can cause another blur.
    editing = null;
    element.removeEventListener("blur", stopEditing);
    element.removeAttribute("contenteditable");
    getSelection()?.removeAllRanges();

    let html = element.innerHTML;
    // Browsers leave these behind while typing.
    if (!/<br[^>]*>\s*$/.test(before)) html = html.replace(/<br[^>]*>\s*$/, "");
    if (!before.includes("&nbsp;")) html = html.replaceAll("&nbsp;", " ");

    send({ type: "editing", on: false });
    if (!element.textContent?.trim()) {
      element.innerHTML = before;
      send({ type: "empty" });
    } else if (html !== before) {
      edits += 1;
      unsaved.set(edits, { id, html });
      send({ type: "text", edit: edits, id, html });
    }
    if (waiting) {
      const message = waiting;
      waiting = null;
      render(message);
    } else {
      reportSelection();
    }
  }

  // ---- Showing the page ----

  /** Links and "show more" boxes must not react while editing. */
  function applyMode() {
    root.toggleAttribute("data-folio-preview", previewing);
    for (const element of main.querySelectorAll("a, summary")) {
      if (previewing) element.removeAttribute("tabindex");
      else element.setAttribute("tabindex", "-1");
    }
    // Opened, so the text inside can be edited too.
    if (!previewing) main.querySelectorAll("details").forEach((details) => (details.open = true));
  }

  function showBody() {
    const { scrollY } = window;
    hover(null);
    // Cleaned by the server. The policy of this page blocks any script regardless.
    main.innerHTML = shown.body ?? "";
    for (const { id, html } of unsaved.values()) {
      const element = find({ kind: "text", id });
      if (element) element.innerHTML = html;
    }
    applyMode();
    window.scrollTo({ top: scrollY, behavior: "instant" });
  }

  /** @param {Extract<ToFrame, { type: "render" }>} message */
  function render(message) {
    if (message.settled !== undefined && unsaved.delete(message.settled)) {
      // Show the server's version, even when that's the old text again.
      shown.body = null;
    }
    if (editing) {
      waiting = message;
      return;
    }
    const { parts } = message;
    for (const name of /** @type {const} */ (["fonts", "variables", "classes"])) {
      if (shown[name] === parts[name]) continue;
      shown[name] = parts[name];
      sheets[name].replaceSync(parts[name]);
    }
    showColors({});
    if (shown.body !== parts.body) {
      shown.body = parts.body;
      showBody();
    }
    if (message.select) select(message.select, true);
    else select(selected);
  }

  /** @type {string[]} */
  let colorNames = [];
  /** @param {Record<string, string>} colors */
  function showColors(colors) {
    colorNames.forEach((name) => root.style.removeProperty(name));
    colorNames = Object.keys(colors);
    colorNames.forEach((name) => root.style.setProperty(name, colors[name]));
  }

  // ---- What the user does ----

  document.addEventListener("click", (event) => {
    const element = event.target instanceof Element ? event.target : null;
    const link = element?.closest("a");
    if (previewing) {
      if (!link) return;
      event.preventDefault();
      const href = link.getAttribute("href");
      if (href?.startsWith("#")) document.getElementById(href.slice(1))?.scrollIntoView();
      else if (href) send({ type: "open", url: href });
      return;
    }
    event.preventDefault();
    if (editing?.element.contains(element)) return;
    const picked = pick(element);
    const again = picked?.target.kind === "text" && picked.target.id === selected?.id;
    if (again) startEditing({ x: event.clientX, y: event.clientY });
    else select(picked?.target ?? null);
  });
  // Middle clicks would otherwise follow links.
  document.addEventListener("auxclick", (event) => event.preventDefault());
  document.addEventListener("dragstart", (event) => event.preventDefault());
  document.addEventListener("drop", (event) => event.preventDefault());

  document.addEventListener("mouseover", (event) => {
    if (!previewing && !editing) hover(pick(event.target)?.element ?? null);
  });
  document.addEventListener("mouseleave", () => hover(null));

  document.addEventListener("keydown", (event) => {
    if (editing) {
      // While composing, as in Japanese, Enter picks a word.
      if (event.isComposing) return;
      if (event.key === "Enter") {
        event.preventDefault();
        if (event.shiftKey) document.execCommand("insertLineBreak");
        else stopEditing();
      } else if (event.key === "Escape") {
        event.preventDefault();
        stopEditing();
      }
      if (!editing) document.body.focus({ preventScroll: true });
      return;
    }
    if ((event.metaKey || event.ctrlKey) && !event.shiftKey && event.key.toLowerCase() === "z") {
      event.preventDefault();
      send({ type: "undo" });
      return;
    }
    if (previewing || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Escape") select(null);
    else if (event.key === "Enter") {
      event.preventDefault();
      if (selected?.kind === "text") startEditing(null);
      else selectNext(1);
    } else if (selected && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      selectNext(event.key === "ArrowDown" ? 1 : -1);
    }
  });

  // Text only: formatting comes from the toolbar.
  document.addEventListener("beforeinput", (event) => {
    if (event.inputType.startsWith("format")) event.preventDefault();
  });
  document.addEventListener("paste", (event) => {
    event.preventDefault();
    const text = event.clipboardData?.getData("text/plain").replace(/\s*\n\s*/g, " ");
    if (editing && text) document.execCommand("insertText", false, text);
  });

  window.addEventListener("scroll", reportMove, { passive: true });
  // Also fires when a font arrives and the text reflows.
  new ResizeObserver(reportMove).observe(main);
  window.addEventListener("resize", reportMove);

  window.addEventListener("message", (event) => {
    if (event.source !== window.parent) return;
    const message = /** @type {ToFrame} */ (event.data);
    switch (message.type) {
      case "render":
        return render(message);
      case "select":
        stopEditing();
        return select(message.target, true);
      case "edit":
        return startEditing(null);
      case "colors":
        return showColors(message.colors);
      case "scale":
        return root.style.setProperty("--folio-scale", String(message.scale));
      case "preview":
        stopEditing();
        previewing = message.on;
        hover(null);
        select(null);
        // Also closes the boxes that were opened for editing.
        return showBody();
    }
  });

  document.body.tabIndex = 0;
  send({ type: "ready" });
})();
