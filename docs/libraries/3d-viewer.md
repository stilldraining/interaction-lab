---
name: shadcn-3d-viewer
use_it_for: Composable React Three Fiber model viewer with cameras, animation controls, inspector and screenshots
category: [3D and splats, Tools and directories]
tags: []
tried: no
made_with: []
link: "https://shadcn-3d-viewer.vercel.app"
price: Free
---

# shadcn-3d-viewer

## What it is

A source-owned 3D model viewer for shadcn/ui by michidk, built on React Three Fiber. The repo has 2 stars and was last pushed 2026-12-02. The registry lists 4 items.

Source: https://github.com/michidk/shadcn-3d-viewer · MIT

## How to recognise it

- **On screen:** a model viewport with a toolbar of camera and animation menus, a searchable scene inspector panel and a fullscreen option; an inspector-style tool, not an art piece.
- **Gives it away:** a 3D model viewport with a toolbar of camera and animation menus and a searchable inspector panel beside it.
- **Not visible in a clip:** item names model-viewer, model-viewer-core, model-viewer-controls and model-viewer-inspector; Base UI toolbar menus.
- **From its own demos** (read from its pages, not seen running): https://shadcn-3d-viewer.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 1–100. **Not tried yet.**

- 4 ui items: model-viewer (full preset), model-viewer-core (renderer, state, loading and error UI, keyboard orientation, fullscreen), model-viewer-controls (toolbar menus, camera and animation controls) and model-viewer-inspector (searchable scene inspector).
- Dependencies on every item: three, three-stdlib, @react-three/fiber, @react-three/drei, @base-ui/react, lucide-react and class-variance-authority.
- Uses Base UI rather than Radix, so it sits beside the lab's other Radix parts.
- Very new and tiny (2 stars). The site is a single-page app with little text, so demo details were not readable.
- Free and MIT.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@3d-viewer`).

## When to reach for it

Reach for it when a piece needs to load a model (such as the scan or figure assets) with orbit cameras and an inspector. Try model-viewer-core.
