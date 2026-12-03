---
name: Glassy UI
url: "https://glassyui.com"
repo: "https://github.com/alexburlis/glassyui"
licence: MIT
cost: free components; paid page templates ($199 once, as read from the site)
layers: [material, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [real refraction glass in WebGL, draggable glass lens, consistent glass design system, springy glass controls]
tried_on: null
example: null
---

# Glassy UI

## What it is

By alexburlis (213 stars, last push 2026-12-02). 37 glass components, a CSS glass theme and drop-in sets; the registry lists 44 items including three paid-looking templates.

## How to recognise it

- **On screen:** glass that bends what sits behind it, catches light at its rim and moves on a spring; a draggable magnifier with a glass rim.
- **Gives it away:** glass that truly refracts a backdrop image, with lit rims and spring movement, plus a draggable glass lens, a glass laptop and a glass phone pair.
- **Not visible in a clip:** the glass-scene component (a WebGL2 canvas that refracts a backdrop image through the glass components inside it), glass-lens, glass-logo-reveal, glass-laptop, glass-phone-duo, and a glass-provider for theme and accessibility settings.
- **From its own demos** (read from its pages, not seen running): https://glassyui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 44 items: 43 ui plus a theme; includes glass-surface, glass-dock, glass-segmented-control, glass-slider, glass-toast.
- Dependencies: clsx and several Radix packages; the effects use WebGL2 directly.
- Templates (template-halcyon, template-fieldnotes, template-still) sit behind a $199 one-off price on the site; the components are MIT.
- The site claims the same glass rendering in Chrome and Firefox.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@glassyui`).

## When to reach for it

Reach for it when a piece needs refractive glass rather than blur. Try glass-scene and glass-lens first.
