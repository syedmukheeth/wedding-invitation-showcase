/**
 * Packages, add-ons and terms, copied from the workspace docs/BUSINESS-PLAN.md section 4.
 * Change prices there and here together.
 */
export type Tier = {
  id: "silver" | "gold" | "royal";
  name: string;
  inr: string;
  usd: string;
  /** Royal is quoted per wedding, so its price reads "from". */
  from?: boolean;
  recommended?: boolean;
  forWhom: string;
  /** "Everything in Silver, plus" for the tiers that build on the one before. */
  builds?: string;
  features: string[];
};

export const tiers: Tier[] = [
  {
    id: "silver",
    name: "Silver",
    inr: "₹4,999",
    usd: "$129",
    forWhom: "One beautiful invite for everyone on your list.",
    features: [
      "Any one of the four designs",
      "Your names, events and photos",
      "One language",
      "Countdown, maps, calendar and music",
      "Your preview within 48 hours",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    inr: "₹9,999",
    usd: "$249",
    recommended: true,
    forWhom: "For inviting every guest by name.",
    builds: "Everything in Silver, plus",
    features: [
      "A personal link for each guest, with their name on the invite",
      "A WhatsApp message ready to send with every link",
      "RSVPs collected in your Google Sheet",
      "Two languages",
      "A custom WhatsApp preview card",
      "A photo gallery",
      "A 15 second video invite",
    ],
  },
  {
    id: "royal",
    name: "Royal",
    inr: "₹29,999",
    usd: "$599",
    from: true,
    forWhom: "An invite designed for your wedding alone.",
    builds: "Everything in Gold, plus",
    features: [
      "A bespoke opening and scroll scene",
      "Your own web address for a year",
      "A livestream page",
      "A guest photo wall",
      "A separate page for each event",
      "Priority support",
    ],
  },
];

export const addOns: { name: string; price: string }[] = [
  { name: "Your own web address", price: "₹1,499 a year" },
  { name: "Extra language", price: "₹999" },
  { name: "Express delivery in 24 hours", price: "₹999" },
  { name: "Video invite", price: "₹1,999" },
];

export const terms: string[] = [
  "Half by UPI to start, half before the invite goes live",
  "Two rounds of changes",
  "Online for 12 months",
];

/** The launch offer is real only while it lasts: set `active: false` once the first 10 weddings are booked. */
export const launchOffer = {
  active: true,
  headline: "Launch offer: 40% off for our first 10 weddings.",
  detail:
    "In return we ask for a short testimonial, a video of a guest opening the invite, and keeping our small credit in its footer.",
};
