/**
 * The studio in one place. The same name, logo, tagline and footer appear on every invitation site:
 * renaming the business is a change to this file only.
 */
type Brand = {
  name: string;
  tagline: string;
  /** WhatsApp Business number, country code first, digits only (for example 91 then ten digits). Empty until the owner sets it. */
  whatsapp: string;
  /** Placeholder until the Instagram account exists. Set `confirmed: true` once the handle is live. */
  instagram: { handle: string; confirmed: boolean };
};

export const brand: Brand = {
  name: "Sampeer Studio",
  tagline: "Every celebration begins at the door.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  instagram: { handle: "sampeer.studio", confirmed: false },
};

export const instagramUrl = `https://www.instagram.com/${brand.instagram.handle}/`;

/** Absolute site URL for canonical links, the sitemap and link previews. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
