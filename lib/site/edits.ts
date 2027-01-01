import "server-only";
import {
  deleteSection,
  duplicateSection,
  moveSection,
  setTheme,
  toggleSection,
  updateElement,
  type Result,
} from "./operations";
import type { Site } from "./types";

/** The site functions the editor uses by hand. */
const handFunctions = {
  setTheme,
  updateElement,
  moveSection,
  duplicateSection,
  toggleSection,
  deleteSection,
};

/** One change as data, so a browser can ask for it: which function to call, and with what. */
export type SiteEdit = {
  [Name in keyof typeof handFunctions]: {
    use: Name;
    input: Parameters<(typeof handFunctions)[Name]>[1];
  };
}[keyof typeof handFunctions];

/** Runs an edit that came from a browser, where TypeScript's promises don't hold. */
export function applyEdit(site: Site, edit: SiteEdit): Result {
  const invalid: Result = { ok: false, error: "That change isn't valid." };
  if (!edit || typeof edit.input !== "object" || edit.input === null) return invalid;
  if (!Object.hasOwn(handFunctions, edit.use)) return invalid;
  const run = handFunctions[edit.use] as (site: Site, input: SiteEdit["input"]) => Result;
  return run(site, edit.input);
}
