---
name: Jyotirmoy Das
use_it_for: iOS 26-style liquid glass slider, searchbox and slide-to-unlock with SVG refraction, plus small motion pieces
category: [Glass and refraction, Controls and dials]
tags: [glass, refraction, slider, hold to confirm, drag, text reveal, dynamic island, ui sound, svg]
tried: no
made_with: []
link: "https://jyotimoydas.in/components"
price: Free
---

# Jyotirmoy Das

## What it is

Made by jyotirmoydas, a solo developer; the registry lives on his portfolio site and its repo. Repo has 3 stars and was last pushed 2026-11-09. Found in the shadcn registry directory pass (`@jyotirmoydas`).

Source: https://github.com/JyotirmoyDas05/portfolio · MIT (portfolio repo; item licences not stated in the registry)

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): translucent glass pills that bend what is behind them: a slider with a draggable glass thumb, a searchbox that refracts on focus, a slide-to-unlock switch, a shimmering text line.
- **Gives it away** (read): a glass thumb or pill that refracts what is behind it, in a slider, a searchbox and a slide-to-unlock switch.
- **Not visible in a clip** (read): a shared `liquid-glass-lib` utility for displacement and refraction; items are numbered blocks such as `slide-to-unlock-block-02`; a blog post on cloning Liquid Glass for the web.
- **From its own demos** (read from its pages, not seen running): https://jyotimoydas.in/components

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. All points are read.

- 34 items: 1 lib, 3 hooks, 14 components, 16 blocks.
- Standouts: `liquid-glass-slider`, `liquid-glass-searchbox`, `slide-to-unlock`, `status-button`, `shimmering-text`, `apple-hello-effect`, `dynamic-scroll-island-toc`, `scroll-fade-effect`.
- Worth trying first: `liquid-glass-slider` and `slide-to-unlock`, for an iOS-style glass control.
- Hooks include `use-sound` (Web Audio) and `use-theme-transition` (View Transitions API, expands from the clicked element).
- Dependencies seen: `motion` (10 items), `lucide-react`, `sonner`, `cmdk`, `next-themes`, `react-hotkeys-hook`.
- Glass refraction uses SVG filters, which are Chromium-oriented; not tested here.

## What we tried
