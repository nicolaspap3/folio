"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { cookies } from "next/headers";
import { after } from "next/server";
import { isSimulatedCookie } from "@/lib/analytics/events";
import { captureServerOnce } from "@/lib/analytics/server";

/**
 * Sends `signed_up` for the signed-in account if it hasn't been sent yet.
 *
 * The account is marked only after PostHog has the event, so a failed attempt
 * is repeated on the next page load. Repeats, such as from two open tabs, carry
 * the same event ID and PostHog keeps one.
 */
export async function recordSignUp(): Promise<void> {
  const { userId } = await auth.protect();
  const simulated = isSimulatedCookie((await cookies()).toString());

  // After the response, so the page never waits for Clerk or PostHog.
  after(async () => {
    const { users } = await clerkClient();
    const user = await users.getUser(userId);
    if (user.publicMetadata.signUpRecorded) return;

    const sent = await captureServerOnce(
      "signed_up",
      {},
      { distinctId: userId, simulated, occurredAt: new Date(user.createdAt) },
    );
    if (sent) await users.updateUserMetadata(userId, { publicMetadata: { signUpRecorded: true } });
  });
}
