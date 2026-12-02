---
name: Devsloka UI
url: "https://ui.devsloka.in"
repo: "https://github.com/devsloka/ui-devsloka"
licence: MIT
cost: free; Pro announced as coming soon ($149 launch price, $199 regular, one-time)
layers: [motion, material]
install: null
status: candidate
verdict: watch
good_for: [Showpiece widget cards on Motion, Scroll-driven laptop and stepper demos, CSS-only particle and blob backgrounds]
tried_on: null
example: null
---

# Devsloka UI

## What it is

Made by devsloka (as credited). Animated React components, blocks, backgrounds and hooks on Tailwind and Motion. Repo has 6 stars, last pushed 2026-11-05.

## How to recognise it

- **On screen:** Polished marketing-site widgets: a card that prints a receipt line by line, a music card with a spinning vinyl that morphs to a cover, a dock-style magnifying gallery, plush SVG mascots with eyes that track the cursor, soft drifting blob and particle backgrounds.
- **Gives it away:** Registry item descriptions are often generic one-liners ("A Morphing Nav component for displaying..."), and roughly a third of the 103 items are hooks and landing or auth blocks (sign-in, not-found, changelog, blog) rather than interactions. Look for the mascot and receipt cards for the distinctive pieces.
- **From its own demos** (read from its pages, not seen running): https://ui.devsloka.in

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 103 registry items: about 40 ui components, about 45 blocks (heroes, footers, pricing, auth, OTP) and 16 hooks (use-debounce, use-clipboard and similar).
- Standouts: `receipt-printer`, `now-playing-card`, `fuzzy-mascot`, `dock-gallery`, `laptop-closes-on-scroll`, `arc-scroll-steps`, `morphing-modal`, `morphing-card`, `3d-background` (three.js globe), `particles-background` (CSS only), `blob-background`.
- Dependencies: mostly `motion`; `3d-background` pulls `three` with `@react-three/fiber` and `drei`; carousels use `embla-carousel`.
- Free and MIT. A Pro tier is only announced (page says Coming soon, $149 launch price against $199 regular, one-time).
- Thin on descriptions and low on stars; no shader or physics pieces.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@devsloka`).

## When to reach for it

When you want a quick one-off widget (receipt printer, mascot, vinyl card) to remix. Try `receipt-printer` first.
