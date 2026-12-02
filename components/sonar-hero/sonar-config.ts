// "Sonar": a remix of dakshpixelup's ASCII threat-map hero. The structure is the
// clip's (a monospace field of drifting noise bands with contours as dots on the
// grid, events that send glyph rings out from a point and drop a tag, a still
// headline panel under the live field, a hairline frame). The feel is new:
// bioluminescent deep-sea sonar under dark glass. Sizes are CSS px on a 540 × 675
// poster (the clip's 1080 × 1350 at half scale), scaled to fit the screen.

export const poster = { width: 540, height: 675 }
// The live field fills the top 59%; the glass panel sits over the rest.
export const fieldHeight = 400
// The glyph grid: the clip's ~8.5 px monospace pitch.
export const cell = 8.5

// Canvas colours (the DOM's are --sonar-* in globals.css).
export const ink = {
  abyss: "#02090d",
  current: "#0b4250", // inside a band: a slow teal current
  currentDeep: "#072f39",
  plus: "rgba(120, 220, 214, 0.32)", // the faint + grid inside currents
  cross: "rgba(80, 150, 160, 0.16)", // sparse × outside
  edge: "rgba(205, 245, 235, 0.62)", // punctuation along the contours
  code: "rgba(150, 220, 215, 0.38)",
  // Contour beads: plankton glow, shifting along each line.
  beads: ["#2fd2d6", "#7ff2cf", "#d8fff1", "#a9a4ff", "#5fb8ff"],
}

// The bands: large noise shapes stretched along the diagonal, drifting (px/s) and
// slowly morphing. Above `level` is a current; its edge is the bead line.
export const bands = { seed: 41, scale: 1 / 230, drift: [16, -7] as [number, number], morph: 0.05, level: 0.02 }

// Events: a ping grows from a point, carrying a thin-film sheen (the same family as
// the task-toast stack's ring), and drops a glass tag. Every ~2.5 s, as in the clip.
export const ping = {
  every: 2.5,
  first: 0.9,
  life: 1.6, // s
  reach: 260, // px radius by the end
  thickness: 15, // px, about two cells
  disc: 0.12, // s as a filled disc before it opens into a ring
  tagHold: 1.2,
  tagFade: 0.3,
}
export const ringGlyphs = "[]{}%$&@#?<>/;=!"
export const edgeGlyphs = "$&@#%?;:=<>/[]{}01"

export const copy = {
  brand: "Nexil", // stand-in for the clip's wordmark
  status: ["SONAR AGENT", "ALL AGENTS LISTENING"],
  eyebrow: "// SONAR · ATTACK SURFACE",
  headline: ["Every exposure,", "heard first."],
  body: "Nexil pings every system you expose to the internet, every day, and surfaces whatever answers before anyone else hears it.",
  footer: ["PING", "LISTEN", "FIX"],
  tags: ["ECHO  api-7", "EXPOSURE HEARD", "AGENT DOCKED", "FIX READY", "1,284 ASSETS"],
  code: [
    "def listen(surface):",
    "  for host in surface:",
    "    if host.echo > 0.8:",
    "      tag(host)",
    "  return HEARD",
  ],
}

// Hairline frame: rules at the clip's positions, with + marks where they cross.
export const rules = { x: [31, 371, 509], y: [fieldHeight, 630] }
