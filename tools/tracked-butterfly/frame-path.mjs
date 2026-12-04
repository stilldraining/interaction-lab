// Frame n's file in a folder: captures are f001.png …, frames:ref writes f0001.png ….
import { existsSync } from "node:fs"
import path from "node:path"

export const framePath = (dir, n) => {
  const three = path.join(dir, `f${String(n).padStart(3, "0")}.png`)
  return existsSync(three) ? three : path.join(dir, `f${String(n).padStart(4, "0")}.png`)
}
