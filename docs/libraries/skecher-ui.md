---
name: Skecher UI
use_it_for: Polished product-style motion parts, such as a deployment told as a card deck or a 3D wheel carousel with depth blur
category: [Toasts and card stacks, Interface motion]
tags: [plain ui, toast stack, carousel, blur, drag, springy, led, dither, gooey, rolling digits, canvas 2d]
tried: yes
made_with: []
link: "https://skecher-ui.com"
price: Free
---

# Skecher UI

## What it is

A shadcn-CLI registry of 34 motion components (as of 1 December 2026), by CoDesign-Spa27. The repo's contributors also include shadcn and ctate (Chris Tate, who made ui-feed.dev). Each component is one `.tsx` file that the shadcn CLI copies into your project. Almost all of them need only `motion`. The repo was created in April 2026 and gets a new component every few days (`skecher34: deployment process` landed on 1 December). It has 54 stars and no open issues.

Source: https://github.com/CoDesign-Spa27/skecher-ui · none stated (README says "see the repository license" but the repo has no licence file)

## How to recognise it

- **On screen** (seen): polished, product-style motion components: decks of cards that deal in, a 3D wheel carousel with depth blur, steppers with matrix tracks.
- **Gives it away** (seen): large single components with many moving parts, Nucleo icons, and a dark, slightly glossy product-UI look.
- **Our frames** (seen): `/lab/skecher-ui`: the deployment deck and the 3D wheel carousel.

## What it can do, and what it can't

Source of eight components reviewed on 1 December 2026 (read); two installed and run on 2 December (seen, see What we tried).

**Quality is high** (read, from eight components' source):
- Every component uses `useReducedMotion`.
- Controls carry real ARIA:
  - `velocity-tabs` uses `aria-pressed` and a label.
  - `3d-wheel-carousel` uses `aria-roledescription="carousel"`.
  - `halftone-area-chart` is a keyboard `role="slider"` with `aria-valuetext`.
  - `deployment-process` is an `<ol>` with an `aria-live` status line.
- Props are typed, with exported types.
- Canvas fields are written carefully. `deployment-process` draws its dot matrix in alpha buckets, uses a Bayer threshold and handles DPR.

**What to watch:**
- (read) **Licence: none.** The README says "open source, see the repository licence", but there's no LICENSE file, and the package.json has no `license` field. Legally, that means all rights are reserved. We publish recordings, not code, so it doesn't stop us using it; credit the author.
- (seen) **Nucleo icons.** Four components import `nucleo-ui-essential-fill-duo-18` (or other `nucleo-*` icon packages) from Nucleo. The npm package states no licence. Swap these for `lucide-react` when installing.
- (read) **Inline styles and hard-coded colours.** Components use inline `style` for computed values and hex colours (for example the deployment stage accents), not our tokens. Expect to retheme.
- (read) **One big file each.** `deployment-process` is 825 lines containing six parts. That's good for owning the code, but you'd have to split it to reuse a part, which is the opposite of our parts-kit plan.
- (seen) **Install** by taking the files from `shadcn add … --view` (or GitHub) instead of letting the CLI write into `components/ui/` and add unpinned dependencies.

**Components and the parts they contain** (read):

| Skecher component | Parts it contains | Notes |
|---|---|---|
| `deployment-process` | step sequence with live status, depth stack, completed steps stack up, LED dot matrix, blur text swap, spinner to check | Essentially study 4 (stoicdesignn's deployment deck): stage cards peeking in a deck, a dithered dot-matrix track with an igniting spark, a red glitch on failure, and a "Deployed" summary with duration chips. The strongest match in the registry |
| `3d-wheel-carousel` | drag to rotate with inertia, depth blur | Drag, auto-rotate, keyboard and blur by depth. The nearest thing to a lens roller, but as a horizontal 3D ring |
| `morph-stack` | depth stack (3D) | Three plates with spring perspective; hover-driven, not a dismiss stack |
| `velocity-tabs` | lead and trail stretch | The indicator stretches by `useVelocity`, a cleaner method than our edge-by-edge Jelly blob |
| `text-morphing` | blur text swap | Blur-in/blur-out text replacement |
| `gooey-chip-filter`, `gooey-tooltip`, `gooey-otp-input`, `gooey-toolbar` | goo join | Four goo variants; the OTP one is a direct rival to our Code Input |
| `add-to-cart`, `spring-slider`, `halftone-area-chart` | rolling digits | All use `@number-flow/react` |
| `interactive-grid-hero`, `halftone-area-chart`, `dither-credit-card` | LED dot matrix, generative fields | The credit card uses Paper shaders' `Dithering` |
| `ai-orb`, `liquid-morphology-slideshow` | (3D / material) | Use `three` directly, not R3F |

**Parts it doesn't have** (read):
- the lens roller as a vertical picker through a fixed lens;
- the dismiss-or-accept stack;
- the iridescent wipe (we built that with [Paper shaders](paper-shaders.md));
- contours and pulse rings;
- rotational motion blur.

**The rest of the registry** (read): cookie consent, Apple Mail tabs, AI chat box, animated book, dock, expandable mobile nav, glitch typewriter, image density grid, image glide, liquid-glass social, magazine scroller, morphing action dock, morph menu, scroll reveal text, sliding panel, snap text, streaming text, table of contents.

**How to use it** (read):
- **Before building a motion part from scratch,** check the table above. Read the matching Skecher component even if you don't install it; its source is a good worked example.
- **`deployment-process`** is the fastest route to a deployment told as a deck, for structure: read it before building one. It isn't a drop-in for stoicdesignn's look (filled rows, a much finer LED grid). Making's `components/deployment-deck/` is the closer match. To reuse it, split it into the parts it contains (deck, matrix track, caption swap) rather than keeping one 825-line file.
- **Prefer our own parts** where we already have one that matches a reference (Jelly Control, Code Input, Segmented Nav). Skecher's are general-purpose, not replicas.
- **As a model for our kit,** it shows the registry format (`registry.json` plus one file per item, installed by `shadcn add owner/repo/name`). That's a shape our own parts could take, but with smaller, layered parts rather than one file per finished component.

## What we tried

### 2026-12-02: Deployment deck and 3D wheel carousel in the lab

- **Version:** the registry as of 1 December 2026 (34 components); no version number.
- **Install:** `npx shadcn@latest add CoDesign-Spa27/skecher-ui/<component> --view`, then the files copied by hand.
- **Route:** `app/lab/skecher-ui/`, at http://localhost:3010/lab/skecher-ui. Each copied file carries a credit header, and every change we made is marked `LAB`.
- **How we installed (and why not the plain CLI):**
  - `--path` is ignored for these `registry:ui` items. The dry run still targeted `components/ui/`.
  - The CLI would also have added `nucleo-ui-essential-fill-duo-18` and an unpinned `motion` to package.json.
  - So we took the files from `shadcn add … --view`, which is byte-identical to the GitHub source, into `app/lab/skecher-ui/_components/`, and added no dependencies.
- **`deployment-process`** (a deployment told as a deck), driven by `_components/deploy-demo.tsx`:
  - **The setup:** a fake five-stage build where each stage runs for its `estimate`, with a "Fail at Building" checkbox and a Restart button.
  - **It works as shipped.** The stage deck peeks the cards behind, and completed stages stack on top. The front card has a live dot-matrix canvas track (410×48 px) and a log line that cycles with a blur swap. At the end, "Deployed" shows duration chips and "Ready in 12s". The screen-reader status line reports each stage.
  - **The one change:** the Nucleo icons were swapped for lucide's `Zap` and `X` with an import alias. Nothing else was touched.
- **`3d-wheel-carousel`**, driven by `_components/wheel-demo.tsx`, with eight cards for catalogue libraries:
  - **It works:** auto-rotate, which pauses on hover and focus; drag with spring inertia; arrow keys (two presses moved the front two cards and wrapped); depth blur of 0, 4 and 8 px by distance from the front; `onActiveIndexChange` for a live readout.
- **What bit us:**
  - `deployment-process` fails our ESLint `react-hooks/set-state-in-effect` rule twice. Skecher lints with Biome, which lacks that rule. We disabled the rule for that file rather than edit it.
  - The carousel's motion blur is the cheap kind: a CSS `blur()` scaled by `|velocity| / 70`, so it blurs in every direction rather than along the motion. That makes it the fallback for a rotational motion blur, not the real thing.
  - Not verified: the in-between frames of the deck's card transitions, or the failure state's red static. The browser pane was hidden, so frames were throttled. We checked the running state through the DOM, and the end states by screenshot.

### 2026-12-03: Making's Deployment Deck against stoicdesignn's clip

- **Path:** `components/deployment-deck/`, built from stoicdesignn's clip. It did not use `deployment-process`; it was built with Motion and a canvas LED track instead.
- **The structure matched well:** the deck, folding rows, dithered track, red glitch and summary chips.
- **The look didn't:** Skecher's cards are outlined and overlapping, while the clip has clean filled rows (#161616 on #040404).
- **The LED grid is much finer in the clip:** about 178 × 16 cells on a ~2.9 px pitch at 565 px wide.
