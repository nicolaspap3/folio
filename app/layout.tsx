import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Folio · Describe it. Get a site people remember.",
    template: "%s · Folio",
  },
  description:
    "Describe your portfolio, landing page or link page in a few sentences and get a designed site in minutes. Edit it by asking or by hand, then share one link everywhere.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fontVariables} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
