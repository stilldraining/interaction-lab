// Turns library entries into Notion row updates, one JSON file per row, for agents (or you) to send with the
// Notion MCP's update-page tool. The files in docs/libraries/ are the master copy; this only copies them out.
//
// Usage (from the project folder):
//   node scripts/libraries/to-notion.cjs <out folder>                    every entry
//   node scripts/libraries/to-notion.cjs <out folder> cobe.md beui.md    just these
//   node scripts/libraries/to-notion.cjs <out folder> --since <git ref>  entries changed since that commit
//
// Writes <out>/<name>.json ({ file, page, properties, content }) and <out>/list.txt (one <name>.md per line).
// Category and Tags are JSON strings, which is what update-page wants for a multi-select.
// Links to other entries become links to their Notion rows (from notion-pages.json); links to other project
// files become their path in code, since Notion can't open them; so do file:/// links (a piece's video).
// An entry with no row in notion-pages.json is listed at the end: create its row first, add it to the map.
const fs = require("fs")
const path = require("path")
const { execFileSync } = require("child_process")

const repo = path.resolve(__dirname, "../..")
const y = require(path.join(repo, "node_modules/js-yaml"))
const dir = path.join(repo, "docs/libraries")
const pageOf = JSON.parse(fs.readFileSync(path.join(__dirname, "notion-pages.json"), "utf8"))
const SKIP = ["README.md", "TAGS.md", "by-need.md"]

const args = process.argv.slice(2)
const out = args.shift()
if (!out) {
  console.error("usage: node scripts/libraries/to-notion.cjs <out folder> [file.md ... | --since <git ref>]")
  process.exit(2)
}
let files
if (args[0] === "--since") {
  const changed = execFileSync("git", ["-C", repo, "diff", "--name-only", args[1], "HEAD", "--", "docs/libraries"], { encoding: "utf8" })
  files = changed.split("\n").filter((f) => /^docs\/libraries\/[^/]+\.md$/.test(f)).map((f) => path.basename(f))
  files = files.filter((f) => !SKIP.includes(f) && fs.existsSync(path.join(dir, f)))
} else if (args.length) {
  files = args.map((f) => path.basename(f))
} else {
  files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !SKIP.includes(f))
}

// Notion turns a file:/// link into a broken app.notion.com link, so a local file (a piece's video) goes in as code text.
const fileLinks = (s) => s.replace(/\[([^\]]+)\]\((file:\/\/\/[^)\s]+)\)/g, (m, text, href) => `${text} \`${href}\``)

fs.mkdirSync(out, { recursive: true })
const list = []
const missing = []
for (const f of files.sort()) {
  const raw = fs.readFileSync(path.join(dir, f), "utf8").split("\r\n").join("\n")
  const parts = raw.split(/^---$/m)
  const d = y.load(parts[1])
  let body = parts.slice(2).join("---").replace(/^\s*# [^\n]*\n/, "").trim()
  body = body.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, href) => {
    if (/^https?:/.test(href)) return m
    if (/^file:/.test(href)) return `${text} \`${href}\``
    const [file, anchor] = href.split("#")
    const base = path.basename(file)
    if (file.endsWith(".md") && !file.includes("/") && pageOf[base]) return `[${text}](${pageOf[base]})`
    const where = path.posix.normalize("docs/libraries/" + file)
    return `${text} (\`${where}${anchor ? "#" + anchor : ""}\`)`
  })
  if (!pageOf[f]) {
    missing.push(f)
    continue
  }
  const row = {
    file: f,
    page: pageOf[f],
    properties: {
      Name: d.name,
      "Use it for": d.use_it_for,
      Category: JSON.stringify(d.category),
      Tags: JSON.stringify(d.tags),
      "Tried by us": d.tried === "yes" ? "__YES__" : "__NO__",
      "Made with it": (d.made_with || []).map(fileLinks).join(", "),
      Link: d.link ?? null,
      Price: d.price,
    },
    content: body,
  }
  fs.writeFileSync(path.join(out, f.replace(/\.md$/, ".json")), JSON.stringify(row, null, 1))
  list.push(f)
}
fs.writeFileSync(path.join(out, "list.txt"), list.join("\n") + "\n")
console.log(`${list.length} rows written to ${out}`)
if (missing.length) console.log("no Notion row yet (create it, then add it to notion-pages.json):", missing.join(", "))
