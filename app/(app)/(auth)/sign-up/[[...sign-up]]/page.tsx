import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthLoading } from "@/components/auth-loading";

export const metadata: Metadata = { title: "Create your account" };

export default function SignUpPage() {
  return (
    <Suspense fallback={<AuthLoading />}>
      <SignUp fallback={<AuthLoading />} />
    </Suspense>
  );
}
