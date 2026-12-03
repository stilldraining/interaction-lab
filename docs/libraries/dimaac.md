---
name: DiMaac UI
url: "https://ui.dimaac.com"
repo: null
licence: "DiMaac terms: use in own and client projects including commercial, no resale or repackaging as a library or UI kit (no public repo or SPDX licence found)"
cost: free components; Pro components $99 one-off, All-Access $249 one-off, templates plan $19/month, single Pro templates $49
layers: [motion, behaviour, 3d]
install: null
status: candidate
verdict: idea bank
good_for: [GSAP scroll and hover reveals, Cursor trails and magnetic effects, Physics letters and 3D garments, Preloaders and image galleries]
tried_on: null
example: null
---

# DiMaac UI

## What it is

Made by HankTheTank (DiMaac), who turns the effects from his videos into components. No registry source repo found; the GitHub account Hank-D-Tank holds the original demo repos, mostly unlicensed with 0 to 6 stars.

## How to recognise it

- **On screen:** editorial, agency-portfolio motion: photo cards fanning and flipping, image trails following the cursor, counters climbing to 100 while photos open, headlines rising line by line out of a mask, a dot grid that parts around the cursor, huge letters that drop and pile up under physics.
- **Gives it away:** photo-led demos in a fashion and studio style, with GSAP and ScrollTrigger timing rather than springs.
- **Not visible in a clip:** playful names like Clothes Rack, Postcard Word, Portrait Burst and Ink Hover; each item is one self-contained component.
- **From its own demos** (read from its pages, not seen running): https://ui.dimaac.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 50 registry items, all free and installable by short name once `@dimaac` is added to components.json; Pro components return 404 from the registry and are sold on the site.
- Standouts: `physics-letters` (matter-js), `clothes-rack` (three), `magnetic-dot-grid`, `mesh-gradient`, `ascii-reveal`, `colour-trail`, `mouse-trail`, `ink-hover`, `liquid-image-reveal`, `text-scramble-reveal`, `odometer`, `dynamic-island` (motion), `card-fan`.
- Dependencies: `gsap` with `@gsap/react` on most items; also `matter-js`, `three`, `swiper`, `motion`.
- Pro: $99 once for every Pro component, $249 All-Access (components and templates), templates plan $19/month. Terms forbid resale or repackaging; free components follow the same rules.
- Install is by namespace: `"@dimaac": "https://ui.dimaac.com/r/{name}.json"`. Site also offers llms.txt and Markdown pages per component.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@dimaac`).

## When to reach for it

When a piece needs reveal, trail or preloader choreography on GSAP, or a physics text moment. Try `physics-letters` or `magnetic-dot-grid` first.
