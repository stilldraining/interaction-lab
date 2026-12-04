// The export step: builds a piece's artifact page from the project's own code,
// checks it, and keeps the checked page as the piece's next round.
//
//   npm run export -- <piece> [--preview]
//   (same as node scripts/export-piece.mjs <piece> [--preview])
//
// It bundles the piece's route (app/<piece>/page.tsx) with esbuild, compiles
// app/globals.css with Tailwind against only the files that bundle uses, and
// writes one self-contained page: the live piece on its stage, then a short
// sheet (what it is, how it's built, libraries, the reference post) read from
// components/<piece>/piece.json, with the round number on it.
//
// It refuses a piece whose description fails the checklist, whose code imports
// another piece's folder, or whose approved code has changed (scripts/piece-rules.mjs).
// The page goes to showcase/export/<piece>/index.html (for the preview server) and
// through the probe (scripts/probe-gl.cjs: freezes, errors, missing files, a blank
// stage; a freeze fail is retried once). A page that passes, built from committed
// code, is saved as round N in showcase/rounds/<piece>/round-<N>/ in the main folder
// and in this copy, never overwriting a published round; the export prints the folder
// to publish. Uncommitted code, an approved piece, or --preview: a preview only.
// The whole run holds the lab's heavy-job lock (scripts/lab-lock.cjs).

import { execSync, spawn } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

import tailwind from "@tailwindcss/postcss"
import esbuild from "esbuild"
import postcss from "postcss"

import {
  borrowedCode,
  changedSinceApproval,
  checkDescription,
  findRecord,
  mainDir,
  nextRound,
  printChecklist,
  roundDirs,
  writeRoundFiles,
} from "./piece-rules.mjs"

const { acquire } = createRequire(import.meta.url)("./lab-lock.cjs")

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const slash = (p) => p.split(path.sep).join("/")
const rel = (p) => slash(path.relative(root, p))
const fail = (msg) => {
  console.error(`export refused: ${msg}`)
  process.exit(1)
}

const args = process.argv.slice(2)
const piece = args.find((a) => !a.startsWith("--"))
const previewAsked = args.includes("--preview")
if (!piece) fail("name a piece, e.g. npm run export -- particle-toggle")

const sheetPath = path.join(root, "components", piece, "piece.json")
if (!existsSync(sheetPath)) fail(`no sheet at ${rel(sheetPath)}`)
const sheet = JSON.parse(readFileSync(sheetPath, "utf8"))
const entry = path.join(root, sheet.entry ?? `app/${piece}/page.tsx`)
if (!existsSync(entry)) fail(`no entry at ${rel(entry)}`)
const entryDir = slash(path.dirname(rel(entry)))

// The description, before anything is built.
const descChecks = checkDescription(sheet)
printChecklist(descChecks, rel(sheetPath))
if (descChecks.some((c) => !c.ok)) fail(`the description in ${rel(sheetPath)} fails the checklist above. Fix the sheet and export again.`)

// Its record (for the round number) and its approval.
const recordFile = findRecord(root, piece, sheet)
if (!recordFile) fail(`can't find the piece's record (docs/references/<post>/<concept>.md) from reference.url; add "record": "docs/references/<post>/<concept>.md" to ${rel(sheetPath)}`)
const approval = changedSinceApproval(root, piece, sheet)
if (approval?.changed.length)
  fail(
    `${piece} was approved (${approval.tag}) and its code has changed since:\n  ${approval.changed.join("\n  ")}\n` +
      `Approved work is never overwritten: make the change as a new version beside it (a new piece folder, e.g. components/${piece}-v2/), ` +
      `or put the approved code back with: git checkout ${approval.tag} -- ${approval.paths.join(" ")}`,
  )

// One heavy job at a time, across every worktree.
const release = await acquire({ job: `export ${piece}` })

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
  absWorkingDir: root, // the metafile's paths are relative to the project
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
// Pieces never use each other's code.
const borrowed = borrowedCode(built.metafile, piece, entryDir)
if (borrowed.length)
  fail(
    `${piece} imports code from outside its own folder:\n  ${borrowed.map((b) => `${b.to}  (imported by ${b.from})`).join("\n  ")}\n` +
      `Pieces never use each other's code: copy what it needs into components/${piece}/. ` +
      `Allowed: components/${piece}/, ${entryDir}/, components/ui/, lib/, hooks/, components/theme-provider.tsx and packages.`,
  )

// Nothing from the reference media, and nothing git ignores: an imported image is
// inlined into the page, and an ignored file (reference/, frames, a local scratch
// file) would get into a saved round without the uncommitted-changes check seeing it.
// A new file that's untracked but not ignored is fine for a preview; a round needs it
// committed (the uncommitted check below makes such an export a preview).
{
  const own = ownFiles.map(rel)
  const media = own.filter((f) => f.startsWith("reference/"))
  if (media.length) fail(`${piece} bundles files from reference/ (third-party media never goes on a page): ${media.join(", ")}`)
  let ignored = ""
  try {
    ignored = execSync("git check-ignore --stdin", { cwd: root, input: own.join("\n"), encoding: "utf8", stdio: ["pipe", "pipe", "ignore"] })
  } catch (e) {
    if (e.status !== 1) fail(`couldn't ask git which files it ignores (exit ${e.status})`) // 1: none ignored
  }
  if (ignored.trim()) fail(`${piece} bundles files git ignores, which can't be traced or checked: ${ignored.trim().split(/\r?\n/).join(", ")}`)
}

// The packages it lists: this copy's package.json, plus the main folder's (an install
// through the queue lands there first).
const pkgOf = (dir) => {
  try {
    const p = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"))
    return { ...p.dependencies, ...p.devDependencies }
  } catch {
    return {}
  }
}
const direct = { ...pkgOf(mainDir(root)), ...pkgOf(root) }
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
const notesCheck = checkDescription(sheet, libraries.map(([n]) => n)).at(-1)
console.log(`    ${notesCheck.ok ? "ok  " : "FAIL"}  ${notesCheck.rule}${notesCheck.ok ? "" : `: ${notesCheck.detail}`}`)
if (!notesCheck.ok) fail(`the description in ${rel(sheetPath)} fails the checklist above. Fix the sheet and export again.`)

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
const fullCommit = git("rev-parse HEAD") || "unknown"
const tracked = [entry, globalsPath, sheetPath, ...ownFiles].map((f) => JSON.stringify(rel(f))).join(" ")
// Changed or untracked: either way the round couldn't be traced to a commit.
const changed = git(`status --porcelain --untracked-files=all -- ${tracked}`)
const today = new Date().toLocaleDateString("en-CA")

// 4. Which round. Every published page is a round, and the numbers only go up: the
// next one is after the last link in the record's made: line, or the last round saved
// as published, whichever is higher. A round is only kept from committed code.
const { round, made } = nextRound(root, piece, recordFile)
const notRound = previewAsked
  ? "you asked for a preview"
  : changed
    ? "some of its files are uncommitted or untracked (a round is kept only from committed code, so it can be traced)"
    : approval
      ? `it's approved (${approval.tag}), and an approved page is never republished`
      : null
const pageTitle = notRound ? `${sheet.title} (preview)` : `${sheet.title} (round ${round})`
const roundLabel = notRound ? "Preview, not a round" : `Round ${round}`

// 5. The page.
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
<title>${esc(pageTitle)}</title>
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
<p class="meta">${esc(roundLabel)} · ${esc(sheet.kind ?? "Piece")}${ref ? ` of <a href="${esc(ref.url)}">${esc(ref.author)}'s post</a>` : ""}</p>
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

// 6. The probe: a page that could freeze the Claude app, throws, misses a file or
// draws nothing must never be published. A freeze fail is retried once (the export
// holds the lock, so it runs alone); on a second fail the page is removed.
const runProbe = () =>
  new Promise((resolve) => {
    const child = spawn(process.execPath, [path.join(root, "scripts", "probe-gl.cjs"), outFile], { env: process.env })
    release.setChild(child.pid) // the lock stays live while the probe runs
    child.on("exit", () => release.setChild(null))
    let out = ""
    child.stdout.on("data", (d) => (out += d))
    child.stderr.on("data", (d) => (out += d))
    child.on("error", (e) => resolve({ code: 1, out: `probe:gl could not run: ${e.message}` }))
    child.on("exit", (code) => resolve({ code: code ?? 1, out }))
  })
const verdictOf = (p) => p.out.split(/\r?\n/).find((l) => l.startsWith("probe:gl")) ?? `probe:gl could not run (exit ${p.code})`
let probe = await runProbe()
if (probe.code === 2 || probe.code === 3) {
  console.log(`  ${verdictOf(probe)}\n  retrying the probe once, on its own`)
  probe = await runProbe()
}
const probeLine = verdictOf(probe)
console.log(`  ${probeLine}`)
if (probe.code !== 0) {
  const details = probe.out.split(/\r?\n/).filter((l) => / (THREW|FAILED|CONSOLE ERROR|RENDERER CRASHED|HARD STOP)|stopped answering|compileShader|linkProgram/.test(l))
  for (const l of details.slice(0, 6)) console.log(`    ${l}`)
  rmSync(outFile)
  fail(`the page didn't pass the probe (${probeLine.replace(/^probe:gl FAIL \([^)]*\): /, "")}), so ${rel(outFile)} was removed. npm run probe:gl -- <page> shows the details.`)
}

// 7. Keep the checked page as the round: exactly these bytes, in the main folder (it
// survives this copy being cleaned up) and in this copy (the one to publish).
if (notRound) {
  console.log(`  not saved as a round: ${notRound}. Preview: ${rel(outFile)}`)
} else {
  const dirs = roundDirs(root, piece)
  for (const d of dirs) {
    const j = path.join(d, `round-${round}.json`)
    if (!existsSync(j)) continue
    const earlier = JSON.parse(readFileSync(j, "utf8"))
    if (earlier.artifact) fail(`round ${round} of ${piece} is already published (${earlier.artifact}) but the record's made: line doesn't list it; add it there, then export again`)
    console.log(`  replacing round ${round}'s earlier build (${earlier.date}, commit ${String(earlier.commit).slice(0, 7)}), which was never published`)
  }
  const sha256 = createHash("sha256").update(html, "utf8").digest("hex")
  const info = {
    piece,
    round,
    title: pageTitle,
    commit: fullCommit,
    date: today,
    exportedFrom: root,
    record: rel(recordFile),
    files: ownFiles.map(rel),
    libraries: Object.fromEntries(libraries),
    checks: { description: "passed", borrowedCode: "none", probe: probeLine },
    sha256,
    artifact: null,
    published: null,
  }
  const folders = writeRoundFiles(dirs, round, html, info)
  for (const f of folders) {
    const got = createHash("sha256").update(readFileSync(path.join(f, "index.html"))).digest("hex")
    if (got !== sha256) fail(`the saved copy at ${f} doesn't match what was checked (sha256 ${got})`)
  }
  console.log(`  round ${round} saved (the record lists ${made} published round${made === 1 ? "" : "s"})`)
  console.log(`  publish this folder: ${folders.at(-1)}`)
  console.log(`    as a new artifact titled "${pageTitle}"; its index.html has sha256 ${sha256}`)
  console.log(`    (after publishing, the artifact's index.html should show the same sha256)`)
  if (folders.length > 1) console.log(`  kept for good in the main folder: ${folders[0]}`)
  console.log(`  then record the link: npm run round -- published ${piece} <artifact link>`)
}
release({ exit: 0 })
