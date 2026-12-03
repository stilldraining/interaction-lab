---
name: Glassy UI
use_it_for: "A glass system with real refraction: a WebGL scene, a draggable lens and 37 glass controls"
category: [Glass and refraction, Controls and dials]
tags: []
tried: no
made_with: []
link: "https://glassyui.com"
price: "Free components; paid page templates ($199 once, as read from the site)"
---

# Glassy UI

## What it is

By alexburlis (213 stars, last push 2026-12-02). 37 glass components, a CSS glass theme and drop-in sets; the registry lists 44 items including three paid-looking templates.

Source: https://github.com/alexburlis/glassyui · MIT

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

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@glassyui`).

## When to reach for it

Reach for it when a piece needs refractive glass rather than blur. Try glass-scene and glass-lens first.
