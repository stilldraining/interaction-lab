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
    deviceScaleFactor: scale,
    colorScheme: "dark",
  })
  await page.clock.install()

  try {
    const url = recipe.file ? pathToFileURL(recipe.file).href : new URL(recipe.path, base).href
    await page.goto(url, { waitUntil: "networkidle" })
  } catch {
    throw new Error(`Could not open ${base}. Start the dev server with "npm run dev" first.`)
  }
  await page.addStyleTag({ content: "nextjs-portal { display: none }" }) // Next.js dev indicator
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
      // Motion hands some values (opacity, filter, clip-path) to the browser's own animation
      // engine, which runs on real time. Hold those and step them with the frozen clock too.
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
    // A tap as the browser sends it: press, a short hold (so press feedback shows), release.
    // dispatchEvent avoids Playwright's actionability checks, which wait on the frozen clock.
    const target = page.locator(step.click)
    const pointer = { button: 0, isPrimary: true, pointerType: "mouse", bubbles: true }
    await target.dispatchEvent("pointerdown", pointer)
    await target.dispatchEvent("mousedown", { button: 0 })
    // Synthetic events count as keyboard focus, so drop the focus ring a real tap wouldn't show.
    await page.evaluate(() => document.activeElement?.blur())
    await capture(90)
    await target.dispatchEvent("pointerup", pointer)
    await target.dispatchEvent("mouseup", { button: 0 })
    await target.dispatchEvent("click")
    await page.evaluate(() => document.activeElement?.blur())
    await capture(recipe.hold)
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
