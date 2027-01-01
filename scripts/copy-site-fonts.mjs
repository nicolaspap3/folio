// Copies the fonts that users' sites can use from the @fontsource packages to
// public/site-fonts, and writes lib/site/fonts.generated.ts. Run it with
// `npm run fonts` after changing this list or updating a font package.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

/** Font name: [package, stylesheets to take]. */
const fonts = {
  "Bebas Neue": ["@fontsource/bebas-neue", ["400.css"]],
  "Cormorant Garamond": ["@fontsource-variable/cormorant-garamond", ["wght.css", "wght-italic.css"]],
  "DM Sans": ["@fontsource-variable/dm-sans", ["wght.css", "wght-italic.css"]],
  "EB Garamond": ["@fontsource-variable/eb-garamond", ["wght.css", "wght-italic.css"]],
  Figtree: ["@fontsource-variable/figtree", ["wght.css", "wght-italic.css"]],
  Fraunces: ["@fontsource-variable/fraunces", ["wght.css", "wght-italic.css"]],
  Geist: ["@fontsource-variable/geist", ["wght.css"]],
  Inter: ["@fontsource-variable/inter", ["wght.css", "wght-italic.css"]],
  "Inter Tight": ["@fontsource-variable/inter-tight", ["wght.css", "wght-italic.css"]],
  "JetBrains Mono": ["@fontsource-variable/jetbrains-mono", ["wght.css", "wght-italic.css"]],
  Karla: ["@fontsource-variable/karla", ["wght.css", "wght-italic.css"]],
  Manrope: ["@fontsource-variable/manrope", ["wght.css"]],
  "Playfair Display": ["@fontsource-variable/playfair-display", ["wght.css", "wght-italic.css"]],
  "Plus Jakarta Sans": ["@fontsource-variable/plus-jakarta-sans", ["wght.css", "wght-italic.css"]],
  "Space Grotesk": ["@fontsource-variable/space-grotesk", ["wght.css"]],
  Syne: ["@fontsource-variable/syne", ["wght.css"]],
  "Young Serif": ["@fontsource/young-serif", ["400.css"]],
};

const root = path.resolve(import.meta.dirname, "..");
const target = path.join(root, "public/site-fonts");
rmSync(target, { recursive: true, force: true });
mkdirSync(path.join(target, "licenses"), { recursive: true });

const faces = {};
for (const [name, [pkg, sheets]] of Object.entries(fonts)) {
  const folder = path.join(root, "node_modules", pkg);
  cpSync(path.join(folder, "LICENSE"), path.join(target, "licenses", `${path.basename(pkg)}.txt`));
  faces[name] = [];
  for (const sheet of sheets) {
    const css = readFileSync(path.join(folder, sheet), "utf8");
    for (const [, block] of css.matchAll(/@font-face\s*{([^}]*)}/g)) {
      const value = (property) => block.match(new RegExp(`${property}:\\s*([^;]+);`))?.[1].trim();
      const file = block.match(/files\/([\w-]+\.woff2)/)?.[1];
      if (!file) throw new Error(`No woff2 file for ${name} in ${sheet}`);
      cpSync(path.join(folder, "files", file), path.join(target, file));
      faces[name].push({
        file,
        style: value("font-style"),
        weight: value("font-weight"),
        // A font without ranges covers everything it has.
        range: value("unicode-range") ?? "U+0-10FFFF",
      });
    }
  }
  if (!faces[name].length) throw new Error(`No font faces found for ${name}`);
}

writeFileSync(
  path.join(root, "lib/site/fonts.generated.ts"),
  `// Written by scripts/copy-site-fonts.mjs. Don't edit by hand.

export type FontFace = { file: string; style: string; weight: string; range: string };

export const fontFaces = ${JSON.stringify(faces, null, 2)} satisfies Record<string, FontFace[]>;

export type FontName = keyof typeof fontFaces;
`,
);
