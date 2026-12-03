// Independent re-check: time WebGL compile/link on a page in headless Chrome, hard-capped.
// Usage: node probe.cjs <url> <angle backend> <seconds> <profile dir>
const [url, angle, secs, profile] = process.argv.slice(2)
const { chromium } = require("C:/Users/Jack/Documents/Code/ui-interaction-replicator/node_modules/playwright-core")
const t0 = Date.now()
const stamp = () => `${((Date.now() - t0) / 1000).toFixed(1)}s`
setTimeout(() => { console.log(`${stamp()} HARD STOP (cap ${secs}s)`); process.exit(2) }, Number(secs) * 1000)
;(async () => {
  const ctx = await chromium.launchPersistentContext(profile, {
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
    viewport: { width: 1280, height: 900 },
    args: [`--use-angle=${angle}`, "--enable-gpu", "--ignore-gpu-blocklist"],
  })
  const page = ctx.pages()[0] || (await ctx.newPage())
  await page.addInitScript(() => {
    const log = (m) => console.log("PROBE " + m)
    let contexts = 0
    for (const P of [WebGL2RenderingContext.prototype, WebGLRenderingContext.prototype]) {
      const len = new WeakMap()
      const ss = P.shaderSource
      P.shaderSource = function (s, t) { len.set(s, t.length); return ss.call(this, s, t) }
      const cs = P.compileShader
      P.compileShader = function (s) { const a = performance.now(); const r = cs.call(this, s); const ms = performance.now() - a; if (ms > 20) log(`compileShader ${len.get(s)} chars ${ms.toFixed(0)} ms`); return r }
      const gpp = P.getProgramParameter
      P.getProgramParameter = function (p, n) { const a = performance.now(); const r = gpp.call(this, p, n); const ms = performance.now() - a; window.__links=(window.__links||0)+1; window.__max=Math.max(window.__max||0,ms); if (ms > 20) log(`getProgramParameter waited ${ms.toFixed(0)} ms -> ${r}`); return r }
      const lp = P.linkProgram
      P.linkProgram = function (p) { const a = performance.now(); const r = lp.call(this, p); const ms = performance.now() - a; window.__max=Math.max(window.__max||0,ms); if (ms > 20) log(`linkProgram ${ms.toFixed(0)} ms`); return r }
    }
    const gc = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      const c = gc.call(this, type, ...rest)
      if (c && /webgl/.test(type)) {
        contexts++
        if (contexts === 1) { const e = c.getExtension("WEBGL_debug_renderer_info"); log("GPU " + (e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : "?")) }
        log(`webgl context #${contexts} (${type})`)
      }
      return c
    }
  })
  page.on("console", (m) => { const t = m.text(); if (t.startsWith("PROBE")) console.log(`${stamp()} ${t.slice(6)}`) })
  page.on("crash", () => console.log(`${stamp()} RENDERER CRASHED`))
  page.goto(url, { timeout: 0 }).catch(() => {})
  let blocked = null
  for (let s = 0; s < Number(secs) - 5; s++) {
    await new Promise((r) => setTimeout(r, 1000))
    const ok = await Promise.race([page.evaluate(() => 1).then(() => true), new Promise((r) => setTimeout(() => r(false), 900))]).catch(() => false)
    if (!ok && blocked === null) { blocked = stamp(); console.log(`${stamp()} main thread stopped answering`) }
    if (ok && blocked !== null) { console.log(`${stamp()} answering again (blocked since ${blocked})`); blocked = null }
    if (ok && s >= 12 && blocked === null) break
  }
  const st = blocked ? null : await page.evaluate(() => [window.__links||0, Math.round(window.__max||0)]).catch(() => null)
  if (st) console.log(`${stamp()} link checks ${st[0]}, slowest ${st[1]} ms`)
  console.log(`${stamp()} end; ${blocked ? "still blocked since " + blocked : "responsive"}`)
  process.exit(0)
})().catch((e) => { console.log("failed:", e.message.split("\n")[0]); process.exit(1) })
