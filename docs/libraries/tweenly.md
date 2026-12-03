---
name: tweenly
url: "https://trytweenly.vercel.app"
repo: "https://github.com/mirukullacode/tweenly"
licence: MIT
cost: free
layers: [motion, behaviour, field]
install: null
status: candidate
verdict: idea bank
good_for: [springy buttons and toggles with live tuning, ASCII image and hero canvas backgrounds, textured chart set with sweep-in, confetti and page transitions]
tried_on: null
example: null
---

# tweenly

## What it is

By the tweenly project (mirukullacode on GitHub). Animated React components for shadcn/ui with a playground where each prop can be tweaked live before copying code. Repo has 12 stars and was last pushed 2026-10-15.

## How to recognise it

- **On screen:** Springy segmented controls and elastic switches, rolling steppers, hold-to-confirm and slide-to-confirm buttons, a heart like with ring burst, canvas hero backgrounds (dots, warping grid), images rendered as ASCII, charts with hatched or grainy textures that sweep in, and a plane flying down a table of contents.
- **Gives it away:** Charts with hatched or grainy textures and halftone sparklines, images drawn as ASCII, and Barlow Condensed display type.
- **Not visible in a clip:** The home page counts 58 components with Motion and 18 with GSAP and links a playground with prop sliders. Charts share a `chart-kit`; the display font is `tweenly-font`.
- **From its own demos** (read from its pages, not seen running): https://trytweenly.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 77 items: 73 components, plus a reduced-motion hook, a lib, a font and a theme.
- Standouts: `ascii-image`, `hero-background`, `confetti`, `ai-voice`, `ai-recorder`, `dock`, `curved-carousel`, `stamp-card`, `envelope`, `like-button`, `elastic-switch`, `hold-button`, `slide-button`, `swipe-row`, `smooth-scroll` (Lenis with GSAP ScrollTrigger), `page-transition`, `chart-rings`, `chart-heatmap`, `chart-kpi`, `page-loader`.
- Dependencies: `motion` (58 items), `gsap` and `@gsap/react` (17 and 15), `lucide-react`, `lenis`.
- Free; MIT. No paid tier found. The playground is the unusual part: it works as a tuning panel.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@tweenly`).

## When to reach for it

When you want a lot of ready animated parts and a way to tune values before recording. Try `ascii-image`, `hero-background` and `chart-rings` first.
