import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthLoading } from "@/components/auth-loading";

export const metadata: Metadata = { title: "Log in" };

export default function SignInPage() {
  return (
    <Suspense fallback={<AuthLoading />}>
      <SignIn fallback={<AuthLoading />} />
    </Suspense>
  );
}
