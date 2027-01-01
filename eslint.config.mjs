import clerkNext from "@clerk/eslint-plugin/next";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Every page, route handler and server action needs an account, except these folders.
    plugins: { "@clerk/next": clerkNext },
    rules: {
      "@clerk/next/require-auth-protection": [
        "error",
        {
          protected: ["**"],
          // The landing page, sign-in and sign-up, published sites, and local test pages
          // (each of those returns a 404 outside `next dev`).
          public: ["app", "app/(app)", "app/(app)/(auth)/**", "app/s/**", "app/dev/**"],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
