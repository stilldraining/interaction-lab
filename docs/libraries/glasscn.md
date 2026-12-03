---
name: glasscn
url: "https://glasscn-components.vercel.app/"
repo: "https://github.com/kostyniuk/glasscn-components"
licence: MIT
cost: free
layers: [material, motion]
install: null
status: candidate
verdict: watch
good_for: [liquid glass surfaces, glass variants of base controls, shader-backed glass text and badges]
tried_on: null
example: null
---

# glasscn

## What it is

By kostyniuk (91 stars, last push 2026-09-17). A shadcn-compatible registry of 65 glassmorphism components inspired by Apple.

## How to recognise it

- **On screen:** frosted glass buttons, cards, dialogs, sidebars and inputs; liquid-glass switch, badge, text and a watch.
- **Gives it away:** the liquid-glass items (switch, badge, text, watch) among otherwise plain frosted shadcn parts.
- **Not visible in a clip:** built on @base-ui/react rather than Radix (23 items); a glass-variants helper; the liquid-* items use @paper-design/shaders-react (3 items).
- **From its own demos** (read from its pages, not seen running): https://glasscn-components.vercel.app/

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 65 items: 28 ui, 33 components, plus libs, a style and a preference item.
- Standouts: liquid-glass, liquid-text, liquid-watch, liquid-switch, liquid-badge, glass-scrim-card, wavy-border, highlight-text.
- Dependencies: @base-ui/react, lucide-react, class-variance-authority, motion (3 items), @paper-design/shaders-react (3 items).
- Free under MIT.
- Most items are plain glass restyles; the shader and liquid items are the interesting ones.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@glasscn`).

## When to reach for it

Reach for it when a piece needs the Base UI route to glass. Try liquid-switch or liquid-text first.
