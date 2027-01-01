import type { ClerkProvider } from "@clerk/nextjs";
import type { ComponentProps } from "react";
import { pill } from "@/components/pill";

/** Gives Clerk's components Folio's look. Colors and fonts come from app/theme.css. */
export const clerkAppearance: ComponentProps<typeof ClerkProvider>["appearance"] = {
  // Lets the classes below win over Clerk's own. app/globals.css sets the order.
  cssLayerName: "clerk",
  variables: {
    colorPrimary: "var(--color-green)",
    colorPrimaryForeground: "white",
    colorBackground: "white",
    colorForeground: "var(--color-ink)",
    colorMuted: "var(--color-mint)",
    colorMutedForeground: "var(--color-muted)",
    colorNeutral: "var(--color-ink)",
    colorInput: "white",
    colorInputForeground: "var(--color-ink)",
    colorRing: "var(--color-glow)",
    fontFamily: "var(--font-sans)",
    fontFamilyButtons: "var(--font-sans)",
    borderRadius: "0.625rem",
  },
  elements: {
    headerTitle: "font-serif text-[28px] font-normal leading-tight tracking-[-.015em]",
    formButtonPrimary: `${pill("green")} justify-center`,
    // Names and emails stay out of session replays.
    identityPreview: "ph-no-capture",
    userPreview: "ph-no-capture",
  },
};
