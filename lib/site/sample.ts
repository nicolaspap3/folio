import "server-only";
import { createSite } from "./operations";
import { accents } from "./theme";
import type { Site } from "./types";

/*
 * A portfolio written by hand, to see the site format working. The content is
 * the prototype's. Project images are drawn with theme colors, because real
 * images have to come from our storage, which arrives in a later step.
 */

const wrap = "mx-auto max-w-[1060px] px-5 md:px-12";
const label = "text-sm font-medium text-muted";
const textLink = "underline decoration-accent decoration-2 underline-offset-4 hover:text-accent";

const hero = `
<header class="${wrap} flex items-center justify-between py-5 md:py-7">
  <p class="text-[15px] font-semibold">Maya Okafor</p>
  <nav aria-label="Page" class="flex gap-4 text-sm text-muted md:gap-6">
    <a href="#work" class="hover:text-fg">Work</a>
    <a href="#about" class="hover:text-fg">About</a>
    <a href="#contact" class="hover:text-fg">Contact</a>
  </nav>
</header>
<section class="${wrap} pt-10 pb-14 md:pt-22 md:pb-24">
  <h1 class="max-w-[940px] font-display text-[42px] leading-[1.02] tracking-[-.03em] text-balance md:text-[78px]">I build fast, accessible interfaces for products people use <em class="text-accent">every day.</em></h1>
  <div class="mt-7 flex flex-col items-start gap-5 md:mt-10 md:flex-row md:items-center md:justify-between">
    <div class="flex items-center gap-3.5">
      <span aria-hidden="true" class="grid size-13 place-items-center rounded-full bg-accent text-[17px] font-semibold text-on-accent">MO</span>
      <div>
        <p class="font-semibold">Maya Okafor</p>
        <p class="text-sm text-muted">Frontend engineer in Lisbon, Portugal</p>
      </div>
    </div>
    <div class="flex flex-wrap gap-2 text-sm font-semibold">
      <a href="mailto:maya@okafor.dev" class="rounded-full bg-fg px-5 py-3 text-bg transition-opacity hover:opacity-85">Get in touch</a>
      <a href="#work" class="rounded-full border border-line px-5 py-3 transition-colors hover:border-fg">See my work</a>
    </div>
  </div>
</section>`;

const art = {
  checkout: `
    <div class="w-[62%] rounded-2xl bg-bg p-4 shadow-2xl md:p-7">
      <div class="flex items-center justify-between"><div class="h-3 w-1/4 rounded-full bg-fg"></div><div class="h-2 w-1/6 rounded-full bg-line"></div></div>
      <div class="mt-3 grid grid-cols-3 gap-2 md:mt-5 md:gap-3"><div class="h-10 rounded-xl bg-accent md:h-24"></div><div class="h-10 rounded-xl bg-surface md:h-24"></div><div class="h-10 rounded-xl bg-surface md:h-24"></div></div>
      <div class="mt-3 h-2 w-3/4 md:mt-5 rounded-full bg-line"></div>
      <div class="mt-2 h-2 w-1/2 md:mt-3 rounded-full bg-line"></div>
      <div class="mt-3 h-6 rounded-lg md:mt-5 md:rounded-xl bg-fg md:h-11"></div>
    </div>`,
  tide: `
    <div class="grid w-[62%] grid-cols-4 gap-2.5 md:gap-4">
      <div class="aspect-square rounded-2xl bg-accent"></div><div class="aspect-square rounded-full bg-fg"></div><div class="col-span-2 rounded-2xl bg-bg"></div>
      <div class="col-span-2 rounded-full bg-accent/50"></div><div class="aspect-square rounded-2xl border-4 border-accent"></div><div class="aspect-square rounded-2xl bg-bg"></div>
    </div>`,
  quiet: `
    <div class="grid size-[46%] max-h-[70%] max-w-64 place-items-center rounded-full bg-accent/25 md:size-64">
      <div class="grid size-3/4 place-items-center rounded-full bg-accent/45"><div class="size-2/3 rounded-full bg-accent shadow-2xl"></div></div>
    </div>`,
  transit: `
    <div class="w-[62%] space-y-2.5 rounded-2xl bg-fg p-5 shadow-2xl md:space-y-4 md:p-7">
      <div class="flex items-center gap-3"><div class="size-6 rounded-full bg-accent md:size-9"></div><div class="h-2 flex-1 rounded-full bg-bg/70"></div><div class="h-3 w-8 rounded-full bg-accent"></div></div>
      <div class="flex items-center gap-3"><div class="size-6 rounded-full bg-bg/30 md:size-9"></div><div class="h-2 flex-1 rounded-full bg-bg/40"></div><div class="h-3 w-8 rounded-full bg-bg/40"></div></div>
      <div class="flex items-center gap-3"><div class="size-6 rounded-full bg-bg/30 md:size-9"></div><div class="h-2 flex-1 rounded-full bg-bg/40"></div><div class="h-3 w-8 rounded-full bg-bg/40"></div></div>
    </div>`,
};

function project(input: {
  title: string;
  year: string;
  tags: string[];
  text: string;
  art: string;
  links: [label: string, href: string][];
}): string {
  const tags = input.tags
    .map((tag) => `<li class="rounded-full border border-line px-2.5 py-1">${tag}</li>`)
    .join("");
  const links = input.links
    .map(([name, href]) => `<a href="${href}" class="${textLink}">${name} <span aria-hidden="true">↗</span></a>`)
    .join("");
  return `
  <article>
    <div aria-hidden="true" class="grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-accent/15 to-accent/40 md:aspect-video">${input.art}</div>
    <div class="mt-5 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-5">
      <h3 class="font-display text-[27px] leading-[1.08] tracking-[-.015em] md:text-4xl">${input.title}</h3>
      <ul class="flex flex-wrap items-center gap-2 text-[12.5px] text-muted">${tags}<li class="text-[13px]">${input.year}</li></ul>
    </div>
    <p class="mt-3 max-w-[660px] text-[17px] leading-[1.55] text-muted">${input.text}</p>
    <p class="mt-4 flex gap-5 text-[15px] font-medium">${links}</p>
  </article>`;
}

const work = `
<section class="${wrap} pb-14 md:pb-24">
  <div class="flex items-end justify-between border-b border-line pb-4 text-sm">
    <h2 class="font-medium">Selected work</h2>
    <p class="text-muted">2023 – 2026</p>
  </div>
  <div class="mt-10 space-y-12 md:mt-12 md:space-y-18">
  ${project({
    title: "Checkout rebuild",
    year: "2026",
    tags: ["React", "Performance"],
    text: "Rewrote Northwind’s checkout in React and cut median load time from 3.1 s to 1.4 s.",
    art: art.checkout,
    links: [["View live", "https://checkout.example.com"]],
  })}
  ${project({
    title: "Tide design system",
    year: "2025",
    tags: ["Design systems", "TypeScript"],
    text: "Token-based component library used by six product teams, with full keyboard support.",
    art: art.tide,
    links: [
      ["View live", "https://tide.example.com"],
      ["Code", "https://github.com/mayaokafor/tide"],
    ],
  })}
  ${project({
    title: "Quiet Hours",
    year: "2024",
    tags: ["Open source", "Electron"],
    text: "A small open-source app that mutes Slack while you focus. 2.3k stars on GitHub.",
    art: art.quiet,
    links: [["Code", "https://github.com/mayaokafor/quiet-hours"]],
  })}
  ${project({
    title: "Lisbon Transit Live",
    year: "2023",
    tags: ["Next.js", "Maps"],
    text: "Real-time tram and metro arrivals on one screen. Built over a weekend, still used daily.",
    art: art.transit,
    links: [
      ["View live", "https://transit.example.com"],
      ["Code", "https://github.com/mayaokafor/transit"],
    ],
  })}
  </div>
</section>`;

const skills = ["React", "TypeScript", "Next.js", "Accessibility", "Design systems", "Figma"];
const jobs = [
  ["Northwind", "Lead frontend engineer", "2024 – now"],
  ["Halcyon Labs", "Frontend engineer", "2021 – 2024"],
  ["Freelance", "Web developer", "2019 – 2021"],
];

const about = `
<section class="${wrap}">
  <div class="grid gap-8 border-t border-line py-12 md:grid-cols-2 md:gap-14 md:py-18">
    <div>
      <h2 class="${label}">About</h2>
      <p class="mt-4 text-lg leading-[1.55] md:text-[21px]">Five years building design systems and product UI. I lead the web team at Northwind, where I rebuilt the checkout and cut load time in half. I care about the details people feel but never notice: focus states, empty states, and the 200 ms that make a click feel instant.</p>
      <ul class="mt-6 flex flex-wrap gap-1.5 text-[12.5px]">${skills
        .map((skill) => `<li class="rounded-full bg-surface px-3 py-1.5">${skill}</li>`)
        .join("")}</ul>
    </div>
    <div>
      <h2 class="${label}">Experience</h2>
      <ul class="mt-2">${jobs
        .map(
          ([company, role, dates]) => `
        <li class="flex justify-between gap-4 border-b border-line py-4">
          <div><p class="font-semibold">${company}</p><p class="text-sm text-muted">${role}</p></div>
          <p class="text-sm whitespace-nowrap text-muted">${dates}</p>
        </li>`,
        )
        .join("")}</ul>
    </div>
  </div>
</section>`;

const contact = `
<section class="${wrap}">
  <div class="border-t border-line pt-14 pb-16 md:pt-24 md:pb-20">
    <h2 class="font-display text-[40px] leading-[1.02] tracking-[-.03em] md:text-[68px]">Have a project in mind?</h2>
    <p class="mt-6 text-lg md:text-[22px]"><a href="mailto:maya@okafor.dev" class="${textLink}">maya@okafor.dev</a></p>
    <p class="mt-6 flex flex-wrap gap-5 text-sm text-muted">
      <a href="https://github.com/mayaokafor" class="hover:text-fg">GitHub</a>
      <a href="https://linkedin.com/in/mayaokafor" class="hover:text-fg">LinkedIn</a>
      <a href="https://instagram.com/maya.builds" class="hover:text-fg">Instagram</a>
    </p>
  </div>
</section>`;

export function createSampleSite(): Site {
  const result = createSite({
    theme: { palette: "paper", accent: accents.Tomato, fonts: "editorial" },
    page: {
      title: "Maya Okafor, frontend engineer",
      description: "I build fast, accessible interfaces for products people use every day.",
    },
    sections: [
      { name: "Intro", html: hero },
      { name: "Work", html: work },
      { name: "About", html: about },
      { name: "Contact", html: contact },
    ],
  });
  if (!result.ok) throw new Error(`The sample site is broken: ${result.error}`);
  return result.site;
}
