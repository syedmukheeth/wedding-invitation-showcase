/**
 * The studio in one place. The same name, logo, tagline and footer appear on every invitation site:
 * renaming the business is a change to this file only.
 */
type Brand = {
  name: string;
  tagline: string;
  /** WhatsApp Business number, country code first, digits only (for example 91 then ten digits). Empty until the owner sets it. */
  whatsapp: string;
  /** Studio Instagram account. Live, taken from the studio site's own metadata. */
  instagram: { handle: string; confirmed: boolean };
  email: string;
};

export const brand: Brand = {
  name: "Sampeer Studio",
  tagline: "Every celebration begins at the door.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  instagram: { handle: "sampeer.studio", confirmed: true },
  email: "sampeerstudio@gmail.com",
};

export const instagramUrl = `https://www.instagram.com/${brand.instagram.handle}/`;

export type StudioLink = { label: string; detail: string; href: string; icon: "instagram" | "mail" | "web" | "linkedin" | "automation" };

/**
 * Every public Sampeer Studio link, copied from https://sampeer-studio.vercel.app (footer, contact section and JSON-LD).
 * Add a platform here once the account exists and it shows up in the footer and structured data.
 */
export const studioLinks: StudioLink[] = [
  { label: "Instagram", detail: `@${brand.instagram.handle}`, href: instagramUrl, icon: "instagram" },
  { label: "Email", detail: brand.email, href: `mailto:${brand.email}`, icon: "mail" },
  { label: "Studio website", detail: "sampeer-studio.vercel.app", href: "https://sampeer-studio.vercel.app/", icon: "web" },
  { label: "Automations", detail: "sampeer-automations.vercel.app", href: "https://sampeer-automations.vercel.app/", icon: "automation" },
];

export const founderLinks: StudioLink[] = [
  { label: "LinkedIn", detail: "Syed Mukheeth", href: "https://www.linkedin.com/in/syedmukheeth/", icon: "linkedin" },
  { label: "Instagram", detail: "@syedmukheeth.29", href: "https://www.instagram.com/syedmukheeth.29/", icon: "instagram" },
  { label: "Personal site", detail: "syedmukheeth.is-a.dev", href: "https://www.syedmukheeth.is-a.dev/", icon: "web" },
];

/** Profiles that identify the studio as an entity, for structured data (matches the studio site's own `sameAs`). */
export const studioSameAs = [instagramUrl, "https://www.linkedin.com/in/syedmukheeth/", "https://sampeer-studio.vercel.app/"];

/** Absolute site URL for canonical links, the sitemap and link previews. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
