import { Box, Check, Cog, HardDriveDownload, Layers, Rocket, type LucideIcon } from "lucide-react"

// stoicdesignn's deployment deck, measured from the clip (3272 × 2160, 60 fps) at
// a third of its size, so the front card is ~565 × 130 CSS px. Tune here.

export type Stage = { id: string; label: string; icon: LucideIcon; seconds: number; colour: string; logs: string[] }

// Durations as the clip's chips report them; colours are each stage's brightest
// LED cells, sampled. Log lines copied exactly.
export const stages: Stage[] = [
  {
    id: "init", label: "Initializing", icon: Cog, seconds: 2.4, colour: "#4b9ab9",
    logs: ["Running build in Washington, D.C. (iad1)", "Retrieving list of deployment files…"],
  },
  {
    id: "clone", label: "Cloning", icon: HardDriveDownload, seconds: 1.9, colour: "#a491d4",
    logs: ["Cloning github.com/acme/storefront (Branch: main, Commit: 3f2c81e)", "Cloning completed: 412ms"],
  },
  {
    id: "install", label: "Installing", icon: Box, seconds: 3.8, colour: "#b65a8c",
    logs: ['Running "bun install"', "Resolving 1,284 packages…", "Linked 1,284 packages in 2.1s"],
  },
  {
    id: "build", label: "Building", icon: Layers, seconds: 4.6, colour: "#b99a40",
    logs: ['Running "next build"', "Creating an optimized production build…", "Compiled successfully", "Collecting page data…"],
  },
  {
    id: "deploy", label: "Deploying", icon: Rocket, seconds: 2.7, colour: "#74c3a0",
    logs: ["Uploading build outputs…", "Deploying to 18 regions…"],
  },
]
export const doneIcon = Check
export const failColour = "#eb5271" // sampled
export const failAt = { stage: 3, after: 2.8 } // "Building failed after 2.8s"

// The clock the log lines read: the clip's first run starts at 11:34:27.231.
export const clockStart = (11 * 3600 + 34 * 60 + 27.231) * 1000

// Geometry, CSS px.
export const deck = {
  width: 565,
  front: 130, // front card height, running or done
  row: 30, // a finished stage's row
  rowInset: 10, // each row up is this much narrower per side
  rows: 3, // at most this many rows show
  peek: [10, 20], // cards behind the front, how far each shows below it
  peekInset: 12,
  radius: 12,
}
export const bar = { top: 34, inset: 14, height: 55, pitch: 2.93, cell: 2.05, pad: 5 }

// Motion.
export const fold = { type: "spring", visualDuration: 0.2, bounce: 0 } as const
export const wash = 0.45 // s the stage colour glows on a new row
export const logSwap = 0.2
export const chipStagger = 0.05
