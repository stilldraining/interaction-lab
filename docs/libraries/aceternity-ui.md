---
name: Aceternity UI
use_it_for: Effect showpieces to borrow looks from; Card Stack and Multi Step Loader are timer demos, not parts
category: [Kits and sections, "Fluid, cursor and distortion"]
tags: []
tried: yes
made_with: []
link: "https://ui.aceternity.com"
price: "100+ components free; Pro one-off from $169 (1 year of updates) or $199 lifetime; Team $1,590"
---

# Aceternity UI

## What it is

A React, Next.js, Tailwind and Motion component library by Aceternity Labs LLC.
- **Free:** 100+ copy-paste components.
- **Paid:** 200+ blocks, templates, landing pages and "interactions".
- **Needs:** React 19, Tailwind v4 and `motion`.

Source: no public repo · Aceternity License for free and paid items (unlimited end products and client work; no redistributing or reselling items, even modified)

## How to recognise it

- **On screen:** flashy landing-page effects: stacks of cards that cycle on a timer, beams, spotlights, glowing borders, 3D tilting cards.
- **Gives it away:** high-contrast black or white cards with big shadows, and things that move by themselves every few seconds.
- **Our frames:** `/lab/aceternity`: the Card Stack and the full-screen Multi Step Loader.

## What it can do, and what it can't

Tried on 2 December 2026 with the free Card Stack and Multi Step Loader, through shadcn 4.21.4, in Next 16.4 and React 19.3.

**Install:**
- `@aceternity` is in shadcn's registry directory; the CLI added it to `components.json` by itself. Its health there was "degraded" (sampled items failing validation), but both of our items installed.
- Each item is one file in `components/ui/`. The CLI writes there; we then move them to `components/lab-vendor/aceternity/` (see the index).
- Multi Step Loader's registry entry added `@tabler/icons-react` (pinned at 3.55.0), but neither file imports it. It's an unused dependency.

**What worked:**
- **Card Stack:** four cards stacked with a 10 px offset and 6% scale per depth, moved on Motion springs. Every 5 s the back card comes to the front.
- **Multi Step Loader:** a full-screen blurred overlay whose step list scrolls up as each step completes (`duration` per step, `loop` on or off). It held on the last step.
- **No console errors.**

**Code quality, read from the installed files:**
- **Card Stack:**
  - It's **timer-only:** no drag, click or dismiss, so it isn't a depth stack with focus pull.
  - It keeps its interval in a **module-level variable**, so two stacks on one page share and clobber it.
  - It animates **`top`, not `transform`**, and colours are fixed `neutral-*` / `black` / `white` classes.
- **Multi Step Loader:**
  - Steps advance on a **timer, not real status**, so it can't show a live process.
  - It's a fixed overlay at z-index 100, with **no close control or Escape key**; we added our own Close button.
  - **No reduced-motion handling.**
- **Lint:** both break our React Compiler rules (`immutability`, `set-state-in-effect`, `no-explicit-any`). They carry one-line disables; their code is unchanged.

**Licence:** one Aceternity License covers free and paid items alike. Unlimited end products for us or clients are allowed. Redistributing an item or its source (even modified) isn't, and nor is selling items, themes or templates. (A plain fact: we publish recordings, not code, so it doesn't limit us.)

## What we tried

*Before the reshape:* tried on 2026-12-02; install `npx shadcn@latest add @aceternity/card-stack @aceternity/multi-step-loader`; example `app/lab/aceternity/`.

`app/lab/aceternity/`, at http://localhost:3010/lab/aceternity.
- **The stack:** four lab notices (deploy, review, usage, library).
- **"Run deploy":** opens the loader with six deploy steps at 1.2 s each, no loop, plus our own Close button.

## When to reach for it

- **For showpiece effects:** landing-page heroes, cursor and text effects, glass. Fix timer-driven parts to follow real state before relying on them.
- **For those looks:**
  - dismiss stack: [affectUI](affect-ui.md)'s Notification Stack;
  - depth stack and step sequence: build our own on [Motion](motion.md), driven by real state.
- **Verdict "watch":** the effects are attractive, but the two parts we tried are timer demos, not reusable parts. Its 100+ other free components are worth trying for showpiece effects.
