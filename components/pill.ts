const base =
  "inline-flex items-center gap-2 whitespace-nowrap rounded-full border font-semibold";

const variants = {
  lime: "border-transparent bg-lime text-ink shadow-[0_0_0_1px_rgba(255,255,255,.2)_inset,0_10px_30px_-10px_rgba(214,247,107,.6)]",
  green:
    "border-transparent bg-linear-to-b from-[#24894c] to-[#155f33] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2)]",
  light: "border-line bg-white text-ink",
  ghost: "border-white/25 bg-white/3 text-[#eaf5ec]",
};

const sizes = {
  md: "px-5 py-[11px] text-[14.5px]",
  sm: "px-[15px] py-2 text-[13.5px]",
  xs: "px-3 py-1.5 text-[12px]",
};

/** Classes for Folio's round buttons, to put on a link or a button. */
export function pill(variant: keyof typeof variants, size: keyof typeof sizes = "md"): string {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}
