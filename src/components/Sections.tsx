import { ArrowDown, CalendarPlus, Check, ChatCircleText, ListChecks, MapPin, Plus, Scroll, ShareNetwork, Timer, InstagramLogo, DeviceMobile } from "@phosphor-icons/react/dist/ssr";
import { brand, instagramUrl } from "@/config/brand";
import { designs } from "@/content/designs";
import { faq } from "@/content/faq";
import { addOns, launchOffer, terms, tiers } from "@/content/pricing";
import { messages } from "@/lib/whatsapp";
import { Logo, Pic, WhatsAppButton } from "./ui";
import { whatsappLink } from "@/lib/whatsapp";

export function Nav() {
  const hasWa = !!whatsappLink("x");
  return (
    <header className="nav-bg fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-display text-2xl tracking-tight" aria-label={`${brand.name}, home`}>
          <Logo /> {brand.name}
        </a>
        <nav className="flex items-center gap-6" aria-label="Main">
          <a href="#designs" className="hidden text-sm text-ink-2 hover:text-ink md:block">Designs</a>
          <a href="#how" className="hidden text-sm text-ink-2 hover:text-ink md:block">How it works</a>
          <a href="#pricing" className="hidden text-sm text-ink-2 hover:text-ink md:block">Pricing</a>
          <a href="#faq" className="hidden text-sm text-ink-2 hover:text-ink md:block">FAQ</a>
          {hasWa ? (
            <WhatsAppButton message={messages.general} className="btn btn-gold !min-h-10 !px-4 !text-sm" />
          ) : (
            <a href="#designs" className="btn btn-gold !min-h-10 !px-4 !text-sm">See the designs</a>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="px-5 pb-16 pt-28 md:px-8 md:pt-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.04] tracking-tight">
            Wedding invitations that open like <em>doors.</em>
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-2">
            Cinematic invitation websites for Hindu, Muslim, Christian and Telugu weddings. Delivered in 48 hours, from ₹4,999.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {whatsappLink("x") ? (
              <>
                <WhatsAppButton message={messages.general} />
                <a href="#designs" className="btn btn-line">See the four designs <ArrowDown size={18} aria-hidden /></a>
              </>
            ) : (
              <a href="#designs" className="btn btn-gold">See the four designs <ArrowDown size={18} aria-hidden /></a>
            )}
          </div>
        </div>
        <ul className="strip -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0 lg:items-end lg:overflow-visible">
          {designs.map((d, i) => (
            <li key={d.slug} className="rise w-[150px] shrink-0 snap-start sm:w-[170px] lg:w-auto lg:flex-1" style={{ ["--i" as string]: i }}>
              <a href={`#${d.slug}`} className="block" style={{ marginTop: i % 2 ? 28 : 0 }}>
                <Pic base={`/photos/panel-${d.panel.photo}`} alt={`${d.name}, a ${d.tradition.toLowerCase()} design`} w={640} h={800} priority={i < 2} className="arch aspect-[4/5] w-full object-cover" />
                <span className="mt-2 block text-sm text-ink-2">{d.tradition.replace(" wedding", "")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  { icon: ChatCircleText, title: "Choose a design", text: "Message us your date, city and tradition. We suggest a design and a package, with the price in the same chat." },
  { icon: ListChecks, title: "Send your details", text: "Pay half by UPI, then fill in one short form with names, events, venues and photos. Your preview arrives within 48 hours." },
  { icon: ShareNetwork, title: "Approve and share", text: "Check every name and time, ask for up to two rounds of changes, then pay the rest. Your link goes live and you send it on WhatsApp." },
];

export function HowItWorks() {
  return (
    <section id="how" className="border-t border-line px-5 py-24 md:px-8" aria-labelledby="how-title">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.4fr]">
        <h2 id="how-title" className="font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] tracking-tight lg:sticky lg:top-28 lg:self-start">
          Your invite, previewed within 48 hours
        </h2>
        <ol className="space-y-10">
          {steps.map((s) => (
            <li key={s.title} className="reveal flex gap-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-gold"><s.icon size={24} aria-hidden /></span>
              <div>
                <h3 className="font-display text-2xl">{s.title}</h3>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-ink-2">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const includes = [
  { icon: Scroll, title: "Made for your tradition", text: "Invocations, ceremonies, scripts and music follow your tradition. A native speaker checks every Hindi, Telugu or Urdu line." },
  { icon: ListChecks, title: "Every event, in order", text: "Date, time, venue and dress code for each ceremony." },
  { icon: MapPin, title: "Directions", text: "One tap opens the venue in Maps." },
  { icon: CalendarPlus, title: "Add to calendar", text: "Google Calendar, or an .ics file on iPhone and Mac." },
  { icon: Timer, title: "A countdown", text: "Counting down to your muhurat, Nikah or ceremony." },
  { icon: DeviceMobile, title: "Opens from a link", text: "Send it on WhatsApp, Instagram or SMS. Nothing to download." },
];

export function Includes() {
  return (
    <section className="border-t border-line px-5 py-24 md:px-8" aria-labelledby="inc-title">
      <div className="mx-auto max-w-[1200px]">
        <h2 id="inc-title" className="font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] tracking-tight">What every invite includes</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal overflow-hidden rounded-3xl border border-line bg-bg-2">
            <Pic base="/previews/royal-palace-night-events" widths={[360, 720]} sizes="(min-width:1024px) 460px, 90vw" alt="The events list of an invite, with time, venue, dress code, directions and an Add to calendar button." w={720} h={1558} className="h-[520px] w-full object-cover object-top" />
            <p className="p-6 text-ink-2">Your names, photos and words go into any one of the four designs.</p>
          </div>
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {includes.map((f) => (
              <li key={f.title} className="reveal flex gap-4">
                <f.icon size={26} className="mt-1 shrink-0 text-gold" aria-hidden />
                <div>
                  <h3 className="font-display text-xl">{f.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-2">{f.text}</p>
                </div>
              </li>
            ))}
            <li className="reveal sm:col-span-2 rounded-2xl border border-line bg-bg-2 p-5 text-ink-2">
              Delivered in 48 hours, with two rounds of changes. Online for 12 months. With Gold, each guest also sees their own name.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-line px-5 py-24 md:px-8" aria-labelledby="price-title">
      <div className="mx-auto max-w-[1200px]">
        <h2 id="price-title" className="font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] tracking-tight">Packages and prices</h2>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-2">Prices for couples abroad are in US dollars, shown under each rupee price.</p>
        {launchOffer.active && (
          <div className="mt-8 rounded-2xl border border-gold/50 p-5">
            <p className="font-medium text-gold-2">{launchOffer.headline}</p>
            <p className="mt-1 max-w-[70ch] text-ink-2">{launchOffer.detail}</p>
          </div>
        )}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1fr_1.15fr_1fr]">
          {tiers.map((t) => (
            <article key={t.id} className={`reveal flex flex-col rounded-3xl border p-7 ${t.recommended ? "border-gold bg-bg-3 order-first lg:order-none lg:py-10" : "border-line bg-bg-2"}`}>
              <h3 className="font-display text-3xl">{t.name}{t.recommended && <span className="ml-3 rounded-full bg-gold px-3 py-1 align-middle font-sans text-xs font-semibold text-on-gold">Recommended</span>}</h3>
              <p className="mt-4 font-display text-5xl nums">{t.from && <span className="mr-2 font-sans text-base text-ink-3">from</span>}{t.inr}</p>
              <p className="mt-1 text-sm text-ink-3 nums">{t.from ? "from " : ""}{t.usd.replace("$", "US$")} for couples abroad</p>
              <p className="mt-4 text-ink-2">{t.forWhom}</p>
              {t.builds && <p className="mt-5 text-sm font-medium text-ink">{t.builds}</p>}
              <ul className={`${t.builds ? "mt-2" : "mt-5"} flex-1 space-y-2.5`}>
                {t.features.map((f) => (
                  <li key={f} className="flex gap-3 text-ink-2"><Check size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden />{f}</li>
                ))}
              </ul>
              <div className="mt-7">
                <WhatsAppButton message={messages.tier(t.name)} label={`Choose ${t.name}`} className={`btn w-full ${t.recommended ? "btn-gold" : "btn-line"}`} />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl">Add-ons</h3>
            <dl className="mt-3 space-y-2 text-ink-2">
              {addOns.map((a) => (
                <div key={a.name} className="flex justify-between gap-4 nums"><dt>{a.name}</dt><dd className="text-ink">{a.price}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="font-display text-2xl">Terms</h3>
            <ul className="mt-3 space-y-2 text-ink-2">{terms.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="border-t border-line px-5 py-24 md:px-8" aria-labelledby="faq-title">
      <div className="mx-auto max-w-[820px]">
        <h2 id="faq-title" className="font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] tracking-tight">Questions families ask</h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex items-center justify-between gap-6 text-lg font-medium"><span>{f.q}</span><Plus size={22} className="faq-plus shrink-0 text-gold" aria-hidden /></summary>
              <p className="mt-3 max-w-[64ch] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-28 md:px-8">
      <Pic base="/photos/band-jasmine" alt="" w={1600} h={1067} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg/85 to-bg/30" />
      <div className="mx-auto max-w-[1200px]">
        <h2 className="max-w-[16ch] font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05] tracking-tight">Tell us your wedding date.</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-ink-2">Message us the date, your city and your tradition. We reply with a design and a price.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {whatsappLink("x") ? <WhatsAppButton message={messages.general} /> : <a href="#designs" className="btn btn-gold">See the four designs</a>}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-14 md:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <p className="flex items-center gap-2 font-display text-2xl"><Logo /> {brand.name}</p>
          <p className="mt-2 text-ink-3">{brand.tagline}</p>
          <p className="mt-4 text-ink-2">Wedding websites, made for each guest.</p>
          <p className="mt-4 flex items-center gap-2 text-ink-2">
            <InstagramLogo size={20} aria-hidden />
            {brand.instagram.confirmed ? <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="underline">@{brand.instagram.handle}</a> : <span>Instagram, coming soon</span>}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 text-ink-2">
          <a href="#designs">Designs</a><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>
        </nav>
      </div>
      <details className="mx-auto mt-10 max-w-[1200px] text-sm text-ink-3">
        <summary>Photo credits</summary>
        <p className="mt-2 max-w-[70ch]">Photographs from Unsplash: Gunjan Paul (palace), Chirag Saini (arch), Anantha Krishna A (church), Urvi Kotasthane (ikat and pearls), Tahamie Farooqui (jasmine). The demo invites credit their own photographers. Demo couples are fictional.</p>
      </details>
      <p className="mx-auto mt-6 max-w-[1200px] text-sm text-ink-3">© 2026 {brand.name}</p>
    </footer>
  );
}
