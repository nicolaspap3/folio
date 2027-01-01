"use server";

import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { loadPreview, type Preview, type PreviewInput } from "./preview";

export async function preview(input: PreviewInput): Promise<Preview> {
  if (process.env.NODE_ENV !== "development") notFound();
  return loadPreview(input, (await headers()).get("host"));
}
