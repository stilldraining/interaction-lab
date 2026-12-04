// Serves the MAIN folder's showcase/ on localhost so an exported page can be checked
// before or after it's published:
//   http://localhost:3021/rounds/<piece>/round-<N>/  the exact page a round published
//   http://localhost:3021/<piece>/                   the latest export or preview
//                                                    (falls back to showcase/export/<piece>/)
// The main folder is found through git (as scripts/lab-lock.cjs does), so this works
// when run from a worktree too: the gitignored rounds/ folder only exists in the main folder.
import { execFileSync } from "node:child_process"
import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import path from "node:path"
import { fileURLToPath } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))

function mainDir() {
  try {
    const common = execFileSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
      cwd: here,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim()
    if (common) return path.dirname(path.resolve(common))
  } catch {}
  return path.resolve(here, "..")
}

const dir = path.join(mainDir(), "showcase")
const exportDir = path.join(dir, "export")
const port = Number(process.env.PORT ?? 3021)
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" }

// Resolves a URL path inside root, or null if it escapes root or doesn't exist.
function resolveIn(root, urlPath) {
  let file = path.join(root, urlPath)
  if (file !== root && !file.startsWith(root + path.sep)) return null
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html")
  return existsSync(file) ? file : null
}

createServer((req, res) => {
  let urlPath
  try {
    urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname)
  } catch {
    return res.writeHead(400).end()
  }
  if (urlPath.includes("\0")) return res.writeHead(400).end()
  const escapes = (root) => {
    const f = path.join(root, urlPath)
    return f !== root && !f.startsWith(root + path.sep)
  }
  if (escapes(dir)) return res.writeHead(403).end()
  const file = resolveIn(dir, urlPath) ?? resolveIn(exportDir, urlPath)
  if (!file) return res.writeHead(404).end("not found")
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" })
  createReadStream(file).pipe(res)
}).listen(port, () => console.log(`export preview (${dir}): http://localhost:${port}/`))
