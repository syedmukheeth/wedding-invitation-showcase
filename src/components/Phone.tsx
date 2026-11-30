"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowCounterClockwise } from "@phosphor-icons/react/dist/ssr";

/** A real recording of the live invite opening. Plays once when mostly in view, never loops; tap to replay. */
export function Phone({ slug, label, width = 260 }: { slug: string; label: string; width?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const started = useRef(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          v.play().catch(() => {});
        }
      },
      { threshold: 0.6 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    started.current = true;
    setEnded(false);
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  return (
    <div className="phone" style={{ ["--pw" as string]: `${width}px` }}>
      <div className="phone-screen">
        <video ref={ref} muted playsInline preload="none" poster={`/previews/${slug}-gate-720.webp`} onEnded={() => setEnded(true)} aria-label={label}>
          <source src={`/previews/${slug}-opening.mp4`} type="video/mp4" />
        </video>
        <button type="button" onClick={play} className="absolute inset-0 z-10 flex items-end justify-end p-3" aria-label={ended ? `Replay: ${label}` : `Play: ${label}`}>
          {ended && (
            <span className="grid h-10 w-10 place-items-center rounded-full bg-bg/80 text-ink">
              <ArrowCounterClockwise size={20} aria-hidden />
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
