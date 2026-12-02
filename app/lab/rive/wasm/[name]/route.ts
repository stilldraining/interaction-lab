import { readFile } from "node:fs/promises"
import path from "node:path"
import type { NextRequest } from "next/server"

// Rive's runtime fetches its wasm from the unpkg CDN unless told otherwise
// (and falls back to jsdelivr). We serve the copy npm installed instead, so
// nothing loads from a CDN and the wasm always matches the JS.
const FILES = new Set(["rive.wasm", "rive_fallback.wasm"])

export async function GET(_req: NextRequest, ctx: RouteContext<"/lab/rive/wasm/[name]">) {
  const { name } = await ctx.params
  if (!FILES.has(name)) return new Response("Not found", { status: 404 })
  const file = path.join(process.cwd(), "node_modules", "@rive-app", "canvas", name)
  const bytes = await readFile(file)
  return new Response(bytes, {
    headers: { "content-type": "application/wasm", "cache-control": "public, max-age=31536000, immutable" },
  })
}
