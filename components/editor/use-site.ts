import { useRef, useState } from "react";
import { editSite, type EditResult, type Version } from "@/app/(app)/editor/[siteId]/actions";
import { captureBrowser, captureBrowserError } from "@/lib/analytics/browser";
import type { HandEditKind } from "@/lib/analytics/events";
import type { SiteEdit } from "@/lib/site/edits";
import type { Site } from "@/lib/site/types";

const maxUndo = 60;
/** Most edits are quicker than this. Showing progress for those would only flicker. */
const slowAfter = 400;

const sameSite = (a: Site, b: Site) => JSON.stringify(a) === JSON.stringify(b);

/** Holds the site while it's edited. Changes run one at a time, each on the result of the last. */
export function useSite(initial: Version) {
  const [versions, setVersions] = useState([initial]);
  const [slow, setSlow] = useState(false);
  const latest = useRef(versions);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  function update(next: Version[]) {
    latest.current = next;
    setVersions(next);
  }

  function inTurn<T>(task: () => T | Promise<T>): Promise<T> {
    const turn = queue.current.then(task);
    queue.current = turn.catch(() => {});
    return turn;
  }

  /** A function gets the site as it is when its turn comes. It returns null to do nothing. */
  function change(
    kind: HandEditKind,
    edit: SiteEdit | ((site: Site) => SiteEdit | null),
  ): Promise<EditResult> {
    return inTurn(async () => {
      const current = latest.current[latest.current.length - 1];
      const wanted = typeof edit === "function" ? edit(current.site) : edit;
      if (!wanted) return { ok: true, version: current };

      const timer = setTimeout(() => setSlow(true), slowAfter);
      try {
        const result = await editSite(current.site, wanted);
        if (!result.ok) return result;
        if (sameSite(result.version.site, current.site)) return { ok: true, version: current };
        update([...latest.current, result.version].slice(-maxUndo - 1));
        captureBrowser("hand_edit_applied", { edit_kind: kind, function_used: wanted.use });
        return result;
      } catch (error) {
        captureBrowserError(error);
        return { ok: false, error: "That change didn’t go through. Check your connection and try again." };
      } finally {
        clearTimeout(timer);
        setSlow(false);
      }
    });
  }

  /** Brings back the version before the last change. Null if there isn't one. */
  function undo(): Promise<Version | null> {
    return inTurn(() => {
      if (latest.current.length < 2) return null;
      update(latest.current.slice(0, -1));
      return latest.current[latest.current.length - 1];
    });
  }

  return {
    site: versions[versions.length - 1].site,
    canUndo: versions.length > 1,
    slow,
    change,
    undo,
    /** The newest version, for outside of rendering. */
    current: () => latest.current[latest.current.length - 1],
  };
}
