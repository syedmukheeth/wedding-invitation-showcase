// Records each live demo invite on a phone-sized screen and writes the files the showcase uses:
//   public/previews/<slug>-gate.{avif,webp}   the closed gate, greeting "Your Family"
//   public/previews/<slug>-open.{avif,webp}   the page once it has opened
//   public/previews/<slug>-opening.mp4        the opening moment, a few seconds, no sound
//   public/previews/<slug>-{events,rsvp}.{avif,webp}   two sections further down
// Full-size PNGs and raw frames go to .capture/ (git ignored).
//
// Needs Google Chrome and ffmpeg (built with libx264) on PATH.
// Usage: npm run capture                     all four designs
//        npm run capture -- kalyanam          one design, by slug

import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";
import sharp from "sharp";

const DESIGNS = [
  { slug: "royal-palace-night", url: "https://wedding-invitation-1-seven-pied.vercel.app" },
  { slug: "mughal-moonlight", url: "https://wedding-invitation-2-peach.vercel.app" },
  { slug: "coastal-editorial", url: "https://wedding-invitation-3-orpin.vercel.app" },
  { slug: "kalyanam", url: "https://wedding-invitation-4-sandy.vercel.app" },
];

const GUEST = "Your Family";
const VIEW = { width: 390, height: 844 };
const SCALE = 2;
const STILL_WIDTHS = [360, 720];
const VIDEO_WIDTH = 540;
const LEAD_IN_MS = 700; // gate on screen before the tap
const OPENING_MS = 5600; // tap until the hero has settled
// [name, selector, where it sits]. "events" lines up the bottom of the first function's details sheet (time, venue,
// dress code, buttons) near the bottom of the screen, so the floating day pill and the next scene stay out of the still.
const SECTIONS = [
  ["events", ".chapter .chapter-sheet", { bottom: 24 }],
  ["rsvp", "#rsvp", { top: 56 }],
];

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "previews");
const rawRoot = path.join(root, ".capture");

const only = process.argv[2];
const todo = only ? DESIGNS.filter((d) => d.slug === only) : DESIGNS;
if (!todo.length) throw new Error(`Unknown design "${only}". Use one of: ${DESIGNS.map((d) => d.slug).join(", ")}`);

await fs.mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--hide-scrollbars", "--force-color-profile=srgb"] });

try {
  for (const design of todo) {
    console.log(`\n${design.slug}`);
    const raw = path.join(rawRoot, design.slug);
    await fs.rm(raw, { recursive: true, force: true });
    await fs.mkdir(path.join(raw, "frames"), { recursive: true });

    const context = await browser.newContext({
      viewport: VIEW,
      deviceScaleFactor: SCALE,
      isMobile: true,
      hasTouch: true,
      reducedMotion: "no-preference",
      locale: "en-IN",
    });
    const page = await context.newPage();
    await page.goto(`${design.url}/?to=${encodeURIComponent(GUEST)}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1800);

    const gatePng = path.join(raw, "gate.png");
    await page.screenshot({ path: gatePng });
    console.log("  gate still");

    let frames = await recordOpening(page);
    if (frames.length < 10) {
      // On a cold deploy the tap can land before the page hydrates, so nothing opens. Try once more.
      console.log("  too few frames, reloading once");
      await page.reload({ waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1800);
      await page.screenshot({ path: gatePng });
      frames = await recordOpening(page);
    }
    console.log(`  ${frames.length} frames`);
    await encodeVideo(frames, raw, path.join(outDir, `${design.slug}-opening.mp4`));

    const openPng = path.join(raw, "open.png");
    await page.screenshot({ path: openPng });
    console.log("  open still");

    for (const [name, file] of [["gate", gatePng], ["open", openPng]]) {
      await writeStills(file, `${design.slug}-${name}`);
    }

    // Section stills (events list, RSVP) for the feature sections of the showcase.
    for (const [name, selector, at] of SECTIONS) {
      const found = await page.evaluate(([sel, spot]) => {
        const el = document.querySelector(sel);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        const top = spot.bottom != null ? r.bottom + window.scrollY - (window.innerHeight - spot.bottom) : r.top + window.scrollY - spot.top;
        window.scrollTo({ top, behavior: "instant" });
        return true;
      }, [selector, at]);
      if (!found) throw new Error(`${design.slug}: "${selector}" not found, so the ${name} still would be stale`);
      await page.mouse.wheel(0, 1); // wakes the smooth scroller so scroll-triggered reveals run
      // Jumping past a scene can fire its petal burst; burst petals are gone after about 4 seconds.
      await page.waitForTimeout(4200);
      const file = path.join(raw, `${name}.png`);
      await page.screenshot({ path: file });
      await writeStills(file, `${design.slug}-${name}`);
    }
    console.log("  section stills");
    await context.close();
  }
} finally {
  await browser.close();
}

/** Screencasts the gate, taps it, and keeps recording until the opened page has settled. */
async function recordOpening(page) {
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  cdp.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
    frames.push({ data, t: metadata.timestamp });
    cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", {
    format: "jpeg",
    quality: 92,
    maxWidth: VIEW.width * SCALE,
    maxHeight: VIEW.height * SCALE,
    everyNthFrame: 1,
  });
  await page.waitForTimeout(LEAD_IN_MS);
  await page.locator(".gate button").first().click();
  await page.waitForTimeout(OPENING_MS);
  await cdp.send("Page.stopScreencast");
  await cdp.detach();
  return frames;
}

/** Frames arrive only when the page repaints, so each one is held until the next arrives. */
async function encodeVideo(frames, raw, outFile) {
  if (frames.length < 10) throw new Error("Too few frames recorded");
  const dir = path.join(raw, "frames");
  const lines = [];
  for (let i = 0; i < frames.length; i++) {
    const name = `f${String(i).padStart(5, "0")}.jpg`;
    await fs.writeFile(path.join(dir, name), Buffer.from(frames[i].data, "base64"));
    const next = frames[i + 1]?.t ?? frames[i].t + 0.6; // hold the last frame briefly
    lines.push(`file '${name}'`, `duration ${Math.max(next - frames[i].t, 0.001).toFixed(4)}`);
  }
  lines.push(`file 'f${String(frames.length - 1).padStart(5, "0")}.jpg'`);
  const list = path.join(dir, "list.txt");
  await fs.writeFile(list, lines.join("\n"));
  execFileSync(
    "ffmpeg",
    [
      "-y", "-loglevel", "error",
      "-f", "concat", "-safe", "0", "-i", list,
      "-vf", `fps=30,scale=${VIDEO_WIDTH}:-2:flags=lanczos,format=yuv420p`,
      "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-profile:v", "high",
      "-movflags", "+faststart", "-an",
      outFile,
    ],
    { stdio: "inherit" },
  );
  const { size } = await fs.stat(outFile);
  console.log(`  video ${(size / 1024).toFixed(0)} KB`);
}

async function writeStills(pngFile, base) {
  for (const width of STILL_WIDTHS) {
    const img = sharp(pngFile).resize({ width });
    await img.clone().avif({ quality: 58, effort: 6 }).toFile(path.join(outDir, `${base}-${width}.avif`));
    await img.clone().webp({ quality: 80 }).toFile(path.join(outDir, `${base}-${width}.webp`));
  }
}
