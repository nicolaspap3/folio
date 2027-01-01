"use client";

import { useAuth, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { pill } from "@/components/pill";

/** The signed-out links are the default, so they are in the prerendered page. */
export function AccountNav() {
  const { isSignedIn } = useAuth();
  if (isSignedIn) return <UserButton />;

  return (
    <>
      <Link
        href="/sign-in"
        className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[14px] text-moonlight/75 hover:text-white"
      >
        Log in
      </Link>
      <Link href="/sign-up" className={pill("ghost", "sm")}>
        Create your site
      </Link>
    </>
  );
}
