import type { ReactNode } from "react";

const filled = {
  linkedin: (
    <path d="M4.5 3A1.5 1.5 0 003 4.5v15A1.5 1.5 0 004.5 21h15a1.5 1.5 0 001.5-1.5v-15A1.5 1.5 0 0019.5 3h-15zM8 10v7H5.8v-7H8zM6.9 6.3a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6zM18.2 17h-2.2v-3.5c0-.9-.3-1.6-1.2-1.6-.7 0-1.1.5-1.2 1-.1.2-.1.4-.1.6V17h-2.2v-7h2.2v1c.3-.5.9-1.1 2-1.1 1.5 0 2.7 1 2.7 3.1V17z" />
  ),
  github: (
    <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 011-2.7 3.6 3.6 0 01.1-2.6s.8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.6a3.9 3.9 0 011 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0012 2z" />
  ),
} satisfies Record<string, ReactNode>;

const outlined = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </>
  ),
  resume: (
    <>
      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
      <path d="M14 3v5h5" />
    </>
  ),
  chat: <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />,
  pointer: <path d="M4 4l7 17 2.5-7.5L21 11z" />,
  layout: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>
  ),
  devices: (
    <>
      <rect x="2" y="4" width="15" height="11" rx="2" />
      <rect x="16" y="9" width="6" height="11" rx="1.5" />
      <path d="M6 19h7" />
    </>
  ),
  link: (
    <>
      <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" />
    </>
  ),
  close: <path d="M4 12h16M12 4v16" transform="rotate(45 12 12)" />,
  layers: (
    <>
      <path d="M12 3l8 4.5-8 4.5-8-4.5z" />
      <path d="M4 12l8 4.5 8-4.5" />
      <path d="M4 16.5L12 21l8-4.5" />
    </>
  ),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  support: (
    <>
      <path d="M4 13v-1a8 8 0 0116 0v1" />
      <rect x="2" y="13" width="5" height="7" rx="2" />
      <rect x="17" y="13" width="5" height="7" rx="2" />
    </>
  ),
  code: <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />,
  send: <path d="M12 19V5M5 12l7-7 7 7" strokeWidth="2.4" />,
  check: <path d="M6 12.75l3.75 3.75L18 8.25" strokeWidth="3" />,
  chevron: <path d="M6.75 9.75L12 15l5.25-5.25" strokeWidth="2.7" />,
  desktop: (
    <>
      <rect x="2.5" y="4" width="19" height="12.5" rx="2" />
      <path d="M8 20.5h8M12 16.5v4" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  panel: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M15 4v16" />
    </>
  ),
  undo: <path d="M8 5L4 9l4 4M4 9h10a5.5 5.5 0 010 11h-3" />,
  alignLeft: <path d="M4 6h16M4 12h10M4 18h13" />,
  alignCenter: <path d="M4 6h16M7 12h10M5.5 18h13" />,
  alignRight: <path d="M4 6h16M10 12h10M7 18h13" />,
  edit: <path d="M4 20h4L19 9l-4-4L4 16z" />,
  hide: (
    <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A9.9 9.9 0 0112 5c5 0 9 5 10 7a14 14 0 01-3 3.9M6.6 6.6C4.4 8 2.9 10.2 2 12c1 2 5 7 10 7 1.8 0 3.4-.6 4.8-1.4" />
  ),
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  duplicate: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 4.5H6.5a2 2 0 00-2 2V16" />
    </>
  ),
  spinner: <path d="M12 3a9 9 0 109 9" strokeWidth="2.4" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof filled | keyof typeof outlined;

/** Decorative: the text or label next to an icon says what it means. */
export function Icon({ name, className }: { name: IconName; className: string }) {
  if (name in filled) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        {filled[name as keyof typeof filled]}
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {outlined[name as keyof typeof outlined]}
    </svg>
  );
}
