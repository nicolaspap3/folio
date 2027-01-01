import type { ReactNode } from "react";

/** The page's centered column. */
export const wrap = "mx-auto max-w-[1140px] px-5 min-[900px]:px-7";

export const eyebrow = "block text-[13px] font-semibold tracking-[.02em]";

export function SectionIntro({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="text-center">
      <span className={`${eyebrow} text-green`}>{label}</span>
      <h2 className="mx-auto mb-3.5 mt-2.5 max-w-[15em] font-serif text-[length:clamp(34px,4.2vw,54px)] leading-[1.06] tracking-[-.014em]">
        {title}
      </h2>
      <p className="mx-auto max-w-[34em] text-ink-soft">{children}</p>
    </div>
  );
}
