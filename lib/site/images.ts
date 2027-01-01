import "server-only";

/** The host of our own image storage, or null when it isn't set up. Then every image is removed. */
export function imagesHost(): string | null {
  const host = process.env.SITE_IMAGES_HOST?.trim().toLowerCase();
  // It also goes into the security policy, so anything but a plain host name is refused.
  return host && /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host) ? host : null;
}
