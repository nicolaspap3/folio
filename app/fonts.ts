import { Geist, Newsreader } from "next/font/google";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  // Draws large headings finer than small text, as in the prototype.
  axes: ["opsz"],
});

/** Goes on <html>. app/theme.css turns these into `font-sans` and `font-serif`. */
export const fontVariables = `${geist.variable} ${newsreader.variable}`;
