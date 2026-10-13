// The vibes. `token` names the colour its pixels take: --vibe-<token> in globals.css.
export const vibes = [
  { id: "aurora", label: "Aurora Veil", token: "aurora" },
  { id: "ember", label: "Ember Rite", token: "ember" },
  { id: "obsidian", label: "Obsidian Omen", token: "obsidian" },
  { id: "tide", label: "Tidecaller", token: "tide" },
  { id: "verdant", label: "Verdant Sigil", token: "verdant" },
] as const

export type Vibe = (typeof vibes)[number]["id"]

export const vibeById = (id: Vibe) => vibes.find((vibe) => vibe.id === id)!
