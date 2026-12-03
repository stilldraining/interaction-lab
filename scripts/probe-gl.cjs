/* eslint-disable @typescript-eslint/no-require-imports -- a CommonJS script, run by node directly */
// Probe a page's WebGL headless, under a hard time limit, before anything in the
// Claude app (the browser pane, an artifact) opens it. Some shaders take minutes to
// compile on Windows' Direct3D 11, and that freezes the whole app (Liquid Charts'
// glass, 2026-12-03). The probe never opens anything in the app.
//
//   npm run probe:gl -- <url or file> [--angle d3d11|vulkan|gl] [--secs 45] [--settle 6]
//
// Pass: every shader compile and link under 1 s, and the page never blocked for more
// than 2 s. Exit 0 on a pass, 3 on a fail, 2 if it hit the hard time limit (a fail
// too), 1 if it couldn't run. A page with no WebGL passes.
// It runs on Direct3D 11 by default, which is the slow case on Windows.
// Uses the installed Chrome (or Edge with PROBE_BROWSER=msedge) through playwright-core.

const path = require("node:path")
const { pathToFileURL } = require("node:url")
const { chromium } = require("playwright-core")

const LINK_LIMIT_MS = 1000
const BLOCK_LIMIT_S = 2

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

const t0 = Date.now()
const stamp = () => `${((Date.now() - t0) / 1000).toFixed(1)}s`
const verdict = (pass, why) => {
  console.log(`probe:gl ${pass ? "PASS" : "FAIL"} (${angle}): ${why}`)
  return pass ? 0 : 3
}
const hardStop = setTimeout(() => {
  console.log(`${stamp()} HARD STOP (cap ${secs}s)`)
  console.log(`probe:gl FAIL (${angle}): hit the ${secs} s time limit`)
  process.exit(2)
}, secs * 1000)

;(async () => {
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
  page.on("console", (m) => { const t = m.text(); if (t.startsWith("PROBE")) console.log(`${stamp()} ${t.slice(6)}`) })
  let crashed = false
  page.on("crash", () => { crashed = true; console.log(`${stamp()} RENDERER CRASHED`) })
  page.goto(url, { timeout: 0 }).catch(() => {})

  // Ask the page a question every 0.5 s; a page that doesn't answer is blocked.
  let blockedSince = null
  let longestBlock = 0
  let quiet = 0
  while ((Date.now() - t0) / 1000 < secs - 3) {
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
  clearTimeout(hardStop)
  await browser.close().catch(() => {})
  if (crashed) process.exit(verdict(false, "the renderer crashed"))
  if (longestBlock > BLOCK_LIMIT_S) process.exit(verdict(false, `the page was blocked for more than ${BLOCK_LIMIT_S} s`))
  if (!st) process.exit(verdict(false, "the page never answered"))
  const [contexts, links, slowest] = st
  if (slowest >= LINK_LIMIT_MS) process.exit(verdict(false, `a shader took ${slowest} ms (limit ${LINK_LIMIT_MS})`))
  process.exit(verdict(true, contexts ? `${contexts} WebGL context(s), ${links} link checks, slowest ${slowest} ms, longest block ${longestBlock.toFixed(1)} s` : "no WebGL on the page"))
})().catch((e) => {
  console.log("probe:gl could not run:", e.message.split("\n")[0])
  process.exit(1)
})
