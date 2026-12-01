import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { whatsappLink } from "@/lib/whatsapp";

/** Responsive AVIF + WebP picture from the files made by `npm run capture` or the crop step. */
export function Pic({ base, widths, alt, sizes, className, priority, w, h }: {
  base: string; widths?: number[]; alt: string; sizes?: string; className?: string; priority?: boolean; w: number; h: number;
}) {
  const set = (ext: string) => (widths ? widths.map((x) => `${base}-${x}.${ext} ${x}w`).join(", ") : `${base}.${ext}`);
  const fallback = widths ? `${base}-${widths[widths.length - 1]}.webp` : `${base}.webp`;
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={fallback} alt={alt} width={w} height={h} className={className} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />
    </picture>
  );
}

/** Renders only once a WhatsApp number is configured in src/config/brand.ts. */
export function WhatsAppButton({ message, label = "Chat on WhatsApp", className = "btn btn-accent" }: { message: string; label?: string; className?: string }) {
  const href = whatsappLink(message);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <WhatsappLogo size={20} weight="fill" aria-hidden />
      {label}
    </a>
  );
}

export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className="text-accent">
      <path d="M16 56V30C16 22 23 17 28 13.5 30 12 31 10 32 8 33 10 34 12 36 13.5 41 17 48 22 48 30V56" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="32" cy="36" r="3.2" fill="currentColor" />
      <path d="M30.6 38.5h2.8l1 8h-4.8z" fill="currentColor" />
    </svg>
  );
}
