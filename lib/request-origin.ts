import "server-only";
import { headers } from "next/headers";

/** The address this request came to, such as `https://folio.example`. */
export async function requestOrigin(): Promise<string> {
  const given = await headers();
  const host = given.get("x-forwarded-host") ?? given.get("host") ?? "localhost:3000";
  const local = /^(localhost|127\.0\.0\.1)(:|$)/.test(host);
  const protocol = given.get("x-forwarded-proto")?.split(",")[0] ?? (local ? "http" : "https");
  return new URL(`${protocol}://${host}`).origin;
}
