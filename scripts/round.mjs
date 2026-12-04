// A piece's rounds: the checked pages the export kept (showcase/rounds/<piece>/).
//
//   npm run round -- published <piece> <artifact link> [--round N]
//       After publishing a round's folder: marks the round published (in the main
//       folder's copy and this copy's) and adds the link to the piece's record, the
//       made: line of docs/references/<post>/<concept>.md (the one home for its links).
//       Commit the record with your work. Defaults to the latest unpublished round.
//   npm run round -- list <piece>
//       Every saved round: number, date, commit, published or not, and where it is.

import { createHash } from "node:crypto"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { addMade, findRecord, listRounds, nextRound, readSheet, roundDirs } from "./piece-rules.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const fail = (msg) => {
  console.error(`round: ${msg}`)
  process.exit(1)
}

const args = process.argv.slice(2)
const opt = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined)
const [cmd, piece, link] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!["published", "list"].includes(cmd) || !piece) fail("usage: npm run round -- published <piece> <artifact link> [--round N] | list <piece>")
const loaded = readSheet(root, piece)
if (!loaded) fail(`no piece called ${piece} (components/${piece}/piece.json)`)
const recordFile = findRecord(root, piece, loaded.sheet)
const recordRel = recordFile && path.relative(root, recordFile).split(path.sep).join("/")

// Every saved copy of every round, grouped by number.
const dirs = roundDirs(root, piece)
const byRound = new Map()
for (const d of dirs) for (const r of listRounds(d)) byRound.set(r.n, [...(byRound.get(r.n) ?? []), r])

if (cmd === "list") {
  if (!byRound.size) console.log(`${piece}: no saved rounds yet`)
  for (const [n, copies] of [...byRound].sort((a, b) => a[0] - b[0])) {
    const r = copies[0]
    console.log(`round ${n}  ${r.date}  commit ${String(r.commit).slice(0, 7)}  ${r.artifact ? `published ${r.published}: ${r.artifact}` : "not published"}`)
    for (const c of copies) console.log(`  ${path.join(path.dirname(c.file), `round-${n}`)}`)
  }
  const made = recordFile ? recordRel : "no record found"
  console.log(`next export: round ${nextRound(root, piece, recordFile).round} (record: ${made})`)
  process.exit(0)
}

// published
if (!/^https:\/\/claude\.ai\/artifact\/\S+$/.test(link ?? "")) fail(`give the artifact's link, e.g. https://claude.ai/artifact/<id> (got ${link ?? "nothing"})`)
if (!recordFile) fail(`can't find ${piece}'s record; add "record" to components/${piece}/piece.json`)
const wanted = opt("--round") ? Number(opt("--round")) : Math.max(0, ...[...byRound].filter(([, c]) => !c.some((r) => r.artifact)).map(([n]) => n))
const copies = byRound.get(wanted)
if (!copies) fail(opt("--round") ? `no saved round ${wanted} of ${piece}` : `${piece} has no saved round waiting to be published (npm run round -- list ${piece})`)
const already = copies.find((r) => r.artifact)
if (already) fail(`round ${wanted} is already published: ${already.artifact}. Every publish is a new round: export again for the next one.`)
for (const ix of [...byRound.values()].flat()) if (ix.artifact === link) fail(`${link} is already round ${ix.n}`)

// Every saved copy (the main folder's and the exporting folder's) must be the page that
// passed the checks: the same bytes, the same round. Otherwise refuse, before anything
// is marked.
const expected = copies[0].sha256
for (const r of copies) {
  const page = path.join(path.dirname(r.file), `round-${wanted}`, "index.html")
  if (!existsSync(page)) fail(`round ${wanted}'s page is missing at ${page}; export again`)
  const now = createHash("sha256").update(readFileSync(page)).digest("hex")
  if (r.sha256 !== expected || now !== expected)
    fail(`round ${wanted}'s saved copies differ (${copies.map((c) => path.dirname(c.file)).join(" and ")}): the page at ${page} isn't the one that passed the checks (sha256 ${now}, checked ${expected}). Export again and publish the new round.`)
}

const today = new Date().toLocaleDateString("en-CA")
for (const r of copies) {
  const { n: _n, file, ...info } = r // eslint-disable-line @typescript-eslint/no-unused-vars
  writeFileSync(file, JSON.stringify({ ...info, artifact: link, published: today }, null, 2) + "\n")
}
const added = addMade(recordFile, link)
console.log(`round ${wanted} of ${piece} is published: ${link}`)
console.log(added ? `  added to the made: line of ${recordRel} (commit it with your work)` : `  ${recordRel} already lists it`)
console.log(`  every saved copy is the checked page (sha256 ${expected}, ${copies.length} cop${copies.length === 1 ? "y" : "ies"})`)
