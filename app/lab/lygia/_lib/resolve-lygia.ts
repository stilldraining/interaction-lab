import { readFile } from "node:fs/promises"
import path from "node:path"

// lygia ships plain .glsl files that #include each other by relative path.
// Its npm "exports" only cover the WESL bundles, so for GLSL we read the
// installed files on the server and inline every #include once, in order.
// Nothing from lygia is copied into our repo; the page gets the resolved
// source as a prop. lygia's own licence header stays in each inlined file.
const ROOT = path.join(process.cwd(), "node_modules", "lygia")

export type ResolvedShader = { code: string; files: string[] }

export async function resolveLygia(source: string): Promise<ResolvedShader> {
  const seen = new Set<string>()
  const files: string[] = []

  async function expand(code: string, dir: string): Promise<string> {
    const out: string[] = []
    for (const line of code.split(/\r?\n/)) {
      const m = line.match(/^\s*#include\s+"([^"]+)"/)
      if (!m) {
        out.push(line)
        continue
      }
      const spec = m[1]
      const file = spec.startsWith("lygia/") ? path.join(ROOT, spec.slice("lygia/".length)) : path.resolve(dir, spec)
      if (!file.startsWith(ROOT)) throw new Error(`#include outside lygia: ${spec}`)
      if (seen.has(file)) continue
      seen.add(file)
      files.push(path.relative(ROOT, file).replaceAll("\\", "/"))
      out.push(await expand(await readFile(file, "utf8"), path.dirname(file)))
    }
    return out.join("\n")
  }

  return { code: await expand(source, ROOT), files }
}
