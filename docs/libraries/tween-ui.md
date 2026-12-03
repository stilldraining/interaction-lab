---
name: Tween UI
url: "https://tween-ui.staticmania.com"
repo: "https://github.com/StaticMania/tween-ui"
licence: MIT
cost: free
layers: [motion, 3d]
install: null
status: candidate
verdict: idea bank
good_for: [GSAP timeline buttons and hover effects, 3D rings and cube-roll sections, preloaders and shutter sliders, one file per piece]
tried_on: null
example: null
---

# Tween UI

## What it is

By StaticMania (as shown on the site). 34 components and 37 blocks, each a single file with no shared runtime and reduced motion handled. Repo has 28 stars and was last pushed 2026-12-02. The listing marked this registry as degraded, but its registry.json returned HTTP 200 when fetched here.

## How to recognise it

- **On screen:** Pill buttons with lime and teal accents (label rolls up letter by letter, a dot blooms into a fill, ink flows under the cursor, diagonal shine), logo orbits and waves, 3D drum rows, a phrase wrapped around a ring, card rows that grow on hover, wipes through strips and slats.
- **Gives it away:** Pill buttons with lime and teal accents, with a letter-by-letter label roll and a dot that blooms into a fill.
- **Not visible in a clip:** The home page shows easing `0.32, 0.72, 0, 1` as the house curve. Each item installs to `components/tweenui/<name>.tsx` with a matching `<name>-demo` item, and the site tags each piece GSAP or CSS.
- **From its own demos** (read from its pages, not seen running): https://tween-ui.staticmania.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 142 index items: 34 `registry:ui`, 37 `registry:block`, 71 `registry:example` demos. The real count is about 71.
- Standouts: `kinetic-type-ring`, `testimonial-ring`, `gyro-gallery`, `cube-roll-item`, `shutter-slider`, `strip-wipe`, `logo-orbit`, `svg-draw`, `morphing-text`, `wordmark-reveal`, `loader-line-fold`, `loader-iris-ring`, `navbar-gooey-bloom`, `spring-tooltip`, `elastic-slider`, `pixel-fill-button`.
- Dependencies per item: `gsap` and `@gsap/react` for GSAP pieces (checked on `kinetic-type-ring`); the index itself lists no dependencies.
- Free; MIT. No paid tier found.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@tween-ui`).

## When to reach for it

When a section or button needs a GSAP timeline feel with bolder shapes. Try `kinetic-type-ring` and `text-roll-button` first.
