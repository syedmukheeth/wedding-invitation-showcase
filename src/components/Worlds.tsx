"use client";
import { useState } from "react";
import { ArrowUpRight, Translate } from "@phosphor-icons/react/dist/ssr";
import type { Design } from "@/content/designs";
import { DEFAULT_GUEST, cleanGuest, demoHref } from "@/lib/guest";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { Phone } from "./Phone";
import { Pic } from "./ui";

export function Worlds({ designs }: { designs: Design[] }) {
  const [name, setName] = useState("");
  const shown = cleanGuest(name) || DEFAULT_GUEST;
  return (
    <section id="designs" className="px-5 py-24 md:px-8" aria-labelledby="designs-title">
      <div className="mx-auto max-w-[1200px]">
        <h2 id="designs-title" className="max-w-[20ch] font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] tracking-tight">
          Four designs, each made for one tradition
        </h2>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-2">
          Open any demo on your phone. Type your family name first and the invite greets you by it.
        </p>
        <div className="mt-8 max-w-md">
          <label htmlFor="guest" className="block text-sm font-medium text-ink-2">Your family name</label>
          <input
            id="guest"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={60}
            placeholder="Sharma Family"
            autoComplete="off"
            className="mt-2 h-12 w-full rounded-2xl border border-line bg-bg-2 px-4 text-ink placeholder:text-ink-3"
          />
          <p className="mt-2 text-sm text-ink-3">Shown as “Dear {shown}” on the demo. Nothing is saved.</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {designs.map((d) => {
            const choose = whatsappLink(messages.design(d.name));
            return (
              <article key={d.slug} id={d.slug} className="on-dark reveal relative overflow-hidden rounded-3xl border border-line p-6 md:p-8" style={{ background: d.panel.tint }}>
                <div className="grid items-center gap-8 sm:grid-cols-[auto_1fr]">
                  <div className="relative mx-auto h-[420px] w-[270px] shrink-0">
                    <Pic base={`/photos/panel-${d.panel.photo}`} alt="" w={640} h={800} className="arch absolute inset-0 h-full w-full object-cover opacity-70" />
                    <div className="absolute left-1/2 top-10 -translate-x-1/2">
                      <Phone slug={d.slug} label={d.openingLabel} width={190} />
                    </div>
                  </div>
                  <div>
                    <p className="inline-block rounded-full border border-line px-3 py-1 text-sm text-ink-2">{d.tradition}</p>
                    <h3 className="mt-3 font-display text-3xl leading-tight">{d.name}</h3>
                    <p className="mt-1 text-ink-3">{d.city}</p>
                    <p className="mt-4 leading-relaxed text-ink-2">{d.story}</p>
                    <p className="mt-3 flex items-center gap-2 text-sm text-ink-3"><Translate size={18} aria-hidden />{d.languages}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={demoHref(d.url, name)} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                        Open live demo <ArrowUpRight size={18} aria-hidden />
                      </a>
                      {choose && (
                        <a href={choose} target="_blank" rel="noopener noreferrer" className="btn btn-line">Choose this design</a>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-ink-3">Opens with “Dear {shown}”.</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-ink-3">The demo couples are fictional and the photographs are licensed stock.</p>
      </div>
    </section>
  );
}
