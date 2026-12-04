// Checks library entries against the shape in docs/libraries/README.md ("How an entry is written"):
// the 8 front-matter fields in order, categories from the 25, 5 to 12 tags from TAGS.md, the body sections,
// made_with as artifact link plus video, a Source: line, seen/read marks, "What we tried" empty exactly when tried: no, no em dashes.
//
// Usage (from the project folder):
//   node scripts/libraries/check.cjs                     every entry in docs/libraries/
//   node scripts/libraries/check.cjs cobe.md beui.md     just these
//   node scripts/libraries/check.cjs <folder> [file ...] entries in another folder (it must hold TAGS.md too)
// Prints one line per failing file, then "N/M pass"; exits 1 if any fail.
const fs = require("fs")
const path = require("path")
const repo = path.resolve(__dirname, "../..")
const y = require(path.join(repo, "node_modules/js-yaml"))
const args = process.argv.slice(2)
const dir = args[0] && !args[0].endsWith(".md") ? path.resolve(args.shift()) : path.join(repo, "docs/libraries")
const only = args
// The 25 categories are the section headings of by-need.md.
const CATS = fs.readFileSync(path.join(repo, "docs/libraries/by-need.md"), "utf8").split("\n")
  .filter((l) => l.startsWith("## ")).map((l) => l.slice(3).trim())
const TAGS = new Set(
  fs.readFileSync(path.join(dir, "TAGS.md"), "utf8").split("\n")
    .map((l) => l.match(/^\| ([a-z0-9][^|]*?) \|/)).filter(Boolean).map((m) => m[1]).filter((t) => t !== "tag"),
)
const KEYS = "name,use_it_for,category,tags,tried,made_with,link,price"
const SECTIONS = ["What it is", "How to recognise it", "What it can do, and what it can't", "What we tried"]
const files = only.length ? only : fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !["README.md", "TAGS.md", "by-need.md"].includes(f))
let failed = 0
for (const f of files) {
  // Git stores LF; a Windows checkout (core.autocrlf) gives CRLF, so read either.
  const raw = fs.readFileSync(path.join(dir, f), "utf8").split("\r\n").join("\n")
  const errs = []
  const parts = raw.split(/^---$/m)
  const d = y.load(parts[1])
  const body = parts.slice(2).join("---")
  if (Object.keys(d).join(",") !== KEYS) errs.push("fields: " + Object.keys(d).join(","))
  if (!Array.isArray(d.category) || d.category.length < 1 || d.category.length > 2) errs.push("category count")
  for (const c of d.category || []) if (!CATS.includes(c)) errs.push("bad category: " + c)
  if (!Array.isArray(d.tags) || d.tags.length < 5 || d.tags.length > 12) errs.push(`tags count ${d.tags?.length}`)
  for (const t of d.tags || []) if (!TAGS.has(t)) errs.push("tag not in TAGS.md: " + t)
  for (const c of d.category || []) if (TAGS.has(c.toLowerCase())) errs.push("category used as tag: " + c)
  if (!["yes", "no"].includes(d.tried)) errs.push("tried must be yes or no")
  for (const m of d.made_with || []) if (!/^\[[^\]]+\]\(https:\/\/claude\.ai\/artifact\/\w+\) \(\[video\]\(file:\/\/\/[^)\s]+\.mp4\)\)$/.test(m)) errs.push("made_with not '[Piece](artifact link) ([video](file:///....mp4))': " + m)
  const heads = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1])
  const want = /\n## Not this\n/.test(body) ? [...SECTIONS, "Not this"] : SECTIONS
  if (heads.join("|") !== want.join("|")) errs.push("sections: " + heads.join(" | "))
  const sect = (h) => { const i = body.indexOf(`\n## ${h}\n`); if (i < 0) return ""; const j = body.indexOf("\n## ", i + 4); return body.slice(i + h.length + 5, j < 0 ? undefined : j).trim() }
  if (!/^Source: .+/m.test(sect("What it is"))) errs.push("no Source: line in What it is")
  const tried = sect("What we tried")
  if (d.tried === "yes" && !tried) errs.push("tried: yes but What we tried is empty")
  if (d.tried === "no" && tried) errs.push("tried: no but What we tried has text")
  if (d.tried === "yes" && /Not tried yet|Nothing yet/i.test(body)) errs.push('tried entry says "Not tried yet" or "Nothing yet"')
  if (/Before the reshape/.test(body)) errs.push("reshape stub still there")
  if (/Shortlist #\d|Verdict "/.test(body)) errs.push("shortlist or verdict line still there")
  if (/—/.test(raw)) errs.push("em dash")
  const rec = sect("How to recognise it") + "\n" + sect("What it can do, and what it can't")
  if (!/\b(seen|read)\b/i.test(rec)) errs.push("no seen/read marks")
  if (errs.length) { failed++; console.log(f + ": " + errs.join("; ")) }
}
console.log(`${files.length - failed}/${files.length} pass`)
process.exit(failed ? 1 : 0)
