import { ClerkProvider } from "@clerk/nextjs";
import { AccountTracking } from "@/components/account-tracking";
import { clerkAppearance } from "@/lib/clerk-appearance";

/**
 * Every screen of the app itself. Clerk loads here and not in the root layout,
 * because published sites (/s/*) must never load it.
 *
 * A layout can't guard its pages. Each private page calls `auth.protect()`
 * itself, and the lint rule in eslint.config.mjs fails when one doesn't.
 */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider
      appearance={clerkAppearance}
      signInFallbackRedirectUrl="/new"
      signUpFallbackRedirectUrl="/new"
    >
      <AccountTracking />
      {children}
    </ClerkProvider>
  );
}
