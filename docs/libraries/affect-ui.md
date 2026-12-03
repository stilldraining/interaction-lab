---
name: affectUI
use_it_for: A dismissable notification stack and agent UI (tool calls, traces, approvals) that pick up our theme
category: [Toasts and card stacks, Kits and sections]
tags: [plain ui, flat, vector, toast stack, smooth, css]
tried: yes
made_with: []
link: "https://www.affectui.com"
price: "75 items free; Pro one-off $249 (individual) or $699 (team)"
---

# affectUI

## What it is

React components for AI-agent products and the rest of an app: agent trees, tool calls, traces, handoffs, approvals, plus inputs, menus, charts and 11 motion effects. 165 components in all. The repo (flohoeller/affectui, about 1,100 stars, pushed 2 December 2026) is MIT.
- **Each item is one `.tsx` file with its styles inside:** no Tailwind, no CSS setup, no animation library.
- **It's agent-ready:** an MCP server (`https://www.affectui.com/api/mcp`), `llms.txt`, and copy-prompt bars on every page.

Source: https://github.com/flohoeller/affectui · MIT for the repo's free items; Pro items under a commercial licence

## How to recognise it

- **On screen** (seen): a pile of notification cards: the front one readable, two more peeking out below it, smaller and lower; close the front and the next rises.
- **Gives it away** (seen): faint corner line art (orbits, grids, rays) on each card, a pill badge top left, and a close cross top right.
- **Not to confuse with** (read): sonner-style toasts (they fan out on hover), SmoothUI's swipe deck (you throw cards).
- **Our frames** (seen): `/lab/affect-ui`.

## What it can do, and what it can't

**What worked** (seen):
- **The stack:** the front card is readable and up to two more peek out below it (12 px apart, scaled down 5% each).
  - **Dismiss:** closing the front card slides it away and the next moves up.
  - **New notices:** they join at the front.
  - **Long lists:** only four cards render at once.
  - **Hidden cards:** cards behind the front are `inert` and `aria-hidden`.
- **The styles are a `<style>` tag** the component renders itself (`href` + `precedence`, so React dedupes it). The motion is CSS transitions, with a `prefers-reduced-motion` rule.
- **Theming:**
  - **Dark mode:** it follows a `.dark` class (or `data-theme="dark"`) on any ancestor, so it matched our dark theme with no work. That's better than [illos](illos.md), which follows the OS.
  - **Our tokens:** set its `--aui-*` variables on a wrapper with Tailwind arbitrary properties (`[--aui-surface:var(--card)]`, `--aui-border`, `--aui-ink`, `--aui-muted`, `--aui-blue`, `--aui-font`, `--aui-radius-lg`). Then it uses our shadcn tokens.
- **No console errors.**

**Can't:**
- (seen) **Swipe to dismiss:** this item has a close button only. (read) affectUI's Toaster is the swiping one.
- (seen) **Theme the line art:** the corner art's colour is fixed (#e3e3e3 in light mode, 8% white in dark), with no variable.

**Lint** (seen): it reads a ref during render, which our React Compiler rules (`react-hooks/refs`) reject. The file carries a one-line disable; its code is unchanged.

**Also worth a look** (read):
- **Agent UI** (tool calls, traces, approvals): look here first, and check whether each item is free. `approval-gates.json` returned 401, so Approval Gates is a Pro item.
- **Kit step 4:** it's a working example of an agent-ready registry (per-item shadcn JSON, an MCP server and `llms.txt`), next to [Skecher UI](skecher-ui.md).

## What we tried

### 2026-12-02: Notification Stack in the lab

- **Version:** `@affectui/notification-stack` through shadcn 4.21.4, in Next 16.4 and React 19.3.
- **Install:** `npx shadcn@latest add @affectui/notification-stack`. It wrote one file, `components/ui/notification-stack.tsx` (410 lines), with no dependencies. We moved it to `components/lab-vendor/affectui/` (see the index). `@affectui` is in shadcn's registry directory, and the CLI added it to our `components.json` `registries` by itself.
- **Route:** `app/lab/affect-ui/`, at http://localhost:3010/lab/affect-ui: four lab notices (deploy, review, usage, library) in the stack.
- **Controls:** "Add notice", "Reset", and an "Our tokens / Stock" toggle.
- **Readout:** a list of what was dismissed.
- **What bit us:** the ref read during render fails our React Compiler lint, so the file carries a one-line disable.
- **Not measured:** frame cost (it animates transform and opacity, so it should be cheap).

## Not this

- **For a stack whose cards leave by a specific fall** ([toast-stack comparison](comparisons/toast-stacks.md), 3rd of 6, 5.5/10, the best kit). Notification Stack's leaving card is removed by a hard-coded 320 ms timer, so a longer fall is cut off. Sheets sit below via inline transforms and z-index; putting them above needs `!important` overrides. It has no content slot, and its CSS transitions don't follow a frozen clock.
