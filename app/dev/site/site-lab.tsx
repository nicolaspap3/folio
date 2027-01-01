"use client";

import { useState, useTransition } from "react";
import { pill } from "@/components/pill";
import { attackExample } from "@/lib/site/attack-example";
import type { Mode } from "@/lib/site/theme";
import { preview } from "./actions";
import type { Preview } from "./preview";

const why: Record<string, string> = {
  tag: "Tag",
  attribute: "Attribute",
  link: "Link",
  image: "Image",
  class: "Class",
  depth: "Nested too deep",
};

const card = "rounded-[18px] border border-line bg-white p-5";
const code =
  "overflow-auto whitespace-pre-wrap rounded-xl bg-mint p-3 font-mono text-[12px] leading-normal wrap-anywhere";

function Choice<T extends string>(props: {
  label: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
}) {
  return (
    <div role="group" aria-label={props.label} className="flex rounded-full border border-line bg-white p-1">
      {props.options.map(([value, name]) => (
        <button
          key={value}
          type="button"
          disabled={props.disabled}
          aria-pressed={props.value === value}
          onClick={() => props.onChange(value)}
          className="rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold text-muted aria-pressed:bg-ink aria-pressed:text-white"
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export function SiteLab({ initial }: { initial: Preview }) {
  const [shown, setShown] = useState(initial);
  const [mode, setMode] = useState<Mode>("light");
  const [width, setWidth] = useState<"desktop" | "phone">("desktop");
  const [html, setHtml] = useState("");
  /** The HTML that's in the preview now, which can differ from the box. */
  const [applied, setApplied] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function load(next: { mode: Mode; pasted: string }) {
    startTransition(async () => {
      try {
        const result = await preview(next);
        setShown(result);
        setMode(next.mode);
        setApplied(next.pasted);
        setError(null);
      } catch {
        setError("The preview didn’t load. Check the terminal, then try again.");
      }
    });
  }

  const { pasted } = shown;
  return (
    <main className="mx-auto grid max-w-[1680px] gap-5 p-5 min-[1000px]:grid-cols-[400px_minmax(0,1fr)]">
      <div className="space-y-5">
        <div>
          <h1 className="font-serif text-[38px] leading-tight tracking-[-.018em]">Site format test</h1>
          <p className="mt-1 text-muted">A sample site, cleaned and rendered like a published one.</p>
        </div>

        <form
          className={card}
          onSubmit={(event) => {
            event.preventDefault();
            load({ mode, pasted: html });
          }}
        >
          <label htmlFor="html" className="font-semibold">
            Paste HTML
          </label>
          <p id="html-help" className="mb-3 text-[13.5px] text-muted">
            It’s cleaned, then added at the top of the page.
          </p>
          <textarea
            id="html"
            aria-describedby="html-help"
            value={html}
            onChange={(event) => setHtml(event.target.value)}
            spellCheck={false}
            rows={10}
            className="w-full resize-y rounded-xl border border-line bg-mint p-3 font-mono text-[12px] leading-normal"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="submit" disabled={pending || !html.trim()} className={`${pill("green", "sm")} disabled:opacity-50`}>
              {pending ? "Loading…" : "Clean and add"}
            </button>
            <button type="button" onClick={() => setHtml(attackExample)} className={pill("light", "sm")}>
              Use an attack example
            </button>
            {applied && (
              <button
                type="button"
                disabled={pending}
                onClick={() => load({ mode, pasted: "" })}
                className={`${pill("light", "sm")} disabled:opacity-50`}
              >
                Remove from page
              </button>
            )}
          </div>
        </form>

        <div aria-live="polite" className="space-y-5">
          {error && <p className={`${card} font-medium`}>{error}</p>}
          {pasted && "error" in pasted && <p className={`${card} font-medium`}>{pasted.error}</p>}
          {pasted && "html" in pasted && (
            <>
              <section className={card}>
                <h2 className="mb-3 font-semibold">Removed ({pasted.removed.length})</h2>
                {pasted.removed.length ? (
                  <ul className="space-y-1.5 text-[13.5px]">
                    {pasted.removed.map(({ kind, name }) => (
                      <li key={`${kind} ${name}`} className="flex gap-3">
                        <span className="w-20 shrink-0 text-muted">{why[kind]}</span>
                        <code className="wrap-anywhere">{name || "(empty)"}</code>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[13.5px] text-muted">Nothing. This HTML was already safe.</p>
                )}
              </section>
              <section className={card}>
                <h2 className="mb-3 font-semibold">What’s left</h2>
                <pre tabIndex={0} aria-label="Cleaned HTML" className={`${code} max-h-90`}>
                  {pasted.html}
                </pre>
              </section>
            </>
          )}
        </div>
      </div>

      <section aria-label="Preview" className="min-w-0">
        <div className="mb-3 flex flex-wrap gap-2">
          <Choice
            label="Width"
            options={[["desktop", "Desktop"], ["phone", "Phone"]]}
            value={width}
            onChange={setWidth}
          />
          <Choice
            label="Mode"
            options={[["light", "Light"], ["dark", "Dark"]]}
            value={mode}
            onChange={(next) => load({ mode: next, pasted: applied })}
            disabled={pending}
          />
        </div>
        {/*
          An empty `sandbox` blocks scripts, forms, pop-ups and access to this page.
          Some browser extensions add attributes to iframes before React starts, which
          React would report as a mismatch. The setting covers only this element.
        */}
        <iframe
          suppressHydrationWarning
          title="Sample site"
          sandbox=""
          srcDoc={shown.document}
          className={`mx-auto block h-[calc(100dvh-100px)] min-h-120 rounded-[18px] border border-line bg-white transition-opacity ${
            width === "phone" ? "w-[390px] max-w-full" : "w-full"
          } ${pending ? "opacity-50" : ""}`}
        />
      </section>
    </main>
  );
}
