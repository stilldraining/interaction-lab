---
name: OrganUI
use_it_for: Rotatable 3D anatomy viewers, body maps and a live ECG trace for a medical or science piece
category: [3D and splats, Charts and data]
tags: [3d mesh, plain ui, vector, three.js, svg, chart]
tried: no
made_with: []
link: "https://organui.com"
price: Free
---

# OrganUI

## What it is

OrganUI: open-source 3D anatomy and clinical components for healthcare and life sciences, installed as source with the shadcn CLI. Repo has 264 stars, last pushed 2026-11-28. Found in the shadcn registry directory pass (`@organui`).

Source: https://github.com/organui/organui · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): A shared organ viewer showing a 3D organ (heart, brain, lungs, kidneys, liver, eye) you can rotate, select and hide parts of; a front and back body map with clickable regions; a live ECG trace with Lead II readout; a medication timeline with interaction warnings.
- **Gives it away** (read): Clinical content throughout (NEWS2 scores, reference ranges, dermatome maps) and Not for diagnostic use notices. Charts are shadcn-style charts with medical labels.
- **Not visible in a clip** (read): FHIR support and the item names.
- **From its own demos** (read from its pages, not seen running): https://organui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. All points are read.

- 148 items (site says 82 components and 42 organs): 19 `ui`, 76 `component`, 46 `block`, 6 `lib`.
- Standouts: `organ-viewer` and the per-organ items (heart, brain, lungs, kidneys, skeleton, vessels), `molecule-viewer`, `dna-helix`, `ecg-trace`, `body-map`, `scan-viewer`, `anatomy-tree`, `condition-viewer`.
- Also about 40 recharts chart variants (chart-area-*, chart-line-*, chart-radar-*) and dashboard and explorer blocks.
- Dependencies: three (0.186) for the 3D items, recharts 3, @base-ui/react, class-variance-authority.
- Each organ ships as its own repo (for example organui/brain-3d, skeleton-3d) with model assets; asset licences were not checked.
- Narrow subject matter, so only the 3D viewer and the ECG trace transfer to other pieces. The 3D parts look polished.
- Good for a piece that needs a rotatable 3D model viewer with part selection, or a live ECG line. Worth trying first: `organ-viewer`.

## What we tried
