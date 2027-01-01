/*
 * Decides which Tailwind classes a section may use. Tailwind turns a class like
 * `bg-[url(...)]` into CSS that loads that address, so a class is as risky as
 * an inline style. Unknown but harmless names are kept: they just do nothing.
 */

/** No backslash, quotes, `<`, `;` or braces. Those can hide a function name or break out of a rule. */
const safeCharacters = /^[\w\-:/.[\]()%#,!+*@]+$/;

/** CSS functions allowed inside `[...]`. None of them can load anything. */
const safeFunctions = new Set([
  "calc", "min", "max", "clamp", "var",
  "rgb", "rgba", "hsl", "hsla", "oklch", "oklab", "lch", "lab", "color-mix",
  "linear-gradient", "radial-gradient", "conic-gradient",
  "repeating-linear-gradient", "repeating-radial-gradient", "repeating-conic-gradient",
  "repeat", "minmax", "fit-content",
  "cubic-bezier", "steps", "linear",
  "circle", "ellipse", "inset", "polygon",
]);

/** `min-[900px]`, `max-[40rem]`, `@min-[20rem]`, `@[30rem]`: the only variants with a custom value. */
const sizeVariant = /^(?:@?(?:min|max)-|@)\[[\d.]+(?:px|rem|em)\]$/;

/** `bg-(--name)`, `bg-(image:--name)` and `bg-(--name)/50`. */
const variableShorthand = /^-?[a-z0-9-]+-\((?:[a-z-]+:)?--[\w-]+\)(?:\/[\w.]+)?$/i;

/** Splits `md:hover:bg-[image:x]` at the colons outside brackets. Null if brackets don't match up. */
function splitVariants(name: string): string[] | null {
  const parts = [""];
  const open: string[] = [];
  for (const char of name) {
    if (char === "[" || char === "(") open.push(char);
    if (char === "]" && open.pop() !== "[") return null;
    if (char === ")" && open.pop() !== "(") return null;
    if (char === ":" && !open.length) parts.push("");
    else parts[parts.length - 1] += char;
  }
  return open.length ? null : parts;
}

export function isSafeClass(name: string): boolean {
  if (name.length > 200 || !safeCharacters.test(name)) return false;
  // Comments could swallow the CSS after them.
  if (name.includes("/*") || name.includes("*/")) return false;

  const parts = splitVariants(name);
  if (!parts) return false;
  const variants = parts.slice(0, -1);
  const utility = parts[parts.length - 1].replace(/^!|!$/g, "");

  // Custom selectors could restyle things outside the section.
  if (variants.some((variant) => /[[(]/.test(variant) && !sizeVariant.test(variant))) return false;
  // `[property:value]` is an inline style by another name.
  if (/^-?\[/.test(utility)) return false;
  if (!utility.includes("[")) return !utility.includes("(") || variableShorthand.test(utility);

  for (const [, name] of utility.matchAll(/([a-z0-9-]*)\(/gi)) {
    if (name && !safeFunctions.has(name.toLowerCase())) return false;
  }
  return true;
}
