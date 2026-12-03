/**
 * The four live sample invitations. Copy describes what each demo really does (see each site's README).
 * `preview` names the files in public/previews/ made by `npm run capture`.
 */
export type Design = {
  slug: string;
  name: string;
  tradition: string;
  city: string;
  url: string;
  /** What the guest sees first, then the scroll scene. */
  story: string;
  languages: string;
  /** Short accessible description of the opening recording. */
  openingLabel: string;
  /** The design's own palette and photograph, used behind its phone. */
  panel: { tint: string; photo: string };
};

export const designs: Design[] = [
  {
    slug: "royal-palace-night",
    name: "Royal Palace Night",
    tradition: "Hindu wedding",
    city: "Udaipur",
    url: "https://wedding-invitation-1-seven-pied.vercel.app",
    story:
      "Brass palace doors swing open onto the City Palace at night. Then the wedding plays day by day as you scroll: haldi, mehendi, sangeet, and the seven pheras around the sacred fire.",
    languages: "English and Hindi",
    openingLabel: "Royal Palace Night opening: brass palace doors swing open onto the City Palace of Udaipur at night.",
    panel: { tint: "#1c0e11", photo: "palace-night" },
  },
  {
    slug: "mughal-moonlight",
    name: "Mughal Moonlight",
    tradition: "Muslim wedding",
    city: "Lucknow",
    url: "https://wedding-invitation-2-peach.vercel.app",
    story:
      "A carved marble jaali opens onto Lucknow by moonlight. The Mehndi, the Nikah with its three acceptances, and the Walima, each told as you scroll.",
    languages: "English and Urdu, music off",
    openingLabel: "Mughal Moonlight opening: a carved marble jaali dissolves into the Rumi Darwaza of Lucknow at dusk.",
    panel: { tint: "#0e1f19", photo: "roomi-gate" },
  },
  {
    slug: "coastal-editorial",
    name: "Coastal Editorial",
    tradition: "Christian wedding",
    city: "Goa",
    url: "https://wedding-invitation-3-orpin.vercel.app",
    story:
      "A wax seal cracks and the letter rises. Then the Roce, the Nuptial Mass and the Saúde toast, with every time shown in India time and the guest’s own.",
    languages: "English",
    openingLabel: "Coastal Editorial opening: a wax seal cracks, the envelope opens and the letter rises.",
    panel: { tint: "#14202f", photo: "church" },
  },
  {
    slug: "kalyanam",
    name: "Kalyanam",
    tradition: "Telugu wedding",
    city: "Hyderabad",
    url: "https://wedding-invitation-4-sandy.vercel.app",
    story:
      "A red silk thera is lowered over the Subhalekha. Then the Pellikuthuru, the muhurtham with Jeelakarra Bellam, the three knots and talambralu, function by function.",
    languages: "English and Telugu",
    openingLabel: "Kalyanam opening: a red silk thera is lowered as turmeric rice falls.",
    panel: { tint: "#2a1411", photo: "ikat-pearls" },
  },
];
