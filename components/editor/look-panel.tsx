import { useEffect, useEffectEvent, useRef, type ReactNode } from "react";
import { accents, corners, fontPairs, type Mode, type Theme } from "@/lib/site/theme";
import { privateText } from "./styles";

const cornerLabels: Record<keyof typeof corners, string> = { sharp: "Sharp", soft: "Soft", round: "Round" };
const modeLabels: Record<Mode, string> = { light: "Light", dark: "Dark" };
const keys = <T extends object>(object: T) => Object.keys(object) as (keyof T)[];

function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="border-b border-white/8 px-4 py-3.5">
      <h3 className="mb-2.5 flex justify-between text-[12.5px] font-semibold">
        {title}
        {note && <small className="text-[11px] font-normal text-pale-muted">{note}</small>}
      </h3>
      {children}
    </section>
  );
}

function Segments<T extends string>(props: {
  labels: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex gap-0.5 rounded-[9px] border border-white/8 bg-black/25 p-[3px]">
      {keys(props.labels).map((key) => (
        <button
          key={key}
          type="button"
          aria-pressed={props.value === key}
          onClick={() => props.onChange(key)}
          className="flex-1 rounded-[7px] p-1.5 text-pale-muted hover:text-pale aria-pressed:bg-white/10 aria-pressed:text-pale"
        >
          {props.labels[key]}
        </button>
      ))}
    </div>
  );
}

/** Previews while the user drags through colors, and saves the one they settle on. */
function CustomAccent(props: {
  accent: string;
  custom: boolean;
  onPreview: (accent: string) => void;
  onChange: (accent: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const save = useEffectEvent((accent: string) => props.onChange(accent));

  // React's `onChange` fires all the way through a drag. The browser's own fires once, at the end.
  useEffect(() => {
    const element = input.current;
    const settled = () => element && save(element.value);
    element?.addEventListener("change", settled);
    return () => element?.removeEventListener("change", settled);
  }, []);
  // Follows undo and the swatches.
  useEffect(() => {
    if (input.current) input.current.value = props.accent.toLowerCase();
  }, [props.accent]);

  return (
    <input
      ref={input}
      type="color"
      defaultValue={props.accent.toLowerCase()}
      onInput={(event) => props.onPreview(event.currentTarget.value)}
      aria-label="Custom accent color"
      title="Custom"
      className={`size-7 cursor-pointer rounded-md bg-transparent p-0 ${props.custom ? "ring-[1.5px] ring-lime ring-offset-2 ring-offset-panel" : ""}`}
    />
  );
}

export function LookPanel(props: {
  theme: Theme;
  /** A word from the user's page, to show the fonts with. */
  sample: string;
  onChange: (kind: "accent" | "fonts" | "corners" | "mode", change: Partial<Theme>) => void;
  onPreviewAccent: (accent: string) => void;
}) {
  const { theme, onChange } = props;
  const isAccent = (color: string) => color.toLowerCase() === theme.accent.toLowerCase();

  return (
    <>
      <Group title="Accent color">
        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(accents).map(([name, color]) => (
            <button
              key={name}
              type="button"
              title={name}
              aria-label={name}
              aria-pressed={isAccent(color)}
              onClick={() => onChange("accent", { accent: color })}
              style={{ backgroundColor: color }}
              className="size-6.5 rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,.2)] aria-pressed:ring-[1.5px] aria-pressed:ring-lime aria-pressed:ring-offset-2 aria-pressed:ring-offset-panel"
            />
          ))}
          <CustomAccent
            accent={theme.accent}
            custom={!Object.values(accents).some(isAccent)}
            onPreview={props.onPreviewAccent}
            onChange={(accent) => onChange("accent", { accent })}
          />
        </div>
      </Group>
      <Group title="Fonts" note="headline / text">
        <div className="grid grid-cols-2 gap-1.5">
          {keys(fontPairs).map((key) => {
            const { label, display, body } = fontPairs[key];
            return (
              <button
                key={key}
                type="button"
                title={display === body ? display : `${display} / ${body}`}
                aria-pressed={theme.fonts === key}
                onClick={() => onChange("fonts", { fonts: key })}
                className="grid gap-0.5 overflow-hidden rounded-[10px] border border-white/13 bg-white/3 px-2.5 py-[9px] text-left hover:border-lime/45 aria-pressed:border-lime aria-pressed:shadow-[0_0_0_1px_var(--color-lime)]"
              >
                <span
                  aria-hidden="true"
                  style={{ fontFamily: `"Preview ${display}", var(--font-sans)` }}
                  className={`${privateText} truncate text-[21px] leading-[1.25]`}
                >
                  {props.sample}
                </span>
                <b className="text-[11.5px] font-semibold">{label}</b>
              </button>
            );
          })}
        </div>
      </Group>
      <Group title="Corners">
        <Segments
          labels={cornerLabels}
          value={theme.corners}
          onChange={(value) => onChange("corners", { corners: value })}
        />
      </Group>
      <Group title="Mode">
        <Segments labels={modeLabels} value={theme.mode} onChange={(mode) => onChange("mode", { mode })} />
      </Group>
    </>
  );
}
