// Serves showcase/export/ on localhost so an exported page can be checked
// before it's published: http://localhost:3021/<piece>/
import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import path from "node:path"
import { fileURLToPath } from "node:url"

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "showcase", "export")
const port = Number(process.env.PORT ?? 3021)
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" }

createServer((req, res) => {
  let file = path.join(dir, decodeURIComponent(new URL(req.url, "http://x").pathname))
  if (!file.startsWith(dir)) return res.writeHead(403).end()
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html")
  if (!existsSync(file)) return res.writeHead(404).end("not found")
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" })
  createReadStream(file).pipe(res)
}).listen(port, () => console.log(`export preview: http://localhost:${port}/`))
