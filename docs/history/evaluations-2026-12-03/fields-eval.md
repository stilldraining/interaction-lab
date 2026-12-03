# Libraries: what we record, and how a library gets analysed

Independent evaluator, read-only, 2026-12-03. I read DEFINITION.md, the last two NOTES sections, the Libraries and Inbox briefs, the catalogue README (By need, Try next, index, "How an entry is written"), cobe, dotgrain, beUI, Paper shaders, textmode.js, Motion, the custom dot field, all three comparisons, two reference analyses, `showcase/export/README.md`, the earlier evaluator's report and the live Notion schema (plus the cobe, dotgrain and beUI rows).

---

## The short answer

1. **One rule makes the files and Notion match exactly:** *the front matter is the Notion columns, and the written text below it is the Notion page body.* Same 8 fields in both. Same written sections in both. Nothing anywhere else.
2. **The knowledge agents need to match a reference** has one home for each kind of knowledge:
   - **words to search** (dots, glass, split-flap, WebGL) go in **Tags**;
   - **what it looks like, what it gets confused with, and what it can't do** go in **written sections** (the file body, which is also the Notion page body);
   - **which library is best for a job** goes in the **By need table**, and only there;
   - **the proof** goes in **comparisons/**.

   This gives each thing one home, and none of them is a column the user has to look at.
3. **Make Category and the By need table use the same list.** The ~25 categories and the By need rows say the same thing today in two different vocabularies: Notion has "Dot dither and halftone" while the table has "Dot, dither or pixel field". Make it one list. Then each Notion view (one per category) has a matching By need section that says which library to pick.
4. **The Libraries thread gets a 6-step method** (section 3). Its main accuracy rule: every claim says whether we **saw it running** or **only read about it**.
5. **Write a sync script.** Copying by hand has already drifted. For example, cobe's Notion "Made with it" says `app/lab/globe/_components/edge-globe.tsx:` (cut off mid-line), and 7 entries marked "tried" still say "Not tried yet" in their own text.

---

## 1. The field set

Eight fields, the user's list, nothing added.

| Field (Notion name) | File key | What it's for | Who uses it | Type | Filled by, and when |
|---|---|---|---|---|---|
| **Name** | `name` | The library's name, spelled exactly as reference recipes spell it | both | title / text | Libraries, when the entry is created. Never renamed casually: recipes in `docs/references/` point at it |
| **Use it for** | `use_it_for` | One plain line: what you'd make with it. Written as an outcome, not a feature list | both (it's the user's main column) | text | Libraries, at creation. Rewritten after a trial if the trial changed the picture |
| **Category** | `category` | 1 or 2 broad types from a fixed list of ~25. Decides which views it appears in. The first one is the main one | user browsing, plus agents to find the By need section | multi-select (fixed options) | Libraries, at creation. The list only changes with the user's yes |
| **Tags** | `tags` | Specific, searchable detail: what it draws, what you'd see, how it renders | agents matching, plus user filtering | multi-select (open, but only from `TAGS.md`) | Libraries, **after looking at it running**, not from its README |
| **Tried by us** | `tried` | Yes if we've run it ourselves (a lab page, a trial or a comparison build). No if we've only read or watched its demos | both: the trust signal | checkbox | Libraries, set to yes when the first trial lands, in the same commit as the "What we tried" section |
| **Made with it** | `made_with` | Links to **finished pieces** (published artifacts) that use it. Lab trials don't count; they're in "What we tried" | user browsing | text holding named links | Libraries, when Making publishes a piece (from `showcase/export/README.md` and the reference's `made:` list) |
| **Link** | `link` | The page where you can see it move: demo or homepage | both | URL | Libraries, at creation |
| **Price** | `price` | One plain line: "Free", or "Free; Pro $249 one-off". Today's facts only, no sale notes | user | text | Libraries, at creation |

**Why Made with it is a link and not a Notion relation:**
- Every finished piece has an artifact link, but not every piece has a References row. The older showcase pieces (Pill Nav, Halogen Timer and others) don't.
- A named link like `[Green Dot Terrain](https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj)` works the same way in the file and in Notion.
- The artifact's own sheet links back to the reference post, so you can still get from the piece to where it came from.

### The three libraries, filled in from their files

| Library | Use it for | Category | Tags | Tried by us | Made with it | Link | Price |
|---|---|---|---|---|---|---|---|
| **cobe** | A spinning dot-matrix globe with glowing markers and arcs between places, which can unroll into a flat map | Globes, maps and contours | dots · globe · world map · arcs · markers · glow · flatten to map · webgl | Yes | (none yet: the London globe in `/lab/globe` is a trial, not a published piece) | https://cobe.vercel.app | Free |
| **dotgrain** | Dither and ASCII looks laid over live page content: dithered backgrounds, images and video, plus a full control set drawn in dither | Dot, pixel and dither fields · Glyph and ASCII fields | dither · ascii · dots · glyphs · blue noise · bayer · square marks · image dither · video to ascii · webgl2 | Yes (two comparison builds, 3 Dec) | (none) | https://dotgrain.space | Free (a Pro registry is planned) |
| **beUI** | A big Motion kit of springy controls: popovers and modals that morph out of their button, wave and ruler sliders, slot-machine digits and a UI sound kit | Interface motion · Controls and dials | springy · morph · popover · modal · slider · rolling digits · text scramble · toast stack · dynamic island · ui sound · confetti | No | (none) | https://beui.dev | Free; Pro $249 one-off |

**What these three show:**
- **Today's files disagree with themselves.** dotgrain's front matter says `status: tried`, but its own text says "**Not tried yet**" and "Nothing yet", although two comparison builds exist. The new "Tried by us" plus a "What we tried" section fixes this: the check script fails the file if the two disagree.
- **beUI's price** carries a Black Friday sale that ended on 1 December. Price should hold today's facts only.
- **Where the per-job verdicts for these three live.** They are **not** on the row. They're in the By need table:
  - cobe is the pick for "Globes, maps and contours: dot globe";
  - dotgrain is the runner-up for dot fields, and in the Avoid column for glyph fields that flicker cell by cell;
  - beUI has no entry, because it hasn't been tried.

---

## 2. How the files hold it

### The top of each file (front matter)
Exactly the 8 fields, in this order and nothing else, so a script can copy them across blindly:

```yaml
---
name: dotgrain
use_it_for: Dither and ASCII looks laid over live page content; dithered backgrounds, images and video, plus a full control set drawn in dither
category: [Dot, pixel and dither fields, Glyph and ASCII fields]
tags: [dither, ascii, dots, glyphs, blue noise, bayer, square marks, image dither, video to ascii, webgl2]
tried: true
made_with: []
link: https://dotgrain.space
price: Free (a Pro registry is planned)
---
```

### Written sections below (identical to the Notion page body)

| Section | What goes in it | Replaces |
|---|---|---|
| **What it is** | 2–4 lines: what it is, who made it, and one plain "Source:" line with the repo and licence | today's "What it is", plus `repo` and `licence` |
| **How to recognise it** | What it looks like on screen, what gives it away against look-alikes, and where to see it. Each point is marked **seen** (our frames, or demos we watched running) or **read** (from its pages only) | today's section, made stricter |
| **What it can do, and what it can't** | Abilities and limits, each marked seen or read | today's section |
| **What we tried** | A dated log. Each entry gives the version, the pinned install command, the lab route, what we saw, and what bit us. Empty, with the heading kept, until a trial happens | `install`, `tried_on`, `example`, "What we made with it" |
| **Not this** | Only when a comparison says so: the job it lost and why, with a link to the comparison | today's "Not this" (17 entries) |

"**When to reach for it**" goes. It repeats "Use it for" and the By need table, and it's where advice goes stale. Anything in it that isn't repeated elsewhere moves into "What it can do".

### What happens to each existing front-matter key

| Key | Fate | Where it goes |
|---|---|---|
| `name` | **keep** | Name |
| `url` | **rename** to `link` | Link |
| `repo` | **move** | "Source:" line in "What it is" |
| `licence` | **move** | the same "Source:" line, as a plain fact. Not a field |
| `cost` | **rename** to `price` | Price (and tidy stale sale notes) |
| `layers` | **drop** | Nothing reads it (it's left over from the retired Atlas). Its "3D" and "sound" values seed tags |
| `install` | **move** | "What we tried" (the pinned command, by date) |
| `status` | **replace** with `tried` | adopted, tried and rejected become yes; candidate becomes no. "Rejected" is recorded as an Avoid row in By need, with the reason in the body |
| `verdict` | **drop** | Per-job picks go in By need. "Try" becomes the Try next list, which is the Libraries thread's to-do list, not a property of a library |
| `good_for` | **split** | Its first phrase seeds `use_it_for`; the rest seed `tags` |
| `tried_on` | **move** | the date heading of each "What we tried" entry |
| `example` | **move** | "What we tried" if it's a lab path; `made_with` if it's a published artifact |

### Where per-job verdicts live
In **one file, `docs/libraries/by-need.md`**, moved out of the README and arranged by the **same ~25 category names**:
- There's one section per category, with one row per job inside it. "Controls and dials" holds rows for hold to confirm, wheel picker and detent dial.
- The columns stay as they are: Pick · Runner-up · Avoid · Not tried yet. Each pick carries its evidence, either "won comparison (link)" or "proven in a piece (link)".
- **Mirror it to Notion as one page** pinned beside the database ("📌 By need"). The user browsing the Glass view opens it to see which glass library to use.
- It isn't a library row, so the one-to-one rule isn't broken.

---

## 3. How the Libraries thread analyses a new library

**The method, in six steps.** Each step says what it writes.

1. **Start from a need, not a name.**
   - A request (from the Inbox or Making) names a part of a reference, such as "flicker in a glyph field". Own exploration starts from a By need row with no proven pick.
   - Write down that need first. It decides the category and which By need row the result can change.
2. **Watch it run, then write the entry** (15 minutes, no install):
   - Open its demos and watch them running. If a reference is involved, put its frames beside them.
   - Write the 8 fields with `tried: false`, plus "What it is", "How to recognise it" and "What it can do". Mark every claim **seen** or **read**.
   - If it plainly can't make anything for the lab, don't write an entry. Add one line to the skipped list.
3. **Tag what you saw.**
   - Choose tags from `TAGS.md` only. Read it first, and reuse a word that already exists ("glass", not "glassy" or "frosted").
   - A new tag goes into `TAGS.md` in the same commit, with a one-line meaning.
   - Tag what it draws and what you'd see, not every item name: beUI has 237 items, and tagging all of them would bury the useful ones. 5–12 tags is usually right.
4. **Try it when it earns a try:** a request, the top of Try next, or an empty By need row.
   - Install it pinned, build `app/lab/<library>/`, and capture frames with the frozen-clock setup.
   - Write a dated "What we tried" entry, set `tried: true`, and switch "How to recognise it" to our frames.
5. **Change the By need table only on evidence.**
   - A comparison sets the pick, runner-up and Avoid entries, and writes "Not this" into each loser's entry.
   - A solo trial can fill an **empty** row as "proven in a piece", but it can't displace a pick.
   - "Not tried yet" can be filled from reading alone.
6. **Check, sync, commit.**
   - Run `npm run libraries:check`, then `npm run libraries:sync`, then commit.
   - When Making publishes a piece, it tells Libraries the artifact link, and Libraries adds it to `made_with` on every library the piece uses.

**Keeping tags clean: `docs/libraries/TAGS.md`.**
- **Four groups:**
  - **Drawn with:** the reference library's own words, in lower case (dots, pixels, glyphs, particles, shader, splats, 3d mesh, vector, image, plain ui). An agent can then match a reference's `drawn_with` straight to library tags.
  - **Material:** also the reference library's words (glass, glow, metal, paper, skeuomorphic, gradient).
  - **Renders with:** a fixed list (css, svg, canvas 2d, webgl, webgl2, webgpu, web audio, remotion). Agents need this, because WebGL can hang the Claude app, and the winning parts of a piece have to run together.
  - **What you'd see:** the open group (split-flap, odometer, globe, arcs, toast stack…).
- **Rules:**
  - Write tags in lower case and in the singular.
  - Look for an existing word before adding one.
  - A new tag needs one library plus a reason.
  - Never repeat a category name as a tag.
- **The check script** fails on any tag that isn't in TAGS.md.
- **The Inbox brief needs one line:** "for each part, also search the catalogue's tags for the part's drawn-with, material and what-you'd-see words". Without it, tags do nothing for the agents.

**The sync: write a script, yes.** Two parts:
- **`libraries:check`** (local, no Notion access) fails a file when:
  - its fields aren't exactly the 8, in order;
  - a category isn't on the list, or a tag isn't in TAGS.md;
  - `tried: true` has an empty "What we tried", or `tried: false` has one;
  - "Not tried yet" or "Nothing yet" appears in a tried entry;
  - a `made_with` entry isn't an artifact link;
  - a By need name doesn't match a file's `name`;
  - a file has Windows line endings (34 do today).

  This alone would have caught the dotgrain drift.
- **`libraries:sync`** writes each file's fields and body into its Notion row.
  - It keeps a local map from file to Notion page id (`docs/libraries/notion-ids.json`), so a rename doesn't create a duplicate row.
  - Through Notion's own API, setting a row's tag to a new name should create that option without rewriting the property's option list. That removes the "options get wiped" risk. Confirm it on one row first.
  - The catch: it needs a Notion integration key. That's free, but it's an access key, so **the user creates it and says yes**.
  - If the user would rather not, there's a fallback: the script writes the changes to a file, and the agent pushes them through the Notion tools. That is slower, and it still carries the option-wipe risk for tags.

**Why a script, when the earlier evaluator found the copying accurate?** It was accurate for the simple fields, but not for the rest:
- cobe's "Made with it" is cut off mid-line;
- dotgrain's "Made with it" is empty despite two builds;
- every "Entry" link is broken (`http://remocn.md`);
- 7 names became web links;
- 17 recognition notes were cut off with "…".

That's at 268 rows, with 270 files' bodies about to be added.

---

## 4. Migration, in order

1. **Back up Notion first.** Export every row to a JSON file in the project. **Category exists only in Notion today**, and the 56 stills only there too. Nothing gets deleted before this.
2. **Settle the two lists, with the user's yes on the first.**
   - The ~25 categories (a draft list is below), with the By need sections renamed to match.
   - TAGS.md, seeded from the `good_for` phrases, `layers` and the reference library's tag words.
3. **Write `libraries:check`.** It will fail on almost everything at first. That's expected, and it becomes the to-do list.
4. **Rewrite the front matter by script (mechanical):**
   - `url` → `link`; `cost` → `price`;
   - `status` → `tried`;
   - `repo` and `licence` → the "Source:" line;
   - `install`, `tried_on` and `example` → a "What we tried" stub;
   - `use_it_for` from the README index column (it matches Notion for 262 of 268);
   - `category` from the Notion backup, mapped to the new names and cut to 2;
   - fix line endings.
5. **Tags and the written sections (needs judgement):** agents in batches of about 30 files.
   - Pick tags from TAGS.md.
   - Fold "What we made with it" and "When to reach for it" into "What we tried" and "What it can do".
   - Mark seen or read.
   - Fix stale lines such as "Not tried yet".
   - Commit each batch.
6. **Fill `made_with`** from `showcase/export/README.md` and the References `made:` lists. Expect only around 10 libraries to have anything. The older showcase pieces' artifact links aren't all recorded in the project, so gather those first.
7. **Move By need and Try next into `by-need.md`.** Delete the README's five A-to-Z index tables: they repeat every field and are a third copy to drift. Notion and the files are the index.
8. **Notion, in this order:**
   - add the new properties (Tags with **all** options created in one go, Tried by us, the new Made with it), and change Category's options to the new list;
   - run the sync on 5 rows, and the user checks them;
   - sync the rest;
   - **only then** delete the old properties (Verdict, Status, Layers, Good for, Cost, Source, Licence, How to recognise it, Still, Entry, Rank, Updated);
   - build one view per category, sorted with Tried by us first;
   - delete the stray row ("Because at the moment, I think we have more metadata, don't we?") and the "Costs money" view;
   - add the "📌 By need" page.
9. **Update the words that describe the old shape:**
   - the Libraries brief (it still lists 14 old fields and "102 entries");
   - the Inbox brief (search tags);
   - the Making brief (send artifact links to Libraries);
   - the README's "How an entry is written";
   - DEFINITION.md, which says "every library we've tried shows a still". The user has now dropped stills, so that line has to change, in the user's words.

**Risks:**
- **Notion tag options get wiped.** Rewriting a multi-select through the current tools deletes any option left out, on every row. Avoid it by creating all options once, then letting the sync add new ones per row.
- **Category data is lost.** It exists only in Notion. Mitigation: step 1.
- **Stills are lost for good** when the Still property is deleted (56 images). If the user might want them back, keep the backup's file links, or download the images first.
- **Name drift.** Reference recipes and the References "Libraries" filter use library names. Don't rename during migration.
- **Notion may cap the options on one property** (I believe the API allows around 100). If TAGS.md grows past that, the sync will fail. Check this before seeding, and keep TAGS.md lean.

### Draft category list (25), aligned with By need
Interface motion · Morphs and transitions · Controls and dials · Hardware and instrument panels · Numbers and split-flap · Toasts and card stacks · Kinetic type · Glass and refraction · Shaders and backgrounds · Dot, pixel and dither fields · Dot-matrix displays and loaders · Glyph and ASCII fields · Retro, paper and ink styles · Particles · Physics · Fluid, cursor and distortion · 3D and splats · Globes, maps and contours · Charts and data · Line art and illustration · Sound and sound-reactive · Video and MP4 · Fonts · Kits and sections · Tools and directories

**Rules:**
- Big kits (SmoothUI, Magic UI) get "Kits and sections" plus at most one other category.
- "Interface motion" is only for libraries where motion is the point and nothing more specific fits.

---

## 5. Where I think the user is going wrong

1. **"One to one" shouldn't mean "no written text".**
   - If the rule is applied only to fields, "how to recognise it" and "what it can't do" have nowhere to live. Agents need those most when matching a reference to a library 1:1.
   - The clean fix is the page body: the same text in the file and in the opened Notion row, and never as a column. The user's list view stays at 8 columns.
2. **Without a verdict, a category view doesn't tell you which one to use.**
   - The Glass view will list about 15 libraries in no useful order. The user's goal 2 is "when to use them", and the answer lives in the By need table.
   - So that table must be reachable from Notion (the pinned page), and its sections must use the category names.
   - Sorting each view with "Tried by us" first helps too. This is the least the user should accept. If it still feels thin after a week of browsing, add one optional field, "Our pick for" (a multi-select of category names, filled only from By need), rather than bringing back a whole-library verdict.
3. **"Tried by us: yes" covers both good and bad.** GSAP, p5.js and Theatre.js were tried and rejected, so they get "yes" just like Motion.
   - That's fine only because the By need table's Avoid column says why.
   - Don't read "yes" as "recommended".
4. **"Made with it" will be empty for about 95% of rows.** Only about 10 finished pieces exist. That's honest, and better than counting lab trials as "made" (which is what today's Notion column half-does). Just expect it.
5. **"As many tags as fit" will hurt the agents.**
   - Tags only help if they mean something. A kit with 237 items tagged item by item matches every search.
   - Tag what it draws and what you'd see. Leave the full item list in the written text, where agents can still find it.
6. **Dropping the still** removes the only picture from the Notion database. That's the user's call, and the Link opens the live demo. But DEFINITION.md says the opposite, so it needs updating.
