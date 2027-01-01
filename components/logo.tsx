import Link from "next/link";

export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-[9px] font-serif font-medium tracking-[-.01em] text-moonlight ${size === "sm" ? "text-[20px]" : "text-[24px]"}`}
    >
      <span
        aria-hidden="true"
        className="relative size-5.5 rounded-[7px] bg-[linear-gradient(145deg,#1e8a4a,#0b3a1e)] shadow-[inset_0_1px_0_rgba(255,255,255,.25)] after:absolute after:right-1 after:top-1 after:size-[7px] after:rounded-full after:bg-lime after:shadow-[0_0_8px_var(--color-lime)]"
      />
      Folio
    </Link>
  );
}
