import type { FontName } from "./fonts.generated";

/*
 * The looks a user's site can have, from docs/prototype/editor.html. Section
 * HTML never holds these values, only names like `bg-surface`, `font-display`
 * and `rounded-xl`, so a theme change restyles the whole page.
 */

export type Mode = "light" | "dark";

/** The theme's color names, besides `accent` and `on-accent`. */
type Neutrals = Record<"bg" | "surface" | "fg" | "muted" | "line", string>;

/** What a palette becomes when it's switched to the mode it wasn't drawn for. */
const modes: Record<Mode, Neutrals> = {
  light: { bg: "#FBFAF7", surface: "#FFFFFF", fg: "#141412", muted: "#6E6C66", line: "#E6E3DC" },
  dark: { bg: "#0C0C0D", surface: "#18181A", fg: "#F4F3EF", muted: "#9A9893", line: "#2A2A2D" },
};

export const palettes = {
  paper: { mode: "light", colors: { bg: "#FBFAF7", surface: "#F1EFE9", fg: "#141412", muted: "#6E6C66", line: "#E6E3DC" } },
  grid: { mode: "light", colors: { bg: "#EEEDE9", surface: "#FFFFFF", fg: "#121212", muted: "#6B6A66", line: "#E4E2DC" } },
  studio: { mode: "dark", colors: { bg: "#0C0C0D", surface: "#18181A", fg: "#F4F3EF", muted: "#9A9893", line: "#2A2A2D" } },
  aurora: { mode: "dark", colors: { bg: "#07070C", surface: "#12121A", fg: "#F2F1F7", muted: "#A09EB4", line: "#24232E" } },
  brutal: { mode: "light", colors: { bg: "#FFF4E0", surface: "#FFFFFF", fg: "#0D0D0D", muted: "#3D3D3D", line: "#0D0D0D" } },
  terminal: { mode: "dark", colors: { bg: "#090D0A", surface: "#0F1511", fg: "#D6E4D9", muted: "#6F8274", line: "#1E2A21" } },
} satisfies Record<string, { mode: Mode; colors: Neutrals }>;

/** Suggested accents. Any six-digit hex color is allowed. */
export const accents = {
  Tomato: "#F2542D",
  Cobalt: "#3047F0",
  Jade: "#0E9F6E",
  Violet: "#7B61FF",
  Amber: "#E8A317",
  Rose: "#E5487D",
};

export const fontPairs = {
  modern: { label: "Modern", display: "Geist", body: "Geist" },
  swiss: { label: "Swiss", display: "Inter Tight", body: "Inter" },
  editorial: { label: "Editorial", display: "Fraunces", body: "Inter" },
  tech: { label: "Tech", display: "Space Grotesk", body: "JetBrains Mono" },
  classic: { label: "Classic", display: "EB Garamond", body: "Karla" },
  friendly: { label: "Friendly", display: "Plus Jakarta Sans", body: "Plus Jakarta Sans" },
  bold: { label: "Bold", display: "Syne", body: "Manrope" },
  elegant: { label: "Elegant", display: "Cormorant Garamond", body: "Manrope" },
  poster: { label: "Poster", display: "Bebas Neue", body: "Inter" },
  magazine: { label: "Magazine", display: "Playfair Display", body: "DM Sans" },
  soft: { label: "Soft", display: "Young Serif", body: "Figtree" },
} satisfies Record<string, { label: string; display: FontName; body: FontName }>;

/** How much each corner style scales the `rounded-*` sizes. `rounded-full` stays round. */
export const corners = { sharp: 0, soft: 1, round: 1.7 };

export type Theme = {
  readonly palette: keyof typeof palettes;
  readonly accent: string;
  readonly fonts: keyof typeof fontPairs;
  readonly corners: keyof typeof corners;
  readonly mode: Mode;
};

export const defaultTheme: Theme = {
  palette: "paper",
  accent: accents.Tomato,
  fonts: "editorial",
  corners: "soft",
  mode: "light",
};

const isKey = (object: object, key: unknown) => typeof key === "string" && Object.hasOwn(object, key);

/** Checks a theme that came from a browser or the AI. Returns what's wrong with it, or null. */
export function themeProblem(theme: Theme): string | null {
  if (!isKey(palettes, theme.palette)) return "That color palette doesn't exist.";
  if (typeof theme.accent !== "string" || !/^#[0-9a-f]{6}$/i.test(theme.accent)) {
    return "The accent must be a color like #F2542D.";
  }
  if (!isKey(fontPairs, theme.fonts)) return "That font pair doesn't exist.";
  if (!isKey(corners, theme.corners)) return "That corner style doesn't exist.";
  if (!isKey(modes, theme.mode)) return "The mode must be light or dark.";
  return null;
}

/** Text color that reads well on the accent. */
export function onAccent(accent: string): string {
  const [r, g, b] = [1, 3, 5]
    .map((start) => parseInt(accent.slice(start, start + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.32 ? "#111111" : "#FFFFFF";
}

/** Every color of a theme, by the name that classes use. */
export function themeColors(theme: Theme): Neutrals & { accent: string; "on-accent": string } {
  const palette = palettes[theme.palette];
  return {
    ...(palette.mode === theme.mode ? palette.colors : modes[theme.mode]),
    accent: theme.accent,
    "on-accent": onAccent(theme.accent),
  };
}
