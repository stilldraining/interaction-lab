---
name: React95 UI
url: "https://react95-ui.hjjam100.workers.dev/"
repo: null
licence: MIT (as shown on the site); original React95 is MIT
cost: free
layers: [material, behaviour]
install: null
status: candidate
verdict: watch
good_for: [Windows 95 bevelled controls and windows, 59 retro themes, nostalgic OS-style scenes]
tried_on: null
example: null
---

# React95 UI

## What it is

A port of React95 plus the rest of shadcn/ui in the Windows 95 look, from the hjjam100 workers host; author name not found. The original arturbien/React95 repo has 7304 stars, last pushed 2024-01-14; the port's own repo was not found.

## How to recognise it

- **On screen:** Grey 3D-bevelled buttons, navy title bars, tiled windows, tree views, hourglass cursors and pixel type, like Windows 95 on the web.
- **Gives it away:** Window, frame, group-box, menu-list and hourglass pieces in the Windows 95 bevel look.
- **Not visible in a clip:** Bevel utility classes, 59 named themes in the theme item, and optional pixel fonts (UnifontExMono named on the site) that are not bundled.
- **From its own demos** (read from its pages, not seen running): https://react95-ui.hjjam100.workers.dev/

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 67 registry items: 65 ui, a cn() lib and a theme item. Includes window, frame, group-box, handle, hourglass, monitor, tree-view, menubar, toolbar, and the full shadcn set restyled.
- Install URLs have a style segment ({style}/{name}), for Radix UI or Base UI. The flat radix path I tried for one item returned nothing readable; check the exact path.
- Theme item: tokens, bevel utilities, pixel type utilities and 59 React95 themes for Tailwind v4. Fonts are not included.
- Dependencies: radix-ui on 33 items, plus recharts, cmdk, vaul, embla and others for restyled parts.
- No motion beyond the look; the pull is purely the retro skin.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@react95-ui`).

## When to reach for it

Reach for it for a retro desktop piece (draggable windows, taskbar). Try window and theme first.
