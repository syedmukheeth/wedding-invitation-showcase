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

/** The Sampeer Studio S mark, the same file the studio site uses. */
export function Logo({ size = 32 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- an SVG, so next/image has nothing to optimise
  return <img src="/brand/mark.svg" alt="" aria-hidden width={Math.round(size * 0.585)} height={size} className="inline-block select-none" style={{ height: size, width: "auto" }} />;
}
