"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import { recordSignUp } from "@/lib/account/record-sign-up";
import { forgetUser, identifyUser } from "@/lib/analytics/browser";

// Accounts already handled since the page loaded: `user` changes often.
const handled = new Set<string>();

/** Keeps PostHog in step with who is signed in, and records new accounts. */
export function AccountTracking() {
  const { isLoaded, user } = useUser();
  const userId = user?.id;
  const signUpRecorded = user?.publicMetadata.signUpRecorded ?? false;

  useEffect(() => {
    if (!isLoaded) return;
    if (!userId) {
      forgetUser();
      return;
    }
    identifyUser(userId);
    if (signUpRecorded || handled.has(userId)) return;
    handled.add(userId);
    // If this fails, the next page load tries again.
    recordSignUp().catch(() => {});
  }, [isLoaded, userId, signUpRecorded]);

  return null;
}
