import { ArrowDown, ArrowUpRight, CalendarPlus, ChatCircleText, EnvelopeSimple, Globe, ListChecks, MapPin, Plus, Scroll, ShareNetwork, Timer, InstagramLogo, DeviceMobile, LinkedinLogo, Lightning } from "@phosphor-icons/react/dist/ssr";
import { brand, founderLinks, instagramUrl, siteUrl, studioLinks, type StudioLink } from "@/config/brand";
import { designs } from "@/content/designs";
import { faq } from "@/content/faq";
import { mailtoLink, messages, whatsappLink } from "@/lib/whatsapp";
import { Logo, Pic, WhatsAppButton } from "./ui";

export function Nav() {
  const hasWa = !!whatsappLink("x");
  return (
    <header className="nav-bg on-dark fixed inset-x-0 top-0 z-40 border-b border-line bg-night/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex min-h-11 items-center gap-2 font-display text-2xl tracking-tight" aria-label={`${brand.name}, home`}>
          <Logo /> {brand.name}
        </a>
        <nav className="flex items-center gap-6" aria-label="Main">
          <a href="#designs" className="hidden text-sm text-ink-2 hover:text-ink md:block">Designs</a>
          <a href="#how" className="hidden text-sm text-ink-2 hover:text-ink md:block">How it works</a>
          <a href="#faq" className="hidden text-sm text-ink-2 hover:text-ink md:block">FAQ</a>
          {hasWa ? (
            <WhatsAppButton message={messages.general} className="btn btn-accent !min-h-11 !px-4 !text-sm" />
          ) : (
            <a href="#designs" className="btn btn-accent !min-h-11 !px-4 !text-sm">See the designs</a>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="on-dark band-night px-5 pb-20 pt-28 md:px-8 md:pt-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.04] tracking-tight">
            Wedding invitations that open like <em className="text-accent-soft">doors.</em>
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-2">
            Cinematic invitation websites for Hindu, Muslim, Christian and Telugu weddings. Delivered in 48 hours.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {whatsappLink("x") ? (
              <>
                <WhatsAppButton message={messages.general} />
                <a href="#designs" className="btn btn-line">See the four designs <ArrowDown size={18} aria-hidden /></a>
              </>
            ) : (
              <a href="#designs" className="btn btn-accent">See the four designs <ArrowDown size={18} aria-hidden /></a>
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
  { icon: ChatCircleText, title: "Choose a design", text: "Message us your date, city and tradition. We suggest a design and share the price in the same chat." },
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
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-accent"><s.icon size={24} aria-hidden /></span>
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
            <Pic base="/previews/royal-palace-night-events" widths={[360, 720]} sizes="(min-width:1024px) 460px, 90vw" alt="One function in an invite, with its time, venue, dress code, and Add to calendar and Directions buttons." w={720} h={1558} className="h-[520px] w-full object-cover object-bottom" />
            <p className="p-6 text-ink-2">Your names, photos and words go into any one of the four designs.</p>
          </div>
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {includes.map((f) => (
              <li key={f.title} className="reveal flex gap-4">
                <f.icon size={26} className="mt-1 shrink-0 text-accent" aria-hidden />
                <div>
                  <h3 className="font-display text-xl">{f.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-2">{f.text}</p>
                </div>
              </li>
            ))}
            <li className="reveal sm:col-span-2 rounded-2xl border border-line bg-bg-2 p-5 text-ink-2">
              Delivered in 48 hours, with two rounds of changes. Online for 12 months. Add personal guest links and each guest sees their own name.
            </li>
          </ul>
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
            <details key={f.q} className="group">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-medium"><span>{f.q}</span><Plus size={22} className="faq-plus shrink-0 text-accent" aria-hidden /></summary>
              <p className="-mt-2 max-w-[64ch] pb-5 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="on-dark band-night relative isolate overflow-hidden px-5 py-28 md:px-8">
      <Pic base="/photos/band-jasmine" alt="" w={1600} h={1067} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night/90 to-night/40" />
      <div className="mx-auto max-w-[1200px]">
        <h2 className="max-w-[16ch] font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05] tracking-tight">Tell us your wedding date.</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-ink-2">Message us the date, your city and your tradition. We reply with a design and a price.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {whatsappLink("x") ? (
            <WhatsAppButton message={messages.general} />
          ) : (
            <>
              <a href={mailtoLink(messages.general)} className="btn btn-accent"><EnvelopeSimple size={20} aria-hidden />Email us</a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line"><InstagramLogo size={20} aria-hidden />Message on Instagram</a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

const linkIcons: Record<StudioLink["icon"], typeof Globe> = {
  instagram: InstagramLogo,
  mail: EnvelopeSimple,
  web: Globe,
  linkedin: LinkedinLogo,
  automation: Lightning,
};

function LinkList({ title, links }: { title: string; links: StudioLink[] }) {
  return (
    <div>
      <h3 className="text-sm text-ink-3">{title}</h3>
      <ul className="mt-2">
        {links.map((l) => {
          const Icon = linkIcons[l.icon];
          const external = !l.href.startsWith("mailto:");
          return (
            <li key={l.href}>
              <a
                href={l.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group inline-flex min-h-11 items-center gap-2.5 text-ink-2 hover:text-ink"
                aria-label={`${l.label}, ${l.detail}${external ? ", opens in a new tab" : ""}`}
              >
                <Icon size={20} aria-hidden />
                <span className="underline-offset-4 group-hover:underline">{l.detail}</span>
                {external ? <ArrowUpRight size={14} aria-hidden className="text-ink-3" /> : null}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-dark band-night border-t border-line px-5 py-14 md:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <a href={siteUrl} className="inline-flex min-h-11 items-center gap-2 font-display text-2xl underline-offset-4 hover:text-accent-soft hover:underline"><Logo /> {brand.name}</a>
          <p className="mt-2 text-ink-3">{brand.tagline}</p>
          <p className="mt-4 text-ink-2">Wedding websites, made for each guest.</p>
          <nav aria-label="Footer" className="mt-3 flex flex-wrap gap-x-8 text-ink-2">
            <a href="#designs" className="inline-flex min-h-11 items-center hover:text-ink">Designs</a><a href="#how" className="inline-flex min-h-11 items-center hover:text-ink">How it works</a><a href="#faq" className="inline-flex min-h-11 items-center hover:text-ink">FAQ</a>
          </nav>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 md:gap-14">
          <LinkList title="The studio" links={studioLinks} />
          <LinkList title="The founder" links={founderLinks} />
        </div>
      </div>
      <details className="mx-auto mt-10 max-w-[1200px] text-sm text-ink-3">
        <summary className="cursor-pointer py-3">Photo credits</summary>
        <p className="mt-2 max-w-[70ch]">Photographs from Unsplash: Gunjan Paul (palace), Abhishek Verma (Rumi Darwaza), Anantha Krishna A (church), Urvi Kotasthane (ikat and pearls), Tahamie Farooqui (jasmine). The demo invites credit their own photographers. Demo couples are fictional.</p>
      </details>
      <p className="mx-auto mt-6 max-w-[1200px] text-sm text-ink-3">© 2026 <a href={siteUrl} className="text-ink-2 underline underline-offset-4 hover:text-accent-soft">{brand.name}</a></p>
    </footer>
  );
}
