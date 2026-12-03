# Library metadata: evaluation of the Category + Tags proposal

Evaluator, read-only, 2026-12-03. Sources: all 268 entry files in `docs/libraries/` (front matter checked by script), `docs/libraries/README.md`, `docs/DEFINITION.md`, `docs/briefs/`, `docs/references/` (8 concepts), and every row of the Notion database (all 269 rows pulled through the saved "Default view").

## The short answer

- **Agree with the core:** one or two categories from a fixed list, plus open tags, replacing Notion's "Category", "Good for" and "Layers". Today's Notion "Category" is already overloaded: 94 of 268 libraries have 3 or more categories, and "Interface motion" (101) and "Controls and readouts" (98) each hold over a third of the catalogue. A cap of 2 fixes that.
- **Change 1 (most important): put Category, Tags and "Use it for" in the files, not only in Notion.** Today Notion's "Category" and "Good for" exist only in Notion; no file has them. The files are meant to be the master copy, so the labels you'd browse by would be lost if Notion were rebuilt, and agents (who read files, not Notion) can't use them.
- **Change 2: tags only help agents if the inbox is told to use them.** No brief or definition mentions `good_for` or tags. The inbox shortlists from the "By need" table only. Add one line to the shortlist step: "also search the catalogue's tags for each part."
- **Change 3: a tag list file plus shared words with the references.** Keep tags clean with `docs/libraries/TAGS.md`, and borrow the words the reference analyses already use ("Dots", "Pixels", "Glyphs", "Springy", "Stepped"…), so a reference's labels can be matched to library tags directly.
- **Change 4: adjust 3 of the 23 types** (details below): a home for pixel art, retro and paper styles; a clearer line between dot fields and dot-matrix loaders.
- **Your question about other metadata:** both of the things you named already exist in Notion. "Link" is the homepage or demo; "Use it for" is the one-line "what it's good for". Keep both. The fields to drop are Good for, Layers, Cost, Source and Updated.

---

## 1. Files vs Notion today

### Fields in the files (front matter)
Each of the 12 keys is present in **all 268** entries, in the same order: `name, url, repo, licence, cost, layers, install, status, verdict, good_for, tried_on, example`. All 268 also have the five body sections (What it is, How to recognise it, What it can do, What we made with it, When to reach for it). 17 have an extra "Not this" section.

### Fields in Notion (18 properties)
Name, Use it for, Link, Category (18 options), Good for (31 options), Layers (6), Status (5), Verdict (5), Cost (3), Price, Licence, Source (4), How to recognise it, Made with it, Still, Entry, Rank, Updated.

### Field by field

| File field | Notion property | Same meaning? | Drift found |
|---|---|---|---|
| `name` | Name | Yes | 7 names turned into web links by Notion (litt.md, viberdy.dev, illos.dev, registry.directory, movin.design, ui-feed.dev, microinteractions.dev) |
| `url` | Link | Yes | 0 mismatches |
| `repo` | — | not mirrored | fine; the user doesn't need it |
| `licence` | Licence | Yes (text copy) | none seen |
| `cost` | Price (text) **and** Cost (select) | Price = copy; Cost = a hand-made Free/Freemium/Paid guess | Cost is wrong in places: RemotionUI is free but marked Freemium (the paid thing is a separate product), Honest UI ("Free, $0"), PanelUI ("no paid tier found"), dotgrain and Hazeglow (paid tier only planned) |
| `layers` | Layers | Yes | 0 mismatches. Files mix "3D" (15) and "3d" (28); 2 files have none (registry-directory, shoogle) |
| `install` | — | not mirrored | fine, agent-only |
| `status` | Status | Yes | 0 mismatches. Notion has an extra option "Listed" that no row uses |
| `verdict` | Verdict | Yes | 0 mismatches |
| `good_for` (1–12 free phrases) | **not mirrored** | — | Notion's "Good for" is a different, fixed 31-option list, assigned by hand in Notion only |
| (none) | Use it for | — | Copied from the **README index table's** last column, not from front matter. Matches the README for 262 of 268; the 6 differences are small wording tweaks |
| (none) | Category | — | **No file field at all.** Notion-only, hand-assigned |
| `tried_on` | — | not mirrored | "Updated" is the sync date (all 2 or 3 December), not tried_on |
| `example` | — | not directly | "Made with it" comes from the body section, filled for all 56 tried/adopted libraries |
| body: How to recognise it | How to recognise it | shortened copy | 17 rows cut off with "…" |
| README "Try next" | Rank | Yes | matches for all 15 |
| — | Still | Notion-only | all 56 tried/adopted libraries have a still; no candidate has one (by design) |
| — | Entry | path back to the file | **broken in all 268 rows**: Notion turned `remocn.md` into a link to `http://remocn.md` (".md" is a real web domain ending) |
| — | Source | Notion-only (shadcn registry 222, npm 30, Other 10, GitHub 6) | low value, see §3 |

### Sync
- **There is no sync script.** The Libraries thread mirrors by hand through the Notion tools (`docs/briefs/libraries.md`, "Second job").
- **Even so, the mirror is accurate today.** Every one of the 268 files has exactly one row, with no duplicates, and status, verdict, layers and link match everywhere.
- **One stray row:** an empty row titled "Because at the moment, I think we have more metadata, don't we?". That's your message saved as a library by mistake. Delete it.
- **34 files have Windows line endings, the rest Unix.** This is harmless to read, but any future sync or lint script must handle both (my first script silently missed those 34).

---

## 2. The proposal

### Category (1–2 from 23): sound, with three edits

**Checked against the catalogue** (by searching the 268 `good_for` lists) **and the 8 analysed references:**

| Edit | Why |
|---|---|
| **Split dots clearly:** "Dot, pixel and dither fields" (generative fields: dot terrain, dither, halftone, pixel art) vs "Dot-matrix displays and loaders" (small readouts and spinners) | The proposal's "Dither and halftone" has no clear home for a dot terrain, which is neither halftone nor a loader. Pixels appear in 4 of 8 references (butterfly, day/night toggle, glyph web, dot terrain) and 18 libraries |
| **Add "Retro, paper and ink styles"** (or "Surfaces and styles") | About 15 libraries have no home among the 23: 8bitcn, react95-ui, ui95, nostalgia-ui, pixelact-ui (retro OS); mangacn, frame12, ephemera, plop-ui, doodle-icons (paper, ink, stickers); starseam (metal). "Glass" is the only material type. The references' own `material` filter already has Paper, Metal and Skeuomorphic |
| **Keep "Interface motion" from becoming the dumping ground** | Rule: use it only when motion is the point and nothing more specific fits. 170 files list the motion layer; today it already holds 101 rows. If it passes about 60, split out "Morphs and transitions" (37 libraries mention morph, 20 transitions; the By-need table has "Shape morph" and "Morphing surface" rows) |

- **Optional extra:** "Agent orbs and voice". 31 libraries mention agent, orb or voice, and Notion's Good for has "Agent UI" on 21 rows. It could also live as a tag under Shader or Sound. I'd make it a tag unless you find yourself looking for it.
- **Nothing redundant enough to cut.** Fonts (about 5) and Video (about 7) are small but earn their place: fonts are how pieces look, and your output is MP4. "Icons and line art" mixes UI icons with plotter-style generative drawing. That's acceptable, but "Line art" could be a tag inside it.
- **Big kits** (SmoothUI 278 parts, Magic UI and the like): make "Kits and sections" their first category, plus at most one standout category. Let tags carry the rest. Otherwise each big kit floods several views.
- **Line up categories with the "By need" table.** Agents shortlist from that table. Group its rows under the same category names so that your Notion view and the agents' table say the same thing. Each By-need row should be either a category or a tag (e.g. "Hold to confirm" and "Split-flap" become tags under "Controls and dials").

### Single vs multi category
- **Two, with the first one primary,** is right. Views filter on "contains", so a library shows in both of its views; the primary one decides where it's counted and how the By-need table groups it.
- One-only would misfile genuinely dual libraries (drei is 3D and Glass; Liquid Charts is Charts and Glass).
- Three or more is what broke today's Category.

### Tags: right idea; keep them clean like this
- **Risk 1: sprawl and synonyms.** Evidence that this happens: even the 6-value `layers` list drifted ("3D" vs "3d"), and Notion's list has both "Stacks and toasts" and a category "Toasts and stacks".
- **Fix:** `docs/libraries/TAGS.md`, listing every tag with its group, a one-line meaning and its look-alike words. For example: `glass — liquid glass, frosted, glassmorphism, refraction (use glass, add refraction only for real bending)`. Rules:
  - lower case, singular, the plain word you'd say;
  - search TAGS.md before adding;
  - a new tag needs two libraries, or a reference that asks for it;
  - 3–8 tags per library.

  The Libraries thread tidies TAGS.md after each batch. A tiny read-only check script (tags used in files but missing from TAGS.md) would catch slips.
- **Borrow fixed words for two of the three groups.**
  - **"What it's drawn with" and "how it moves":** use the reference library's existing lists (`docs/references/README.md`, Tags), i.e. Dots, Pixels, Glyphs, Particles, Shader, Splats, 3D mesh, Vector, Image, and Springy, Smooth, Snappy, Stepped, Simulated. An agent can then match a reference's front matter straight to library tags, which is the 1:1 job.
  - **Rendering tech:** a fixed short list (CSS, SVG, Canvas 2D, WebGL, WebGPU, Web Audio, Remotion).
  - **"What you'd see"** (split-flap, odometer, liquid glass…) is the only open group.
- **Risk 2: Notion's tag options.** Per `docs/briefs/inbox.md`, adding a new option means rewriting the property with **every** existing option listed, and any option left out is deleted from all rows. With 200+ open tags, that's a real chance of wiping tags across the database.
  - **Fix:** settle TAGS.md first and create all options in one go.
  - Add new tags in batches, from TAGS.md, never one by one mid-task.
- **Rendering tech matters to agents:** WebGL pieces can hang the Claude app (the Liquid Charts case), and the comparison winners must run on one canvas. Keep that group fixed, never invented.

### Views
- **Agree:** drop "Costs money" and the 18 old table views, and keep "Try next".
- **Lighter alternative to 23 separate tabs:** one "By category" list view grouped by Category gives the same browsing in one tab, and doesn't need a new view whenever a category is added or renamed. Do 23 tabs only if you prefer clicking tabs to scrolling groups.
- **Sort within a category by Verdict** (Adopt → Try → Idea bank → Watch → Skip), so the proven pick is on top. Consider hiding "Skip".
- **Stills:** the list layout won't show them as pictures, and only the 56 tried libraries have one. A gallery view of the tried libraries is where stills pay off; you asked for that on 2026-12-03 ("every library we've tried shows a still").

---

## 3. Other metadata: what helps someone decide

Judged by whether it helps **you** browse and study, or **an agent** pick a library for a 1:1 replica.

| Field | Verdict | Why |
|---|---|---|
| Link (homepage or demo) | **Keep** (both) | Already exists; the fastest way to see it move |
| Use it for (one line) | **Keep, and move into the files** as `use_it_for` | Your best list-view column. Today it lives only in the README index table, so it's maintained in two places |
| Category, Tags | **Add to the files**, mirror to Notion | See §2 |
| Verdict | **Keep** (both) | The decision itself |
| Status (tried by us) | **Keep** | The trust signal: tried, or only read about. Remove the unused "Listed" option |
| How to recognise it | Files: keep (agents' main matching tool). Notion: short version on the row page | Already there |
| Not this | **Files only** | Stops agents picking a look-alike; 17 entries have it, and DEFINITION says comparison losers get one |
| Still | **Notion, tried only** | Helps you by eye; a gallery view |
| Made with it | Notion row page | Nice context; long text |
| Rank | Keep, Try next view only | Works |
| Price | Notion row page (text) | Useful, rarely decisive |
| Cost (Free/Freemium/Paid select) | **Drop** | Duplicates Price, is guessed wrong in places, and its only view is being removed |
| Licence | Files; Notion row page at most | Your rule: licence never rules a library out |
| Source (shadcn/npm/GitHub/Other) | **Drop from Notion** | Helps neither reader; the files' `install` line covers agents |
| Layers | Drop from Notion (agree). Files: keep if you like, but fix "3D/3d" | **Nothing reads it today.** No brief or definition uses it; it's left over from the retired Atlas. The tags' "drawn with" group does its job better |
| Good for (Notion's 31 options) | **Drop** | Replaced by Category + Tags |
| `good_for` (file phrases) | **Replace** with `use_it_for` + `tags` | It's half one-liner, half tags; use it as the seed for both |
| Updated | **Drop**, or swap for Notion's automatic "Last edited" | A manual date that only records when the row was synced |
| Install, repo, tried_on, example | Files only | Agents need them; you don't |
| Renders with | As the fixed tag group (above) | Predicts browser trouble and whether pieces combine |

### Recommended final set
**(a) Files:** name, url, repo, licence, cost, install, status, verdict, **category** (1–2), **tags**, **use_it_for**, tried_on, example (plus layers if kept). Body sections unchanged, with "Not this" where there is one.

**(b) Notion:**
- **List-view columns:** Name · Use it for · Verdict · Status · Tags · Link.
- **Row page only:** Category, Still, How to recognise it, Made with it, Price, Licence, Entry, Rank (shown as a column only in "Try next").
- **Remove:** Good for, Layers, Cost, Source, Updated (optionally replace it with automatic "Last edited").

---

## 4. Other things you should know (ranked)

1. **Category labels live only in Notion.** If Notion is the only place a library's category exists, the "files are the master" rule is broken for exactly the thing you browse by. Write them into the files first, then mirror.
2. **The "Entry" link is broken on every row** (`http://remocn.md` and so on), and 7 library names became web links. Put the path in code format, or make Entry a link to the file on GitHub.
3. **A stray empty row** ("Because at the moment, I think we have more metadata, don't we?") should be deleted.
4. **Cost labels are guessed and partly wrong** (examples in §1). That's one more reason to drop the select.
5. **Stale documents describe other plans:**
   - `docs/OVERVIEW.md` says Libraries is waiting on your yes for "one 'What it makes' filter, three views (All, Tried by us, Try next)";
   - `docs/briefs/libraries.md` still says "102 entries" and lists the old fields;
   - the database is titled "🗄️ Libraries" while the docs say "📚 Libraries".

   Update these once you decide.
6. **Tags do nothing for agents until the inbox brief says to search them** (§2).
7. **Mixed line endings** (34 Windows-style files) will trip any future sync script unless it handles both.

### What's working well
- The mirror is accurate today, done by hand: 268 of 268 files, 0 drift on status, verdict, layers and links.
- Every tried library has a still.
- Every entry has the five sections, including "How to recognise it".
