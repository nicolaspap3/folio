import type { Metadata } from "next";
import Link from "next/link";
import { NightPage } from "@/components/night-page";
import { pill } from "@/components/pill";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <NightPage>
      <main className="relative mx-auto flex w-full max-w-[820px] flex-1 flex-col items-start justify-center px-5 pb-40">
        <h1 className="mb-5.5 font-serif text-[length:clamp(44px,6vw,80px)] leading-[1.01] tracking-[-.018em]">
          There’s nothing <em className="text-dew">at this link.</em>
        </h1>
        <p className="mb-8 max-w-[36em] text-[17px] text-moonlight/80">
          The page may have moved, or the address has a typo.
        </p>
        <Link href="/" className={pill("lime")}>
          Go to the home page
        </Link>
      </main>
    </NightPage>
  );
}
