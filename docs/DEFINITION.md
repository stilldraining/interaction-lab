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

### You paste a reference into the inbox
- A reference is a visual starting point: an X post, a video or an image.
- The inbox analyses it and documents it in the reference library, every time, so nothing you paste goes to waste.
- If the reference uses a library the lab doesn't know yet, that library is learned on the spot (see below), and the inbox waits for it before carrying on.
- The inbox describes the piece to you, then asks one question: **replicate, remix or document only?**
- Replicate or remix: the inbox passes the reference and its analysis to the making thread.
- Document only: it stays in the reference library for later.
- The inbox never makes anything itself.
- *(Option C of Claude's three, picked 2026-12-02.)*

### You choose to replicate a piece
- The result is almost an exact copy of the reference.

### You choose to remix a piece
- The lab understands everything about the piece (what it is, what it's made of), then changes it until it's its own thing rather than a copy.
- It keeps the same structure, with its own unique feel.
- You get one result.
- *(Getting remix right is difficult and important. Where structure ends and feel begins is still open.)*

### You don't like a remix
- You ask for another remix, and you get a new one.

### A reference uses a library the lab doesn't know
- The library is handed to the Libraries thread, which works out what it can do.
- The work waits until that's done, then carries on with the library now known.

### Nothing in the catalogue could have made a reference
- The inbox asks the Libraries thread to find a library that could, and waits for it. *(Option A of Claude's two, picked 2026-12-02.)*

### You play with a finished piece
- It's in an artifact, as the particle toggle is today.
- It works as a real control you can click, not just as a picture.
- The page shows the live piece on its stage, with a short sheet underneath: what it is, how it's built, which libraries, and a link to the reference post. *(Option B, 2026-12-02.)*
- How the page around the stage looks gets defined later, "once we are happy that we are actually able to achieve what we are doing here" (2026-12-02).

### You browse the reference library
- You see it as a Notion database you can browse and filter, with a row for each reference.

*(Add more moments as they happen.)*

---

## Areas

### The inbox
- A thread of its own, just for pasting things into.
- It analyses, documents and asks, as described above. It never makes anything.

### The reference library
- Every analysed reference goes in.
- **How analyses are organised** (Claude's suggestions, agreed 2026-12-02):
  - One analysis per concept, grouped under its post. The post holds where it came from, and each concept is a row in the library.
  - Every property is marked **structure** (a remix keeps it) or **feel** (a remix changes it).
  - Every property has the feel in plain words, then the exact values, each marked measured or estimated.
  - How it's built is worked out by looking at the piece and matching it against the library catalogue, not from the post's details, with how sure the match is.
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
- **How it's used:** it's the reference library the making thread draws on for anything it makes, so one piece can take its motion from one reference and its material from another. Any reference can also be marked as one to make.
- **Where it lives:** in this project, with each reference's analysis, frames and media ([references/](references/README.md)). A Notion database mirrors it for you. *(Option B of Claude's two, picked 2026-12-02.)*
- **The Notion database:** a new library in your Second Brain, under Work, next to Resources and Websites, so other projects can use it too. It shows a row per concept, filtered by kind, drawn with, material, motion feel, libraries, author and status. *(Picked 2026-12-02.)*
- **You can see where every piece is.** Each concept's status in Notion changes as it moves between threads: Analysing → Waiting on Libraries → Documented → To replicate or To remix → Making → In review → Replicated or Remixed. *(Agreed 2026-12-02.)*
- **What goes in first:** your hand-picked set ([references/hand-picked.md](references/hand-picked.md)), through the inbox, as the test of the analysis format. Once the format is right, the other references follow, with the pieces already rebuilt linked as what was made from them. *(Option C of Claude's three, picked 2026-12-02.)*

### Making
- One making thread, for interface pieces and generative pieces alike.
- Both kinds of piece go through the same flow: paste, then replicate, remix or document.
- It works from the reference and its analysis that the inbox hands over.
- Finished pieces are real controls, in artifacts, with clips in the formats you choose.

### Libraries
- The Libraries thread explores libraries, tries them, and documents what each can do, what has been made with it, and when to use it, so any thread can choose the right libraries for a piece.
- Requests come first: when the inbox or the making thread needs a library learned, that comes before anything else.
- In between, it explores on its own, choosing what to explore from what the reference library keeps calling for. *(Option C of Claude's three, picked 2026-12-02.)*
- Every catalogue entry says how to recognise the library by eye: what its output looks like on screen, with frames of what we made with it. That's what the inbox matches references against. *(Agreed 2026-12-02.)*
- It explores everything, whatever the licence. Nothing is published as code: the output is clips.
- The catalogue it has built so far carries on.

### The threads
- **Inbox:** new. You paste here.
- **Making:** new, briefed only from this file. It takes over the unfinished "Last signal" piece, and the Generative Art thread is retired.
- **Libraries:** the existing thread, re-briefed from this file.
- **This thread:** where you and Claude talk about direction. It's also the one place, apart from the inbox, where you talk to the lab. Finished pieces come here for your review, and Making's questions come here too. *(2026-12-02.)*
- **Only you decide a piece is finished.** It comes here "In review", next to its reference. You approve it, or say what's off and it goes back to Making with your notes. *(2026-12-02.)*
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
- **Pace:** one piece at a time, or several in parallel?
- **What "finished" means:** not defined yet. You'd rather focus on nailing the output.
- ~~**The Notion database:**~~ **Answered (2026-12-02):** a library under Work in your Second Brain, with the seven filters listed above.
