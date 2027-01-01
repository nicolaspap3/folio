"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from "react";
import type { Version } from "@/app/(app)/editor/[siteId]/actions";
import { Icon } from "@/components/icons";
import type { HandEditKind } from "@/lib/analytics/events";
import { findElement } from "@/lib/editor/elements";
import { linkAddress } from "@/lib/editor/link-address";
import type { FromFrame, Selected, Target } from "@/lib/editor/messages";
import { setAlign, setBold, setItalic } from "@/lib/editor/text-style";
import type { SiteEdit } from "@/lib/site/edits";
import { themeColors } from "@/lib/site/theme";
import type { Section, Site } from "@/lib/site/types";
import { Canvas, type CanvasHandle, type Device } from "./canvas";
import { ConfirmDialog } from "./confirm-dialog";
import { LookPanel } from "./look-panel";
import { SectionsPanel } from "./sections-panel";
import { button, privateText, quiet } from "./styles";
import { Toolbar, type ToolbarActions } from "./toolbar";
import { useSite } from "./use-site";

/** Below this, the panel covers the page instead of sitting next to it. */
const wideScreen = "(min-width: 900px)";

function useWideScreen(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(wideScreen);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(wideScreen).matches,
    () => true,
  );
}

type Toast = { text: string; error: boolean };
type Dialog = { ask: "delete"; section: Section } | { ask: "leave" };
type Tab = "look" | "sections";

const iconButton =
  "inline-grid size-8 shrink-0 place-items-center rounded-lg text-pale-muted hover:bg-white/7 hover:text-pale";

/** Edits one site by hand. Until sites are saved, it lives only on this page. */
export function Editor({ initial, frameDocument }: { initial: Version; frameDocument: string }) {
  const { site, canUndo, slow, change, undo, current } = useSite(initial);
  const canvas = useRef<CanvasHandle>(null);
  const router = useRouter();
  const wide = useWideScreen();

  const [selected, setSelected] = useState<Selected | null>(null);
  const [editing, setEditing] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [tab, setTab] = useState<Tab>("look");
  const [toast, setToast] = useState<Toast | null>(null);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  // Null until the user chooses. Then the screen decides.
  const [chosenDevice, setDevice] = useState<Device | null>(null);
  const [chosenPanel, setPanel] = useState<boolean | null>(null);
  const device = chosenDevice ?? (wide ? "desktop" : "mobile");
  const panelOpen = (chosenPanel ?? wide) && !previewing;

  const say = (text: string) => setToast({ text, error: false });
  const sayError = (text: string) => setToast({ text, error: true });
  const post: CanvasHandle["post"] = (message) => canvas.current?.post(message);
  const select = (target: Target | null) => post({ type: "select", target });

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), toast.error ? 6000 : 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  // ---- Changing the site ----

  /** Every change by hand goes through here. Returns the new site, or null if it was refused. */
  async function apply(
    kind: HandEditKind,
    edit: SiteEdit | ((site: Site) => SiteEdit | null),
    settled?: number,
  ): Promise<Site | null> {
    const result = await change(kind, edit);
    if (!result.ok) sayError(result.error);
    // After a refusal too: the page may be showing something that wasn't kept.
    const { parts } = result.ok ? result.version : current();
    post({ type: "render", parts, settled });
    return result.ok ? result.version.site : null;
  }

  async function undoLast() {
    const version = await undo();
    if (version) post({ type: "render", parts: version.parts });
  }

  const restyle = (kind: HandEditKind, elementId: string, style: (className: string) => string) =>
    apply(kind, ({ sections }) => {
      const element = findElement(sections, elementId);
      if (!element) return null;
      return { use: "updateElement", input: { elementId, className: style(element.className) } };
    });

  const moveSection = (sectionId: string, step: 1 | -1) =>
    apply("section_move", ({ sections }) => {
      const index = sections.findIndex((section) => section.id === sectionId) + step;
      if (index < 0 || index >= sections.length) return null;
      return { use: "moveSection", input: { sectionId, index } };
    });

  async function duplicateSection(sectionId: string) {
    const next = await apply("section_duplicate", { use: "duplicateSection", input: { sectionId } });
    if (!next) return;
    const copy = next.sections[next.sections.findIndex((section) => section.id === sectionId) + 1];
    if (copy && !copy.hidden) select({ kind: "section", id: copy.id });
  }

  async function toggleSection(sectionId: string, hidden: boolean) {
    const done = await apply(hidden ? "section_hide" : "section_show", {
      use: "toggleSection",
      input: { sectionId, hidden },
    });
    if (!done) return;
    if (hidden) say("Hidden. Bring it back under Sections.");
    else select({ kind: "section", id: sectionId });
  }

  async function deleteSection({ id, name }: Section) {
    setDialog(null);
    if (await apply("section_delete", { use: "deleteSection", input: { sectionId: id } })) {
      say(`${name} deleted. Undo brings it back.`);
    }
  }

  const sectionNamed = (id: string) => site.sections.find((section) => section.id === id);

  function toolbarActions({ id, kind, sectionId, linkId }: Selected): ToolbarActions {
    return {
      edit: () => {
        canvas.current?.focus();
        post({ type: "edit" });
      },
      bold: (on) => restyle("bold", id, (className) => setBold(className, on)),
      italic: (on) => restyle("italic", id, (className) => setItalic(className, on)),
      align: (align) => restyle("align", id, (className) => setAlign(className, align)),
      link: async (typed) => {
        if (!linkId) return false;
        const href = linkAddress(typed);
        const done = await apply("link", { use: "updateElement", input: { elementId: linkId, href } });
        if (done) say(href ? "Link saved." : "Link removed.");
        return done !== null;
      },
      hide: async () => {
        if (kind === "section") return toggleSection(id, true);
        const edit: SiteEdit = { use: "updateElement", input: { elementId: id, hidden: true } };
        if (await apply("element_hide", edit)) say("Hidden. Bring it back under Sections.");
      },
      selectSection: () => select({ kind: "section", id: sectionId }),
      move: (step) => moveSection(id, step),
      duplicate: () => duplicateSection(id),
      remove: () => {
        const section = sectionNamed(id);
        if (section) setDialog({ ask: "delete", section });
      },
    };
  }

  // ---- Hearing from the page ----

  function onMessage(message: FromFrame) {
    switch (message.type) {
      case "ready":
        post({ type: "render", parts: current().parts });
        if (previewing) post({ type: "preview", on: true });
        return;
      case "selected":
        return setSelected(message.selected);
      case "moved":
        return setSelected((now) => now && { ...now, rect: message.rect });
      case "editing":
        return setEditing(message.on);
      case "text": {
        const { id: elementId, html: innerHtml, edit } = message;
        void apply("text", { use: "updateElement", input: { elementId, innerHtml } }, edit);
        return;
      }
      case "empty":
        return say("Text can’t be empty. To take it off the page, hide it.");
      case "undo":
        void undoLast();
        return;
      case "open": {
        if (!/^(https?|mailto|tel):/i.test(message.url)) return;
        const link = document.createElement("a");
        Object.assign(link, { href: message.url, target: "_blank", rel: "noopener noreferrer" });
        link.click();
      }
    }
  }

  // ---- The rest of the screen ----

  function togglePreview() {
    setPreviewing(!previewing);
    post({ type: "preview", on: !previewing });
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (dialog || event.defaultPrevented) return;
    const typing = event.target instanceof HTMLInputElement && event.target.type !== "color";
    const isUndo = (event.metaKey || event.ctrlKey) && !event.shiftKey && event.key.toLowerCase() === "z";
    if (isUndo && !typing) {
      event.preventDefault();
      void undoLast();
    } else if (event.key === "Escape") {
      if (previewing) togglePreview();
      else select(null);
    }
  });
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKeyDown(event);
    document.addEventListener("keydown", listen);
    return () => document.removeEventListener("keydown", listen);
  }, []);

  // Changes only live on this page for now. Goes away when sites are saved.
  useEffect(() => {
    if (!canUndo) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [canUndo]);

  const nothingVisible = site.sections.every((section) => section.hidden);
  const selectedSection = selected && sectionNamed(selected.sectionId);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-editor text-[13.5px] leading-[1.45] text-pale scheme-dark">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-white/8 bg-linear-to-b from-[#030c06] to-[#071a0e] px-3.5 sm:gap-3">
        <Link
          href="/"
          aria-label="Back to the home page"
          title="Back to the home page"
          onNavigate={(event) => {
            if (!canUndo) return;
            event.preventDefault();
            setDialog({ ask: "leave" });
          }}
          className="relative size-5.5 shrink-0 rounded-[7px] bg-[linear-gradient(145deg,#1e8a4a,#0b3a1e)] shadow-[inset_0_1px_0_rgba(255,255,255,.25)] after:absolute after:right-1 after:top-1 after:size-[7px] after:rounded-full after:bg-lime after:shadow-[0_0_6px_var(--color-lime)]"
        />
        <div className="hidden min-w-0 flex-1 flex-col border-l border-white/13 pl-3 leading-[1.25] sm:flex">
          <h1 className={`${privateText} truncate font-semibold`}>{site.page.title}</h1>
          <span className="truncate text-[12px] text-pale-muted">Draft · Not saved yet</span>
        </div>
        <div className="flex-1 sm:hidden" />
        <div
          role="group"
          aria-label="Preview size"
          className="flex gap-0.5 rounded-[10px] border border-white/13 bg-black/35 p-[3px]"
        >
          {(["desktop", "mobile"] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-label={name === "desktop" ? "Desktop preview" : "Phone preview"}
              title={name === "desktop" ? "Desktop" : "Phone"}
              aria-pressed={device === name}
              onClick={() => setDevice(name)}
              className="grid h-7 w-[38px] place-items-center rounded-[7px] text-pale-muted hover:text-pale aria-pressed:bg-lime/15 aria-pressed:text-lime"
            >
              <Icon name={name === "desktop" ? "desktop" : "phone"} className="size-4" />
            </button>
          ))}
        </div>
        <div className="flex items-center justify-end gap-2 sm:flex-1 sm:gap-3">
          <span role="status" className="w-4 text-lime">
            {slow && (
              <>
                <Icon name="spinner" className="size-4 animate-spin" />
                <span className="sr-only">Updating the page</span>
              </>
            )}
          </span>
          <button
            type="button"
            title="Undo (Ctrl or ⌘ + Z)"
            aria-label="Undo"
            disabled={!canUndo}
            onClick={undoLast}
            className={`${button} ${quiet}`}
          >
            <Icon name="undo" className="size-4" />
            <span className="max-sm:hidden">Undo</span>
          </button>
          <button type="button" onClick={togglePreview} className={`${button} ${quiet}`}>
            {previewing ? "Exit preview" : "Preview"}
          </button>
          {!previewing && (
            <button
              type="button"
              aria-label="Look and Sections panel"
              title="Toggle panel"
              aria-expanded={panelOpen}
              onClick={() => setPanel(!panelOpen)}
              className={iconButton}
            >
              <Icon name="panel" className="size-[18px]" />
            </button>
          )}
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1 max-[899px]:flex-col">
        <Canvas
          ref={canvas}
          frameDocument={frameDocument}
          device={device}
          onMessage={onMessage}
          empty={
            nothingVisible && (
              <>
                <p className="mb-1.5 font-serif text-[26px] leading-tight">There’s nothing on the page</p>
                <p className="text-pale-muted">
                  {site.sections.length
                    ? "Every section is hidden. Show one under Sections."
                    : "Every section was deleted. Undo brings the last one back."}
                </p>
              </>
            )
          }
        >
          {(placement) =>
            selected &&
            selectedSection &&
            !previewing &&
            !nothingVisible && (
              <Toolbar
                key={`${selected.kind} ${selected.id}`}
                selected={selected}
                editing={editing}
                placement={placement}
                sectionName={selectedSection.name}
                canMove={{
                  up: site.sections[0] !== selectedSection,
                  down: site.sections[site.sections.length - 1] !== selectedSection,
                }}
                href={(selected.linkId && findElement(site.sections, selected.linkId)?.href) || ""}
                actions={toolbarActions(selected)}
              />
            )
          }
        </Canvas>

        {panelOpen && (
          <aside
            aria-label="Look and sections"
            className="flex min-h-0 w-[300px] shrink-0 flex-col border-l border-white/8 bg-linear-to-b from-panel to-[#071509] max-[899px]:h-[46%] max-[899px]:w-full max-[899px]:border-l-0 max-[899px]:border-t"
          >
            <div
              role="tablist"
              aria-label="Panel"
              className="flex gap-1 border-b border-white/8 p-2"
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                const next = tab === "look" ? "sections" : "look";
                setTab(next);
                document.getElementById(`tab-${next}`)?.focus();
              }}
            >
              {(["look", "sections"] as const).map((name) => (
                <button
                  key={name}
                  id={`tab-${name}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === name}
                  aria-controls="editor-panel"
                  tabIndex={tab === name ? 0 : -1}
                  onClick={() => setTab(name)}
                  className="flex-1 rounded-lg p-[7px] font-medium text-pale-muted hover:text-pale aria-selected:bg-white/8 aria-selected:text-pale"
                >
                  {name === "look" ? "Look" : "Sections"}
                </button>
              ))}
            </div>
            <div
              id="editor-panel"
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              className="min-h-0 flex-1 overflow-y-auto pb-10"
            >
              {tab === "look" ? (
                <LookPanel
                  theme={site.theme}
                  sample={site.page.title.split(/[\s,]+/)[0]}
                  onChange={(kind, input) => apply(kind, { use: "setTheme", input })}
                  onPreviewAccent={(accent) => {
                    const colors = themeColors({ ...site.theme, accent });
                    post({
                      type: "colors",
                      colors: { "--site-accent": accent, "--site-on-accent": colors["on-accent"] },
                    });
                  }}
                />
              ) : (
                <SectionsPanel
                  sections={site.sections}
                  selectedId={selected?.sectionId ?? null}
                  onSelect={({ id }) => select({ kind: "section", id })}
                  onToggle={({ id, hidden }) => toggleSection(id, !hidden)}
                  onMove={({ id }, step) => moveSection(id, step)}
                  onDuplicate={({ id }) => duplicateSection(id)}
                  onDelete={(section) => setDialog({ ask: "delete", section })}
                  onShowElement={(elementId) =>
                    apply("element_show", { use: "updateElement", input: { elementId, hidden: false } })
                  }
                />
              )}
            </div>
          </aside>
        )}
      </div>

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-20 flex justify-center">
        {toast && (
          <p
            className={`${privateText} rounded-[20px] bg-lime px-4 py-[9px] text-[12.5px] font-medium text-ink shadow-[0_12px_30px_-10px_rgba(214,247,107,.6)] wrap-anywhere`}
          >
            {toast.text}
          </p>
        )}
      </div>

      {dialog?.ask === "delete" && (
        <ConfirmDialog
          title={`Delete ${dialog.section.name}?`}
          confirmLabel="Delete section"
          onConfirm={() => deleteSection(dialog.section)}
          onClose={() => setDialog(null)}
        >
          Everything in this section goes with it. To take it off the page but keep it, hide it instead.
        </ConfirmDialog>
      )}
      {dialog?.ask === "leave" && (
        <ConfirmDialog
          title="Leave without your changes?"
          confirmLabel="Leave"
          onConfirm={() => router.push("/")}
          onClose={() => setDialog(null)}
        >
          Sites aren’t saved yet, so your edits are lost when you leave this page.
        </ConfirmDialog>
      )}
    </div>
  );
}
