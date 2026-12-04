// The install queue: runs a command under the lab's one lock (scripts/lab-lock.cjs),
// in the MAIN folder, so installs, shadcn adds and heavy jobs never overlap across
// threads. Every worktree shares the main folder's node_modules: an install run from a
// worktree's own (older) package.json would remove packages other threads installed.
//
//   npm run queue -- npm install <pkg>@<exact version> [more…] [-D]
//   npm run queue -- npx shadcn@latest add <component…>
//   npm run queue -- <any command…>             runs it in the main folder
//   npm run queue -- --here <any command…>      runs it in this folder (a heavy job on your own copy)
//   npm run queue -- --dry-run <command…>       takes the lock, checks, says what it would run, runs nothing
//   npm run queue -- --status                   who holds the lock, and the last lines of the log
//
// Installs: exact versions only (no ^, ~, ranges or tags); add, never bump or remove
// (a second version of a package goes in under an npm alias: name-v2@npm:name@2.0.0);
// on success package.json and package-lock.json are committed in the main folder, by
// name, on the lab's current branch (whatever the main folder has checked out), when
// those two files had no other changes. shadcn adds are
// committed the same way (the files the add created or changed, if they're the usual
// ones: components/ui/, lib/utils.ts, package.json, the lockfile, app/globals.css).
// Removing, bumping or `npm install` with no package is Main's job, not the queue's.

import { spawn, execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"

const require = createRequire(import.meta.url)
const { acquire, changedFiles, status, mainDir, who } = require("./lab-lock.cjs")

const fail = (msg) => {
  console.error(`queue: ${msg}`)
  process.exit(1)
}

let args = process.argv.slice(2)
const take = (flag) => (args.includes(flag) ? ((args = args.filter((a) => a !== flag)), true) : false)

if (take("--status")) {
  const s = status()
  const state = s.lock
    ? `held by ${s.lock.who}, pid ${s.lock.pid}: ${s.lock.job} (since ${s.lock.started})`
    : existsSync(s.lockFile) ? "a lock file is there but unreadable" : "free"
  console.log(`queue: ${state}${s.stale ? `; stale (${s.stale}), the next job takes it over` : ""}`)
  console.log(`lock file: ${s.lockFile}`)
  console.log(`log: ${s.log}`)
  for (const l of s.tail) console.log(`  ${l}`)
  process.exit(0)
}

const dryRun = take("--dry-run")
const here = take("--here")
if (!args.length) fail("name a command, e.g. npm run queue -- npm install three@0.187.0")

const main = mainDir()
const cwd = here ? process.cwd() : main
const gitMain = (...a) => execFileSync("git", ["-C", main, ...a], { encoding: "utf8" }).trim()

// What kind of command is it?
const [c0, c1, c2] = args
const npmInstall = c0 === "npm" && ["install", "i", "add"].includes(c1)
const shadcnAdd = c0 === "npx" && /^shadcn(@[^\s]+)?$/.test(c1 ?? "") && c2 === "add"
const otherPackageChange =
  (c0 === "npm" && ["uninstall", "remove", "rm", "un", "update", "up", "upgrade", "ci", "dedupe", "prune"].includes(c1)) ||
  ["pnpm", "yarn", "bun"].includes(c0)
if (otherPackageChange) fail(`\`${args.join(" ")}\` changes or removes packages: that's Main's job. The queue only adds (npm install <pkg>@<exact>, npx shadcn add).`)

let command = args
let commitFiles = null // the files to commit in the main folder afterwards, or a function to find them

if (npmInstall) {
  const flags = args.slice(2).filter((a) => a.startsWith("-"))
  const specs = args.slice(2).filter((a) => !a.startsWith("-"))
  const badFlag = flags.find((f) => !["-D", "--save-dev", "-E", "--save-exact"].includes(f))
  if (badFlag) fail(`${badFlag} isn't allowed through the queue (only -D for a dev dependency).`)
  if (!specs.length) fail("`npm install` with no package isn't an add: name each package with its exact version, e.g. npm install three@0.187.0")
  const pkg = JSON.parse(readFileSync(path.join(main, "package.json"), "utf8"))
  const have = { ...pkg.dependencies, ...pkg.devDependencies }
  const add = []
  for (const spec of specs) {
    // name@1.2.3, @scope/name@1.2.3, or an alias: name-v2@npm:name@1.2.3
    const m = spec.match(/^((?:@[^/@\s]+\/)?[^@\s]+)@(?:npm:((?:@[^/@\s]+\/)?[^@\s]+)@)?(.+)$/)
    if (!m) fail(`${spec}: give an exact version, e.g. ${spec}@1.2.3 (look it up with npm view ${spec} version)`)
    const [, name, , version] = m
    if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(version)) fail(`${spec}: "${version}" isn't an exact version (no ^, ~, ranges or tags like latest); pin it, e.g. ${name}@1.2.3`)
    if (name in have) {
      const current = String(have[name]).replace(/^npm:(?:@[^/@]+\/)?[^@]+@/, "")
      if (current === version) {
        console.log(`queue: ${name}@${version} is already in package.json; nothing to add`)
        continue
      }
      fail(`${name} is already in package.json at ${have[name]}. The queue adds, it never bumps: for a second version use an alias, e.g. ${name}-v2@npm:${name}@${version}`)
    }
    add.push(spec)
  }
  if (!add.length) process.exit(0)
  const dev = flags.some((f) => f === "-D" || f === "--save-dev")
  command = ["npm", "install", "--save-exact", ...(dev ? ["--save-dev"] : []), ...add]
  commitFiles = ["package.json", "package-lock.json"]
} else if (shadcnAdd) {
  const bad = args.slice(3).find((a) => ["-o", "--overwrite"].includes(a))
  if (bad) fail(`${bad} would change a shared component every page uses: that's Main's job. Add new components only.`)
  command = args.includes("-y") || args.includes("--yes") ? args : [...args, "--yes"]
  commitFiles = (before, after) => {
    const changed = [...after].filter(([f, s]) => before.get(f) !== s).map(([f]) => f)
    const usual = (f) => /^components\/ui\/[^/]+$/.test(f) || ["lib/utils.ts", "package.json", "package-lock.json", "app/globals.css", "components.json"].includes(f)
    return { files: changed.filter(usual), other: changed.filter((f) => !usual(f)) }
  }
}

const quote = (a) => (/^[\w@%+=:,./\\-]+$/.test(a) ? a : `"${a.replace(/"/g, '\\"')}"`)
const line = command.map(quote).join(" ")
const job = `${dryRun ? "(dry run) " : ""}${here ? "" : "[main folder] "}${line}`

// The files git sees as changed in the main folder, path -> status.
const porcelain = () => changedFiles(main)

const release = await acquire({ job })
let exit = 1
try {
  const before = commitFiles ? porcelain() : null
  if (dryRun) {
    console.log(`queue (dry run): would run in ${cwd}:\n  ${line}`)
    if (Array.isArray(commitFiles)) console.log(`  then commit ${commitFiles.join(" and ")} in the main folder (${gitMain("rev-parse", "--abbrev-ref", "HEAD")})`)
    if (typeof commitFiles === "function") console.log("  then commit the files it created or changed in the main folder")
    exit = 0
  } else {
    console.log(`queue: running in ${cwd}:\n  ${line}`)
    exit = await new Promise((resolve) => {
      const [file, fileArgs, shell] = direct(command)
      const child = shell ? spawn(line, { cwd, shell: true, stdio: "inherit" }) : spawn(file, fileArgs, { cwd, stdio: "inherit" })
      release.setChild(child.pid) // the lock stays live while it runs, even if the queue is killed
      child.on("error", (e) => {
        console.error(`queue: couldn't start it: ${e.message}`)
        resolve(1)
      })
      child.on("exit", (code, signal) => resolve(code ?? (signal ? 1 : 0)))
    })
    release.setChild(null)
    if (exit === 0 && commitFiles) {
      try {
        commit(before)
      } catch (e) {
        const msg = String(e.stderr || e.message || e).trim().split("\n")[0]
        console.log(`queue: installed, but the commit in the main folder failed (${msg}). Tell Main: package.json, package-lock.json and any new components/ui files need committing.`)
      }
    }
  }
} finally {
  release({ exit })
}
if (exit !== 0) console.error(`queue: the command failed (exit ${exit}); the lock is released`)
process.exit(exit)

// npm, npx and node run as the queue's own child, not through a shell. On Windows a
// child dies with the queue (Node puts it in a job), but a shell's command doesn't: so
// with a shell, killing the queue would leave npm running with the lock freed. Other
// commands go through a shell, and a command they start can outlive a killed queue.
function direct(cmd) {
  const [first, ...rest] = cmd
  const cli = (name) => process.env.LAB_NPM_CLI_DIR ? path.join(process.env.LAB_NPM_CLI_DIR, `${name}-cli.js`) : path.join(path.dirname(process.execPath), "node_modules", "npm", "bin", `${name}-cli.js`)
  if ((first === "npm" || first === "npx") && existsSync(cli(first))) return [process.execPath, [cli(first), ...rest], false]
  if (first === "node") return [process.execPath, rest, false]
  return [null, null, true]
}

function commit(before) {
  const branch = gitMain("rev-parse", "--abbrev-ref", "HEAD")
  const after = porcelain()
  let files
  let other = []
  if (typeof commitFiles === "function") ({ files, other } = commitFiles(before, after))
  else files = commitFiles.filter((f) => after.has(f))
  const dirtyBefore = files.filter((f) => before.has(f))
  const what = npmInstall ? `add ${command.filter((a) => !a.startsWith("-")).slice(2).join(", ")}` : `shadcn add ${args.slice(3).filter((a) => !a.startsWith("-")).join(", ")}`
  if (other.length) console.log(`queue: also changed, left for Main to look at: ${other.join(", ")}`)
  if (!files.length) return console.log("queue: nothing to commit")
  // Commit on the lab's current branch: whichever branch the main folder has checked out.
  if (branch === "HEAD" || dirtyBefore.length) {
    console.log(`queue: installed, but not committed (${branch === "HEAD" ? "the main folder isn't on a branch" : `${dirtyBefore.join(", ")} already had changes`}). Tell Main: ${files.join(", ")}`)
    return
  }
  const msg = `deps: ${what}\n\nThrough the install queue, for ${who()}.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
  gitMain("add", "--", ...files)
  gitMain("commit", "-q", "-m", msg, "--", ...files)
  console.log(`queue: committed on ${branch} (the lab's current branch) in the main folder: ${gitMain("log", "--oneline", "-1")}`)
  console.log(`queue: bring it into your copy before you export (git rebase ${branch}), so your package.json lists it`)
}
