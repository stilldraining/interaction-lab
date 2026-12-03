@AGENTS.md

# Project rules

Generated from C:\Users\Jack\.openclaw\shared\cursor\rules. Edit the shared rules, not this file, unless the rule is project-specific.

# Interaction Lab: read this first (project-specific)

**What this project is:** `docs/DEFINITION.md`, agreed with the user. Every thread works from it and nothing else. `docs/NOTES.md` holds the user's own words and every decision, dated.

**Where this project overrides the shared rules below** (the user's decisions, 2026-12-02):
- **Libraries are chosen per piece from the catalogue** (`docs/libraries/`), not from the fixed stack in "Library Stack". shadcn and Motion are the favourites, but no piece has to use them. Use whatever makes the piece best. This also loosens "Shadcn First": it applies to ordinary UI around a piece, not to the piece itself.
- **"Recreating a UI from a reference" below is replaced by the reference library.** Don't write `reference/<name>/SPEC.md`. A reference's analysis lives in `docs/references/<author>-<post id>/` (format in `docs/references/README.md`), and it does the spec's job. Before a piece goes to review, its piece thread compares it frame by frame with the reference and fixes the differences: everything for a replica, only the structure for a remix. It then records what is still different in the concept file and tells the main thread. The user reviews it after that, in the piece's own thread (one thread per piece, opened from the main thread's card; brief: `docs/briefs/piece.md`).
- **"Shadcn First" styling rules cover ordinary UI, not the piece itself.** No custom CSS, no inline styles, Tailwind only and theme values in `globals.css` apply to standard controls, page layout and the sheet under a piece. Inside a piece, use whatever produces the result: canvas, shaders, custom CSS where it's genuinely needed. Still keep colours and sizes as named values where possible, so a remix can find and swap them.
- **Only the user decides a piece is finished.** It goes "In review" in its own piece thread, never straight to Replicated or Remixed.

# Library Stack

Reach for libraries in this order. Start at the top, only go deeper when the layer above can't do it.

| Priority | Library | Role |
|---|---|---|
| 1 (always) | **Shadcn UI** | Components, icons, toasts. Install via shadcn MCP or `npx shadcn@latest add <component>` |
| 2 (always) | **nuqs** | URL state management |
| 3 (selective) | **Motion** | Animations. Import from `motion/react` |
| 4 (selective) | **Magic UI** | Landing pages and marketing sections. Install via `npx magicui-cli add <component>` |

No auth and no database in this project. Look up current library APIs with the context7 MCP rather than relying on memory.

---

# Shadcn First

Before building any UI component, check the shadcn registry via MCP. If a component exists, use it. Do not build custom versions of components shadcn already provides.

No raw HTML elements where a shadcn equivalent exists. No custom CSS. No inline styles. Tailwind utility classes only.

When changing visual properties that should be consistent across components (spacing, padding, sizing, border radius), add CSS variables to `globals.css` rather than editing individual component files.

---

# Server-First Components

Default to Server Components. Only add `"use client"` when the component needs:

- Event listeners (onClick, onChange, onSubmit)
- React hooks (useState, useEffect, useRef)
- Motion animations
- Browser APIs (localStorage, window, navigator)

If a component just displays data, it stays on the server. Moving to client later is one line — start server, promote when needed.

Never fetch data in client components. Use Server Components or Server Actions.

---

# Recreating a UI from a reference

Reference images live in `reference/`. Treat them as the source of truth for look and feel.

## Before writing code
1. Read every image in `reference/`. Write `reference/SPEC.md` covering:
   - Layout: grid, regions, alignment, max widths
   - Spacing scale and border radius
   - Typography: sizes, weights, line height, letter spacing
   - Colours: background, surface, text, accent, borders, shadows
   - Components visible, mapped to shadcn components where one exists
   - Interactions: what the user expects to happen on hover, press, scroll and navigation
2. Where the images cannot show behaviour (motion, timing, easing), state your assumption in `SPEC.md` as a guess to be tuned.

## Building
- Follow the shadcn-first and server-first rules. Put theme values in CSS variables in `globals.css`.
- Use Motion for animation. Search Motion's docs and examples through the Motion MCP before inventing an approach.
- Animated components are client components. Keep each one in its own small file so the animation can be edited in isolation.

## Verifying
- Run the dev server and screenshot the result at the same viewport size as the reference, using whichever browser tool is available (the chrome-devtools MCP in Cursor, the built-in browser in the Claude desktop app).
- Compare against the reference and list the differences (spacing, size, colour, alignment) before fixing them. Repeat until the differences are minor.

---

# Documents and pages (project-specific)

- **Documents are Markdown in `docs/`.** That covers anything that's mostly words and tables: research briefs (`docs/research/`), studies and teardowns (`docs/studies/`), plans and catalogues. Don't publish these as styled web pages. Agents read them as input, and the user gets them as files.
- **Pages are only for things that move or are played with:** component showcases, generative pieces, live demos.
- **Reference analyses are Markdown in `docs/references/`.** The reference's own media stays local in `reference/x-*/`, out of git and out of anything published.

# Library catalogue (project-specific)

`docs/libraries/` is the record of every library we've explored: what it can do, what we made with it, and when to use it. `docs/libraries/README.md` is the index. The Libraries thread maintains it.

- **Before building anything** (a replica, a remix, a generative piece), read the index and the relevant entries. Prefer a library we've proved over hand-writing the same thing.
- **Every entry says how to recognise the library by eye.** The inbox matches references against those signatures.
- In the reference's analysis or the summary of the work, name which libraries you chose and why.
- If you learn something new about a library while using it (a limit, a trick, a bug), add it to that library's entry.
