import { hiddenElements } from "@/lib/editor/elements";
import type { Section } from "@/lib/site/types";
import { privateText } from "./styles";

const small =
  "h-7 min-w-7 rounded-[7px] border border-white/13 bg-white/3 px-2 text-[12px] hover:border-lime/45 aria-disabled:cursor-default aria-disabled:opacity-30 aria-disabled:hover:border-white/13";
const row = "flex items-center gap-2 border-b border-white/8 px-4 py-[9px]";

export function SectionsPanel(props: {
  sections: readonly Section[];
  selectedId: string | null;
  onSelect: (section: Section) => void;
  onToggle: (section: Section) => void;
  onMove: (section: Section, step: 1 | -1) => void;
  onDuplicate: (section: Section) => void;
  onDelete: (section: Section) => void;
  onShowElement: (elementId: string) => void;
}) {
  const { sections } = props;
  const hidden = hiddenElements(sections);

  return (
    <>
      <p className="px-4 py-3 text-[12px] text-pale-muted">
        {sections.length
          ? "Show, hide and reorder the parts of your page."
          : "Your page has no sections left. Undo brings the last one back."}
      </p>
      <ul>
        {sections.map((section, index) => {
          const { id, name } = section;
          const first = index === 0;
          const last = index === sections.length - 1;
          return (
            <li key={id} className={`${row} ${privateText} ${props.selectedId === id ? "bg-white/5" : ""}`}>
              <button
                type="button"
                title={name}
                disabled={section.hidden}
                aria-label={section.hidden ? `${name}, hidden` : `Select ${name}`}
                onClick={() => props.onSelect(section)}
                className={`min-w-0 flex-1 truncate py-1 text-left font-medium ${section.hidden ? "line-through opacity-45" : "hover:text-lime"}`}
              >
                {name}
              </button>
              <button
                type="button"
                aria-label={`${section.hidden ? "Show" : "Hide"} ${name}`}
                onClick={() => props.onToggle(section)}
                className={small}
              >
                {section.hidden ? "Show" : "Hide"}
              </button>
              <button
                type="button"
                aria-label={`Move ${name} up`}
                aria-disabled={first || undefined}
                onClick={() => !first && props.onMove(section, -1)}
                className={small}
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Move ${name} down`}
                aria-disabled={last || undefined}
                onClick={() => !last && props.onMove(section, 1)}
                className={small}
              >
                ↓
              </button>
              <button
                type="button"
                title="Duplicate"
                aria-label={`Duplicate ${name}`}
                onClick={() => props.onDuplicate(section)}
                className={small}
              >
                ⧉
              </button>
              <button
                type="button"
                title="Delete"
                aria-label={`Delete ${name}`}
                onClick={() => props.onDelete(section)}
                className={small}
              >
                ✕
              </button>
            </li>
          );
        })}
      </ul>
      {hidden.length > 0 && (
        <>
          <h3 className="px-4 pb-3 pt-[18px] text-[12px] text-pale-muted">Hidden items</h3>
          <ul>
            {hidden.map(({ id, text }) => (
              <li key={id} className={`${row} ${privateText}`}>
                <span title={text} className="min-w-0 flex-1 truncate font-medium line-through opacity-45">
                  {text}
                </span>
                <button
                  type="button"
                  aria-label={`Show ${text.slice(0, 60)}`}
                  onClick={() => props.onShowElement(id)}
                  className={small}
                >
                  Show
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
