import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import type { Align, Selected } from "@/lib/editor/messages";
import type { Placement } from "./canvas";
import { privateText } from "./styles";

export type ToolbarActions = {
  edit: () => void;
  bold: (on: boolean) => void;
  italic: (on: boolean) => void;
  align: (align: Align) => void;
  /** Resolves to whether the address was accepted. */
  link: (typed: string) => Promise<boolean>;
  hide: () => void;
  selectSection: () => void;
  move: (step: 1 | -1) => void;
  duplicate: () => void;
  remove: () => void;
};

const item =
  "inline-flex h-7 min-w-7 items-center justify-center gap-1.5 rounded-[7px] px-2 text-[#cfe0d3] hover:bg-white/8 hover:text-white aria-pressed:bg-lime/16 aria-pressed:text-lime aria-disabled:cursor-default aria-disabled:opacity-30";

function Tool(props: {
  label: string;
  icon?: IconName;
  pressed?: boolean;
  /** Keeps its place for the keyboard, unlike a disabled button. */
  off?: boolean;
  onClick: () => void;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      title={props.label}
      aria-label={props.label}
      aria-pressed={props.pressed}
      aria-disabled={props.off || undefined}
      onClick={() => !props.off && props.onClick()}
      className={item}
    >
      {props.icon && <Icon name={props.icon} className="size-[15px]" />}
      {props.children}
    </button>
  );
}

const Divider = () => <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/13" />;

const aligns: [Align, IconName][] = [
  ["left", "alignLeft"],
  ["center", "alignCenter"],
  ["right", "alignRight"],
];

function LinkForm(props: { href: string; onSave: (typed: string) => Promise<boolean>; onClose: () => void }) {
  return (
    <form
      className="flex items-center gap-1.5"
      onSubmit={async (event) => {
        event.preventDefault();
        const typed = String(new FormData(event.currentTarget).get("address") ?? "");
        if (await props.onSave(typed)) props.onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        props.onClose();
      }}
    >
      <input
        name="address"
        autoFocus
        defaultValue={props.href.replace(/^mailto:/, "")}
        onFocus={(event) => event.currentTarget.select()}
        aria-label="Link address. Leave it empty to remove the link."
        placeholder="github.com/you, an email or #work"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        className={`${privateText} h-7 w-60 max-w-full rounded-[7px] border border-white/13 bg-black/30 px-2 text-pale placeholder:text-pale-muted`}
      />
      <button type="submit" className={`${item} bg-lime/16 text-lime`}>
        Save
      </button>
      <button type="button" onClick={props.onClose} className={item}>
        Cancel
      </button>
    </form>
  );
}

/** Floats next to what's selected on the page. */
export function Toolbar(props: {
  selected: Selected;
  /** While typing, it only says how to finish. */
  editing: boolean;
  placement: Placement;
  sectionName: string;
  /** Whether the section can move up and down. */
  canMove: { up: boolean; down: boolean };
  href: string;
  actions: ToolbarActions;
}) {
  const { selected, placement, actions } = props;
  const { rect } = selected;
  const bar = useRef<HTMLDivElement>(null);
  const [linking, setLinking] = useState(false);

  // Runs after every render, because its own size depends on what's in it.
  useLayoutEffect(() => {
    const element = bar.current;
    if (!element) return;
    const { canvas, page, scale } = placement;
    const top = page.top + rect.top * scale;
    const bottom = top + rect.height * scale;
    const { offsetWidth: width, offsetHeight: height } = element;

    let y = top - height - 10;
    if (y < 6) y = bottom + 10;
    // A tall section has no room on either side, so the toolbar sits inside it.
    if (y + height > canvas.height - 6) y = Math.max(page.top, top) + 10;
    const x = Math.max(8, Math.min(page.left + rect.left * scale, canvas.width - width - 8));

    element.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    const offScreen = bottom < page.top || top > page.top + page.height;
    element.style.visibility = offScreen ? "hidden" : "visible";
  });

  const isSection = selected.kind === "section";
  return (
    <div
      ref={bar}
      role={props.editing ? undefined : "toolbar"}
      aria-label={props.editing ? undefined : "Change what’s selected"}
      className="absolute left-0 top-0 z-10 flex max-w-[calc(100%-16px)] flex-wrap items-center gap-0.5 rounded-xl border border-white/13 bg-panel-raised p-1 text-[12.5px] shadow-[0_16px_40px_-12px_rgba(0,0,0,.8)]"
    >
      {props.editing ? (
        <p className="px-2 py-1 text-[12px] text-[#cfe0d3]">
          <b className="font-semibold text-lime">Enter</b> to finish ·{" "}
          <b className="font-semibold text-lime">Shift + Enter</b> for a new line
        </p>
      ) : (
        <>
          <span
            className={`${isSection ? privateText : ""} max-w-40 truncate pl-1.5 pr-2 text-[12px] font-semibold text-lime`}
          >
            {isSection ? props.sectionName : selected.label}
          </span>
          {linking ? (
            <LinkForm href={props.href} onSave={actions.link} onClose={() => setLinking(false)} />
          ) : isSection ? (
            <>
              <Tool label="Move up" icon="up" off={!props.canMove.up} onClick={() => actions.move(-1)} />
              <Tool label="Move down" icon="down" off={!props.canMove.down} onClick={() => actions.move(1)} />
              <Divider />
              <Tool label="Duplicate" icon="duplicate" onClick={actions.duplicate}>
                Duplicate
              </Tool>
              <Tool label="Delete" icon="close" onClick={actions.remove}>
                Delete
              </Tool>
              <Tool label="Hide section" icon="hide" onClick={actions.hide} />
            </>
          ) : (
            <>
              {selected.kind === "text" && (
                <>
                  <Tool label="Bold" pressed={selected.bold} onClick={() => actions.bold(!selected.bold)}>
                    <b>B</b>
                  </Tool>
                  <Tool label="Italic" pressed={selected.italic} onClick={() => actions.italic(!selected.italic)}>
                    <i className="font-serif text-[14px]">I</i>
                  </Tool>
                  {selected.canAlign && (
                    <>
                      <Divider />
                      {aligns.map(([align, icon]) => (
                        <Tool
                          key={align}
                          label={`Align ${align}`}
                          icon={icon}
                          pressed={selected.align === align}
                          onClick={() => actions.align(align)}
                        />
                      ))}
                    </>
                  )}
                  <Divider />
                  <Tool label="Edit text" icon="edit" onClick={actions.edit}>
                    Edit
                  </Tool>
                </>
              )}
              {selected.linkId && (
                <Tool label="Change link" icon="link" onClick={() => setLinking(true)}>
                  Link
                </Tool>
              )}
              <Tool label="Hide" icon="hide" onClick={actions.hide} />
              <Divider />
              <Tool label="Select the whole section" onClick={actions.selectSection}>
                Section
              </Tool>
            </>
          )}
        </>
      )}
    </div>
  );
}
