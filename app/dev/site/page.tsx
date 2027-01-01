import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { PageSpinner } from "@/components/page-spinner";
import { loadPreview } from "./preview";
import { SiteLab } from "./site-lab";

export const metadata: Metadata = { title: "Site format test", robots: { index: false } };

/** Shows the sample site and cleans pasted HTML. Only exists in `next dev`. */
export default function SiteTestPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <Suspense fallback={<PageSpinner />}>
      <Lab />
    </Suspense>
  );
}

async function Lab() {
  // New element ids are random, so this can only run for a real request.
  await connection();
  const host = (await headers()).get("host");
  return <SiteLab initial={await loadPreview({ mode: "light", pasted: "" }, host)} />;
}
