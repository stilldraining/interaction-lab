// Demo data and helpers for the create-group flow.

// Pastels shared by avatars and the colour swatches (sampled from the reference).
export const groupPalette = [
  "#e1d2bc",
  "#caddc9",
  "#d6caea",
  "#c7d9e8",
  "#eac8c6",
  "#e8ddb1",
] as const

export type Person = {
  id: string
  name: string
  role: string
  color: number // index into groupPalette
}

export const people: Person[] = [
  { id: "ac", name: "Ava Chen", role: "Design", color: 0 },
  { id: "mr", name: "Marco Rossi", role: "Engineering", color: 1 },
  { id: "lp", name: "Lena Park", role: "Product", color: 2 },
  { id: "so", name: "Sam Okafor", role: "Marketing", color: 5 },
  { id: "nh", name: "Noor Haddad", role: "Sales", color: 3 },
]

export const personById = (id: string) => people.find((p) => p.id === id)!

// "Ava Chen" → AC. For a group name: first letters of the first two words, or the
// first two letters of a single word ("new" → NE, "new g" → NG).
export function initials(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return ""
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

// The swatch the reference starts on (pink).
export const defaultColor = 4
