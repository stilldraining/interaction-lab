// The queue, in the order the reference shows it. Text is copied exactly from the
// clip; only the model names are stand-ins of the same length (Haiku → Ember,
// Opus → Nova, Sonnet → Cirrus). `code` spans are written in backticks.

export type Tone = "red" | "violet" | "cyan" | "amber" | "green" | "indigo"

export type TaskCard = { tone: Tone; model: string; title: string; body: string }

// Badge colours per status, sampled from the frames where each card is in front
// (fill, border, dot). Indigo's border and violet's are read at a slight blur.
export const tones: Record<Tone, { fill: string; line: string; dot: string }> = {
  red: { fill: "#2d1c1f", line: "#401c24", dot: "#e0495e" },
  violet: { fill: "#262131", line: "#322c40", dot: "#9976f0" },
  cyan: { fill: "#202a2e", line: "#21373d", dot: "#5ec9e2" },
  amber: { fill: "#2c281e", line: "#3d3725", dot: "#e0bc54" },
  green: { fill: "#1f2b22", line: "#203925", dot: "#5ed474" },
  indigo: { fill: "#1e2030", line: "#292643", dot: "#616add" },
}

const ember = "Ember 5.5"
const nova = "Nova 5.5"
const cirrus = "Cirrus 5.5"

export const cards: TaskCard[] = [
  { tone: "red", model: ember, title: "Fix a failing test", body: "`checkout.spec.ts` breaks on a rounding error. Paste the trace and get a one-line patch." },
  { tone: "violet", model: nova, title: "Review a pull request", body: "`#482` touches auth and billing. A short summary first, then the risky lines to check." },
  { tone: "cyan", model: cirrus, title: "Update dependencies", body: "12 packages have patch releases. Bump them, run `pnpm test` and flag anything that breaks." },
  { tone: "amber", model: ember, title: "Write a migration", body: "Add a nullable `archived_at` column to `projects`, backfill it in batches and keep it reversible." },
  { tone: "green", model: nova, title: "Profile a slow query", body: "The dashboard takes 4s to load. Find the query behind it and suggest the right index." },
  { tone: "indigo", model: cirrus, title: "Add rate limiting", body: "Cap the public API at 60 requests a minute per key, with `X-RateLimit` headers that show what is left." },
  { tone: "red", model: ember, title: "Clean up feature flags", body: "Nine flags have been on for every user since March. Remove them and the dead branches." },
  { tone: "violet", model: nova, title: "Document the webhooks", body: "Write a page for each event with its payload, retries and how to verify the signature." },
  { tone: "cyan", model: cirrus, title: "Fix a memory leak", body: "The `queue-worker` grows 40 MB an hour. Find what holds on to job results and release it." },
  { tone: "amber", model: ember, title: "Add dark mode tokens", body: "Map every surface and text colour to a semantic token so the theme switch is one line." },
  { tone: "green", model: nova, title: "Split a large file", body: "`utils.ts` has grown to 1,900 lines. Break it into modules without changing behaviour." },
  { tone: "indigo", model: cirrus, title: "Add an audit log", body: "Record who changed a billing setting, when, and the before and after values." },
  { tone: "red", model: ember, title: "Retry failed emails", body: "Queue sends that hit `ETIMEDOUT` and retry them with backoff, then alert after the third miss." },
  { tone: "violet", model: nova, title: "Tighten types", body: "Replace the `any` types in the payments client with real interfaces from the API schema." },
  { tone: "cyan", model: cirrus, title: "Speed up CI", body: "The pipeline takes 18 minutes. Cache dependencies and run the test shards in parallel." },
]
