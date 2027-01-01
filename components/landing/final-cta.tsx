import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Logo } from "@/components/logo";
import { NightSky } from "@/components/night-sky";
import { pill } from "@/components/pill";
import { eyebrow, wrap } from "./section";

const perks: { icon: IconName; label: string }[] = [
  { icon: "bolt", label: "Live in minutes" },
  { icon: "code", label: "No code needed" },
  { icon: "devices", label: "Great on every screen" },
];

const rule = "h-px w-10 bg-lime/40";

export function FinalCta() {
  return (
    <footer className="night pt-30">
      <NightSky id="final" stars={60} vortex="center" moon="right-[24%] top-[90px] size-12" />
      <div className={`${wrap} relative z-2 text-center`}>
        <p className={`${eyebrow} flex! items-center justify-center gap-3 text-lime`}>
          <span className={rule} />
          Ready when you are
          <span className={rule} />
        </p>
        <h2 className="mx-auto mb-4.5 mt-4 max-w-[12em] font-serif text-[length:clamp(42px,6vw,78px)] leading-[1.02] tracking-[-.018em]">
          Someone’s about to <em className="text-dew">look you up.</em>
        </h2>
        <p className="mb-7.5 text-moonlight/75">
          Give them something worth finding. It takes about five minutes.
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <Link href="/sign-up" className={pill("lime")}>
            Build my site <span aria-hidden="true">→</span>
          </Link>
          <a href="#features" className={pill("ghost")}>
            See how it works
          </a>
        </div>
        <div className="mt-13.5 flex flex-wrap justify-center gap-8.5 text-[14px] text-moonlight/80">
          {perks.map(({ icon, label }) => (
            <span key={label} className="flex items-center gap-2">
              <Icon name={icon} className="size-4 text-lime" />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-30 flex flex-wrap items-center gap-5 border-t border-white/8 pb-7.5 pt-6 text-left text-[13px] text-moonlight/55">
          <Logo size="sm" />
          <span>© 2026 Folio</span>
          <nav aria-label="Footer" className="ml-auto flex flex-wrap gap-4 [&_a:hover]:text-white">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <Link href="/privacy" prefetch={false}>
              Privacy
            </Link>
            <Link href="/terms" prefetch={false}>
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
