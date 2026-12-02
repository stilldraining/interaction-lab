import { withMotionStudio } from "motion-studio/next"
import type { NextConfig } from "next"

// Each thread runs its own dev server from this one folder, on its own port
// (docs/briefs/README.md). Next allows one `next dev` per build folder, so every
// port but 3000 builds into its own: .next-3010, .next-3020 and so on.
const portArg = process.argv.findIndex((a) => a === "-p" || a === "--port")
const port = process.env.PORT ?? (portArg >= 0 ? process.argv[portArg + 1] : undefined)

const nextConfig: NextConfig = {
  ...(port && port !== "3000" ? { distDir: `.next-${port}` } : {}),
}

export default withMotionStudio(nextConfig as Parameters<typeof withMotionStudio>[0])
