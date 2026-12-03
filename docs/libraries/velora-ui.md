---
name: Velora UI
url: "https://velora.colorlib.com"
repo: "https://github.com/ColorlibHQ/velora-ui"
licence: MIT
cost: free; Pro application blocks $149 one-off (listed as coming soon, waitlist)
layers: [motion, field]
install: null
status: candidate
verdict: watch
good_for: [landing page sections, background fields and beams, text effects and tickers, scroll effects]
tried_on: null
example: null
---

# Velora UI

## What it is

Made by Colorlib. A free MIT library of 101 animated React components and 31 marketing section blocks for Tailwind CSS 4 and shadcn/ui, with a SaaS landing template. Repo has 70 stars, last pushed 2026-11-02.

## How to recognise it

- **On screen:** Classic marketing-site effects: aurora and beam backgrounds, meteors, shooting stars, shimmer buttons, spotlight and tilt cards, marquees, sparkles and morphing text, dotted canvas globe, parallax scroll heroes.
- **Gives it away:** It looks like Aceternity and Magic UI: aurora, beams, meteors, shimmer buttons and tilt cards. A re-implementation, so no separate look to spot.
- **Not visible in a clip:** Install names follow those catalogues (aurora-background, background-beams, lamp, tracing-beam, 3d-card, border-beam, number-ticker). Files install to src/components/velora/, and the site stresses size (most under 3 KB) and reduced-motion support.
- **From its own demos** (read from its pages, not seen running): https://velora.colorlib.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 601–631. **Not tried yet.**

- Registry index lists 132 items: 100 components plus 31 free blocks (hero-*, features-*, pricing-*, testimonials-*, cta-*, faq-*, footer-*, auth-*).
- Standouts by description: globe (dotted canvas globe, markers, arcs, drag), particles (canvas particle field), aurora-background, lamp, animated-beam, number-ticker, text-reveal, smooth-cursor, container-scroll.
- Install: `npx shadcn@latest add @velora/<name>`. Most items have 0 dependencies; some use motion. Tailwind CSS 4 required.
- Free tier is all MIT. A paid Pro tier (114 application blocks, chart kit, $149 personal one-off) is shown as coming soon. Few items are visually novel; nothing here beats the lab's existing libraries on interactions.
- Not found: any 3D, shader or sound items.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@velora`).

## When to reach for it

Reach for it when a quick marketing section or background needs filling and a small dependency-free component will do. Try globe and animated-beam first.
