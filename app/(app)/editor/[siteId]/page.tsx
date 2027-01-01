import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Editor } from "@/components/editor/editor";
import { frameDocument } from "@/lib/editor/frame";
import { requestOrigin } from "@/lib/request-origin";
import { previewFontsCss, renderParts } from "@/lib/site/render";
import { createSampleSite } from "@/lib/site/sample";

export const metadata: Metadata = { title: "Editor" };

export default async function EditorPage({ params }: PageProps<"/editor/[siteId]">) {
  await auth.protect();

  // Sites aren't saved yet, so there's only the sample. Step 8 loads the
  // user's own site here, after checking that they own it.
  const { siteId } = await params;
  if (siteId !== "sample") notFound();

  // New element ids are random, so this can only run for a real request.
  await connection();
  const origin = await requestOrigin();
  const site = createSampleSite();
  return (
    <>
      <style>{previewFontsCss(origin)}</style>
      <Editor
        initial={{ site, parts: await renderParts(site, origin) }}
        frameDocument={frameDocument(origin)}
      />
    </>
  );
}
