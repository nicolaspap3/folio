import { Bricolage_Grotesque, Unbounded } from "next/font/google";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { pill } from "@/components/pill";
import { SectionIntro, wrap } from "./section";

// Only for two of the small sample sites below, so they aren't part of Folio's own fonts.
const bricolage = Bricolage_Grotesque({ weight: "800", subsets: ["latin"], preload: false });
const unbounded = Unbounded({ weight: "800", subsets: ["latin"], preload: false });

const softShadow = "shadow-[0_10px_24px_-18px_rgba(0,0,0,.3)]";

function Card({
  id,
  icon,
  title,
  text,
  children,
}: {
  id?: string;
  icon: IconName;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className="relative flex min-h-[290px] scroll-mt-6 flex-col overflow-hidden rounded-[22px] border border-line bg-linear-to-b from-white to-[#f7faf6] p-5.5 shadow-[inset_0_1px_0_#fff,0_24px_50px_-38px_rgba(16,70,34,.45)]"
    >
      <div className="mb-2.5 flex items-center gap-3">
        <span className="grid size-8 flex-none place-items-center rounded-[10px] bg-leaf text-green">
          <Icon name={icon} className="size-[17px]" />
        </span>
        <h3 className="font-serif text-[21px] font-medium leading-[1.2] tracking-[-.005em]">
          {title}
        </h3>
      </div>
      <p className="max-w-[25em] text-[14px] text-muted">{text}</p>
      {/* Illustrations. The text above says the same thing. */}
      <div aria-hidden="true" className="relative mt-auto pt-5">
        {children}
      </div>
    </article>
  );
}

function ResumeArt() {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5">
      <div className={`grid gap-1.5 rounded-xl border border-line bg-white p-3 ${softShadow}`}>
        {["w-[70%] bg-[#cfe0d2]", "bg-[#e3eae3]", "w-[85%] bg-[#e3eae3]", "bg-[#e3eae3]", "w-[60%] bg-[#e3eae3]"].map(
          (line, index) => (
            <i key={index} className={`h-1.5 rounded-[3px] ${line}`} />
          ),
        )}
      </div>
      <span className="text-[18px] text-green">→</span>
      <div className="flex flex-wrap gap-[5px]">
        {["Name", "3 roles", "8 skills", "4 projects", "Bio"].map((field) => (
          <span
            key={field}
            className="rounded-full bg-[#e8f4ea] px-[9px] py-[3px] text-[11.5px] font-medium text-green"
          >
            {field}
          </span>
        ))}
      </div>
    </div>
  );
}

function ChatArt() {
  return (
    <div className="grid gap-2">
      <div className="justify-self-end rounded-[14px_14px_4px_14px] bg-ink px-3 py-2 text-[13px] text-white">
        Make my name bigger
      </div>
      <div
        className={`overflow-hidden rounded-xl border border-line bg-white text-[12.5px] ${softShadow}`}
      >
        <div className="flex justify-between bg-[#eaf5ec] px-[11px] py-[7px] font-medium">
          <span>1 change</span>
          <span className="text-green">Undo</span>
        </div>
        <div className="border-t border-line px-[11px] py-[7px]">Name: size 104 → 125</div>
      </div>
    </div>
  );
}

function HandEditArt() {
  return (
    <>
      <div className="land grid h-30 place-items-center rounded-xl border border-line">
        <span className="relative z-1 rounded-xs bg-white/55 px-0.5 font-serif text-[30px] text-[#0b2a17] outline-2 outline-offset-4 outline-green">
          Maya Okafor
        </span>
        <span className="absolute bottom-3.5 left-1/2 z-1 -translate-x-1/2 rounded-sm bg-green px-1.5 py-px text-[10.5px] text-white">
          424 × 99
        </span>
      </div>
      <div className="absolute -right-1.5 -top-3.5 z-2 grid gap-1 rounded-[10px] border border-line bg-white px-2.5 py-2 text-[11.5px] shadow-[0_14px_30px_-18px_rgba(0,0,0,.35)]">
        <span className="text-[11px] font-medium text-muted">Look</span>
        <span className="flex justify-between gap-4">
          Corners <strong>Soft</strong>
        </span>
        <span className="flex justify-between gap-4">
          Mode <strong>Light</strong>
        </span>
      </div>
    </>
  );
}

function SampleSite({
  className,
  nameClass,
  blockClass,
  lines,
  children,
}: {
  className: string;
  nameClass: string;
  blockClass: string;
  lines: string[];
  children: ReactNode;
}) {
  return (
    <div
      className={`flex aspect-3/4 flex-col gap-[5px] overflow-hidden rounded-[10px] p-[9px] shadow-[0_10px_24px_-16px_rgba(0,0,0,.4)] ${className}`}
    >
      <b className={`leading-[.95] ${nameClass}`}>{children}</b>
      {lines.map((width) => (
        <i key={width} className={`h-1 flex-none rounded-xs bg-current opacity-35 ${width}`} />
      ))}
      <div className={`mt-1 flex-1 rounded-[5px] ${blockClass}`} />
    </div>
  );
}

function SampleSitesArt() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <SampleSite
        className="border border-line bg-[#fbfaf4] text-[#14261a]"
        nameClass="font-serif text-[16px] font-normal"
        blockClass="bg-[#a9ddb2]"
        lines={["w-full", "w-[70%]"]}
      >
        Maya Okafor
      </SampleSite>
      <SampleSite
        className="border border-[#cbe3cf] bg-[#ddefe0] text-[#0f3d22]"
        nameClass={`${bricolage.className} text-[14px] tracking-[-.03em]`}
        blockClass="bg-[#2e8a4e]"
        lines={["w-full", "w-[60%]"]}
      >
        Maya Okafor
      </SampleSite>
      <SampleSite
        className="bg-[#123a22] text-[#e5f3e8]"
        nameClass={`${unbounded.className} text-[13px] tracking-[-.04em]`}
        blockClass="bg-[#4eaa68]"
        lines={["w-full"]}
      >
        Maya
        <br />
        Okafor
      </SampleSite>
    </div>
  );
}

function DevicesArt() {
  const device = "land border-[#18261d] shadow-[0_14px_30px_-18px_rgba(0,0,0,.5)]";
  return (
    <div className="flex items-end justify-center gap-2.5">
      <div className={`${device} aspect-16/10 w-[72%] rounded-[10px] border-5`} />
      <div className={`${device} aspect-9/18 w-[22%] rounded-xl border-4`} />
    </div>
  );
}

function ShareArt() {
  const targets: IconName[] = ["linkedin", "github", "instagram", "close"];
  return (
    <div className="grid justify-items-center gap-2.5">
      <div
        className={`flex items-center gap-2.5 rounded-full border border-line bg-white py-[7px] pl-3.5 pr-2 text-[13px] ${softShadow}`}
      >
        folio.site/s/maya <span className={pill("green", "xs")}>Publish</span>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {targets.map((target) => (
          <span
            key={target}
            className="grid size-8.5 place-items-center rounded-[10px] border border-line bg-white text-ink-soft shadow-[0_8px_18px_-14px_rgba(0,0,0,.35)]"
          >
            <Icon name={target} className="size-4" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className={wrap}>
        <SectionIntro
          label="What you get"
          title={
            <>
              From a few sentences to a site <em>you’re proud of</em>
            </>
          }
        >
          The AI writes the first draft. You make it yours, by asking or by hand. Nothing ever looks
          broken, on any screen.
        </SectionIntro>

        <div className="mt-13 grid gap-3.5 min-[900px]:grid-cols-3">
          <Card
            icon="file"
            title="Start from a few sentences"
            text="Describe yourself or your product, or paste your resume. The AI picks the sections your site needs."
          >
            <ResumeArt />
          </Card>
          <Card
            icon="chat"
            title="Change it by asking"
            text="“Make my name bigger.” “Center the intro.” The AI changes only what you asked, and you can undo it."
          >
            <ChatArt />
          </Card>
          <Card
            icon="pointer"
            title="Or edit it by hand"
            text="Double-click text to edit it. Change the colors, fonts and corners of the whole page in a click."
          >
            <HandEditArt />
          </Card>
          <Card
            id="templates"
            icon="layout"
            title="Designed around you"
            text="The AI designs every page for who it’s for, so a developer’s portfolio and a coffee app’s landing page don’t look alike."
          >
            <SampleSitesArt />
          </Card>
          <Card
            icon="devices"
            title="Right on every screen"
            text="Switch between desktop and mobile while you edit. Most visitors open your link on a phone."
          >
            <DevicesArt />
          </Card>
          <Card
            icon="link"
            title="One link, everywhere"
            text="Publish in one click. Each share link is tagged, so you can see if views came from LinkedIn or GitHub."
          >
            <ShareArt />
          </Card>
        </div>
      </div>
    </section>
  );
}
