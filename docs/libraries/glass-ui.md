---
name: Glass UI
url: "https://glass-ui.crenspire.com"
repo: "https://github.com/crenspire/glass-ui"
licence: none stated (GitHub reports no licence; 105 stars)
cost: free
layers: [material]
install: null
status: candidate
verdict: watch
good_for: [glassmorphic standard controls, glow and shimmer effects, Apple-style frosted surfaces]
tried_on: null
example: null
---

# Glass UI

## What it is

By Crenspire (repo crenspire/glass-ui, 105 stars, last push 2026-10-14). Describes itself as 40+ glassmorphic React components with Apple-inspired design; the registry lists 50 items.

## How to recognise it

- **On screen:** translucent blurred panels, buttons and dialogs with soft glows, shimmer and ripple on interaction.
- **Gives it away:** a full shadcn-style kit (button, dialog, sheet, sidebar, calendar, chart, cropper, command) all restyled as frosted glass, with a shimmer and ripple on interaction. It is plain blur, not refraction. Hard to tell from other glass kits by eye.
- **Not visible in a clip:** clsx, tailwind-merge and class-variance-authority throughout, and Radix for several parts.
- **From its own demos** (read from its pages, not seen running): https://glass-ui.crenspire.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 50 items (49 components, 1 ui), almost all one-to-one glass versions of standard controls; liquid-glass is the only effect-led item.
- Dependencies: clsx, tailwind-merge, class-variance-authority, lucide-react, some Radix, next-themes, date-fns.
- Free; no licence file was found on the repo, so the terms are unclear.
- Looks only; no new interaction ideas beyond hover glow, shimmer and ripple.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@glass-ui`).

## When to reach for it

Reach for it only if a piece needs a quick frosted look on standard controls. Try liquid-glass first.
