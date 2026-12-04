@AGENTS.md

# Interaction Lab: read this first

- **Start at [docs/briefs/README.md](docs/briefs/README.md).** It says which brief each thread reads and which document wins. The briefs are the rules; [docs/DEFINITION.md](docs/DEFINITION.md) says what the lab is and why; [docs/NOTES.md](docs/NOTES.md) holds the user's own words and every decision, dated.
- **Libraries are chosen per piece** from the catalogue (`docs/libraries/`), whatever makes the piece best. No fixed stack.
- No auth and no database in this project. Look up current library APIs with the context7 MCP rather than relying on memory.

# Documents and pages

- **Documents are Markdown in `docs/`:** anything that's mostly words and tables (briefs, research, studies, plans, catalogues). Don't publish them as styled web pages. Agents read them as input, and the user gets them as files.
- **Pages are only for things that move or are played with:** pieces, showcases, live demos.
- **Reference media stays local** in `reference/`, out of git and out of anything published.

# Ordinary UI around a piece

These rules cover standard controls, page layout and the sheet under a piece, not the piece itself. Inside a piece, use whatever produces the result (canvas, shaders, custom CSS where it's genuinely needed), keeping colours and sizes as named values so a remix can find and swap them.

## Shadcn first
- Before building an ordinary UI component, check the shadcn registry. If a component exists, use it rather than building a custom version. Install it through the install queue (`docs/briefs/README.md`, "Shared files").
- No raw HTML elements where a shadcn equivalent exists. No custom CSS, no inline styles: Tailwind utility classes only.
- Values that should be consistent across components (spacing, padding, sizing, border radius) are CSS variables in `app/globals.css`'s theme, which only Main changes.

## Server-first components
Default to Server Components. Only add `"use client"` when the component needs:
- event listeners (onClick, onChange, onSubmit);
- React hooks (useState, useEffect, useRef);
- Motion animations;
- browser APIs (localStorage, window, navigator).

If a component just displays data, it stays on the server. Never fetch data in client components: use Server Components or Server Actions.
