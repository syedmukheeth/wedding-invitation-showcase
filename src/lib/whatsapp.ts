import { brand } from "@/config/brand";

/** Click-to-chat link with a prefilled message, or null while no number is configured. */
export function whatsappLink(message: string): string | null {
  const digits = brand.whatsapp.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

const askFor = "\nWedding date: \nCity: \nTradition: ";

export const messages = {
  general: `Hi ${brand.name}, we would like a wedding invitation website.${askFor}`,
  design: (name: string) => `Hi ${brand.name}, we would like the ${name} design.${askFor}`,
};
