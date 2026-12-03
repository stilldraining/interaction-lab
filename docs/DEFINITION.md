# Interaction Lab: what it does

The definition of what Interaction Lab needs to do, built up from two angles:
- **moments of use:** what happens when you use it
- **areas:** what each part of the lab covers

**What, not how.** This file says what the lab needs to do. How it does it goes in [NOTES.md](NOTES.md) as ideas, and gets worked out as we build.

**Only what you've said.** Everything here comes from your answers in NOTES.md. Where an option was Claude's and you picked it, it says so.

**Grows as we go.** You don't yet know everything this lab will make (2026-12-02), so new moments get added as they happen, and the first runs through the flow will change this file.

**Status:** first version, 2026-12-02.

---

## What it's for

Interaction Lab is for Claude to produce with. You imagine things and Claude makes them, because you don't have the technical capability to build what you imagine and now, with Claude, you do. The lab's job is to give Claude the **knowledge** to make exactly what you envision.

**The two goals**
1. Make rich, "alive" interface interactions and generative art pieces.
2. Understand what libraries are available and when to use them.

**The quality bar is extremely high.** Rich UI is the kind only possible to make quickly since AI. The particle toggle is the strongest example so far.

**MVP first.** Get the bare minimum right and working, then build on top of it.

---

## Moments of use

### You paste a reference
- A reference is a visual starting point: an X post, a video or an image. **You paste it in the main thread.** *(From 2026-12-03; until then it went to a separate Lab Inbox thread.)*
- **The main thread asks you one question straight away: document, replicate or remix?** *(Your decision, 2026-12-03.)*
- **Document:** it's kept for later, to find again by look, make later, or borrow its feel in a remix. So it's saved, not analysed: **all its media downloaded**, the post's link, author and text, one line on what it is, and tags to find it by (kind, drawn with, material, motion feel, what it looks like, author). Its Notion row shows the real media: images as they are, videos as GIFs under 10 MB. No still, no measuring, no recipe. A background helper does it; you see "Documented: <name>, <Notion link>". Say "make that one" any time later, and its thread does the full analysis then. *(Your decisions, 2026-12-03; the GIF method is from your Video Grabber project.)*
- **Replicate or remix:** the main thread puts up a one-click card; you click it, and the reference gets its own thread. That thread analyses it, learns any library it needs first (waiting for Libraries), builds it, and you review it there. *("analyzing the reference should be done by the agent that spawns as a thread", 2026-12-03.)*
- Every analysis follows the same guide ([briefs/analyse.md](briefs/analyse.md)) and works out how we should make it (see "How it's built" below).
- *(The first version, 2026-12-02, had a separate inbox thread that analysed first and asked afterwards. Replaced 2026-12-03.)*

### You choose to replicate a piece
- The result is almost an exact copy of the reference.
- Its text is copied exactly. Only brand names, logos and wordmarks get neutral stand-ins of the same length, weight and shape. *(Option A, 2026-12-02.)*

### You choose to remix a piece
- The lab understands everything about the piece (what it is, what it's made of), then changes it until it's its own thing rather than a copy.
- It keeps the same structure, with its own unique feel.
- You get one result.
- **Where the new feel comes from:** the piece's thread picks it, bold enough to be its own thing. It draws on the whole reference library (including the feel of another reference) and on your taste as recorded in NOTES.md. The piece's sheet says what feel it went for and what inspired it. When you give a direction ("make it glass"), yours wins. *(Claude's suggestion, which you left to Claude, 2026-12-02.)*
- *(Getting remix right is difficult and important. Where structure ends and feel begins is still open.)*

### You don't like a remix
- You ask for another remix, and you get a new one.

### A library we don't know looks like the best way to make it
- This happens when the post names one, or when the look clearly comes from a library rather than custom code.
- The library is handed to the Libraries thread, which works out what it can do.
- For replicate or remix, the work waits until that's done, then carries on with the library now known. For document only, nothing waits.

### Nothing in the catalogue fits
- If the piece looks like custom code, "custom technique" is a valid answer. It's described well enough to build from, and nothing waits.
- The reference's thread asks the Libraries thread to find a library only when one would plausibly do the job better than custom code, and waits for it only if you chose replicate or remix. *(Option A of Claude's two, picked 2026-12-02, narrowed by your answer on how it's built, 2026-12-02.)*

### Choosing which libraries make it 1:1
*(Your request, 2026-12-03: "know exactly which libraries are applicable based on a video or image i share and then make the call on which libraries to use to replicate it 1:1". Claude's proposal, adopted with the evaluator's changes, 2026-12-03.)*
- **What we can know.** Nobody can tell from a clip which library the author used; often it's custom code. What we can find out is which library gets closest to it. That's the call we make.
- **A shortlist, every time.** The reference's thread breaks it into parts and, for each part, lists 2–3 candidates from the catalogue's "by need" table, plus "write it ourselves". If nothing on the list has been tried, it first searches the registry directory for that need.
- **A comparison, only where it matters.** For a piece you chose to make, the Libraries thread compares the candidates. It does this only for parts where the library's look is the whole point: dither, glass, glyph fields, shader fills, 3D, particles. It skips:
  - plain interface motion, where Motion is the answer;
  - parts whose best pick was already confirmed on a reference like this one;
  - parts with only one plausible candidate.

  Before building anything, obvious misfits are ruled out by putting the reference next to each library's own demos. Most pieces need no comparison, or one.
- **How a comparison is judged.**
  - The moment and the time allowed are fixed before anything is built.
  - Every candidate, "write it ourselves" included, gets the same time to tune.
  - The question is how close each candidate can get once tuned, not how its defaults look.
  - It's judged on a short stretch of motion (10–30 paired frames on a frozen clock), not a single still.
  - The part's defining property is measured first, with our scripts.
  - A reviewer agent then sees the candidates unlabelled, in shuffled order.
  - The winners for different parts must run together (one clock, one canvas, the same browser).
- **The result.**
  - The winner goes into the recipe as "strong (won comparison)". It becomes "confirmed" only once the piece thread's final frame-by-frame check passes.
  - The side-by-side stays local, because it holds reference frames.
  - What each loser couldn't do becomes a "Not this" note in its catalogue entry.
  - The piece's thread starts from the winning trial build, rather than building that part twice.
- **Reopening.** If a piece's review flags the same part twice and tuning can't close it, that part goes back for a comparison.
- **The first comparisons test the method** on pieces we've already built, where we know the answer:
  - dot fields against the green terrain;
  - toast stacks against a1x45h;
  - glyph fields against the violet glyph web.

### You play with a finished piece
- It's in an artifact, as the particle toggle is today.
- It works as a real control you can click, not just as a picture.
- **It's the real piece.** Each piece is built in the project, and its artifact is produced from that same code by an export step, never re-made by hand. *(Option B, 2026-12-02.)*
- The page shows the live piece on its stage, with a short sheet underneath: what it is, how it's built, which libraries, and a link to the reference post. *(Option B, 2026-12-02.)*
- How the page around the stage looks gets defined later, "once we are happy that we are actually able to achieve what we are doing here" (2026-12-02).

### You browse the reference library
- You see it as a Notion database you can browse and filter, with a row for each reference.

*(Add more moments as they happen.)*

---

## Areas

### Where you paste
- In the main thread. It starts a thread for each reference, which analyses, documents, asks and, if you choose, makes it. *(2026-12-03; the Lab Inbox thread is retired and stays open until you archive it.)*

### The reference library
- Every analysed reference goes in.
- **How analyses are organised** (Claude's suggestions, agreed 2026-12-02):
  - One analysis per concept, grouped under its post. The post holds where it came from, and each concept is a row in the library.
  - Every property is marked **structure** (a remix keeps it) or **feel** (a remix changes it).
  - Every property has the feel in plain words, then the exact values, each marked measured or estimated.
  - **How it's built is a recipe: what we should use to make it,** not a guess at what the author used. It's worked out mainly by looking at the piece and matching it against the library catalogue. The post's text counts as supporting evidence when it says something. "Custom technique" is a valid answer. Each part says how sure the analysis is. *(Option B, 2026-12-02.)*
- **What each analysis captures** (Claude's starting list, which "sounds good to me so far"):
  - what it is, in one line, and what it's like to watch
  - what happens: its states in order, and how long each takes
  - how it moves: the feel, plus measured curves and timings where possible
  - what it's made of: surface, light, colour, type
  - what it's drawn with: dots, glyphs, particles, shaders, splats
  - sound, if any
  - how it's probably built: technique and libraries, and how sure the analysis is
  - what makes it good: the single idea it hinges on
  - what could be swapped: the properties a remix could change while keeping the rest
- **How it's used:** it's the reference library every piece thread draws on for anything it makes, so one piece can take its motion from one reference and its material from another. Any reference can also be marked as one to make.
- **Where it lives:** in this project, with each reference's analysis, frames and media ([references/](references/README.md)). A Notion database mirrors it for you. *(Option B of Claude's two, picked 2026-12-02.)*
- **The Notion database:** a new library in your Second Brain, under Work, next to Resources and Websites, so other projects can use it too. It shows a row per concept, filtered by kind, drawn with, material, motion feel, libraries, author and status. *(Picked 2026-12-02.)*
- **You can see where every piece is.** Each concept's status in Notion changes as it moves between threads: Analysing → Waiting on Libraries → Documented → To replicate or To remix → Making → In review → Replicated or Remixed. *(Agreed 2026-12-02.)*
- **The first five are checked by you.** Each analysis comes to the main thread as a short summary: what the piece is, what makes it good, the recipe, what was marked structure and what feel, and anything guessed. You correct it, and the corrections go back into the format. The format counts as right once your corrections stop being about the format itself. *(Option A, 2026-12-02.)*
- **What goes in first:** your hand-picked set ([references/hand-picked.md](references/hand-picked.md)), through the inbox, as the test of the analysis format. Once the format is right, the other references follow, with the pieces already rebuilt linked as what was made from them. *(Option C of Claude's three, picked 2026-12-02.)*

### Making a piece
- **Each piece gets its own thread** (from 2026-12-03; the single Making thread is retired, its knowledge written into [briefs/piece.md](briefs/piece.md)). It's the same thread that analysed the reference, opened from the main thread's card when you pasted it. As many piece threads can run at once as you like. *(Your idea and decisions, 2026-12-03.)*
- Interface pieces and generative pieces alike go through the same flow: paste, then replicate, remix or document.
- The piece's thread works from the reference and the analysis it wrote itself.
- Finished pieces are real controls, in artifacts. (Clips are later, not MVP.)
- **The piece's thread checks its own work before you see it.** It compares the piece frame by frame with the reference, fixes what it can, and says what's still different when it hands the piece over. A replica is compared on everything; a remix only on its structure. *(Option A, 2026-12-02.)*

### Libraries
- The Libraries thread explores libraries, tries them, and documents what each can do, what has been made with it, and when to use it, so any thread can choose the right libraries for a piece.
- Requests come first: when a piece thread needs a library learned, that comes before anything else.
- In between, it explores on its own, choosing what to explore from what the reference library keeps calling for. *(Option C of Claude's three, picked 2026-12-02.)*
- Every catalogue entry says how to recognise the library by eye: what its output looks like on screen. That's what piece threads match references against. For a library we haven't used yet, the section describes its own demos and says so. Once we've made something with it, our own frames replace that. **Every entry gets this before the first run.** *(Agreed 2026-12-02.)*
- **Installs:** any thread can install free packages from the official package registry, pinned to an exact version and recorded in the catalogue. Spending money or creating an account always needs your yes, asked in the main thread. *(Option B, 2026-12-02.)*
- It explores everything, whatever the licence. Nothing is published as code: the output is clips.
- The catalogue it has built so far carries on.
- **You can browse it** in a 📚 Libraries database in your Second Brain, under Work, mirrored from the catalogue (the files stay the master copy). *(Option A, 2026-12-02.)*
- **It covers the whole shadcn registry directory,** all 631 registries, not only what your references call for. Only the ones relevant to the lab get catalogued, with full entries; the rest are skipped. *(Corrected by you, 2026-12-02.)* Requests from the Lab Inbox and piece threads still come first. *(Your direction, 2026-12-02.)*
- **You study the libraries too** (2026-12-03), so the Notion database has a view for each category.
- **What each library records** (agreed 2026-12-03): eight fields, the same in the files and in Notion: Name, Use it for, Category (one or two types; sets its views), Tags (5 to 12, from a shared tag list; what the agents search), Tried by us, Made with it (links to finished pieces), Link, Price. The written text under them in the file is the page you see when you open the row: what it is, how to recognise it, what it can and can't do (each point marked seen or read), what we tried, and "not this" after a lost comparison. No verdict, still or licence field. Which library to use for each job lives in one "by need" page, pinned beside the database. The files are the master; Notion only copies from them. Plan: [briefs/libraries-fields-plan.md](briefs/libraries-fields-plan.md).
- **It decides by comparing.** For each need the references keep calling for (dot and pixel fields, toast and card stacks, glyph fields and so on), it tries the look-alikes side by side and records which to use and why, in a "by need" table. Its "how to recognise it" notes only describe what can be seen on screen. *(Your yes to the evaluator's advice, 2026-12-03.)*

### The threads
- **Lab Inbox:** retired 2026-12-03. You paste in the main thread, which starts each reference's own thread. It stays open until you archive it.
- **Reference threads ("piece threads"):** one per reference you paste, opened from the main thread's card, briefed by [briefs/piece.md](briefs/piece.md). Each analyses its reference and, if you choose, makes it. *(2026-12-03.)*
- **Making:** retired 2026-12-03 after writing everything it knew into the piece brief, the scripts guide and a handover in each piece's file. It stays open for questions; only you archive it. Its pieces (toast stack, green terrain, Sonar, butterfly, deployment deck) each get their own thread.
- **Libraries:** the existing thread, re-briefed from this file.
- **This thread:** where you and Claude talk about direction and planning, and where questions that aren't about one piece come. It keeps the overview page current and, for now, looks after the shared setup files. *(2026-12-02; reviews moved to piece threads 2026-12-03.)*
- **Approved pieces are never overwritten.** A later change to something you've approved ships as a variant next to it. *(Your rule since 2026-10-11, kept 2026-12-02.)*
- **Only you decide a piece is finished.** You review it **in its own thread**, which shows "· in review" in its title and in Notion. You approve it, or say what's off and that thread goes back to work with your words, never asking you for specifics. *(2026-12-02; in the piece's thread from 2026-12-03.)*
- **The threads message each other directly.** That covers piece threads and Libraries, and every thread and this one. A message wakes a thread that is open but idle. *(Option B, 2026-12-02.)*
- **The files are the record; Notion is a view of them.** A thread that has been closed checks its queue in the concept files when it's opened again. If a thread is closed, you're the one who opens it and says "check your queue"; the main thread tells you when that's needed. Every hand-off expects a reply. *(Claude's recommendation from the second review, applied on your instruction, 2026-12-02.)*
- **Every thread works on the main project folder,** so all of them see the same files and reference media. Threads opened from a card sit in a copy of their own, so they run scripts and keep media in the main folder, and bring their file changes across by git (tested 2026-12-03). Each owns its own files and commits them: each reference's thread owns its own reference folder in `docs/references/` and its own piece, Libraries owns `docs/libraries/`, and the main thread owns the shared parts of `docs/references/` (its README, the template). *(Option A, 2026-12-02.)*
- **You tune and review a piece in its own thread.** It writes your words, verbatim, into the concept's notes. *(2026-12-02; reviews there from 2026-12-03.)*
- Every thread is briefed from this file and nothing else. *(From: "idk why we are giving it context it doesn't need", 2026-12-02.)*

### Later, not MVP
- **Clips of a piece.** The format is yours to change for each piece: square or rectangular, one clip or several, one generation or several. One post can hold several concepts, so one piece can need several clips. *(Your answer, 2026-12-02. Not MVP, 2026-12-02.)*
- **The look of the artifact pages** around the stage. *(Once making is proven, 2026-12-02.)*
- A "Post" button on each piece's artifact that records the clip and shows an editable preview of the X post. *(Your idea, 2026-10-11. You may still want it.)*
- A component hand-off for engineers. *(Parked, 2026-10-11.)*

---

## Open questions
*(Collected as we go.)*
- **Structure and feel in a remix:** where the line sits. To settle on a real remix.
- ~~**Pace:**~~ **Answered (2026-12-03):** as many piece threads at once as you like.
- **What "finished" means:** not defined yet. You'd rather focus on nailing the output.
- **When the MVP is proven** (Claude's recommendation, applied on your instruction, 2026-12-02; yours to change): one replica and one remix, each made through the whole flow (paste, analyse, make, review) and approved by you.
- **Structure-or-feel marks on every property:** kept for the first five. Then decide whether "document only" analyses need them. *(From the second review.)*
- ~~**Who should understand the libraries, Claude or you?**~~ **Answered (2026-12-03):** both. You'll study them yourself in Notion, browsing by category.
- ~~**The Notion database:**~~ **Answered (2026-12-02):** a library under Work in your Second Brain, with the seven filters listed above.
