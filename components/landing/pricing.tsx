import Link from "next/link";
import { Icon } from "@/components/icons";
import { pill } from "@/components/pill";
import { SectionIntro, wrap } from "./section";

const freeFeatures = [
  "Unlimited one-page sites",
  "10 AI edits a month",
  "Unlimited edits by hand",
  "Visitor stats for the last 7 days",
];

const proFeatures = [
  "200 AI edits a month",
  "Full visitor history, by source",
  "Remove the “Made with Folio” badge",
];

const plan = "relative flex flex-col gap-1 overflow-hidden rounded-3xl p-6.5";
const planIcon = "mb-3.5 grid size-9 place-items-center rounded-[11px]";
const planName = "font-serif text-[28px] font-medium tracking-[-.01em]";
const planPrice = "mb-4.5 font-serif text-[46px] leading-none";

function FeatureList({ items, checkClass }: { items: string[]; checkClass: string }) {
  return (
    <ul className="mb-6 grid gap-2.5 text-[14px]">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2.5">
          <span className={`grid size-4.5 flex-none place-items-center rounded-md ${checkClass}`}>
            <Icon name="check" className="size-3" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-mint)_0%,#eaf3e8_60%,#ddeedc_100%)] pb-45"
    >
      <div className={`${wrap} relative z-2 min-[900px]:pt-24`}>
        <SectionIntro
          label="Pricing"
          title={
            <>
              Free to start. <em>Pro when it counts.</em>
            </>
          }
        >
          Build and publish for free. Upgrade when you want more AI help and the full picture of who
          visits.
        </SectionIntro>

        <div className="mt-12 grid grid-cols-[minmax(0,420px)] justify-center gap-4.5 min-[900px]:grid-cols-[repeat(2,minmax(0,330px))]">
          <div
            className={`${plan} border border-line bg-white/86 shadow-[0_30px_60px_-40px_rgba(16,70,34,.5)] backdrop-blur-[6px]`}
          >
            <span className={`${planIcon} bg-leaf text-green`}>
              <Icon name="layers" className="size-4.5" />
            </span>
            <h3 className={planName}>Free</h3>
            <p className="mb-3.5 text-[14px] text-muted">
              Everything you need to get a great site live.
            </p>
            <p className={planPrice}>
              $0<small className="ml-1 font-sans text-[14px] text-muted">forever</small>
            </p>
            <FeatureList items={freeFeatures} checkClass="bg-[#e1f1e4] text-green" />
            <Link href="/sign-up" className={`${pill("light")} mt-auto justify-center`}>
              Start for free
            </Link>
          </div>

          <div className={`${plan} plan-pro`}>
            <span className="absolute right-5 top-5.5 rounded-full bg-lime px-2.5 py-1 text-[11.5px] font-semibold text-ink">
              Most popular
            </span>
            <span
              aria-hidden="true"
              className="moon right-6.5 top-14.5 size-6 shadow-[0_0_30px_8px_rgba(240,222,140,.35)]"
            />
            <span className={`${planIcon} bg-lime/14 text-lime`}>
              <Icon name="bolt" className="size-4.5" />
            </span>
            <h3 className={planName}>Pro</h3>
            <p className="mb-3.5 text-[14px] text-[#eaf5ec]/72">
              For when you’re actively job hunting.
            </p>
            <p className={planPrice}>
              $9<small className="ml-1 font-sans text-[14px] text-[#eaf5ec]/70">a month</small>
            </p>
            <FeatureList items={proFeatures} checkClass="bg-lime text-ink" />
            <Link href="/sign-up" className={`${pill("lime")} mt-auto justify-center`}>
              Go Pro <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-75 w-full"
      >
        <defs>
          <linearGradient id="hill-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9FD8AC" />
            <stop offset="1" stopColor="#5DB474" />
          </linearGradient>
          <linearGradient id="hill-middle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4FA868" />
            <stop offset="1" stopColor="#1F6B39" />
          </linearGradient>
          <linearGradient id="hill-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2C7F47" />
            <stop offset="1" stopColor="#0E3F20" />
          </linearGradient>
          <filter id="hill-blur">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <path
          d="M0 170 C 160 110, 300 150, 420 120 S 700 60, 860 120 S 1180 90, 1300 130 S 1440 110, 1440 110 V300 H0Z"
          fill="url(#hill-far)"
          opacity=".55"
          filter="url(#hill-blur)"
        />
        <path
          d="M0 210 C 120 160, 260 200, 380 170 S 620 120, 760 180 S 1040 150, 1180 190 S 1380 160, 1440 180 V300 H0Z"
          fill="url(#hill-middle)"
          opacity=".85"
        />
        <path
          d="M0 250 C 180 215, 340 245, 520 230 S 860 200, 1020 240 S 1300 225, 1440 240 V300 H0Z"
          fill="url(#hill-near)"
        />
      </svg>
    </section>
  );
}
