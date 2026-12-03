/* eslint-disable @typescript-eslint/no-require-imports -- a CommonJS script, run by node directly */
// Probe a page headless, under a hard time limit, before anything in the Claude app
// (the browser pane, an artifact) opens it: does it load and draw, and is it safe?
// Some shaders take minutes to compile on Windows' Direct3D 11, and that freezes the
// whole app (Liquid Charts' glass, 2026-12-03). The probe never opens anything in the app.
//
//   npm run probe:gl -- <url or file> [--angle d3d11|vulkan|gl] [--secs 45] [--settle 6]
//
// Fails when:
//   - it would freeze: a shader compile or link took 1 s or more, the page blocked for
//     more than 2 s, the renderer crashed, or the hard time limit was hit;
//   - it's broken: the page threw, logged a console error, or a file it asked for
//     failed to load (404, missing file, blocked);
//   - it's blank: the stage (#piece on an exported page, else the window) has no size,
//     or is one flat colour once the page has settled.
// Exit 0 on a pass, 3 on a freeze fail, 4 on a broken or blank page, 2 if it hit the
// hard time limit (a fail too), 1 if it couldn't run. A page with no WebGL can pass.
// It runs on Direct3D 11 by default, which is the slow case on Windows, and takes the
// lab's heavy-job lock (scripts/lab-lock.cjs), so only one heavy job runs at a time.
// Uses the installed Chrome (or Edge with PROBE_BROWSER=msedge) through playwright-core.

const path = require("node:path")
const { pathToFileURL } = require("node:url")
const { chromium } = require("playwright-core")
const { acquire } = require("./lab-lock.cjs")

const LINK_LIMIT_MS = 1000
const BLOCK_LIMIT_S = 2
// "Blank": fewer than this share of the stage's pixels (and at least MIN_PIXELS)
// differ from its first pixel by more than COLOUR_STEP in any channel.
const BLANK_SHARE = 0.0002
const MIN_PIXELS = 50
const COLOUR_STEP = 10

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const target = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!target) {
  console.error("Usage: npm run probe:gl -- <url or file> [--angle d3d11|vulkan|gl] [--secs 45] [--settle 6]")
  process.exit(1)
}
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(path.resolve(target)).href
const angle = opt("--angle", "d3d11")
const secs = Number(opt("--secs", "45"))
const settle = Number(opt("--settle", "6"))

let t0 = Date.now()
const stamp = () => `${((Date.now() - t0) / 1000).toFixed(1)}s`
const verdict = (pass, why, code = 3) => {
  console.log(`probe:gl ${pass ? "PASS" : "FAIL"} (${angle}): ${why}`)
  return pass ? 0 : code
}
const short = (s, n = 160) => (s.length > n ? s.slice(0, n - 1) + "…" : s)
const more = (list) => (list.length > 1 ? ` (+${list.length - 1} more)` : "")

;(async () => {
  await acquire({ job: `probe:gl ${target}` })
  t0 = Date.now()
  const hardStop = setTimeout(() => {
    console.log(`${stamp()} HARD STOP (cap ${secs}s)`)
    console.log(`probe:gl FAIL (${angle}): hit the ${secs} s time limit`)
    process.exit(2)
  }, secs * 1000)

  const browser = await chromium.launch({
    channel: process.env.PROBE_BROWSER ?? "chrome",
    headless: true,
    args: [`--use-angle=${angle}`, "--enable-gpu", "--ignore-gpu-blocklist"],
  })
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  await page.addInitScript(() => {
    const log = (m) => console.log("PROBE " + m)
    let contexts = 0
    const slow = (ms) => (window.__max = Math.max(window.__max || 0, ms))
    for (const P of [window.WebGL2RenderingContext?.prototype, window.WebGLRenderingContext?.prototype].filter(Boolean)) {
      const len = new WeakMap()
      const ss = P.shaderSource
      P.shaderSource = function (s, t) { len.set(s, t.length); return ss.call(this, s, t) }
      const cs = P.compileShader
      P.compileShader = function (s) { const a = performance.now(); const r = cs.call(this, s); const ms = performance.now() - a; slow(ms); if (ms > 20) log(`compileShader ${len.get(s)} chars ${ms.toFixed(0)} ms`); return r }
      const gpp = P.getProgramParameter
      P.getProgramParameter = function (p, n) { const a = performance.now(); const r = gpp.call(this, p, n); const ms = performance.now() - a; window.__links = (window.__links || 0) + 1; slow(ms); if (ms > 20) log(`getProgramParameter waited ${ms.toFixed(0)} ms`); return r }
      const lp = P.linkProgram
      P.linkProgram = function (p) { const a = performance.now(); const r = lp.call(this, p); const ms = performance.now() - a; slow(ms); if (ms > 20) log(`linkProgram ${ms.toFixed(0)} ms`); return r }
    }
    const gc = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      const c = gc.call(this, type, ...rest)
      if (c && /webgl/.test(type) && !c.__probed) {
        c.__probed = true
        contexts++
        window.__contexts = contexts
        if (contexts === 1) { const e = c.getExtension("WEBGL_debug_renderer_info"); log("GPU " + (e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : "?")) }
        log(`webgl context #${contexts} (${type})`)
      }
      return c
    }
  })

  // What goes wrong while it loads and runs.
  const thrown = []
  const consoleErrors = []
  const missing = []
  page.on("pageerror", (e) => { thrown.push(short(String(e.message || e).split("\n")[0])); console.log(`${stamp()} THREW ${thrown.at(-1)}`) })
  page.on("console", (m) => {
    const t = m.text()
    if (t.startsWith("PROBE")) console.log(`${stamp()} ${t.slice(6)}`)
    else if (m.type() === "error") { consoleErrors.push(short(t.split("\n")[0])); console.log(`${stamp()} CONSOLE ERROR ${consoleErrors.at(-1)}`) }
  })
  const name = (u) => (u.startsWith("data:") ? "a data: URL" : u.length > 120 ? "…" + u.slice(-119) : u)
  page.on("requestfailed", (r) => {
    const why = r.failure()?.errorText ?? "failed"
    if (why.includes("ERR_ABORTED")) return // cancelled by the page itself (media, navigation)
    missing.push(`${name(r.url())} (${why})`)
    console.log(`${stamp()} FAILED ${missing.at(-1)}`)
  })
  page.on("response", (r) => {
    if (r.status() >= 400) { missing.push(`${name(r.url())} (${r.status()})`); console.log(`${stamp()} FAILED ${missing.at(-1)}`) }
  })
  let crashed = false
  page.on("crash", () => { crashed = true; console.log(`${stamp()} RENDERER CRASHED`) })
  page.goto(url, { timeout: 0 }).catch(() => {})

  // Ask the page a question every 0.5 s; a page that doesn't answer is blocked.
  let blockedSince = null
  let longestBlock = 0
  let quiet = 0
  while ((Date.now() - t0) / 1000 < secs - 6) {
    await new Promise((r) => setTimeout(r, 500))
    const ok = await Promise.race([page.evaluate(() => 1).then(() => true), new Promise((r) => setTimeout(() => r(false), 450))]).catch(() => false)
    if (!ok && blockedSince === null) { blockedSince = Date.now(); console.log(`${stamp()} main thread stopped answering`) }
    if (blockedSince !== null) longestBlock = Math.max(longestBlock, (Date.now() - blockedSince) / 1000)
    if (ok && blockedSince !== null) { console.log(`${stamp()} answering again`); blockedSince = null }
    if (longestBlock > BLOCK_LIMIT_S) break
    quiet = ok ? quiet + 0.5 : 0
    if (quiet >= settle) break
  }
  const st = blockedSince ? null : await page.evaluate(() => [window.__contexts || 0, window.__links || 0, Math.round(window.__max || 0)]).catch(() => null)

  // Is anything drawn? Only asked of a page that's answering.
  let stage = null
  if (st && !crashed && longestBlock <= BLOCK_LIMIT_S) stage = await looksBlank(browser, page).catch((e) => ({ error: e.message.split("\n")[0] }))

  clearTimeout(hardStop)
  await browser.close().catch(() => {})
  if (crashed) process.exit(verdict(false, "the renderer crashed"))
  if (longestBlock > BLOCK_LIMIT_S) process.exit(verdict(false, `the page was blocked for more than ${BLOCK_LIMIT_S} s`))
  if (!st) process.exit(verdict(false, "the page never answered"))
  const [contexts, links, slowest] = st
  if (slowest >= LINK_LIMIT_MS) process.exit(verdict(false, `a shader took ${slowest} ms (limit ${LINK_LIMIT_MS})`))
  if (thrown.length) process.exit(verdict(false, `the page threw: ${thrown[0]}${more(thrown)}`, 4))
  if (missing.length) process.exit(verdict(false, `a file failed to load: ${missing[0]}${more(missing)}`, 4))
  if (consoleErrors.length) process.exit(verdict(false, `the page logged an error: ${consoleErrors[0]}${more(consoleErrors)}`, 4))
  if (stage?.error) process.exit(verdict(false, `couldn't look at the stage: ${stage.error}`, 4))
  if (stage?.blank) process.exit(verdict(false, stage.blank, 4))
  const drawn = stage ? `; stage ${stage.what} drawn (${stage.share}% of it differs from its corner)` : ""
  process.exit(verdict(true, (contexts ? `${contexts} WebGL context(s), ${links} link checks, slowest ${slowest} ms, longest block ${longestBlock.toFixed(1)} s` : "no WebGL on the page") + drawn))
})().catch((e) => {
  console.log("probe:gl could not run:", e.message.split("\n")[0])
  process.exit(1)
})

// The stage: #piece on an exported page, else the window. Screenshot it, then count
// the pixels that differ from its first pixel, in a blank page of the same browser
// (no image library needed).
async function looksBlank(browser, page) {
  const root = await page.$("#piece")
  let shot
  let what
  if (root) {
    const box = await root.boundingBox()
    if (!box || box.width < 1 || box.height < 1) return { blank: "the stage is empty: #piece has no visible size after loading" }
    const clip = { x: box.x, y: box.y, width: Math.min(box.width, 1280), height: Math.min(box.height, 900) }
    shot = await page.screenshot({ clip, timeout: 10_000 })
    what = `#piece ${Math.round(clip.width)}×${Math.round(clip.height)}`
  } else {
    shot = await page.screenshot({ timeout: 10_000 })
    what = "window 1280×900"
  }
  const scratch = await browser.newPage()
  const r = await scratch.evaluate(
    async ([src, step]) => {
      const img = new Image()
      img.src = src
      await img.decode()
      const c = document.createElement("canvas")
      c.width = img.naturalWidth
      c.height = img.naturalHeight
      const g = c.getContext("2d", { willReadFrequently: true })
      g.drawImage(img, 0, 0)
      const d = g.getImageData(0, 0, c.width, c.height).data
      let differ = 0
      for (let i = 0; i < d.length; i += 4)
        if (Math.abs(d[i] - d[0]) > step || Math.abs(d[i + 1] - d[1]) > step || Math.abs(d[i + 2] - d[2]) > step) differ++
      return { differ, total: d.length / 4, colour: `rgb(${d[0]}, ${d[1]}, ${d[2]})` }
    },
    [`data:image/png;base64,${shot.toString("base64")}`, COLOUR_STEP],
  )
  await scratch.close()
  const share = r.differ / r.total
  if (r.differ < Math.max(MIN_PIXELS, r.total * BLANK_SHARE)) return { blank: `the stage is blank: ${what} is one flat colour, ${r.colour}` }
  return { what, share: (share * 100).toFixed(1) }
}
