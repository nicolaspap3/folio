import type { Align } from "./messages";

/*
 * Bold, italic and alignment, as Tailwind classes. A new choice replaces the
 * old one at every screen size: `text-left md:text-right` becomes `text-center`.
 */

const weights = "font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\\[\\d+\\])";

/** Matches a class with or without variants in front (`md:`) and `!`. */
const utility = (pattern: string) => new RegExp(`(?:^|:)!?(?:${pattern})!?$`);

function swap(className: string, old: RegExp, next: string | null): string {
  const kept = className.split(/\s+/).filter((name) => name && !old.test(name));
  return (next ? [...kept, next] : kept).join(" ");
}

export const setBold = (className: string, on: boolean) =>
  swap(className, utility(weights), on ? "font-bold" : "font-normal");

export const setItalic = (className: string, on: boolean) =>
  swap(className, utility("italic|not-italic"), on ? "italic" : "not-italic");

export function setAlign(className: string, align: Align): string {
  const aligned = swap(className, utility("text-(?:left|center|right|justify|start|end)"), `text-${align}`);
  // A box with a maximum width has to move too, or its text is only centered inside it.
  if (!/(?:^|[\s:])max-w-/.test(aligned)) return aligned;
  const margin = { left: null, center: "mx-auto", right: "ml-auto" }[align];
  return swap(aligned, utility("m[xlrse]-auto"), margin);
}
