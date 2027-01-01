import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { NightSky } from "@/components/night-sky";

/** A full-height night screen with the logo on top, for pages with one thing to say or do. */
export function NightPage({ aside, children }: { aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="night flex min-h-dvh flex-col">
      <NightSky
        id="page"
        stars={70}
        vortex="right"
        moon="right-[21%] top-32 size-12 max-[900px]:right-6 max-[900px]:top-[86px] max-[900px]:size-7"
      />
      <header className="relative z-2 mx-auto flex w-full max-w-[1140px] items-center px-5 py-5.5 min-[900px]:px-7">
        <Logo />
        {aside && <div className="ml-auto flex min-h-7 items-center">{aside}</div>}
      </header>
      {children}
    </div>
  );
}
