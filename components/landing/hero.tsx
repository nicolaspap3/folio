import { Icon, type IconName } from "@/components/icons";
import { Logo } from "@/components/logo";
import { NightSky } from "@/components/night-sky";
import { AccountNav } from "./account-nav";
import { PromptBox } from "./prompt-box";
import { wrap } from "./section";

const sectionLinks = [
  { href: "#features", label: "Features" },
  { href: "#templates", label: "Templates" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

const places: { icon: IconName; label: string }[] = [
  { icon: "linkedin", label: "LinkedIn" },
  { icon: "github", label: "GitHub" },
  { icon: "instagram", label: "Instagram" },
  { icon: "resume", label: "Your resume" },
];

export function Hero() {
  return (
    <header className="night pb-[150px]">
      <NightSky
        id="hero"
        stars={70}
        vortex="right"
        moon="right-[21%] top-32 size-12 max-[900px]:right-6 max-[900px]:top-[86px] max-[900px]:size-7"
      />
      <div className={wrap}>
        <nav aria-label="Main" className="relative z-2 flex items-center gap-7 py-5.5">
          <Logo />
          <div className="flex gap-1 max-[900px]:hidden">
            {sectionLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="rounded-lg px-2.5 py-1.5 text-[14px] text-moonlight/75 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <AccountNav />
          </div>
        </nav>

        <div className="relative z-2 mx-auto max-w-[820px] pt-10 min-[900px]:pt-18">
          <h1 className="mb-5.5 font-serif text-[length:clamp(44px,6vw,80px)] leading-[1.01] tracking-[-.018em]">
            Describe it. Get a site <em className="text-dew">people remember.</em>
          </h1>
          <p className="max-w-[36em] text-[17px] text-moonlight/78">
            A portfolio, a landing page or a link page. Describe it in a few sentences and get a
            designed site in minutes. Change anything by asking or by editing it yourself, then
            share one link everywhere.
          </p>
          <PromptBox />
        </div>

        <div className="relative z-2 mt-14 flex flex-wrap items-center justify-center gap-4.5 text-[14.5px] font-medium text-moonlight/85 min-[900px]:gap-8.5">
          <span className="font-normal text-moonlight/55">One link for</span>
          {places.map(({ icon, label }) => (
            <span key={label} className="flex items-center gap-2 font-semibold">
              <Icon name={icon} className="size-4.5" />
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 -bottom-px h-50 bg-[linear-gradient(180deg,rgba(243,247,242,0),var(--color-mint)_92%)]" />
    </header>
  );
}
