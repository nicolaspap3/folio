/**
 * The landing page prompt, kept in the visitor's browser until they have an
 * account and the build can start. It can hold a whole resume, so it never goes
 * into a URL, a cookie or an analytics event, and it expires after a day.
 *
 * localStorage, not sessionStorage: a sign-up link opened from an email starts
 * in a new tab.
 */
const storageKey = "folio_pending_prompt";
const maxAgeMs = 24 * 60 * 60 * 1000;

type PendingPrompt = { prompt: string; savedAt: number };

// Used when the browser blocks storage. It lasts until the page is reloaded.
let fallback: PendingPrompt | null = null;

function parse(stored: string | null): PendingPrompt | null {
  if (!stored) return null;
  try {
    const value: unknown = JSON.parse(stored);
    if (
      typeof value === "object" &&
      value !== null &&
      "prompt" in value &&
      "savedAt" in value &&
      typeof value.prompt === "string" &&
      typeof value.savedAt === "number"
    ) {
      return { prompt: value.prompt, savedAt: value.savedAt };
    }
  } catch {
    // Not ours, or damaged.
  }
  return null;
}

export function savePendingPrompt(prompt: string): void {
  const pending = { prompt, savedAt: Date.now() };
  fallback = pending;
  try {
    localStorage.setItem(storageKey, JSON.stringify(pending));
  } catch {
    // An older prompt must not be picked up instead of this one.
    try {
      localStorage.removeItem(storageKey);
    } catch {}
  }
}

/** Returns the saved prompt and keeps it, so a failed sign-up can be retried. */
export function readPendingPrompt(): string | null {
  let pending = fallback;
  try {
    pending = parse(localStorage.getItem(storageKey)) ?? fallback;
  } catch {
    // Storage is blocked.
  }
  if (!pending) return null;
  if (Date.now() - pending.savedAt > maxAgeMs) {
    clearPendingPrompt();
    return null;
  }
  return pending.prompt;
}

/** Call once the prompt has been used. */
export function clearPendingPrompt(): void {
  fallback = null;
  try {
    localStorage.removeItem(storageKey);
  } catch {
    // Storage is blocked, so there is nothing to remove.
  }
}
