"use client";

import NextError from "next/error";
import { useEffect } from "react";
import { captureBrowserError } from "@/lib/analytics/browser";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // A digest means the error came from the server, which already reported it.
    if (!error.digest) captureBrowserError(error);
  }, [error]);

  return (
    // global-error must include html and body tags
    <html>
      <body>
        {/* `NextError` is the default Next.js error page component */}
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
