// Marks the exact code the user approved, and warns before it's overwritten.
//
//   npm run approve -- <piece> [--round N] [--commit <ref>] [--artifact <link>]
//       Tags the approved round's commit: approved/<piece>/round-<N> (an annotated git
//       tag, with the artifact link and the piece's folders in its message). By default
//       the latest published round the export saved (its round-<N>.json has the commit
//       and the link). A round from before the export kept rounds needs --round and
//       --commit (or HEAD) and --artifact. Tags are shared by every worktree.
//   npm run approve -- --check [piece]
//       For every approved piece (or one), lists files changed since its tag, committed
//       or not. Exit 1 with a warning when any changed: approved work is never
//       overwritten; a change ships as a new version beside it (a new piece folder).
//       The export runs the same check and refuses a changed approved piece.

import { execFileSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { approvals, changedSinceApproval, git, listRounds, piecePaths, readSheet, roundDirs } from "./piece-rules.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const fail = (msg) => {
  console.error(`approve: ${msg}`)
  process.exit(1)
}
const args = process.argv.slice(2)
const opt = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined)
const [piece] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.match(/^--(round|commit|artifact)$/))

if (args.includes("--check")) {
  const pieces = piece
    ? [piece]
    : [...new Set(git(root, "tag", "-l", "approved/*").split("\n").filter(Boolean).map((t) => t.split("/")[1]))]
  let warned = 0
  for (const p of pieces) {
    const loaded = readSheet(root, p)
    const state = changedSinceApproval(root, p, loaded?.sheet)
    if (!state) {
      console.log(`${p}: not approved`)
      continue
    }
    if (!state.changed.length) {
      console.log(`${p}: approved (${state.tag}), unchanged`)
      continue
    }
    warned++
    console.log(`WARNING ${p}: approved (${state.tag}) and changed since:`)
    for (const c of state.changed) console.log(`  ${c}`)
    console.log(`  Approved work is never overwritten. Put it back (git checkout ${state.tag} -- ${state.paths.join(" ")}) and make the change as a new version beside it, e.g. components/${p}-v2/.`)
  }
  if (!pieces.length) console.log("no approved pieces yet")
  process.exit(warned ? 1 : 0)
}

if (!piece) fail("usage: npm run approve -- <piece> [--round N] [--commit <ref>] [--artifact <link>] | --check [piece]")
const loaded = readSheet(root, piece)
if (!loaded) fail(`no piece called ${piece} (components/${piece}/piece.json)`)

// Which round: the one asked for, else the latest published round the export saved.
const saved = roundDirs(root, piece).flatMap(listRounds)
const n = opt("--round") ? Number(opt("--round")) : Math.max(0, ...saved.filter((r) => r.artifact).map((r) => r.n))
if (!n) fail(`${piece} has no published round saved by the export; give --round N (and --commit, --artifact for a round from before rounds were kept)`)
const fromRound = saved.find((r) => r.n === n && r.artifact)
const ref = opt("--commit") ?? fromRound?.commit ?? "HEAD"
const commit = git(root, "rev-parse", "--verify", `${ref}^{commit}`)
if (!commit) fail(`${ref} isn't a commit here`)
const artifact = opt("--artifact") ?? fromRound?.artifact
if (!artifact) fail(`no artifact link for round ${n}: give --artifact <link>`)
const tag = `approved/${piece}/round-${n}`
if (git(root, "tag", "-l", tag)) fail(`${tag} already exists (${git(root, "rev-list", "-n", "1", tag).slice(0, 7)})`)
const paths = piecePaths(piece, loaded.sheet)
if (!git(root, "ls-tree", "-r", "--name-only", commit, "--", paths[0])) fail(`${paths[0]} isn't in ${commit.slice(0, 7)}`)

const earlier = approvals(root, piece)
const msg = [
  `Approved by the user: ${piece}, round ${n}`,
  "",
  `artifact: ${artifact}`,
  `paths: ${paths.join(" ")}`,
  `approved code is never overwritten; changes ship as a new version beside it`,
].join("\n")
try {
  execFileSync("git", ["-C", root, "tag", "-a", tag, commit, "-m", msg], { stdio: "inherit" })
} catch {
  fail(`couldn't create ${tag}`)
}
console.log(`${tag} -> ${git(root, "log", "--oneline", "-1", commit)}`)
if (earlier.length) console.log(`  (earlier approvals: ${earlier.map((e) => e.tag).join(", ")})`)
const state = changedSinceApproval(root, piece, loaded.sheet)
if (state?.changed.length) console.log(`  note: this copy's ${paths.join(" ")} already differs from it:\n    ${state.changed.join("\n    ")}`)
