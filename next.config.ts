import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // Separates live traffic from local and preview traffic in analytics.
    NEXT_PUBLIC_APP_ENVIRONMENT:
      process.env.VERCEL_ENV === "production" ? "prod" : "dev",
  },
  experimental: {
    agentFeedback: true,
  },
  // lib/site/css.ts reads these at run time. Without this line they're missing after a deploy.
  outputFileTracingIncludes: {
    "/*": ["./node_modules/tailwindcss/*.css"],
  },
  headers: async () => [
    {
      source: "/site-fonts/:file*",
      headers: [
        // A sandboxed preview of a site counts as another origin.
        { key: "Access-Control-Allow-Origin", value: "*" },
        { key: "Cache-Control", value: "public, max-age=2592000" },
      ],
    },
  ],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
