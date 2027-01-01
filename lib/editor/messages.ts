import type { SiteParts } from "@/lib/site/render";

/*
 * What the editor and the page inside its frame say to each other. The frame
 * is sandboxed, so messages are the only way in or out. The other side is
 * public/editor-frame.js.
 */

/** In the page's own pixels, from the top left of what's visible. */
export type Rect = { top: number; left: number; width: number; height: number };

/** Sections are found by their section id, everything else by `data-id`. */
export type Target = { kind: "text" | "image" | "section"; id: string };

export type Align = "left" | "center" | "right";

export type Selected = Target & {
  /** What to call it, such as "Heading". Sections go by their own name instead. */
  label: string;
  sectionId: string;
  /** The link it is, or is inside of. */
  linkId: string | null;
  rect: Rect;
  bold: boolean;
  italic: boolean;
  align: Align;
  /** False when aligning wouldn't move anything, such as for text in a pill. */
  canAlign: boolean;
};

export type ToFrame =
  /** Without `select`, the selection stays. `settled` is a text edit the server is done with. */
  | { type: "render"; parts: SiteParts; select?: Target; settled?: number }
  | { type: "select"; target: Target | null }
  /** Starts typing in the selected text. */
  | { type: "edit" }
  /** Preview: nothing can be selected, and links work. */
  | { type: "preview"; on: boolean }
  /** Shows colors before they're saved. The next render replaces them. */
  | { type: "colors"; colors: Record<string, string> }
  | { type: "scale"; scale: number };

export type FromFrame =
  | { type: "ready" }
  | { type: "selected"; selected: Selected | null }
  | { type: "moved"; rect: Rect }
  | { type: "editing"; on: boolean }
  /** Sent once when typing ends, never on a keystroke. */
  | { type: "text"; edit: number; id: string; html: string }
  /** All the text was deleted, so the old text was put back. */
  | { type: "empty" }
  | { type: "undo" }
  | { type: "open"; url: string };
