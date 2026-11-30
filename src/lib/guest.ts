/** Default name on the demo links; the invites print it as "Dear Your Family". */
export const DEFAULT_GUEST = "Your Family";

/** Same cleaning as the invites' engine (src/engine/lib/guest.ts): no markup characters, 60 characters at most. */
export function cleanGuest(raw: string): string {
  return raw
    .normalize("NFC")
    .replace(/[\u0000-\u001F\u007F<>{}[\]`$\\]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
}

export function demoHref(url: string, guest: string): string {
  return `${url}/?to=${encodeURIComponent(cleanGuest(guest) || DEFAULT_GUEST)}`;
}
