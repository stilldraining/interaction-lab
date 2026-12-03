---
name: UI TripleD
url: "https://ui.tripled.work"
repo: "https://github.com/moumen-soliman/uitripled"
licence: MIT
cost: free
layers: [motion, behaviour]
install: null
status: candidate
verdict: watch
good_for: [framer-motion spring components, liquid cursor and spotlight effects, dynamic island style notch, full page and block templates]
tried_on: null
example: null
---

# UI TripleD

## What it is

Open-source set from the moumen-soliman repo, described as production-ready blocks and pages on shadcn/ui and Framer Motion, with a Landing Page Builder, Background Builder and Grid Generator. The repo has 1372 stars and was last pushed 2026-12-01.

## How to recognise it

- **On screen:** Glassmorphism cards and tooltips with spring animation; cursor-following labels, magnetic wrappers, liquid fill buttons and a Dynamic Island style notch.
- **Gives it away:** Glass cards with spring motion, cursor-following labels and liquid fill buttons. Common effects, so a soft tell.
- **Not visible in a clip:** Many items repeat per flavour with suffixes `-shadcnui`, `-baseui` and `-carbon` (for example `native-magnetic-shadcnui`), and a `native-` prefix marks smaller primitives.
- **From its own demos** (read from its pages, not seen running): https://ui.tripled.work

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry index read directly: 282 items (165 components, 74 blocks, 23 pages, 20 ui). The listing tool marked the registry degraded, but the index loaded fine.
- Standouts: `liquid-cursor-shadcnui`, `native-magnetic`, `native-follow-cursor`, `native-notch-shadcnui`, `native-liquid-button-shadcnui`, `holographic-wall-shadcnui`, `spotlight-section-shadcnui`, `elastic-switch-shadcnui`, `drag-to-confirm-slider-shadcnui`, `credit-card-shadcnui` (3D flip).
- Dependencies: framer-motion on 281 items (not the newer `motion` package), react, lucide-react. No three or canvas libraries.
- Duplicates across flavours inflate the count; the unique set is far smaller than 282.
- MIT and free.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@uitripled`).

## When to reach for it

Reach for it only when a plain spring pattern is needed in framer-motion form. Try `@uitripled/liquid-cursor-shadcnui` first.
