---
name: nostalgia-ui
url: "https://nostalgia-ui.com"
repo: "https://github.com/giorgioliapakis/nostalgia-ui"
licence: none stated (no LICENSE file found in the repo root); visual design based on a Figma Mac OS 9 UI Kit under CC BY 4.0
cost: free
layers: [behaviour, material, sound]
install: null
status: candidate
verdict: idea bank
good_for: [Mac OS 9 platinum bevel controls, desktop and window shell with boot screen, Finder and installer style blocks, retro AI chat UI]
tried_on: null
example: null
---

# nostalgia-ui

## What it is

By Giorgio Liapakis: Mac OS 9 styled React components in pure CSS with no image assets, built on UI SDK. Repo has 7 stars, last pushed 2026-11-14.

## How to recognise it

- **On screen:** Grey platinum bevelled windows with striped title bars, square close boxes, pinstriped menu bar, little arrow scrollbars and Chicago-style system type; desktop icons, a Trash and a Control Strip.
- **Gives it away:** The Mac OS 9 look in grey platinum (not 1-bit like s7ui, not Windows 95 like react95-ui), with Mac screens such as a sad Mac 404, an unexpectedly-quit dialog, a boot screen, about-this-computer and a copy-progress window. Platinum and Graphite themes, and optional appearance sounds.
- **Not visible in a clip:** Items are all named `retro-*` (retro-window, retro-title-bar, retro-menu-bar, retro-control-strip, retro-little-arrows).
- **From its own demos** (read from its pages, not seen running): https://nostalgia-ui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 102 registry items (the homepage says 86 components): the full shadcn set restyled as `retro-*`, plus Mac extras (retro-desktop, retro-control-strip, retro-icon-view, retro-app-switcher, retro-folder-tag, retro-placard, retro-tree-view).
- Blocks: boot-screen, about-this-computer, copy-progress, login, sad-mac-404, unexpectedly-quit, control-panel, desktop-shell, finder-window, get-info, installer, open-save-dialog, ai-chat.
- Retro AI parts: retro-prompt-input, retro-message, retro-thinking, retro-tool-call, retro-approval, retro-streaming-text.
- Has `retro-motion` and `retro-ai` lib items and a `nostalgia-theme` theme.
- Depends on `@ui-sdk/core` and `@ui-sdk/react` pinned to 0.1.0-beta.1 (npm now at 0.1.0-beta.23), so installs lean on a beta package; also react-hook-form, recharts, @tanstack/react-table, class-variance-authority.
- No licence file found for the code; the look credits Michael Feeney's Mac OS 9 UI Kit (CC BY 4.0).

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@nostalgia-ui`).

## When to reach for it

Reach for it for a retro desktop piece where windows, menus and system dialogs behave properly. Try `desktop-shell` or `boot-screen` first.
