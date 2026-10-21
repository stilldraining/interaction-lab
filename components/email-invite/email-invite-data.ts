// Members and their pastels (Tailwind classes; values in globals.css).
export const inviteTones = [
  "bg-invite-tone-1",
  "bg-invite-tone-2",
  "bg-invite-tone-3",
  "bg-invite-tone-4",
  "bg-invite-tone-5",
]

export type Member = {
  id: string
  initial: string
  tone: number
  // Just invited: blue until it settles.
  fresh?: boolean
}

export const startingMembers: Member[] = [
  { id: "a", initial: "A", tone: 0 },
  { id: "m", initial: "M", tone: 1 },
  { id: "l", initial: "L", tone: 2 },
]

// Good enough to enable Send: something@something.tld
export const isEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
