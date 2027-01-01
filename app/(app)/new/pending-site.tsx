"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { PageSpinner } from "@/components/page-spinner";
import { pill } from "@/components/pill";
import { readPendingPrompt } from "@/lib/pending-prompt";

// The prompt can't change while this page is open.
const subscribe = () => () => {};

const title =
  "mb-5.5 font-serif text-[length:clamp(44px,6vw,80px)] leading-[1.01] tracking-[-.018em]";
const text = "max-w-[36em] text-[17px] text-moonlight/80";

/** Shows the prompt from the landing page. The AI build will start from it here. */
export function PendingSite() {
  // `undefined` until the browser takes over: the server can't read the prompt.
  const prompt = useSyncExternalStore(subscribe, readPendingPrompt, () => undefined);
  if (prompt === undefined) return <PageSpinner />;

  return (
    <main className="relative mx-auto flex w-full max-w-[820px] flex-1 flex-col items-start justify-center px-5 pb-30 pt-10">
      {prompt ? (
        <>
          <h1 className={title}>
            Your site <em className="text-dew">is coming.</em>
          </h1>
          <p className={text}>You’re signed in, and your description came with you.</p>
          <section
            aria-labelledby="your-prompt"
            className="my-8 w-full rounded-[22px] border border-white/9 bg-[rgba(10,14,12,.8)] p-5 shadow-[0_40px_90px_-30px_rgba(0,0,0,.85),inset_0_1px_0_rgba(255,255,255,.07)] backdrop-blur-[16px]"
          >
            <h2 id="your-prompt" className="mb-2 text-[13px] font-semibold text-lime">
              What you asked for
            </h2>
            {/* Can be a whole resume: it scrolls, and `ph-no-capture` keeps it out of replays. */}
            <p
              tabIndex={0}
              role="group"
              aria-labelledby="your-prompt"
              className="ph-no-capture max-h-80 overflow-y-auto whitespace-pre-wrap text-[16px] leading-normal text-[#eef7ef] wrap-anywhere"
            >
              {prompt}
            </p>
          </section>
          <Link href="/" className={pill("ghost")}>
            Write a different description
          </Link>
        </>
      ) : (
        <>
          <h1 className={title}>
            What should <em className="text-dew">we build?</em>
          </h1>
          <p className={`${text} mb-8`}>
            Describe your site in a few sentences, or paste your resume, and it will show up here.
          </p>
          <Link href="/" className={pill("lime")}>
            Describe your site
          </Link>
        </>
      )}
    </main>
  );
}
