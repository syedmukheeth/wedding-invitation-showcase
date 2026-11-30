# Wedding Invitation Showcase: sales page

The link-in-bio page for the business. It shows the four live sample invitations in phone frames, how ordering works, what every invite includes, pricing, an FAQ and WhatsApp buttons. Unlike the invites, this page is indexed for search.

- **Repo:** `syedmukheeth/wedding-invitation-showcase`
- **Vercel project:** `wedding-invitation-showcase` (a push to `main` deploys)

## Settings to fill in

| What | Where |
|---|---|
| Brand name (working name "Darwaza") | `src/config/brand.ts` |
| WhatsApp number | `src/config/brand.ts`, or the `NEXT_PUBLIC_WHATSAPP` env var on Vercel. Digits with country code. Every WhatsApp button stays hidden until it is set. |
| Instagram handle | `src/config/brand.ts`. Shown as "coming soon" until `confirmed: true`. |
| Prices, add-ons, terms, launch offer | `src/content/pricing.ts` (copied from `docs/BUSINESS-PLAN.md`). Set `launchOffer.active` to `false` once the first 10 weddings are booked. |
| Design copy and FAQ | `src/content/designs.ts`, `src/content/faq.ts` |

Ritual names on the page (pheras, Nikah, thera, Jeelakarra Bellam, talambralu) are copied from the four sites' READMEs. Get a native-speaker proofread before launch.

## Phone previews

`npm run capture` records each live demo on a 390x844 phone screen with `?to=Your Family`: the gate, the opening as an MP4, the opened page, the events list and the RSVP. Files go to `public/previews/`. It needs Google Chrome and ffmpeg (with libx264) on PATH. Run `npm run capture -- kalyanam` for one design. Re-run it whenever a design changes.

## Run it

```bash
npm install
npm run dev
npm run build
```
