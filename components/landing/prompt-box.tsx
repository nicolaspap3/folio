"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, useTransition, type KeyboardEvent, type SubmitEvent } from "react";
import { Icon } from "@/components/icons";
import { captureBrowser } from "@/lib/analytics/browser";
import type { TemplateName } from "@/lib/analytics/events";
import { savePendingPrompt } from "@/lib/pending-prompt";

const examples: { name: TemplateName; label: string; prompt: string }[] = [
  {
    name: "portfolio",
    label: "Portfolio",
    prompt:
      "Portfolio for a frontend engineer, 5 years, React and design systems. I want something clean and fast.",
  },
  {
    name: "landing_page",
    label: "Landing page",
    prompt:
      "Landing page for Brew Log, an app that saves your home coffee recipes. Launching next month on the App Store. Big type and bold color.",
  },
  {
    name: "link_page",
    label: "Link page",
    prompt:
      "Link page for a ceramics artist in Porto: my shop, my Instagram and the markets I'm at this month.",
  },
];

const githubLine = /^GitHub: github\.com\/\S+$/m;

/** Accepts `name`, `@name` or a profile link. Returns null if it can't be a GitHub username. */
function parseGithubUsername(input: string): string | null {
  const name = input
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "");
  return /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(name) ? name : null;
}

type Draft = { text: string; example: TemplateName | null };

const chip =
  "inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/4 px-3 py-1.5 text-[13px] text-[#cfe3d4] hover:border-lime/60 hover:text-white";

export function PromptBox() {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const [isLeaving, startLeaving] = useTransition();
  const textRef = useRef<HTMLTextAreaElement>(null);
  const githubButtonRef = useRef<HTMLButtonElement>(null);
  // The example that filled the box. Editing the text keeps it, emptying the box clears it.
  const exampleRef = useRef<TemplateName | null>(null);
  const [replaced, setReplaced] = useState<Draft | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [githubOpen, setGithubOpen] = useState(false);
  const [githubError, setGithubError] = useState<string | null>(null);
  const errorId = useId();
  const githubId = useId();
  const githubErrorId = useId();

  function setDraft({ text, example }: Draft) {
    const box = textRef.current;
    if (!box) return;
    box.value = text;
    exampleRef.current = example;
    setError(null);
    box.focus();
  }

  function fillExample(name: TemplateName, prompt: string) {
    const text = textRef.current?.value ?? "";
    const isOwnText = text.trim() !== "" && !examples.some((example) => example.prompt === text);
    setReplaced(isOwnText ? { text, example: exampleRef.current } : null);
    setDraft({ text: prompt, example: name });
  }

  function handleInput() {
    setError(null);
    setReplaced(null);
    if (!textRef.current?.value.trim()) exampleRef.current = null;
  }

  function closeGithub() {
    setGithubOpen(false);
    setGithubError(null);
  }

  function addGithub(input: HTMLInputElement) {
    const username = parseGithubUsername(input.value);
    if (!username) {
      setGithubError("Enter a GitHub username, like mayaokafor.");
      input.focus();
      return;
    }
    const line = `GitHub: github.com/${username}`;
    const text = textRef.current?.value ?? "";
    const withLine = githubLine.test(text)
      ? text.replace(githubLine, line)
      : `${text}${text ? "\n" : ""}${line}`;
    closeGithub();
    setReplaced(null);
    setDraft({ text: withLine, example: exampleRef.current });
  }

  function handleGithubKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      // Enter adds the profile. It must not send the prompt.
      event.preventDefault();
      addGithub(event.currentTarget);
    } else if (event.key === "Escape") {
      closeGithub();
      githubButtonRef.current?.focus();
    }
  }

  function handleTextKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLeaving) return;
    const prompt = textRef.current?.value.trim() ?? "";
    if (!prompt) {
      setError("Describe your site first, or start from one of the examples.");
      textRef.current?.focus();
      return;
    }
    savePendingPrompt(prompt);
    captureBrowser("prompt_submitted", {
      prompt_length: prompt.length,
      example_used: exampleRef.current,
    });
    startLeaving(() => router.push(isSignedIn ? "/new" : "/sign-up"));
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={isLeaving}
      className="mt-9 rounded-[22px] border border-white/9 bg-[rgba(10,14,12,.8)] px-4 pb-3 pt-4 shadow-[0_40px_90px_-30px_rgba(0,0,0,.85),inset_0_1px_0_rgba(255,255,255,.07)] backdrop-blur-[16px] has-[textarea:focus-visible]:border-lime/60"
    >
      {/* No `name`, so the text can't end up in the URL. `ph-no-capture` keeps it out of replays. */}
      <textarea
        ref={textRef}
        onInput={handleInput}
        onKeyDown={handleTextKey}
        aria-label="Describe your site"
        aria-invalid={error !== null}
        aria-describedby={error ? errorId : undefined}
        autoComplete="off"
        placeholder="Describe your site, or paste your resume: “Portfolio for a frontend engineer in Lisbon, 5 years, design systems…”"
        className="ph-no-capture block field-sizing-content max-h-80 min-h-24 w-full resize-none p-0.5 text-[16px] leading-normal text-[#eef7ef] outline-none placeholder:text-moonlight/42"
      />

      {error && (
        <p id={errorId} role="alert" className="mb-3 text-[13px] text-lime">
          {error}
        </p>
      )}
      {replaced && (
        <p role="status" className="mb-3 text-[13px] text-moonlight/75">
          The example replaced your text.{" "}
          <button
            type="button"
            className="text-lime underline"
            onClick={() => {
              setDraft(replaced);
              setReplaced(null);
            }}
          >
            Undo
          </button>
        </p>
      )}

      {githubOpen && (
        <div className="mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor={githubId}
              className="flex min-w-0 max-w-full items-center rounded-full border border-white/12 bg-black/25 px-3 py-1.5 text-[16px] leading-5 text-moonlight/55 min-[900px]:text-[13px] focus-within:border-lime/60"
            >
              github.com/
              <input
                id={githubId}
                autoFocus
                aria-label="GitHub username"
                aria-invalid={githubError !== null}
                aria-describedby={githubError ? githubErrorId : undefined}
                autoCapitalize="none"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                placeholder="username"
                onInput={() => setGithubError(null)}
                onKeyDown={handleGithubKey}
                className="ph-no-capture w-26 min-w-0 text-[#eef7ef] outline-none placeholder:text-moonlight/42 min-[900px]:w-40"
              />
            </label>
            <button
              type="button"
              className={chip}
              onClick={() => {
                const input = document.getElementById(githubId);
                if (input instanceof HTMLInputElement) addGithub(input);
              }}
            >
              Add
            </button>
            <button
              type="button"
              className="px-1 text-[13px] text-moonlight/75 hover:text-white"
              onClick={() => {
                closeGithub();
                githubButtonRef.current?.focus();
              }}
            >
              Cancel
            </button>
          </div>
          {githubError && (
            <p id={githubErrorId} role="alert" className="mt-2 text-[13px] text-lime">
              {githubError}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          ref={githubButtonRef}
          type="button"
          className={chip}
          aria-expanded={githubOpen}
          onClick={() => (githubOpen ? closeGithub() : setGithubOpen(true))}
        >
          <Icon name="github" className="size-3.5" />
          Add GitHub
        </button>
        <span aria-hidden="true" className="mx-0.5 h-4.5 w-px bg-white/12" />
        {examples.map(({ name, label, prompt }) => (
          <button key={name} type="button" className={chip} onClick={() => fillExample(name, prompt)}>
            {label}
          </button>
        ))}
        <button
          type="submit"
          aria-label="Build my site"
          disabled={isLeaving}
          className="ml-auto grid size-10 place-items-center rounded-full bg-lime text-ink shadow-[0_0_26px_rgba(214,247,107,.5)]"
        >
          <Icon
            name={isLeaving ? "spinner" : "send"}
            className={`size-4.5 ${isLeaving ? "animate-spin" : ""}`}
          />
        </button>
      </div>
    </form>
  );
}
