---
name: Watermelon UI
url: "https://ui.watermelon.sh"
repo: "https://github.com/WatermelonCorp/watermelon-platform"
licence: MIT
cost: free
layers: [motion, behaviour]
install: null
status: candidate
verdict: watch
good_for: [spring-animated disclosure components, radial and gesture carousels, ruler-style pickers, dashboard and template references]
tried_on: null
example: null
---

# Watermelon UI

## What it is

Made by WatermelonCorp as an open-source React UI platform of animated components, blocks, dashboards and templates. The repo has 308 stars and was last pushed 2026-12-01.

## How to recognise it

- **On screen:** Premium-looking rounded cards with spring open and close (expandable activities card, dialog stack, dock, macOS sidebar) in many iOS or macOS styles.
- **Gives it away:** Rounded iOS and macOS style cards that spring open and close. Many kits share this look, so a soft tell.
- **Not visible in a clip:** Items come in pairs, each with a `-base` twin described as a theme-ready base variant, and icons come from a mix of lucide, react-icons and hugeicons.
- **From its own demos** (read from its pages, not seen running): https://ui.watermelon.sh

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry has 1178 items: 778 components, 359 ui, 33 blocks, 5 hooks and 2 libs; roughly 688 are non-base, non-ui components.
- Standouts: `radial-carousel`, `carousel-slider`, `fractional-picker` (draggable ruler), `dialog-stack`, `dock`, `draw-signature`, `emoji-spree-choice-chips` (exploding emoji particles), `fluid-tabs`, `switch-mode`, `cursor` and `liquid` ui items.
- Dependencies: motion on 390 items, framer-motion on 75, lucide-react, react-icons, hugeicons, recharts; no three, gsap or canvas libraries found.
- Free and MIT; has an MCP, llms.txt and OpenAPI for agents.
- Size means a lot of near-duplicates; search by name before browsing.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@watermelon`).

## When to reach for it

Reach for it when a specific spring-style component is wanted and the other registries lack it. Try `@watermelon/fractional-picker` or `@watermelon/radial-carousel` first.
