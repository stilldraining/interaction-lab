// Records a component interaction to an MP4 that X accepts (H.264, yuv420p, faststart).
//
//   npm run record -- pill-nav [--url http://localhost:3000]
//
// Needs the dev server running. The page's clock is frozen and stepped one frame at a
// time, with a high-DPI screenshot of the component after each step, so every frame of
// the animation is captured at an exact 60fps. ffmpeg-static encodes the frames.

import { execFileSync } from "node:child_process"
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"

import ffmpeg from "ffmpeg-static"
import { chromium } from "playwright"

// One entry per clip: where it lives, what frames it, and the taps to perform.
const pillNavSteps = ["Saved", "Inbox, 2 unread", "Profile", "Home"].map(
  (name) => ({ click: `[role=tab][aria-label="${name}"]` })
)
const recipes = {
  "pill-nav": { path: "/", stage: "main > div", hold: 1200, steps: pillNavSteps },
  "pill-nav-refined": { path: "/?motion=refined", stage: "main > div", hold: 1200, steps: pillNavSteps },
  // The standalone showcase page, to check it matches the project.
  "pill-nav-showcase": {
    file: "showcase/pill-nav.html",
    stage: ".stage",
    viewport: { width: 480, height: 1000 },
    hold: 1200,
    steps: pillNavSteps,
  },
  "pill-nav-showcase-refined": {
    file: "showcase/pill-nav.html",
    stage: ".stage",
    viewport: { width: 480, height: 1000 },
    before: ["[data-variant=refined]"],
    hold: 1200,
    steps: pillNavSteps,
  },
  // Mirrors the reference video's run: a wrong code, then the right one. Framed and
  // scaled to match it (498×340 at 3× = 1494×1020) so the two compare frame for frame.
  "code-input": {
    path: "/code-input",
    stage: "main",
    viewport: { width: 498, height: 340 },
    scale: 3,
    colorScheme: "light",
    hold: 700,
    steps: [
      { click: "button:has-text('Enter code')", hold: 600 },
      { type: "213212", every: 280 },
      { wait: 2600 },
      { type: "123456", every: 280 },
      { wait: 2000 },
    ],
  },
  // Mirrors the reference video's run, framed and scaled to match it (486×376 at 2.8×).
  "create-group": {
    path: "/create-group",
    stage: "main",
    viewport: { width: 486, height: 376 },
    scale: 2.8,
    colorScheme: "light",
    hold: 700,
    steps: [
      { click: "button:has-text('New group')", hold: 1300 },
      { click: "#group-person-ac", hold: 700 },
      { click: "#group-person-so", hold: 700 },
      { click: "#group-person-lp", hold: 900 },
      { click: "button:has-text('Next')", hold: 900 },
      { type: "new g", every: 180, into: "input[aria-label='Group name']" },
      { wait: 400 },
      { click: "[aria-label='Colour 3']", hold: 400 },
      { click: "[aria-label='Colour 2']", hold: 900 },
      { click: "button:has-text('Create group')", hold: 2800 },
    ],
  },
  "jelly-control": {
    path: "/jelly-control",
    stage: "main",
    viewport: { width: 640, height: 200 },
    scale: 2.5,
    colorScheme: "light",
    hold: 700,
    steps: [
      { click: "[aria-label='Play Eleven v4 samples']", hold: 1300 },
      { click: "[aria-label^='Multi-speaker']", hold: 900 },
      { click: "[aria-label^='Native']", hold: 900 },
      { click: "[aria-label^='Native']", hold: 700 },
      { click: "[aria-label^='Realism']", hold: 1100 },
      { click: "button:has-text('Try it')", hold: 1000 },
      { type: "Hello from the jelly pill", every: 55, into: "input[aria-label^='Text to hear']" },
      { wait: 400 },
      { click: "[aria-label='Send']", hold: 1200 },
      { click: "[aria-label='Close samples']", hold: 1600 },
    ],
  },
  "jelly-control-light": {
    path: "/jelly-control?theme=light&motion=stretch",
    stage: "main",
    viewport: { width: 640, height: 200 },
    scale: 2.5,
    colorScheme: "light",
    hold: 700,
    steps: [
      { click: "[aria-label='Play Eleven v4 samples']", hold: 1300 },
      { click: "[aria-label^='Multi-speaker']", hold: 900 },
      { click: "[aria-label^='Native']", hold: 900 },
      { click: "[aria-label^='Native']", hold: 700 },
      { click: "[aria-label^='Realism']", hold: 1100 },
      { click: "button:has-text('Try it')", hold: 1000 },
      { type: "Hello from the jelly pill", every: 55, into: "input[aria-label^='Text to hear']" },
      { wait: 400 },
      { click: "[aria-label='Send']", hold: 1200 },
      { click: "[aria-label='Close samples']", hold: 1600 },
    ],
  },
  "vibe-select": {
    path: "/vibe-select",
    stage: "main",
    viewport: { width: 480, height: 400 },
    scale: 2.4,
    colorScheme: "light",
    hold: 700,
    steps: [
      { click: "[aria-label='Vibe']", hold: 1400 },
      { click: "[role=option]:has-text('Tidecaller')", hold: 1300 },
      { click: "[aria-label='Vibe']", hold: 1400 },
      { click: "[role=option]:has-text('Verdant Sigil')", hold: 1300 },
      { click: "[aria-label='Vibe']", hold: 1400 },
      { click: "[role=option]:has-text('Obsidian Omen')", hold: 1500 },
    ],
  },
  "halogen-timer": {
    path: "/halogen-timer",
    stage: "main",
    viewport: { width: 360, height: 360 },
    scale: 3,
    colorScheme: "light",
    hold: 0,
    steps: [{ wait: 6000 }],
  },
}

const args = process.argv.slice(2)
const name = args.find((arg) => !arg.startsWith("--"))
const base = args.includes("--url") ? args[args.indexOf("--url") + 1] : "http://localhost:3000"
const recipe = recipes[name]

if (!recipe) {
  console.error(`Usage: npm run record -- <${Object.keys(recipes).join("|")}> [--url ${base}]`)
  process.exit(1)
}

const fps = 60
const frameMs = 1000 / fps
const scale = 2.5 // device pixel ratio: a 448px stage becomes a 1120px video
const out = path.resolve("showcase/media", `${name}.mp4`)
const workDir = await mkdtemp(path.join(tmpdir(), "record-"))

// Edge ships with Windows, so no Playwright browser download is needed. Override with RECORD_BROWSER.
const browser = await chromium.launch({ channel: process.env.RECORD_BROWSER ?? "msedge" })
try {
  const page = await browser.newPage({
    viewport: recipe.viewport ?? { width: 480, height: 480 },
    deviceScaleFactor: recipe.scale ?? scale,
    colorScheme: recipe.colorScheme ?? "dark",
  })
  await page.clock.install()
  // Motion hands opacity, filter and clip-path to the browser's animation engine when it
  // can. Those don't stay in step with the frozen clock once screenshots are involved, so
  // remove the API: Motion then runs everything on its own frame loop, on the fake clock.
  await page.addInitScript(() => {
    delete Element.prototype.animate
  })

  try {
    const url = recipe.file ? pathToFileURL(recipe.file).href : new URL(recipe.path, base).href
    await page.goto(url, { waitUntil: "networkidle" })
  } catch {
    throw new Error(`Could not open ${base}. Start the dev server with "npm run dev" first.`)
  }
  await page.addStyleTag({ content: "nextjs-portal { display: none }" }) // Next.js dev indicator
  // Playwright's fake clock keeps running in real time until it's paused, and each
  // screenshot takes real time, so without this the page runs ahead of the video.
  const now = await page.evaluate(() => Date.now())
  await page.clock.pauseAt(now + 50)
  await page.locator(recipe.stage).waitFor()
  // Clicks that set the page up before recording, e.g. picking a variant.
  for (const selector of recipe.before ?? []) {
    await page.locator(selector).dispatchEvent("click")
    await page.clock.runFor(300)
  }
  await page.evaluate(() => document.fonts.ready)
  await page.clock.runFor(1000) // let the first label settle
  const clip = await page.locator(recipe.stage).boundingBox()

  let frame = 0
  async function capture(ms) {
    for (let elapsed = 0; elapsed < ms; elapsed += frameMs) {
      await page.clock.runFor(frameMs)
      // CSS animations (a blinking caret, a spinner) run on real time in the browser.
      // Hold those and step them with the frozen clock too.
      await page.evaluate((step) => {
        for (const animation of document.getAnimations()) {
          if (!animation.__stepped) {
            animation.__stepped = true
            animation.pause()
            animation.currentTime = step
            continue
          }
          const end = animation.effect?.getComputedTiming().endTime ?? 0
          const next = (animation.currentTime ?? 0) + step
          if (next >= end) animation.finish() // fires the finish event Motion waits on
          else animation.currentTime = next
        }
      }, frameMs)
      const file = path.join(workDir, `frame-${String(frame++).padStart(5, "0")}.png`)
      await writeFile(file, await page.screenshot({ clip, animations: "allow", caret: "initial" }))
    }
  }

  await capture(recipe.hold / 2)
  for (const step of recipe.steps) {
    // Waiting: just keep recording.
    if (step.wait) {
      await capture(step.wait)
      continue
    }
    // Typing: one key at a time, recording between keys. `into` focuses a field first.
    if (step.type) {
      if (step.into) await page.locator(step.into).focus()
      for (const key of step.type) {
        await page.keyboard.type(key)
        await capture(step.every ?? 250)
      }
      continue
    }
    // A tap as the browser sends it: press, a short hold (so press feedback shows), release.
    // dispatchEvent avoids Playwright's actionability checks, which wait on the frozen clock.
    const target = page.locator(step.click)
    const pointer = { button: 0, isPrimary: true, pointerType: "mouse", bubbles: true }
    await target.dispatchEvent("pointerdown", pointer)
    await target.dispatchEvent("mousedown", { button: 0 })
    // Synthetic events count as keyboard focus, so drop the focus ring a real tap wouldn't show.
    await page.evaluate(() => document.activeElement?.blur())
    await capture(90)
    // Releasing can remove the target (a menu item closes its menu), so skip what is gone.
    const release = (type, init) => target.dispatchEvent(type, init, { timeout: 500 }).catch(() => {})
    await release("pointerup", pointer)
    await release("mouseup", { button: 0 })
    await release("click")
    await page.evaluate(() => document.activeElement?.blur())
    await capture(step.hold ?? recipe.hold)
  }

  await mkdir(path.dirname(out), { recursive: true })
  execFileSync(ffmpeg, [
    "-y", "-loglevel", "error",
    "-framerate", String(fps), "-i", path.join(workDir, "frame-%05d.png"),
    "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p",
    "-c:v", "libx264", "-preset", "slow", "-crf", "16",
    "-movflags", "+faststart", "-an",
    out,
  ])
  console.log(`Saved ${path.relative(process.cwd(), out)} (${frame} frames)`)
} finally {
  await browser.close()
  await rm(workDir, { recursive: true, force: true })
}
