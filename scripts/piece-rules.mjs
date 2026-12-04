// The rules the export (and approve/round) apply to a piece: its description, its
// record, its rounds, its approval, and whose code it may import. Shared by
// export-piece.mjs, round.mjs and approve.mjs; scripts/README.md lists the rules.

import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"

const require = createRequire(import.meta.url)
export const { mainDir } = require("./lab-lock.cjs")

const slash = (p) => p.split(path.sep).join("/")

export function git(root, ...args) {
  try {
    return execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()
  } catch {
    return ""
  }
}

export function readSheet(root, piece) {
  const file = path.join(root, "components", piece, "piece.json")
  if (!existsSync(file)) return null
  return { file, sheet: JSON.parse(readFileSync(file, "utf8")) }
}

// ---------------------------------------------------------------------------------
// The description checklist: what the sheet under the piece may and may not say.

const internalNames = [
  [/\bLab Inbox\b/i, "Lab Inbox"],
  [/\b(Making|Main|Libraries|piece|the) (thread|session)s?\b/i, "a thread"],
  [/\bMaking's\b|\bMain's\b/, "Making or Main"],
  [/(?<![.!?]\s|^)\bMaking\b/, "Making"], // the retired thread's name mid-sentence; "Making it…" at a sentence's start is fine
  [/(?<![.!?]\s|^)\bMain\b/, "Main"],
  // "Main" starting a sentence, doing what the thread does ("Main measured…", "Main
  // asked…"); "Main controls sit…" or "the main ring" stay fine.
  [/(?:^|[.!?]\s+)Main (?:measured|checked|built|made|fixed|asked|said|found|decided|approved|reviewed|ran|tested|wrote|published|pulled|rejected|kept|merged|has|had|did|will|would|can|could)\b/, "Main"],
  [/\breview gates?\b|\bgate [0-9]\b/i, "a review gate"],
  [/\bhandover\b|\bhand-off\b/i, "a handover"],
  [/\bworktrees?\b|\bpiece-slot\b|\bpreview slot\b/i, "worktrees or slots"],
]

// Licensing given as a reason, with or without the word: licence names, open-source
// and commercial-use terms. (The user ruled out licences as a reason for anything.)
const licensing =
  /[Ll][Ii][Cc][Ee][Nn][CcSs]|[Cc]opy(?:right|left)|\b(?:MIT|BSD|GPL|LGPL|AGPL|MPL)\b|\bApache[- ]2(?:\.0)?\b|Commons Clause|[Oo]pen[- ]source (?:code|terms|rules|reasons?)|[Cc]ommercial[- ]use|[Nn]on[- ]commercial|\b[Pp]roprietary\b|[Tt]erms of (?:use|service)/ // acronyms case-sensitive, so ordinary words pass

/** Each check: { rule, ok, detail }. `libraries` (names in the bundle) is optional. */
export function checkDescription(sheet, libraries) {
  const parts = []
  const add = (where, v) => {
    for (const [i, p] of (Array.isArray(v) ? v : [v]).entries()) parts.push({ where: Array.isArray(v) ? `${where} ¶${i + 1}` : where, text: String(p ?? "") })
  }
  add("title", sheet.title)
  add("what", sheet.what ?? "")
  add("how", sheet.how ?? "")
  for (const [k, v] of Object.entries(sheet.libraryNotes ?? {})) add(`libraryNotes.${k}`, v)
  const find = (re) => {
    for (const p of parts) {
      const m = p.text.match(re)
      if (m) return `${p.where}: "…${p.text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30).trim()}…"`
    }
    return null
  }
  const checks = []
  const check = (rule, bad) => checks.push({ rule, ok: !bad, detail: bad || "" })

  const title = String(sheet.title ?? "").trim()
  check("title is set, with no round number in it (the export adds the round)", !title ? "title is empty" : /\bround\b\s*\d|\(\s*round/i.test(title) ? `title says "${title}": take the round out` : null)
  check("kind is Replica or Remix", ["Replica", "Remix"].includes(sheet.kind) ? null : `kind is ${JSON.stringify(sheet.kind)}`)
  const empty = ["what", "how"].filter((k) => !(Array.isArray(sheet[k]) ? sheet[k] : [sheet[k]]).some((p) => String(p ?? "").trim()))
  const blankPara = parts.find((p) => /^(what|how) ¶/.test(p.where) && !p.text.trim())
  check("what it is and how it's built are written", empty.length ? `${empty.join(" and ")} ${empty.length > 1 ? "are" : "is"} empty` : blankPara ? `${blankPara.where} is empty` : null)
  check("no licensing reasons (licences, copyright, MIT/Apache/GPL, open source, commercial use)", find(licensing))
  let named = null
  for (const [re, what] of internalNames) {
    const hit = find(re)
    if (hit) {
      named = `names ${what}: ${hit}`
      break
    }
  }
  check("no internal names (Making, Main, Lab Inbox, threads, review gates, handovers, worktrees)", named)
  const ref = sheet.reference ?? {}
  check(
    "the original post is linked (reference.url and reference.author; or reference.local for a file from the user's computer)",
    ref.local === true ? null : !/^https:\/\/\S+$/.test(ref.url ?? "") ? "reference.url is missing or not a link (for a video or image from the user's computer, set reference.local: true and give piece.json a record)" :!/^@\S+/.test(ref.author ?? "") ? "reference.author should be the @handle" : null,
  )
  check("no local paths or reference media (reference/, frames/, video files, drive paths)", find(/\breference\/|\/frames\/|\.(mp4|mov|webm|mkv)\b|[A-Z]:\\|scratchpad/i))
  if (sheet.kind === "Remix") check("a remix names its feel (the word \"feel\")", find(/\bfeel\b/i) ? null : "nothing says what the remix's feel is")
  if (libraries) {
    // An empty note shows nothing, so only written notes count.
    const stale = Object.entries(sheet.libraryNotes ?? {}).filter(([n, v]) => String(v ?? "").trim() && !libraries.includes(n)).map(([n]) => n)
    check("library notes only for libraries the page uses", stale.length ? `notes for ${stale.join(", ")}, which the page doesn't use` : null)
  }
  return checks
}

export function printChecklist(checks, label) {
  console.log(`  description checklist (${label}):`)
  for (const c of checks) console.log(`    ${c.ok ? "ok  " : "FAIL"}  ${c.rule}${c.ok ? "" : `: ${c.detail}`}`)
}

// ---------------------------------------------------------------------------------
// Whose code a piece may use. A piece's files may import from its own folder
// (components/<piece>/), its route's folder (app/<piece>/, or the folder of `entry`),
// shadcn's components/ui/, lib/, hooks/ and components/theme-provider.tsx. Anything
// else under components/ or app/ is another piece's, or Libraries', code: copy what
// the piece needs into its own folder instead.

export function sharedOk(file, piece, entryDir) {
  const f = slash(file)
  if (f.startsWith(`components/${piece}/`) || f.startsWith(`${entryDir}/`)) return true
  if (/^(components\/ui|lib|hooks)\//.test(f) || f === "components/theme-provider.tsx") return true
  if (/^(components|app)\//.test(f)) return false
  return true // public/, styles imported from packages, and so on
}

/** The imports that reach into another piece's folder, from esbuild's metafile. */
export function borrowedCode(metafile, piece, entryDir) {
  const found = []
  for (const [from, input] of Object.entries(metafile.inputs)) {
    if (from.includes("node_modules/") || from.startsWith("<stdin>") || from === "export-mount.tsx") continue
    for (const i of input.imports) {
      if (!i.path || i.path.includes("node_modules/") || i.external) continue
      if (!sharedOk(i.path, piece, entryDir)) found.push({ from: slash(from), to: slash(i.path) })
    }
  }
  return found
}

// ---------------------------------------------------------------------------------
// The record: docs/references/<post>/<concept>.md, the one home for a piece's links
// (its `made:` line). Found from piece.json's `record`, else from the post in
// `reference.url`: the post folder's only concept, or the one named like the piece,
// or the one whose text names components/<piece>/.

export function findRecord(root, piece, sheet) {
  if (sheet.record) {
    const f = path.join(root, sheet.record)
    return existsSync(f) ? f : null
  }
  const id = String(sheet.reference?.url ?? "").match(/status\/(\d+)/)?.[1]
  const refs = path.join(root, "docs", "references")
  if (!id || !existsSync(refs)) return null
  const post = readdirSync(refs).find((d) => d.endsWith(`-${id}`))
  if (!post) return null
  const dir = path.join(refs, post)
  const concepts = readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md")
  if (concepts.length === 1) return path.join(dir, concepts[0])
  if (concepts.includes(`${piece}.md`)) return path.join(dir, `${piece}.md`)
  const naming = concepts.filter((f) => readFileSync(path.join(dir, f), "utf8").includes(`components/${piece}/`))
  return naming.length === 1 ? path.join(dir, naming[0]) : null
}

export function readMade(recordFile) {
  const text = readFileSync(recordFile, "utf8")
  const line = text.match(/^made:\s*\[(.*)\]\s*$/m)
  if (!line) return null
  return line[1].split(",").map((s) => s.trim()).filter(Boolean)
}

export function addMade(recordFile, url) {
  const text = readFileSync(recordFile, "utf8")
  const made = readMade(recordFile)
  if (made === null) throw new Error(`${recordFile} has no "made: [...]" line`)
  if (made.includes(url)) return false
  const next = text.replace(/^made:\s*\[.*\]\s*$/m, `made: [${[...made, url].join(", ")}]`)
  writeFileSync(recordFile, next)
  return true
}

// ---------------------------------------------------------------------------------
// Rounds. Every published page is a round; numbers only go up. A round's checked page
// is kept at showcase/rounds/<piece>/round-<N>/index.html (only that file: it's the
// folder that gets published) with round-<N>.json beside the folder. Kept in the MAIN
// folder, so it survives a worktree being cleaned up, and copied into the worktree the
// export ran from (the copy a piece thread publishes). Out of git: a page can carry
// what a piece copied from its clip.

export function roundDirs(root, piece) {
  const main = path.join(mainDir(root), "showcase", "rounds", piece)
  const local = path.join(root, "showcase", "rounds", piece)
  return path.resolve(main) === path.resolve(local) ? [main] : [main, local]
}

export function listRounds(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .map((f) => f.match(/^round-(\d+)\.json$/))
    .filter(Boolean)
    .map((m) => ({ n: Number(m[1]), file: path.join(dir, m[0]), ...JSON.parse(readFileSync(path.join(dir, m[0]), "utf8")) }))
    .sort((a, b) => a.n - b.n)
}

/** The next round number, and what it was worked out from. */
export function nextRound(root, piece, recordFile) {
  const made = recordFile ? (readMade(recordFile) ?? []) : []
  const saved = roundDirs(root, piece).flatMap(listRounds)
  const published = Math.max(made.length, 0, ...saved.filter((r) => r.artifact).map((r) => r.n))
  return { round: published + 1, made: made.length, saved }
}

export function writeRoundFiles(dirs, n, html, info) {
  const out = []
  for (const dir of dirs) {
    const folder = path.join(dir, `round-${n}`)
    mkdirSync(folder, { recursive: true })
    writeFileSync(path.join(folder, "index.html"), html)
    writeFileSync(path.join(dir, `round-${n}.json`), JSON.stringify(info, null, 2) + "\n")
    out.push(folder)
  }
  return out
}

// ---------------------------------------------------------------------------------
// Approval: a git tag approved/<piece>/round-<N> on the commit the approved round was
// exported from. Approved code is never overwritten: a change ships as a new version
// beside it (a new piece folder).

export function piecePaths(piece, sheet) {
  const entryDir = slash(path.dirname(sheet?.entry ?? `app/${piece}/page.tsx`))
  return [`components/${piece}/`, `${entryDir}/`]
}

export function approvals(root, piece) {
  return git(root, "tag", "-l", `approved/${piece}/round-*`)
    .split("\n")
    .filter(Boolean)
    .map((tag) => ({ tag, n: Number(tag.split("round-")[1]) }))
    .sort((a, b) => a.n - b.n)
}

/** Files of the piece that differ from its latest approved tag (committed or not). */
export function changedSinceApproval(root, piece, sheet) {
  const latest = approvals(root, piece).at(-1)
  if (!latest) return null
  const paths = piecePaths(piece, sheet)
  const changed = git(root, "diff", "--name-status", latest.tag, "--", ...paths).split("\n").filter(Boolean)
  const untracked = git(root, "ls-files", "--others", "--exclude-standard", "--", ...paths).split("\n").filter(Boolean)
  return { ...latest, paths, changed: [...changed.map((l) => l.replace(/\t/, " ")), ...untracked.map((f) => `? ${f}`)] }
}
