/**
 * Turns what someone types as a link into an address: `github.com/maya` gets
 * its `https://`, an email its `mailto:`. Null means no link. Anything unclear
 * is left alone, for the site functions to refuse with a reason.
 */
export function linkAddress(typed: string): string | null {
  const value = typed.trim();
  if (!value) return null;
  if (/^(?:#|(?:https?|mailto|tel):)/i.test(value)) return value;
  if (/^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(value)) return `mailto:${value}`;
  if (/^\+?[\d\s().-]{7,}$/.test(value)) return `tel:${value.replace(/[^\d+]/g, "")}`;
  if (/^[^\s/:@]+\.[^\s/:@.]{2,}(?:[/:?#]\S*)?$/.test(value)) return `https://${value}`;
  return value;
}
