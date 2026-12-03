// The export step: builds a piece's artifact page from the project's own code.
//
//   node scripts/export-piece.mjs <piece>
//
// It bundles the piece's route (app/<piece>/page.tsx) with esbuild, compiles
// app/globals.css with Tailwind against only the files that bundle uses, and
// writes one self-contained page: the live piece on its stage, then a short
// sheet (what it is, how it's built, libraries, the reference post) read from
// components/<piece>/piece.json. Output: showcase/export/<piece>/index.html.
// Publishing that file is a separate step: see showcase/export/README.md.

import { execSync, spawnSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import tailwind from "@tailwindcss/postcss"
import esbuild from "esbuild"
import postcss from "postcss"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const slash = (p) => p.split(path.sep).join("/")
const rel = (p) => slash(path.relative(root, p))
const fail = (msg) => {
  console.error(`export: ${msg}`)
  process.exit(1)
}

const piece = process.argv[2]
if (!piece) fail("name a piece, e.g. node scripts/export-piece.mjs particle-toggle")

const sheetPath = path.join(root, "components", piece, "piece.json")
if (!existsSync(sheetPath)) fail(`no sheet at ${rel(sheetPath)}`)
const sheet = JSON.parse(readFileSync(sheetPath, "utf8"))
const entry = path.join(root, sheet.entry ?? `app/${piece}/page.tsx`)
if (!existsSync(entry)) fail(`no entry at ${rel(entry)}`)

// 1. Bundle. The route's page is mounted the way app/layout.tsx mounts it, with
// two stand-ins: nuqs gets an in-memory adapter (an artifact can't keep a query
// string), and next/font's variables are set below to the same fonts from fontsource.
const mount = `
import { createRoot } from "react-dom/client"
import { NuqsTestingAdapter } from "nuqs/adapters/testing"
import Page from ${JSON.stringify(slash(entry))}
createRoot(document.getElementById("piece")).render(
  <NuqsTestingAdapter hasMemory><Page /></NuqsTestingAdapter>
)`
const built = await esbuild.build({
  stdin: { contents: mount, loader: "tsx", resolveDir: root, sourcefile: "export-mount.tsx" },
  bundle: true,
  write: false,
  // Never written (write: false), but naming it lets esbuild emit a .css output
  // beside the .js when a piece imports a stylesheet from a package.
  outfile: path.join(root, "showcase", "export", ".bundle", "piece.js"),
  metafile: true,
  minify: true,
  format: "iife",
  platform: "browser",
  target: "es2022",
  jsx: "automatic",
  legalComments: "none",
  tsconfig: path.join(root, "tsconfig.json"),
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".woff2": "dataurl", ".png": "dataurl", ".jpg": "dataurl", ".svg": "dataurl", ".glsl": "text" },
  logLevel: "warning",
})
const js = built.outputFiles.find((f) => f.path.endsWith(".js")).text
const importedCss = built.outputFiles.find((f) => f.path.endsWith(".css"))?.text ?? ""

// What went in: the project's own files, and the packages they pulled in.
const inputs = Object.keys(built.metafile.inputs).filter((p) => !p.startsWith("<stdin>") && p !== "export-mount.tsx")
const ownFiles = inputs.filter((p) => !p.includes("node_modules/")).map((p) => path.resolve(root, p))
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"))
const direct = { ...pkg.dependencies, ...pkg.devDependencies }
const packages = new Map()
// Only packages the piece's own files import: the export's mount (react-dom, the
// nuqs stand-in) isn't the piece's choice of library.
const imported = Object.entries(built.metafile.inputs)
  .filter(([p]) => !p.includes("node_modules/") && !p.startsWith("<stdin>") && p !== "export-mount.tsx")
  .flatMap(([, input]) => input.imports.map((i) => i.path))
for (const p of imported) {
  const name = p.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//)?.[1]
  if (!name || !(name in direct) || packages.has(name)) continue
  const version = JSON.parse(readFileSync(path.join(root, "node_modules", name, "package.json"), "utf8")).version
  packages.set(name, version)
}
const libraries = [...packages].sort(([a], [b]) => a.localeCompare(b))

// 2. Styles: the project's globals.css, with Tailwind scanning only the bundled files.
const globalsPath = path.join(root, "app", "globals.css")
const globals = readFileSync(globalsPath, "utf8")
if (!globals.includes('@import "tailwindcss";')) fail('globals.css no longer has @import "tailwindcss";')
// app/layout.tsx sets Inter with next/font; the export brings the same font from
// fontsource itself, so it doesn't depend on globals.css importing it.
const layoutFontImport = '@import "@fontsource-variable/inter";'
const cssInput =
  globals.replace('@import "tailwindcss";', '@import "tailwindcss" source(none);') +
  (globals.includes(layoutFontImport) ? "" : `\n${layoutFontImport}`) +
  "\n" +
  ownFiles.map((f) => `@source ${JSON.stringify(slash(f))};`).join("\n") +
  "\n"
const compiled = await postcss([tailwind({ base: root, optimize: { minify: true } })]).process(cssInput, {
  from: globalsPath,
})
let css = compiled.css

// Fonts: keep only the faces the page can use (families named outside @font-face,
// Latin subset), inlined as data URIs, and drop the rest, so Doto's dozens of
// faces don't ride along with a piece that never sets type in Doto.
const faceRule = /@font-face\s*\{[^}]*\}/g
const outside = css.replace(faceRule, "")
const layoutFonts = ["Inter Variable"] // the stand-in for app/layout.tsx's next/font Inter
let inlinedFonts = 0
css = css.replace(faceRule, (rule) => {
  const family = rule.match(/font-family:\s*["']?([^;"'}]+)/)?.[1]?.trim()
  if (!family) return ""
  if (!fontUsed(family)) return ""
  const range = rule.match(/unicode-range:([^;}]+)/)?.[1] ?? ""
  // Latin only: U+0000-00FF, which minified CSS writes as U+??
  if (range && !/(^|,)\s*U\+(\?\?|0*-0*FF)\s*(,|$)/i.test(range)) return ""
  const url = rule.match(/url\(["']?([^)"']+\.woff2)["']?\)/)?.[1]
  const file = url && resolveFont(url)
  if (!file) return ""
  inlinedFonts++
  const data = readFileSync(file).toString("base64")
  return rule.replace(/src:[^;}]+/, `src:url(data:font/woff2;base64,${data}) format("woff2")`)
})

// A family counts as used if a real declaration reaches it (directly or through
// custom properties) in a rule whose classes the bundle actually uses. globals.css
// holds every piece's fonts and font classes, so being in the CSS isn't enough.
function fontUsed(family) {
  if (layoutFonts.includes(family)) return true
  const decls = []
  postcss.parse(outside).walkDecls((d) => decls.push(d))
  const holders = new Set()
  for (let grew = true; grew; ) {
    grew = false
    for (const d of decls)
      if (d.prop.startsWith("--") && !holders.has(d.prop) && reaches(d.value)) {
        holders.add(d.prop)
        grew = true
      }
  }
  return decls.some((d) => !d.prop.startsWith("--") && reaches(d.value) && selectorUsed(d.parent?.selector))
  function reaches(value) {
    return value.includes(family) || [...holders].some((p) => value.includes(`var(${p}`))
  }
}
function selectorUsed(selector) {
  if (!selector) return true // at-rule level: be safe and keep it
  return selector.split(",").some((part) => {
    const classes = [...part.matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => m[1].replace(/\\/g, ""))
    return classes.every((c) => js.includes(c))
  })
}

function resolveFont(url) {
  if (url.startsWith("data:")) return null
  const tries = [path.resolve(path.dirname(globalsPath), url), path.resolve(root, url)]
  const nm = url.match(/node_modules\/(.*)$/)?.[1]
  if (nm) tries.push(path.join(root, "node_modules", nm))
  // fontsource's CSS keeps its urls relative to its own file: ./files/<face>.woff2
  const face = url.match(/files\/([^/]+\.woff2)$/)?.[1]
  if (face)
    for (const p of ["@fontsource-variable/inter", "@fontsource-variable/doto", "@fontsource-variable/jetbrains-mono"])
      tries.push(path.join(root, "node_modules", p, "files", face))
  return tries.find((p) => existsSync(p)) ?? null
}

// 3. Where it came from.
const git = (cmd) => {
  try {
    return execSync(`git ${cmd}`, { cwd: root, encoding: "utf8" }).trim()
  } catch {
    return ""
  }
}
const commit = git("rev-parse --short HEAD") || "unknown"
const tracked = [entry, globalsPath, sheetPath, ...ownFiles].map((f) => JSON.stringify(rel(f))).join(" ")
const changed = git(`status --porcelain -- ${tracked}`)
const today = new Date().toLocaleDateString("en-CA")

// 4. The page.
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])
// Sheet text is plain, with `code` in backticks.
const text = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>")
const paras = (v) => (Array.isArray(v) ? v : [v]).map((p) => `<p>${text(p)}</p>`).join("\n")
const ref = sheet.reference
const libNotes = sheet.libraryNotes ?? {}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(sheet.title)}</title>
<meta name="generator" content="Interaction Lab export step, commit ${esc(commit)}">
<style>${css}</style>${importedCss ? `\n<style>${importedCss}</style>` : ""}
<style>
/* Export host: the font variables app/layout.tsx sets with next/font. */
html { --font-sans: "Inter Variable", "Inter", ui-sans-serif, system-ui, sans-serif; --font-mono: ui-monospace, "SFMono-Regular", Menlo, monospace; }
/* The sheet: plain on purpose until the page's look is decided. */
.sheet { display: block; background: #fff; color: #1a1a19; font: 15px/1.55 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
.sheet .in { max-width: 680px; margin: 0 auto; padding: 32px 20px 48px; }
.sheet h1 { font-size: 22px; line-height: 1.2; margin: 0 0 4px; font-weight: 600; }
.sheet h2 { font-size: 13px; font-weight: 600; margin: 24px 0 6px; color: #6b6b66; }
.sheet p { margin: 0 0 8px; }
.sheet ul { margin: 0; padding-left: 18px; list-style: disc; }
.sheet li { margin: 2px 0; }
.sheet code { font: 13px ui-monospace, "SFMono-Regular", Menlo, monospace; background: #f1f1ee; padding: 1px 4px; border-radius: 3px; overflow-wrap: anywhere; }
.sheet a { color: #2f6fde; text-decoration: underline; }
.sheet .meta { color: #6b6b66; font-size: 13px; }
</style>
</head>
<body>
<div id="piece"></div>
<section class="sheet" aria-label="About this piece"><div class="in">
<h1>${esc(sheet.title)}</h1>
<p class="meta">${esc(sheet.kind ?? "Piece")}${ref ? ` of <a href="${esc(ref.url)}">${esc(ref.author)}'s post</a>` : ""}</p>
<h2>What it is</h2>
${paras(sheet.what)}
<h2>How it's built</h2>
${paras(sheet.how)}
<h2>Libraries</h2>
<ul>${libraries.map(([n, v]) => `<li><code>${esc(n)}</code> ${esc(v)}${libNotes[n] ? `: ${text(libNotes[n])}` : ""}</li>`).join("")}</ul>
<h2>Reference</h2>
<p>${ref ? `<a href="${esc(ref.url)}">${esc(ref.url)}</a> by ${esc(ref.author)}` : "None recorded."}</p>
<h2>Source</h2>
<p class="meta">Exported from the project's own code at commit <code>${esc(commit)}</code>${changed ? " (with uncommitted changes)" : ""}, ${esc(today)}. Files: ${ownFiles.map((f) => `<code>${esc(rel(f))}</code>`).join(", ")}.</p>
</div></section>
<script>${js.replace(/<\/(script)/gi, "<\\/$1")}</script>
</body>
</html>
`

const outDir = path.join(root, "showcase", "export", piece)
mkdirSync(outDir, { recursive: true })
const outFile = path.join(outDir, "index.html")
writeFileSync(outFile, html)

const kb = (n) => `${Math.round(n / 1024)} KB`
console.log(
  `export: ${rel(outFile)}  ${kb(Buffer.byteLength(html))}  (js ${kb(js.length)}, css ${kb(css.length)}, ${inlinedFonts} font face${inlinedFonts === 1 ? "" : "s"})`
)
console.log(`  files: ${ownFiles.map(rel).join(", ")}`)
console.log(`  libraries: ${libraries.map(([n, v]) => `${n}@${v}`).join(", ")}`)
if (changed) console.log("  note: some of these files have uncommitted changes")

// The WebGL probe: a page whose shaders could freeze the Claude app on Direct3D 11
// must never be published. On a fail the page is removed, so it can't be.
const probe = spawnSync(process.execPath, [path.join(root, "scripts", "probe-gl.cjs"), outFile], { encoding: "utf8" })
const probeLine = (probe.stdout || "").split(/\r?\n/).find((l) => l.startsWith("probe:gl")) ?? `probe:gl could not run (exit ${probe.status})`
console.log(`  ${probeLine}`)
if (probe.status !== 0) {
  rmSync(outFile)
  console.error(`export refused: the WebGL probe didn't pass, so ${rel(outFile)} was removed. Run npm run probe:gl -- <page> for details.`)
  process.exit(1)
}
