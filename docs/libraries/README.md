# Library catalogue

*Kept by the Libraries thread.*

Every library we've looked at, one file each: what it is, **how to recognise it by eye**, what it can and can't do, and what we tried with it. A reference's thread matches the reference against these files to write a recipe (see [the reference library](../references/README.md)).

- **Which library to use for a job:** [by-need.md](by-need.md), arranged by the same 25 categories the entries use. It's the only place a pick lives.
- **Words to search:** each entry's `tags`, from [TAGS.md](TAGS.md) only.
- **The proof:** [comparisons/](comparisons/).
- **Notion:** 📚 Libraries copies these files one to one (the 8 fields are its columns, the text is the page). The files are the master; Notion only copies from them. "📌 By need" copies by-need.md.
- **Licence is a plain fact** on each entry's "Source:" line, never a reason to rule a library out: we publish recordings, not code.
- **Backup:** `_backup/` holds Notion's rows (and stills) as they were before the 8-field reshape of 3 December 2026.

## Try next

The Libraries thread's to-do list, ranked: the next libraries to try, each tied to a job in [by-need.md](by-need.md) that has no proven pick, or one where a library might beat our own code. Ranked by how much it would add to an MP4 piece. Take the next trial from the top, and run it as a comparison when a reference exists. A place on this list isn't a field of the entry; it lives only here and in by-need.md's "Not tried yet" column.

| # | Library | Need | What the trial should answer |
|---|---|---|---|
| 1 | [Fancy UI](fancy-ui.md) | Fluid, cursor and distortion effects | Do `fluid-cursor` and `datamosh-transition` look as good running as in its demos? Probe them headless first (`npm run probe:gl`). |
| 2 | [LiquiKit](liquikit.md) | Glass | Does its Snell's-law refraction beat our layered-CSS rims frame by frame, and does it really work in Chrome on Windows? |
| 3 | [Fancy Components](fancy-components.md) | Physics | Is its matter-js `gravity` item good enough for draggable bodies in a piece, against writing the physics ourselves? |
| 4 | [ScrollFX](scrollfx.md) | Self-drawing line art | Do its plotter-style drawings (flow fields, harmonographs, contours) make a generative piece on their own? |
| 5 | [ElevenLabs UI](elevenlabs-ui.md) | Sound-reactive visual | Do `orb` and `bar-visualizer` react well to a looping audio file with no microphone, against audiocn's waveform? |
| 6 | [Relic UI](relic-ui.md) | Hardware controls and instrument panels | Is its procedural WebAudio sound convincing enough to use instead of sound files? |
| 7 | [Hazeglow](hazeglow.md) | Shader background or fill | Do its grain and dither-on-gradient looks give anything Paper shaders don't? |
| 8 | [AtomLoader](atomloader.md) | Dot-matrix display or loader | Do its CSS loaders match our DOM dots (Halogen Timer) closely enough to save writing patterns? |
| 9 | [Silicon UI](silicon-ui.md) | Hold to confirm | Does its hold-to-confirm (and `confirm-morph`) feel right, against one written with Motion? |
| 10 | [Terrae](terrae.md) | Dot globe or map | Do its arc and weather effects over MapLibre (no token) work for a map piece next to cobe? |
| 11 | [0nlyType](0nlytype.md) | Kinetic type | Do its text wakes and calligrams work as interactions, not just demos? |
| 12 | [Hairline UI](hairline-ui.md) | Morphing surface | Do its single-file morphs hold up against Motion layout animations we'd write? |
| 13 | [Eased](eased.md) | Video (MP4 compositions) | Does `demo-cursor` script a believable pointer for recorded pieces? |

Set aside (2026-12-04): [remocn](remocn.md) and [remotionui](remotionui.md). `npm run record` already renders a piece frame by frame on a frozen clock to an MP4, and Remotion only helps a piece written as a Remotion composition, which none are (NOTES 2026-12-02).

## How registries were chosen


The relevant registries from a pass over all 631 in [shadcn's registry directory](https://ui.shadcn.com/r/registries.json) (2 December 2026). Ones we can't make pieces with (AI chat kits, dashboards, tables, forms, auth, billing, editors) are skipped and not listed.

**How relevance was decided:** a registry is catalogued if the lab could plausibly make an alive interaction or a generative piece with it: motion, effects, fields, shaders, particles, 3D, sound, or rich or tactile controls. Plain business kits, ordinary charts, forms, auth, billing, editors and AI chat kits fail that bar however well made. Every registry was first judged from its directory description; the ones that passed were then read in full (site, registry index, repo), and 11 more were dropped on that closer read. A second look on 3 December at five borderline ones added @litt and @yiui; @kanpeki, @flightcn and @wick-charts stayed out.

**Registries marked "unavailable"** in shadcn's directory (63 on 2 December) aren't skipped for that alone, because the health check is often wrong. Each gets the same test, from its site or its GitHub copy. If its site, registry index and repo are all unreachable (a lapsed domain, a paused deployment, no DNS), it's left out and noted in the comparison or gap list. If it comes back, it's judged like any other. On 3 December: animbits, loadercn, heyompatil and darx were unreachable. ElevenLabs UI's site refused automated requests, so it was read from its GitHub copy and catalogued.

**Before skipping a registry with a dull description, read its item names** in its `registry.json`. Bland descriptions hid @clover-ui's and @abushaidislam's effect pieces in the first pass.

## Authoring tools and references

Apps and reference sites, not code libraries, so they get a line here rather than an entry. Checked from their public pages on 2 December 2026; none tried. [Rive](rive.md) and [Unicorn Studio](unicorn-studio.md) have entries.

| Tool | What it gives the web | Free plan for production? | Price |
|---|---|---|---|
| Spline | 3D scenes: embed, or `@splinetool/runtime` (WebGPU/WebGL) | No: free web exports are watermarked; code export needs Pro | Hobby $12–15, Pro $25–30, Max $60–70 per seat a month |
| Jitter | Video, GIF and Lottie exports (play Lottie with a separate player) | Free exports are 720p and appear watermarked | Paid tiers per editor; prices didn't load |
| Lottie Creator (LottieFiles) | Lottie JSON and dotLottie (with state machines), GIF, video | Free plan has export limits (the page is inconsistent) | Not read |
| Lottielab | GIF and MP4 free; Lottie export and CDN hosting on Pro | No Lottie export on the free plan | Pro per editor; price didn't load |
| [Codrops](https://tympanus.net/codrops/) | Tutorials on experimental effects: technique reference, not a library | n/a | Free (the site refused our fetch; read it in a browser) |
| [Motion Zajno](https://motion.zajno.com/) | Motion vocabulary: easing, offset and delay, fade, transform and morph, masking, dimension, parallax, zoom | n/a | Free; all rights reserved |

## Pieces made with custom techniques

Some looks in our pieces use no library beyond Motion: they're our own code. They count as "custom technique" in a recipe, and these pieces show how we did them. **The ones that won a comparison have their own entries**, with how to recognise them by eye: [Canvas 2D dot field](custom-canvas-dot-field.md), [Canvas 2D glyph field](custom-canvas-glyph-field.md) and [Card stack written with Motion](custom-motion-card-stack.md).

| Look | How | Pieces |
|---|---|---|
| LED dot display | DOM dots (`rounded-full` cells) lit by state | Halogen Timer |
| Pixel or particle field on a canvas | Canvas 2D, drawn each frame ([entry](custom-canvas-dot-field.md)) | Green Dot Terrain, Vibe Select (pixel canvas over Dots UI), Particle Toggle (particle shape morph) |
| Noise glyph field | Canvas 2D with simplex noise ([entry](custom-canvas-glyph-field.md)) | ASCII Field; the glyph-field comparison build |
| Goo join between shapes | SVG filter (`feGaussianBlur` + `feColorMatrix`) | Action Split |
| Glass and neon rim | Layered CSS (borders, gradients, blur) | Particle Toggle, Jelly Control |
| Hairline dark card | Tokens: 1px borders on a near-black surface | Collapsing Sidebar (partly) |

Motion-only looks (width morphs, blur text swaps, spinner to check, slot rolls, lead and trail stretch) are listed in [Motion](motion.md)'s "What we tried".

## Installing from shadcn registries

Every install or add goes through the install queue first (below): it runs in the main folder, commits the files shadcn wrote (`components/ui/`, `lib/`, `package.json`, the lockfile, `app/globals.css`, `components.json`) on `master`, and refuses `--overwrite`. Then, in an ordinary commit of your own, move the vendored files to `components/lab-vendor/<registry>/` and rewrite their `@/` imports. The folder records provenance: it shows at a glance which code came from which registry. (We publish MP4 recordings, not code, so licences never rule a library out; the licence on the "Source:" line is a plain fact.) Vendored files stay as installed, apart from a one-line, rule-specific `eslint-disable` at the top when they break our React Compiler rules. Free packages are fine to install, through the install queue (`npm run queue -- npx shadcn@latest add <item>` or `npm run queue -- npm install <pkg>@<exact version>`; rules in [scripts/README.md](../../scripts/README.md), "The install queue and the lock"), pinned to an exact version and recorded in the entry. Anything that costs money or needs an account waits for the user's yes, asked by whichever thread needs it. **Never leave a library's CSS in `globals.css`:** it's shared by every piece and built into each published one. If an item adds CSS there (tokens, `@utility` rules, font `@import`s), copy it into `components/lab-vendor/<registry>/<registry>.css` as a small Tailwind entry (`@reference` to `globals.css`, utilities only, `@source` on its folder and lab route), import that from the lab page, and send the main thread the exact blocks to remove. Dry-run before any install (`npx shadcn add <item> --dry-run`), because some items add CSS variables to `globals.css` (SmoothUI's tokens) or unused packages (Aceternity's `@tabler/icons-react`).

## How an entry is written

One file per library, `<library>.md`. A custom technique that wins a comparison gets an entry too, `custom-<name>.md`. Git stores them with LF line endings (a Windows checkout may show CRLF; the scripts read either).

**The front matter is exactly these 8 fields, in this order.** They are the 8 columns of the Notion row, and nothing else goes here.

```yaml
---
name:        # spelled exactly as recipes spell it; don't rename casually
use_it_for:  # one plain line: what you'd make with it, as an outcome
category: [] # 1 or 2 of the 25 categories in by-need.md; the first is the main one
tags: []     # 5 to 12, only from TAGS.md: what it draws and what you'd see
tried: no    # yes once we've run it ourselves (a lab page, a trial or a comparison build)
made_with: [] # approved pieces that use it, each "[Piece](artifact link) ([video](file:///…/showcase/videos/<piece>-round-N.mp4))"; unapproved rounds and lab trials don't count
link:        # the page where you can see it move
price:       # one plain line of today's facts: "Free", or "Free; Pro $249 one-off"
---
```

- **category:** big kits get "Kits and sections" plus at most one other. "Interface motion" is only for libraries where motion is the point and nothing more specific fits.
- **tried: yes** covers rejected libraries too (GSAP, p5.js). It isn't a recommendation; by-need.md says what to avoid and why.

**The text below is the Notion page, word for word.** Its sections, in order:
1. **What it is:** 2–4 lines, who made it, and a last line `Source: <repo> · <licence>`.
2. **How to recognise it:** what its output looks like on screen, what gives it away against look-alikes, and where to see it. Every point says whether it was **seen** (our frames, or its demos watched running) or **read** (from its pages only).
3. **What it can do, and what it can't:** each point marked seen or read.
4. **What we tried:** a dated log. Each entry gives the version, the pinned install command, the lab route, what we saw and what bit us. Kept as an empty heading until a trial happens, so `tried: no` means this section is empty.
5. **Not this:** only after a lost comparison: the job it lost and why, with a link to the comparison.

Experiments live on their own route at `app/lab/<library>/`. When you learn something about a library while using it, add it to that library's entry.
