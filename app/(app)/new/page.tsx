import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { NightPage } from "@/components/night-page";
import { PendingSite } from "./pending-site";

export const metadata: Metadata = { title: "Your new site" };

export default async function NewSitePage() {
  await auth.protect();

  return (
    <NightPage aside={<UserButton />}>
      <PendingSite />
    </NightPage>
  );
}
