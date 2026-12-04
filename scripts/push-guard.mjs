// The push guard: run by git before every push (.githooks/pre-push), from any copy of the
// project. It looks at exactly what the push would send that the remote doesn't have yet,
// and blocks the push if it finds anything that mustn't go public:
//   - reference media or frames (anything under reference/ except Markdown notes)
//   - recordings outside our own video folders (showcase/media/, showcase/videos/)
//   - downloaded 3D models and splats
//   - .env files (except .env.example), keys, certificates, credentials files, local settings
//   - files over 25 MB
//   - secret patterns in any added or changed text (API keys, tokens, private keys, DB URLs…)
//   - commits whose author or committer isn't the GitHub no-reply address
//   - private strings listed in .git/lab-private-patterns.txt (one per line; that file lives
//     inside .git, so it's never pushed: put private emails and names there, never here)
// Never bypass it with --no-verify. If it blocks something that's genuinely fine, change the
// rule here (and say why), don't skip the check.
//
// Test without pushing:  node scripts/push-guard.mjs --range <from>..<to>

import { execFileSync, spawnSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

const git = (...args) => execFileSync("git", args, { maxBuffer: 1 << 30 }).toString()
const ZERO = /^0+$/
const NOREPLY = /^\d+\+stilldraining@users\.noreply\.github\.com$/

// Which commits does this push send?
function commitsToCheck() {
  const i = process.argv.indexOf("--range")
  if (i > 0) return git("rev-list", process.argv[i + 1]).split("\n").filter(Boolean)
  const remote = process.argv[2] ?? "origin"
  const input = readFileSync(0, "utf8").trim()
  const shas = new Set()
  for (const line of input.split("\n").filter(Boolean)) {
    const [, localSha, , remoteSha] = line.split(" ")
    if (ZERO.test(localSha)) continue // deleting a remote ref sends nothing
    const range = ZERO.test(remoteSha) ? [localSha, "--not", `--remotes=${remote}`] : [localSha, `^${remoteSha}`]
    for (const c of git("rev-list", ...range).split("\n").filter(Boolean)) shas.add(c)
  }
  return [...shas]
}

const PATH_RULES = [
  [/^reference\/(?!.*\.md$)/i, "reference media or frames (only Markdown notes belong in reference/)"],
  [/\.(mp4|mov|webm|mkv|avi)$/i, "a recording outside showcase/media/ or showcase/videos/", (p) => !/^showcase\/(media|videos)\//.test(p)],
  [/\.(glb|gltf|splat|spz|ksplat|ply)$/i, "a downloaded 3D model or splat"],
  [/(^|\/)\.env(\.|$)/i, "an .env file", (p) => !/(^|\/)\.env\.example$/i.test(p)],
  [/\.(pem|key|p12|pfx|keystore)$/i, "a key or certificate file"],
  [/(^|\/)id_(rsa|ed25519|ecdsa)/i, "an SSH key"],
  [/(credentials?|secrets?|service-account)[^/]*\.json$/i, "a credentials file"],
  [/(^|\/)\.claude\/settings(\.local)?\.json$/i, "local Claude settings"],
  [/(^|\/)\.(npmrc|netrc)$/i, "a login config file"],
]
const SECRET_RULES = [
  ["an AWS key", /\bAKIA[0-9A-Z]{16}\b/],
  ["a GitHub token", /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/],
  ["an Anthropic key", /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ["an OpenAI-style key", /\bsk-(proj-)?[A-Za-z0-9]{32,}\b/],
  ["a Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ["a Slack or Discord webhook", /hooks\.slack\.com\/services\/|discord(app)?\.com\/api\/webhooks\//i],
  ["a Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["a Stripe key", /\b(sk|rk)_(live|test)_[A-Za-z0-9]{16,}\b/],
  ["a Notion token", /\b(secret_|ntn_)[A-Za-z0-9]{40,}\b/],
  ["a private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["a JWT", /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/],
  ["a database URL with a password", /\b(postgres(ql)?|mysql|mongodb(\+srv)?|redis|amqp):\/\/[^\s:@/]+:[^\s@/]+@/i],
  ["a password or key assignment", /\b(pass(word|wd)?|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret)\b\s*[:=]\s*["'][^"'\s]{12,}["']/i],
  ["an X bearer token", /AAAAAAAAAAAAAAAAAAAAA[A-Za-z0-9%]*%[A-Za-z0-9%]{20,}/],
]

const privateFile = path.join(git("rev-parse", "--git-common-dir").trim(), "lab-private-patterns.txt")
const PRIVATE = existsSync(privateFile)
  ? readFileSync(privateFile, "utf8").split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith("#"))
  : []

const problems = []
const commits = commitsToCheck()
const blobs = new Map() // blob sha -> path
for (const c of commits) {
  const [an, ae, cn, ce, subject] = git("log", "-1", "--format=%an%x00%ae%x00%cn%x00%ce%x00%s", c).split("\0")
  if (!NOREPLY.test(ae) || !NOREPLY.test(ce.trim())) problems.push(`${c.slice(0, 7)} "${subject.trim()}": author/committer isn't the no-reply address (${ae} / ${ce.trim()})`)
  const msg = git("log", "-1", "--format=%B", c)
  for (const s of PRIVATE) if (msg.toLowerCase().includes(s.toLowerCase())) problems.push(`${c.slice(0, 7)}: its message contains a private string from lab-private-patterns.txt`)
  for (const line of git("diff-tree", "-r", "--root", "--no-commit-id", "--diff-filter=AMCR", "-z", c).split("\0:").filter(Boolean)) {
    const [meta, p] = line.replace(/^:/, "").split("\0")
    const blob = meta.split(" ")[3]
    if (blob && p) blobs.set(blob, p)
  }
}
for (const [blob, p] of blobs) {
  for (const [re, why, extra] of PATH_RULES) if (re.test(p) && (!extra || extra(p))) problems.push(`${p}: ${why}`)
  const size = Number(git("cat-file", "-s", blob).trim())
  if (size > 25 * 1024 * 1024) problems.push(`${p}: ${(size / 1048576).toFixed(1)} MB (over 25 MB)`)
  if (size > 5 * 1024 * 1024) continue
  const body = spawnSync("git", ["cat-file", "blob", blob], { maxBuffer: 1 << 30 }).stdout
  if (body.includes(0)) continue // binary
  const text = body.toString("utf8")
  for (const [why, re] of SECRET_RULES) {
    const m = text.match(re)
    if (m) problems.push(`${p}: looks like ${why} ("${m[0].slice(0, 12)}…")`)
  }
  for (const s of PRIVATE) if (text.toLowerCase().includes(s.toLowerCase())) problems.push(`${p}: contains a private string from lab-private-patterns.txt`)
}

if (problems.length) {
  console.error(`\npush guard: BLOCKED. ${commits.length} commit(s) checked; nothing was pushed.\n`)
  for (const pr of [...new Set(problems)]) console.error("  - " + pr)
  console.error("\nRemove these from the commits (or fix the rule in scripts/push-guard.mjs if one is wrong), then push again.\n")
  process.exit(1)
}
console.error(`push guard: ok (${commits.length} commit(s), ${blobs.size} file version(s) checked)`)
