import Link from "next/link";
import { Icon } from "@/components/icons";
import { pill } from "@/components/pill";
import { eyebrow, wrap } from "./section";

const questions = [
  {
    question: "Do I need to know how to code?",
    answer:
      "No. You paste your resume, pick a template, and edit by clicking or by asking.",
  },
  {
    question: "Can I change the design later?",
    answer:
      "Yes. Ask the AI to restyle it in a new direction, or change colors and fonts yourself. Your content stays.",
  },
  {
    question: "Will it look good on phones?",
    answer:
      "Yes. Every template is built for mobile first, and you can switch to the mobile version any time while you edit.",
  },
  {
    question: "Can I use my LinkedIn profile?",
    answer:
      "Yes. Copy the text from your LinkedIn profile and paste it in. We never log in to your account or scrape it.",
  },
  {
    question: "What does the AI actually change?",
    answer:
      "It writes and rewrites the sections of your page. Every change is checked before it’s saved, and you can undo any of it.",
  },
  {
    question: "What happens when I run out of AI edits?",
    answer:
      "Your site stays live and you can keep editing by hand. AI edits reset every month, or you can upgrade to Pro.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-24">
      <div
        className={`${wrap} grid items-start gap-8 min-[900px]:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] min-[900px]:gap-14`}
      >
        <div>
          <span className={`${eyebrow} text-green`}>FAQ</span>
          <h2 className="mb-3.5 mt-2.5 max-w-[15em] font-serif text-[length:clamp(32px,3.6vw,46px)] leading-[1.06] tracking-[-.014em]">
            Questions people ask before they start
          </h2>
          <p className="mb-7 max-w-[26em] text-ink-soft">
            Short answers. If yours isn’t here, ask us.
          </p>
          <div className="max-w-[340px] rounded-[22px] border border-line bg-linear-to-b from-white to-[#f4f9f3] p-6 shadow-[0_30px_60px_-44px_rgba(16,70,34,.6)]">
            <span className="mb-3.5 grid size-9 place-items-center rounded-[11px] bg-leaf text-green">
              <Icon name="support" className="size-4.5" />
            </span>
            <h3 className="mb-1 font-serif text-[22px] font-medium">Still stuck?</h3>
            <p className="mb-4.5 text-[14px] text-muted">
              We answer every message, usually within a day.
            </p>
            {/* The page comes with the deploy step, like the privacy and terms pages. */}
            <Link href="/support" prefetch={false} className={pill("green")}>
              Contact support
            </Link>
          </div>
        </div>

        <div className="grid gap-2.5">
          {questions.map(({ question, answer }, index) => (
            <details
              key={question}
              open={index === 0}
              className="group rounded-2xl border border-line bg-white/80 px-4.5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-[18px] [&::-webkit-details-marker]:hidden">
                {question}
                <span className="grid size-6.5 flex-none place-items-center rounded-full bg-leaf text-green transition-transform duration-200 group-open:rotate-180">
                  <Icon name="chevron" className="size-3.5" />
                </span>
              </summary>
              <p className="mb-4.5 max-w-[38em] text-[14.5px] text-ink-soft">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
