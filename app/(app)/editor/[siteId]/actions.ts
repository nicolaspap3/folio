"use server";

import { auth } from "@clerk/nextjs/server";
import { requestOrigin } from "@/lib/request-origin";
import { applyEdit, type SiteEdit } from "@/lib/site/edits";
import { restoreSite } from "@/lib/site/operations";
import { renderParts, type SiteParts } from "@/lib/site/render";
import type { Site } from "@/lib/site/types";

/** One state of a site, with everything needed to show it. */
export type Version = { site: Site; parts: SiteParts };

export type EditResult = { ok: true; version: Version } | { ok: false; error: string };

/**
 * Makes one change by hand. Until sites are saved (step 8), the browser holds
 * the site and sends it along, so it's checked and cleaned again every time.
 * After that, this takes a site ID and checks who owns it.
 */
export async function editSite(given: Site, edit: SiteEdit): Promise<EditResult> {
  // Not `auth.protect()`: its "not found" page would replace the editor and the user's work.
  const { isAuthenticated } = await auth();
  if (!isAuthenticated) {
    return { ok: false, error: "You’ve been signed out. Sign in again in another tab, then retry." };
  }

  const site = restoreSite(given);
  if (!site.ok) return site;
  const changed = applyEdit(site.site, edit);
  if (!changed.ok) return changed;
  const parts = await renderParts(changed.site, await requestOrigin());
  return { ok: true, version: { site: changed.site, parts } };
}
