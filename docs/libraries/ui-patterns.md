---
name: UI Patterns
use_it_for: "28 small UX parts: Web Audio feedback sounds, Web Animations feedback motion, haptics, URL-state dialogs, smart inputs"
category: [Sound and sound-reactive, Tools and directories]
tags: []
tried: no
made_with: []
link: "https://ui-patterns.stereobooster.com"
price: Free; donations accepted
---

# UI Patterns

## What it is

By stereobooster (as credited on the site). Components and hooks for small interaction details, each with a live demo, reasoning and sources. Source repo not found; the site has a Donate link.

Source: no public repo · none stated

## How to recognise it

- **On screen:** Quiet input behaviours rather than showpieces: middle-truncated filenames, a password field with a Caps Lock warning, a card-number field that shows the network, an email field suggesting a fix for gmial.com, a thin top progress bar, shake and pop feedback.
- **Gives it away:** Small, quiet details such as the middle-truncated filename, the Caps Lock warning and the typo-fix email suggestion. Shake, pop and burst feedback and a stroke-draw tick may appear.
- **Not visible in a clip:** The home page reads 'The details component libraries leave out'. Items include `feedback-sound` (Web Audio, no audio files), `feedback-motion` (Web Animations API), `feedback-haptics` and opt-in hooks `use-feedback-sound` and `use-feedback-haptics` that start off.
- **From its own demos** (read from its pages, not seen running): https://ui-patterns.stereobooster.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 28 items: 10 `registry:ui`, 7 hooks, 11 libs.
- Standouts: `feedback-sound`, `feedback-motion`, `feedback-haptics`, `use-url-toggle` (dialog open state in the URL), `pan-zoom`, `use-delayed-pending`, `top-progress-bar`, `password-strength-meter`, `card-number-input`, `email-input`, `barcode-input` (camera scan via `@undecaf/zbar-wasm`).
- Dependencies are few (`lucide-react` and one wasm barcode decoder). No motion, GSAP or three.
- Free; no licence found on the site and the repo is not found, so check before copying into anything shared.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@ui-patterns`).

## When to reach for it

When a piece needs generated feedback sounds or a tidy URL-state hook. Try `feedback-sound` and `feedback-motion` first.
