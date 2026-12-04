/* eslint-disable @typescript-eslint/no-require-imports -- a CommonJS module, shared by .mjs and .cjs scripts */
// The lab's one lock: installs, shadcn adds and heavy jobs (exports, the WebGL probe)
// run one at a time across the main folder and every worktree, because they all share
// the main folder's node_modules and one machine (two Chromium jobs at once froze it).
//
// The lock is a file in the MAIN folder, found through git, so every worktree uses the
// same one: <main>/.lab-queue/lock.json, with a log of who ran what in
// <main>/.lab-queue/log.txt. Set LAB_MAIN_DIR to point somewhere else (tests only).
//
//   const { acquire } = require("./lab-lock.cjs")
//   const release = await acquire({ job: "export particle-toggle" })
//   ... the job ...
//   release({ exit: 0 })
//
// A child process started by a job that holds the lock inherits LAB_LOCK_TOKEN, and its
// own acquire() sees the lock is already its parent's and doesn't wait (the export runs
// the probe this way). The lock is released when the job ends, fails, throws, or is
// stopped with Ctrl+C, unless the command it started (release.setChild(pid)) is still
// running: then the lock stays until that ends too. On this machine a lock is stale
// only when both its process and its command are gone (crashed, killed), and is then
// taken over automatically; a lock from another machine goes stale after 10 minutes
// without its heartbeat.

const { execFileSync } = require("node:child_process")
const crypto = require("node:crypto")
const fs = require("node:fs")
const os = require("node:os")
const path = require("node:path")

const HEARTBEAT_MS = 30_000
const STALE_MS = 10 * 60_000
const POLL_MS = 2_000
const SAY_EVERY_MS = 30_000

function git(args, cwd) {
  try {
    return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()
  } catch {
    return ""
  }
}

// The main folder: the one that holds the shared .git (worktrees point at it).
function mainDir(from = process.cwd()) {
  if (process.env.LAB_MAIN_DIR) return path.resolve(process.env.LAB_MAIN_DIR)
  const common = git(["rev-parse", "--path-format=absolute", "--git-common-dir"], from)
  if (!common) throw new Error(`lab-lock: ${from} isn't inside the project's git repository`)
  return path.dirname(path.resolve(common))
}

// Who is asking: the folder (main, or the worktree's name) and its branch.
function who(from = process.cwd()) {
  const top = git(["rev-parse", "--show-toplevel"], from) || from
  const main = mainDir(from)
  const rel = path.relative(main, path.resolve(top))
  const where = rel === "" ? "main" : rel.split(path.sep).pop()
  const branch = git(["rev-parse", "--abbrev-ref", "HEAD"], from)
  if (!branch) return where
  return branch.includes(where) ? branch : `${where} (${branch})`
}

function paths(from) {
  const dir = path.join(mainDir(from), ".lab-queue")
  return { dir, lock: path.join(dir, "lock.json"), log: path.join(dir, "log.txt") }
}

function log(event, detail, from) {
  const p = paths(from)
  fs.mkdirSync(p.dir, { recursive: true })
  const line = [new Date().toISOString(), event, who(from), `pid ${process.pid}`, detail].join("\t")
  fs.appendFileSync(p.log, line + "\n")
}

function alive(pid) {
  try {
    process.kill(pid, 0)
    return true
  } catch (e) {
    return e.code === "EPERM"
  }
}

function read(file) {
  try {
    const text = fs.readFileSync(file, "utf8")
    return { ...JSON.parse(text), mtime: fs.statSync(file).mtimeMs }
  } catch {
    return null
  }
}

// Why a lock is stale, or null if it's live.
function staleReason(lock, file) {
  if (!lock) {
    // Unreadable: a holder that's mid-write, or a broken file. Give it a few seconds.
    try {
      return Date.now() - fs.statSync(file).mtimeMs > 10_000 ? "the lock file is unreadable" : null
    } catch {
      return null
    }
  }
  // On this machine, a lock is live while its job or the command it started is alive,
  // however long that takes. Only a lock from another (or an unknown) machine can go
  // stale by age.
  if (lock.host === os.hostname()) {
    if (alive(lock.pid)) return null
    if (lock.childPid && alive(lock.childPid)) return null
    return `its process (pid ${lock.pid}${lock.childPid ? `, and its command's pid ${lock.childPid}` : ""}) is gone`
  }
  if (Date.now() - lock.mtime > STALE_MS) return `it's from ${lock.host ?? "an unknown machine"} and hasn't been updated for ${Math.round((Date.now() - lock.mtime) / 60_000)} min`
  return null
}

// Move a stale lock aside, only if it's still the one we judged stale.
function takeOver(file, lock, reason, from) {
  const aside = `${file}.stale-${process.pid}-${Date.now()}`
  try {
    fs.renameSync(file, aside)
  } catch {
    return
  }
  const moved = read(aside)
  if (lock && moved && moved.token !== lock.token) {
    // Someone else took it in between: put theirs back.
    try {
      fs.linkSync(aside, file)
    } catch {
      /* they'll notice their lock is gone on release; nothing else to do */
    }
  } else {
    log("stale-taken-over", `${reason}; was: ${lock ? `${lock.who}, pid ${lock.pid}: ${lock.job}` : "unreadable"}`, from)
  }
  fs.rmSync(aside, { force: true })
}

const minutes = (ms) => (ms < 60_000 ? `${Math.round(ms / 1000)} s` : `${Math.round(ms / 60_000)} min`)

/**
 * Wait for the lock, then hold it until release() (or the process ends).
 * @param {{ job: string, from?: string, quiet?: boolean }} opts
 * @returns {Promise<(result?: { exit?: number }) => void>}
 */
async function acquire({ job, from = process.cwd(), quiet = false }) {
  const p = paths(from)
  fs.mkdirSync(p.dir, { recursive: true })

  // Held by the job that started us: share it.
  const inherited = process.env.LAB_LOCK_TOKEN
  if (inherited) {
    const lock = read(p.lock)
    if (lock && lock.token === inherited) return Object.assign(() => {}, { setChild: () => {} })
  }

  const token = crypto.randomUUID()
  const mine = { token, pid: process.pid, host: os.hostname(), who: who(from), job, started: new Date().toISOString() }
  const t0 = Date.now()
  let said = 0
  for (;;) {
    try {
      fs.writeFileSync(p.lock, JSON.stringify(mine, null, 2), { flag: "wx" })
      break
    } catch (e) {
      if (e.code !== "EEXIST") throw e
    }
    const lock = read(p.lock)
    const stale = staleReason(lock, p.lock)
    if (stale) {
      if (!quiet) console.log(`queue: taking over a stale lock (${stale})`)
      takeOver(p.lock, lock, stale, from)
      continue
    }
    if (!quiet && (said === 0 || Date.now() - said >= SAY_EVERY_MS)) {
      if (said === 0) log("wait", `${job} (behind ${lock?.who ?? "?"}: ${lock?.job ?? "?"})`, from)
      const held = lock ? Date.now() - Date.parse(lock.started) : 0
      console.log(`queue: waiting for ${lock?.who ?? "another job"}: ${lock?.job ?? "?"} (pid ${lock?.pid ?? "?"}, running ${minutes(held)}; waited ${minutes(Date.now() - t0)})`)
      said = Date.now()
    }
    await new Promise((r) => setTimeout(r, POLL_MS))
  }

  process.env.LAB_LOCK_TOKEN = token // children share it
  log("start", job, from)
  const waited = Date.now() - t0
  if (!quiet && waited > POLL_MS) console.log(`queue: got the lock after ${minutes(waited)}`)
  const t1 = Date.now()

  // Keep it fresh, so a live holder is never mistaken for a stale one.
  const beat = setInterval(() => {
    try {
      const now = new Date()
      fs.utimesSync(p.lock, now, now)
    } catch {
      /* gone: release will notice */
    }
  }, HEARTBEAT_MS)
  beat.unref()

  let released = false
  let childPid = null
  const release = (result = {}) => {
    if (released) return
    released = true
    clearInterval(beat)
    const lock = read(p.lock)
    const how = result.exit === undefined ? "done" : `exit ${result.exit}`
    // Ending early (an error, Ctrl+C) while the command it started is still running:
    // keep the lock for that command. It goes stale, and is taken over, when it ends.
    if (result.early && childPid && alive(childPid)) {
      log("end-kept", `${job} (${how}; the lock stays with its command, pid ${childPid}, until that ends)`, from)
      return
    }
    if (lock && lock.token === token) fs.rmSync(p.lock, { force: true })
    if (process.env.LAB_LOCK_TOKEN === token) delete process.env.LAB_LOCK_TOKEN
    log("end", `${job} (${how}, ran ${minutes(Date.now() - t1)})`, from)
  }
  // The command the job starts (npm, the probe): the lock stays live while it runs,
  // even if the job itself is killed.
  release.setChild = (pid) => {
    childPid = pid ?? null
    const lock = read(p.lock)
    if (!lock || lock.token !== token) return
    const { mtime: _mtime, ...rest } = lock // eslint-disable-line @typescript-eslint/no-unused-vars
    const next = { ...rest, childPid }
    if (!childPid) delete next.childPid
    fs.writeFileSync(p.lock, JSON.stringify(next, null, 2))
  }
  // However the process ends, the lock goes with it (or with its still-running command).
  process.on("exit", (code) => release({ exit: code, early: true }))
  for (const sig of ["SIGINT", "SIGTERM", "SIGBREAK", "SIGHUP"]) {
    try {
      process.once(sig, () => {
        release({ exit: sig, early: true })
        process.exit(130)
      })
    } catch {
      /* a signal this platform doesn't have */
    }
  }
  return release
}

// The lock as it stands, for --status.
function status(from = process.cwd()) {
  const p = paths(from)
  const lock = read(p.lock)
  const stale = lock || fs.existsSync(p.lock) ? staleReason(lock, p.lock) : null
  let tail = []
  try {
    tail = fs.readFileSync(p.log, "utf8").trimEnd().split("\n").slice(-15)
  } catch {
    /* no log yet */
  }
  return { dir: p.dir, lockFile: p.lock, log: p.log, lock, stale, tail }
}

// The files git sees as changed in a folder: path -> its two-letter status. Read with
// -z, so no path is ever trimmed or quoted (a leading space is part of the status).
function changedFiles(dir) {
  const out = execFileSync("git", ["-C", dir, "status", "--porcelain=v1", "-z", "--untracked-files=all"], { encoding: "utf8" })
  const parts = out.split("\0")
  const files = new Map()
  for (let i = 0; i < parts.length; i++) {
    const entry = parts[i]
    if (entry.length < 4) continue
    const xy = entry.slice(0, 2)
    files.set(entry.slice(3), xy)
    if (xy[0] === "R" || xy[0] === "C") i++ // a rename or copy is followed by its old path
  }
  return files
}

module.exports = { acquire, status, mainDir, who, log, paths, changedFiles }
