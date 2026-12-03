---
name: Jyotirmoy Das
use_it_for: iOS 26-style liquid glass slider, searchbox and slide-to-unlock with SVG refraction, plus small motion pieces
category: [Glass and refraction, Hardware and instrument panels]
tags: []
tried: no
made_with: []
link: "https://jyotimoydas.in/components"
price: Free
---

# Jyotirmoy Das

## What it is

Made by jyotirmoydas, a solo developer; the registry lives on his portfolio site and its repo. Repo has 3 stars and was last pushed 2026-11-09.

Source: https://github.com/JyotirmoyDas05/portfolio · MIT (portfolio repo; item licences not stated in the registry)

## How to recognise it

- **On screen:** translucent glass pills that bend what is behind them: a slider with a draggable glass thumb, a searchbox that refracts on focus, a slide-to-unlock switch, a shimmering text line.
- **Gives it away:** a glass thumb or pill that refracts what is behind it, in a slider, a searchbox and a slide-to-unlock switch.
- **Not visible in a clip:** a shared `liquid-glass-lib` utility for displacement and refraction; items are numbered blocks such as `slide-to-unlock-block-02`; a blog post on cloning Liquid Glass for the web.
- **From its own demos** (read from its pages, not seen running): https://jyotimoydas.in/components

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 34 items: 1 lib, 3 hooks, 14 components, 16 blocks.
- Standouts: `liquid-glass-slider`, `liquid-glass-searchbox`, `slide-to-unlock`, `status-button`, `shimmering-text`, `apple-hello-effect`, `dynamic-scroll-island-toc`, `scroll-fade-effect`.
- Hooks include `use-sound` (Web Audio) and `use-theme-transition` (View Transitions API, expands from the clicked element).
- Dependencies seen: `motion` (10 items), `lucide-react`, `sonner`, `cmdk`, `next-themes`, `react-hotkeys-hook`.
- Glass refraction uses SVG filters, which are Chromium-oriented; not tested here.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@jyotirmoydas`).

## When to reach for it

Reach for it when a piece needs an iOS-style glass control. Try `liquid-glass-slider` and `slide-to-unlock` first.
