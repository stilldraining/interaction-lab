// Records a component interaction to an MP4 that X accepts (H.264, yuv420p, faststart).
//
//   npm run record -- <piece> --round <N>        a saved round's exact page (below)
//   npm run record -- pill-nav [--url http://localhost:3000]   a named recipe
//
// The page's clock is frozen and stepped one frame at a time, with a high-DPI screenshot
// of the component after each step, so every frame of the animation is captured at an
// exact 60fps. ffmpeg-static encodes the frames, as BT.709 limited range with the tags
// that say so (video-colour.mjs). Holds the lab's heavy-job lock (lab-lock.cjs).
//
// --round: the video of an approved (or any saved) round. Opens the main folder's
// showcase/rounds/<piece>/round-<N>/index.html as a file (no dev server), from the
// piece's first frame (the clock is paused before the page loads, as piece-frames'
// PIECE_FROM_MOUNT=1), stepped in whole ms at 60 fps, and writes
// showcase/videos/<piece>-round-<N>.mp4 in the folder it runs from (in git; from a
// worktree it reaches the main folder when the branch is merged). Framing and input come
// from tools/<piece>/video.json (see tools/README.md); without one, the page's #piece
// stage at 1280 × 900, scale 2, 8 s, no input.
//
// Named recipes need the dev server running, and write showcase/media/<name>.mp4.

import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, statSync } from "node:fs"
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"

import ffmpeg from "ffmpeg-static"
import { chromium } from "playwright"

import { BROWSER_ENCODE, BROWSER_TAGS } from "./video-colour.mjs"

const { acquire, mainDir } = createRequire(import.meta.url)("./lab-lock.cjs")

// One entry per clip: where it lives, what frames it, and the taps to perform.
const pillNavSteps = ["Saved", "Inbox, 2 unread", "Profile", "Home"].map(
  (name) => ({ click: `[role=tab][aria-label="${name}"]` })
)
const collapsingSidebarSteps = [
  { click: "button:has-text('Collapse')", hold: 1300 },
  { click: "button:has-text('Collapse')", hold: 1100 },
  { hover: "button:has-text('Settings')", hold: 500 },
  { click: "button:has-text('Inbox')", hold: 700 },
  { click: "button:has-text('Projects')", hold: 700 },
  { hover: "button:has-text('Calendar')", hold: 500 },
  { click: "button:has-text('Home')", hold: 800 },
  { click: "button:has-text('Collapse')", hold: 1300 },
  { click: "button:has-text('Collapse')", hold: 1400 },
]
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
  // Known springs and eases, for checking scripts/analyse.mjs recovers them.
  "analyse-calibration": {
    file: "scripts/analyse-calibration.html",
    stage: "main",
    viewport: { width: 640, height: 360 },
    scale: 2,
    fps: 62.5,
    hold: 600,
    steps: [{ click: "#play", hold: 1600 }, { click: "#play", hold: 1600 }],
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
  "action-split": {
    path: "/action-split",
    stage: "main",
    viewport: { width: 360, height: 220 },
    scale: 3,
    colorScheme: "light",
    hold: 800,
    steps: [
      { click: "button:has-text('Pay')", hold: 1300 },
      { click: "[aria-label='Close']", hold: 1200 },
      { click: "button:has-text('Request')", hold: 1300 },
      { click: "[aria-label='Close']", hold: 1200 },
    ],
  },
  "email-invite": {
    path: "/email-invite",
    stage: "main",
    viewport: { width: 443, height: 313 },
    scale: 3,
    colorScheme: "light",
    hold: 900,
    steps: [
      { click: "button:has-text('Invite')", hold: 1000 },
      { type: "new@gmail.com", every: 110, into: "input[type=email]" },
      { wait: 600 },
      { click: "button[type=submit]", hold: 2800 },
    ],
  },
  // Mirrors the reference's run at its framing (700×648 at 2×).
  "collapsing-sidebar": {
    path: "/collapsing-sidebar",
    stage: "main",
    viewport: { width: 700, height: 648 },
    scale: 2,
    colorScheme: "light",
    hold: 700,
    steps: collapsingSidebarSteps,
  },
  // The same run at 62.5fps, so `npm run analyse` measures Motion's timing exactly.
  "collapsing-sidebar-measure": {
    path: "/collapsing-sidebar",
    stage: "main",
    viewport: { width: 700, height: 648 },
    scale: 2,
    fps: 62.5,
    colorScheme: "light",
    hold: 700,
    steps: collapsingSidebarSteps,
  },
  "segmented-nav": {
    path: "/segmented-nav",
    stage: "main",
    viewport: { width: 520, height: 300 },
    scale: 2.5,
    colorScheme: "dark",
    hold: 800,
    steps: [
      { hover: "[aria-label='Link 4']", hold: 900 },
      { sweep: ["[aria-label='Link 4']", "[aria-label='Link 10']"], ms: 500, hold: 900 },
      { sweep: ["[aria-label='Link 10']", "[aria-label='Link 1']"], ms: 700, hold: 900 },
      { sweep: ["[aria-label='Link 1']", "[aria-label='Link 5']"], ms: 450, hold: 1000 },
      { leave: true, hold: 1200 },
    ],
  },
  "value-slider": {
    path: "/value-slider",
    stage: "main",
    viewport: { width: 400, height: 220 },
    scale: 3,
    colorScheme: "light",
    hold: 700,
    steps: [
      { drag: { on: ".group", from: 0.6, path: [[1.0, 900], [1.3, 500], [0.82, 700]] }, hold: 900 },
      { click: "button[aria-label^='Edit']", keepFocus: true, hold: 600 },
      { type: "30", every: 220 },
      { key: "Enter", hold: 1200 },
      { key: "Shift+ArrowRight", hold: 450 },
      { key: "Shift+ArrowRight", hold: 450 },
      { key: "Shift+ArrowRight", hold: 450 },
      { key: "Home", hold: 1200 },
    ],
  },
  "reveal-copy": {
    path: "/reveal-copy",
    stage: "main",
    viewport: { width: 320, height: 200 },
    scale: 3,
    colorScheme: "light",
    hold: 800,
    steps: [
      { click: "[aria-label='Show card number']", hold: 2000 },
      { click: "[aria-label='Copy card number']", hold: 2200 },
      { click: "[aria-label='Show card number']", hold: 4800 },
    ],
  },
  // Day, night, day, night, like the reference's taps. Framed like its crop (track
  // in the middle with room for the glow).
  "particle-toggle": {
    path: "/particle-toggle",
    stage: "main",
    viewport: { width: 400, height: 260 },
    scale: 3,
    hold: 900,
    steps: [
      { click: "[role=switch]", hold: 1300 },
      { click: "[role=switch]", hold: 1300 },
      { click: "[role=switch]", hold: 1300 },
      { click: "[role=switch]", hold: 1500 },
    ],
  },
  // The same at 62.5fps, for `npm run analyse` timing.
  "particle-toggle-measure": {
    path: "/particle-toggle",
    stage: "main",
    viewport: { width: 400, height: 260 },
    scale: 2,
    fps: 62.5,
    hold: 600,
    steps: [
      { click: "[role=switch]", hold: 1200 },
      { click: "[role=switch]", hold: 1200 },
    ],
  },
  "ascii-field": {
    path: "/ascii-field",
    stage: "main",
    viewport: { width: 733, height: 733 },
    scale: 1.5,
    colorScheme: "light",
    hold: 0,
    steps: [{ wait: 8000 }],
  },
}

const args = process.argv.slice(2)
const name = args.find((arg) => !arg.startsWith("--"))
const base = args.includes("--url") ? args[args.indexOf("--url") + 1] : "http://localhost:3000"

if (args.includes("--round")) {
  const ok = await recordRound(name, Number(args[args.indexOf("--round") + 1]))
  process.exit(ok ? 0 : 1)
}

const recipe = recipes[name]

if (!recipe) {
  console.error(`Usage: npm run record -- <piece> --round <N>\n       npm run record -- <${Object.keys(recipes).join("|")}> [--url ${base}]`)
  process.exit(1)
}
const releaseLock = await acquire({ job: `record ${name}` })

// Playwright's fake clock runs requestAnimationFrame every 16ms, so at 60fps a JS-driven
// animation (Motion) steps unevenly between frames. A recipe can set fps: 62.5 to match
// it exactly, for timing measurements.
const fps = recipe.fps ?? 60
const frameMs = 1000 / fps
const scale = 2.5 // device pixel ratio: a 448px stage becomes a 1120px video
const out = path.resolve("showcase/media", `${name}.mp4`)
const workDir = await mkdtemp(path.join(tmpdir(), "record-"))

// Edge ships with Windows, so no Playwright browser download is needed. Override with RECORD_BROWSER.
// RECORD_ANGLE=vulkan renders on the GPU through Vulkan. Headless Edge otherwise uses
// Direct3D 11, where a heavy shader can take minutes to compile, so it never records.
const angle = process.env.RECORD_ANGLE
const browser = await chromium.launch({
  channel: process.env.RECORD_BROWSER ?? "msedge",
  args: angle ? [`--use-angle=${angle}`, "--enable-gpu", "--ignore-gpu-blocklist"] : [],
})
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
    // Pointer steps, for hover-driven components. `hover` moves onto an element,
    // `sweep` glides from one element to another over `ms`, recording as it goes,
    // and `leave` moves the pointer off to the corner.
    const centre = async (selector) => {
      const box = await page.locator(selector).boundingBox()
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
    }
    if (step.hover) {
      const to = await centre(step.hover)
      await page.mouse.move(to.x, to.y, { steps: 4 })
      await capture(step.hold ?? recipe.hold)
      continue
    }
    if (step.sweep) {
      const from = await centre(step.sweep[0])
      const to = await centre(step.sweep[1])
      const frames = Math.max(1, Math.round(step.ms / frameMs))
      for (let i = 1; i <= frames; i++) {
        const t = i / frames
        const ease = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
        await page.mouse.move(from.x + (to.x - from.x) * ease, from.y + (to.y - from.y) * ease)
        await capture(frameMs)
      }
      await capture(step.hold ?? recipe.hold)
      continue
    }
    // `drag` presses at a fraction of an element's width, glides to another (past 1
    // overdrags), then releases. `key` presses a key, e.g. "Shift+ArrowRight".
    if (step.drag) {
      const box = await page.locator(step.drag.on).boundingBox()
      const at = (f) => ({ x: box.x + box.width * f, y: box.y + box.height / 2 })
      const from = at(step.drag.from)
      await page.mouse.move(from.x, from.y)
      await page.mouse.down()
      for (const [to, ms] of step.drag.path) {
        const a = at(to)
        const frames = Math.max(1, Math.round(ms / frameMs))
        const begin = step.drag.last ?? from
        for (let i = 1; i <= frames; i++) {
          const t = i / frames, e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
          await page.mouse.move(begin.x + (a.x - begin.x) * e, a.y)
          await capture(frameMs)
        }
        step.drag.last = a
      }
      await page.mouse.up()
      await capture(step.hold ?? recipe.hold)
      continue
    }
    if (step.key) {
      await page.keyboard.press(step.key)
      await capture(step.hold ?? recipe.hold)
      continue
    }
    if (step.leave) {
      await page.mouse.move(2, 2, { steps: 4 })
      await capture(step.hold ?? recipe.hold)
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
    // keepFocus: the click opens something that needs focus (a field), so leave it.
    if (!step.keepFocus) await page.evaluate(() => document.activeElement?.blur())
    await capture(step.hold ?? recipe.hold)
  }

  await mkdir(path.dirname(out), { recursive: true })
  execFileSync(ffmpeg, [
    "-y", "-loglevel", "error",
    "-framerate", String(fps), "-i", path.join(workDir, "frame-%05d.png"),
    // BT.709, limited range, tagged so: what browsers and X decode with, so the colours
    // come back as captured (the old BT.601 default, untagged, shifted them).
    "-vf", BROWSER_ENCODE, ...BROWSER_TAGS,
    "-c:v", "libx264", "-preset", "slow", "-crf", "16",
    "-movflags", "+faststart", "-an",
    out,
  ])
  console.log(`Saved ${path.relative(process.cwd(), out)} (${frame} frames)`)
} finally {
  await browser.close()
  await rm(workDir, { recursive: true, force: true })
  releaseLock()
}

// ---------------------------------------------------------------------------------------
// --round: a saved round's page, framed and driven by tools/<piece>/video.json.

function fail(message) {
  console.error(`record: ${message}`)
  return false
}

// tools/<piece>/video.json, from this folder first (a thread's worktree), then the main one.
function readVideoConfig(piece, main) {
  for (const root of [process.cwd(), main]) {
    const file = path.join(root, "tools", piece, "video.json")
    if (existsSync(file)) return { file, config: JSON.parse(readFileSync(file, "utf8")) }
  }
  return { file: null, config: {} }
}

async function recordRound(piece, round) {
  if (!piece || !Number.isInteger(round) || round < 1) return fail("usage: npm run record -- <piece> --round <N>")
  const main = mainDir()
  const pageFile = path.join(main, "showcase", "rounds", piece, `round-${round}`, "index.html")
  if (!existsSync(pageFile)) return fail(`no saved round at ${pageFile}. Rounds are kept by npm run export (npm run round -- list ${piece} shows them).`)

  const { file: configFile, config } = readVideoConfig(piece, main)
  const fps = config.fps ?? 60
  const frameMs = 1000 / fps
  const [vw, vh] = String(config.viewport ?? "1280x900").split("x").map(Number)
  const scale = config.scale ?? 2
  const selector = config.crop ? null : (config.selector ?? "#piece")
  const steps = config.steps ?? []
  const duration = config.duration ?? 8
  const colorScheme = config.colorScheme ?? "dark"
  const out = path.resolve("showcase", "videos", `${piece}-round-${round}.mp4`)
  console.log(`record: ${path.relative(main, pageFile)}, ${configFile ? path.relative(process.cwd(), configFile) : "no video.json (defaults)"}`)

  const release = await acquire({ job: `record ${piece} round ${round}` })
  const workDir = await mkdtemp(path.join(tmpdir(), "record-"))
  const angle = process.env.RECORD_ANGLE
  const browser = await chromium.launch({
    channel: process.env.RECORD_BROWSER ?? "msedge",
    args: angle ? [`--use-angle=${angle}`, "--enable-gpu", "--ignore-gpu-blocklist"] : [],
  })
  try {
    const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: scale, colorScheme })
    // From mount: the clock is paused before the page loads, so the first frame is the
    // piece's first frame and performance.now() starts near 0 (a looping piece starts
    // at the top of its loop).
    const t0 = Math.floor(Date.now() / 1000) * 1000
    await page.clock.install({ time: t0 })
    await page.clock.pauseAt(t0 + 1)
    // Motion hands opacity and filter to the browser's own animation clock, which the
    // frozen clock doesn't advance: remove the API so it runs on its own frame loop.
    await page.addInitScript(() => {
      delete Element.prototype.animate
    })
    await page.goto(pathToFileURL(pageFile).href, { waitUntil: "networkidle" })
    await page.evaluate(() => document.fonts.ready)

    // Wait (in real time, the page's clock stays put) for the stage to be there.
    const waitFor = config.crop ? null : selector
    for (let tries = 0; waitFor && tries < 50; tries++) {
      if (await page.evaluate((s) => !!document.querySelector(s), waitFor)) break
      await new Promise((r) => setTimeout(r, 100))
    }

    // The frame: a crop "w:h:x:y" in CSS px, or the selector's box within the viewport.
    let clip
    if (config.crop) {
      const [w, h, x, y] = String(config.crop).split(":").map(Number)
      clip = { x, y, width: w, height: h }
    } else {
      const box = await page.locator(selector).first().boundingBox()
      if (!box) throw new Error(`${selector} isn't on the page (set "selector" or "crop" in tools/${piece}/video.json)`)
      const off = (v) => Math.abs(v - Math.round(v)) > 0.01
      if (off(box.x) || off(box.y) || off(box.width) || off(box.height))
        console.warn(`warning: ${selector} is at ${box.x}, ${box.y} (${box.width} × ${box.height}) css px, not on whole pixels: the frame is rounded. Pick another viewport`)
      const x = Math.max(0, Math.round(box.x))
      const y = Math.max(0, Math.round(box.y))
      clip = { x, y, width: Math.min(vw, Math.round(box.x + box.width)) - x, height: Math.min(vh, Math.round(box.y + box.height)) - y }
    }
    if (clip.width <= 0 || clip.height <= 0) throw new Error(`the frame is empty (${JSON.stringify(clip)})`)

    // Whole-millisecond steps against a running total (Playwright rounds runFor(16.667)
    // up to 17 ms, which ran 60 fps captures ~2% fast), as piece-frames.mjs does.
    let clockTarget = 0
    let clockMs = 0
    const advance = async (ms) => {
      clockTarget += ms
      const next = Math.round(clockTarget)
      const by = next - clockMs
      if (by > 0) {
        await page.clock.runFor(by)
        // CSS animations and transitions run on real time: hold them and step them too.
        await page.evaluate((step) => {
          for (const animation of document.getAnimations()) {
            if (!animation.__stepped) {
              animation.__stepped = true
              animation.pause()
              animation.currentTime = (animation.currentTime ?? 0) + step
              continue
            }
            const end = animation.effect?.getComputedTiming().endTime ?? 0
            const next = (animation.currentTime ?? 0) + step
            if (Number.isFinite(end) && next >= end) animation.finish()
            else animation.currentTime = next
          }
        }, by)
      }
      clockMs = next
    }
    let frame = 0
    const shoot = async () => {
      await advance(frameMs)
      const file = path.join(workDir, `frame-${String(frame++).padStart(5, "0")}.png`)
      await writeFile(file, await page.screenshot({ clip, animations: "allow", caret: "initial" }))
    }
    const film = async (ms) => {
      for (let i = Math.round(ms / frameMs); i > 0; i--) await shoot()
    }

    // Steps, as piece-frames' (CSS px): at [x, y], move "selector" (to its centre),
    // down, up, click "selector" (press, a short hold, release), wait ms (filmed here),
    // capture n (n frames). "ms" on at/move glides the pointer there over that long.
    let pointer = [0, 0]
    const centre = async (sel) => {
      const box = await page.locator(sel).first().boundingBox()
      if (!box) throw new Error(`step: ${sel} isn't on the page`)
      return [box.x + box.width / 2, box.y + box.height / 2]
    }
    const moveTo = async (to, ms) => {
      const frames = Math.round((ms ?? 0) / frameMs)
      if (frames < 1) await page.mouse.move(to[0], to[1])
      const from = pointer
      for (let i = 1; i <= frames; i++) {
        const t = i / frames
        const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
        await page.mouse.move(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e)
        await shoot()
      }
      pointer = to
    }
    for (const step of steps) {
      if (step.at) await moveTo(step.at, step.ms)
      if (step.move) await moveTo(await centre(step.move), step.ms)
      if (step.down) await page.mouse.down()
      if (step.up) await page.mouse.up()
      if (step.click) {
        // A real pointer press and release at its centre (Playwright's click() waits on
        // actionability checks that stall on a frozen clock).
        await moveTo(await centre(step.click))
        await page.mouse.down()
        await film(step.press ?? 90)
        await page.mouse.up()
      }
      if (step.wait) await film(step.wait)
      for (let i = 0; i < (step.capture ?? 0); i++) await shoot()
    }
    while (frame < Math.round(duration * fps)) await shoot()

    await mkdir(path.dirname(out), { recursive: true })
    execFileSync(ffmpeg, [
      "-y", "-loglevel", "error",
      "-framerate", String(fps), "-i", path.join(workDir, "frame-%05d.png"),
      "-vf", BROWSER_ENCODE, ...BROWSER_TAGS,
      "-c:v", "libx264", "-preset", "slow", "-crf", String(config.crf ?? 19),
      "-movflags", "+faststart", "-an",
      out,
    ])
    const mb = (statSync(out).size / 1024 / 1024).toFixed(2)
    const w = Math.floor((clip.width * scale) / 2) * 2
    const h = Math.floor((clip.height * scale) / 2) * 2
    console.log(`record → ${out}`)
    console.log(`  ${mb} MB, ${w} × ${h}, ${frame} frames at ${fps} fps (${(frame / fps).toFixed(2)} s)`)
    if (path.resolve(process.cwd()) !== path.resolve(main))
      console.log("  In this worktree's showcase/videos/: commit it with the piece's work; it reaches the main folder when the branch is merged.")
    return true
  } catch (error) {
    return fail(error.message)
  } finally {
    await browser.close()
    await rm(workDir, { recursive: true, force: true })
    release()
  }
}
