# Interaction Lab: notes

Raw ideas and context, in your words, with the date you said each thing. **Status: collecting ideas and context only.** Nothing here is decided. What gets agreed goes into DEFINITION.md, which comes next.

Anything that's my reading rather than yours is marked *Claude's note*.

---

## Context

### The name
- Started as an unnamed project, renamed **UI Interaction Replicator** (2026-10-21), then **Interaction Lab** "because it's becoming more than just UI interaction replication" (2026-12-01).

### Why it exists (2026-12-01)
- Skeuomorphic design gave way to flat design. Now, because AI agents can write the code, people are "bringing life back into their designs and adding complexity to simple screens in a modern way".
- "It used to take days to build these things, and now the agent can build it, and we can iterate, and we can produce really rich UI."
- "The tools are all there, and the AI models are there. You can help me understand how to take a thought that I have and create something that's visually possible now that otherwise wouldn't be."
- The people making the work you admire "are using libraries and agents to create this, so there's no reason why we can't do this either. We have the same dataset that they have. We just have to find what to use."

### Who it's for (2026-12-02)
- "The Interaction Lab is for you, as the agent Claude, to produce with. My objective is to give you the tools so that you can produce what I want you to."
- "Because we are in the era of AI right now, I can use you as a tool to produce things that I imagine. Whereas before, I wasn't able to do that because I don't have the technical capability to create what I imagine, I now do have that capability with you."
- How you made this kind of work before the project doesn't matter here.

- **It's knowledge, not tools** (2026-12-02): "It's not about me giving you the tools. It's about giving you the knowledge."

### Where ideas come from (2026-12-02)
- "It usually arrives from a post I've seen or some kind of visual reference."
- That's where the remix idea came from: "we could take something and understand all of its properties and then remix it."

### An inbox for things you love (your idea, 2026-12-02)
- "Have an inbox where I can post things that I love, and then we analyse it and save it, document it somehow."
- **Where it lives** (2026-12-02): an inbox thread, its own session within this project. "I think it would just keep things straightforward. Whenever I paste a reference, you're like, 'Oh, okay, what do you want me to do with this?'" *(Earlier you'd wondered about the Second Brain inbox. Claude's options were your Second Brain, chat, or both.)*
- **What the analysis is for:** "This is very important for us to get right because there are a lot of things it could tell us about it. We need to make sure we are breaking it down into things that are valuable to you in terms of being able to understand what you are looking at. And being able to know how to replicate it or to remix it."
- "So that I can share a post with you, and you understand everything about it and how to recreate it and what libraries to use. Therefore, you'll understand immediately how to remix it and create it differently without even having to replicate it."
- **Ask or just know?** (2026-12-02): you weren't sure whether the inbox should ask what to do or just know. "I feel like it should just present me with two choices. I just want to make sure that everything I paste just gets the most value out of it."
- **What happens when you paste** (2026-12-02): a piece always starts from a visual reference: an X post, a video you send, or an image. "I expect you to analyse it and understand it, and describe what it is to me, and then ask me: 'Do you want to replicate this piece? Do you want to remix this piece, or do you want to document this piece only?'"
  - Replicate or remix: it's documented too.
  - Document only: it's documented, "so you can refer to it later".
  - *Claude's note:* since every paste gets documented, the question is really whether to make something from it, and if so whether to replicate or remix. That may be your "two choices".
- **What happens to saved posts afterwards** (2026-12-02): all three of Claude's options. Every analysed post goes into a reference library that I draw on whenever we make anything, so a piece can take its motion from one post and its material from another. Any saved post can also be marked as one to make.
- **What the analysis captures:** Claude's starting list, which "sounds good to me so far" (2026-12-02):
  - what it is, in one line, and what it's like to watch
  - what happens: its states in order, and how long each takes
  - how it moves: the feel, plus measured curves and timings where possible
  - what it's made of: surface, light, colour, type
  - what it's drawn with: dots, glyphs, particles, shaders, splats
  - sound, if any
  - how it's probably built: technique and libraries, and how sure I am
  - what makes it good: the single idea it hinges on
  - what could be swapped: the properties a remix could change while keeping the rest

### The two goals (2026-12-02)
1. Make rich, "alive" interface interactions and generative art pieces.
2. Understand what libraries are available and when to use them.

"The rest is noise you have introduced." *(Said about the extra goals I had listed: building from parts, replicating, posting.)*

### What you want to produce
- **Rich UI from simple parts** (2026-12-01): "imagine a design system, and you imagine the components it has within it. We just basically create really simple components, single-interaction components nested together to create a piece of UI and create a rich UI interaction from it."
- **Generative art** (2026-12-01): pixel-art Gaussian splats like eddietree's ("sdfs → gaussian splats placed along the surface → pixel post processing"). dakshpixelup's art is "really cool generative art that would be easy to produce if you knew what libraries to use".
- **The output** (2026-12-02): MP4s posted to X. Nothing is published as code. "We aren't publishing anything? We are only going to be creating mp4s and putting them on twitter?"

### References
- **Your hand-picked set** (2026-12-02): [references/hand-picked.md](references/hand-picked.md). You went through everything and "handpicked the ones that I think are the most awesome", so I could "understand what we want to be able to produce". Your notes on them:
  - Navedux and stoicdesignn: "really awesome"
  - dakshpixelup and iliazolotukhin: "really awesome posters"
  - disarto_max: "static but cool ui shots over artistic backdrops"
  - recentdesign: "subtle sending animation"
- **What you said about references in general** (2026-12-01): "We might not even need to do the read part, but I just think it will help if we use a reference to see what people are already creating."
- **What you noticed in them** (2026-12-01):
  - kaolti's toggle: "very 3D and high fidelity, with a very, very refined visual design … it's no longer flat design. It's introducing life back into design."
  - The shadcn post: "awesome", and "I think it's using the shadcn UI SDK".
- *Claude's note:* my analysis of the hand-picked set is in [studies/reference-analysis.md](studies/reference-analysis.md). It's my reading, not yours, and it isn't agreed.

### How references have been used so far
- **Grabbing a post** (your idea, 2026-10-11): "if I share a twitter post URL into this claude code chat, then you are able to view the media attached to the post … and you can then take screenshots of every state … to build your reference library for replicating/reimagining the motion." The video-grabber project shows how to get the media.
- **Teardowns** (your idea, 2026-10-24): "not only do I want to be able to replicate UI interactions like we currently do, but I also want to be able for us to analyse an interaction and instead of replicating it, attempt to understand what they are doing from a coding perspective to achieve the intended effect … some people use specific libraries to achieve certain effects easier, some people just create those libraries from scratch."

### Libraries
- **Exploring them** (2026-12-01): "we need to start exploring these libraries and how we can utilise them … Sure, we can handwrite code, but … there are a lot of libraries out there."
- **Documenting them** (2026-12-01): once the library thread "explores what it can do and what it can make with it, that it documents that. In the future, when we are trying to replicate a piece of UI or we're trying to create some rich UI interaction or generative art piece (whatever we're trying to create), it can reference the libraries that we have and understand what they can do and what can be made with them, and understand which ones it might want to utilise."
- **Second Brain** (2026-12-01): you're building a Second Brain in Claude Code, with a database these libraries can go into "so we can always reference them". It isn't ready yet. "We can take our time with this."
- **Licences** (2026-12-02): the library thread "should be exploring absolutely everything regardless of licensing."
- **Where to look:** your Second Brain's tools and resources (2026-12-01). Shadcn's registry, "maybe a good place to find other cool libraries" (2026-12-02). skecher-ui.com, "might be useful" (2026-12-01). Dots UI, for vanjek's particle select (2026-10-12).
- **Motion+** (2026-10-11): you wanted to know how Motion was being used, because you "need to make the decision on whether to purchase the motion +". *(Not decided.)*

### Replicate and remix (2026-12-02)
- **Remix:** "taking the piece, understanding its characteristics (what it is, what it's made up of, everything about it), and then essentially randomising it so that it becomes unique and not a replication of the reference. It becomes its own thing. It's like putting a different feel. It'll still structurally be the same, but it will have just its own unique feel."
- "It's quite difficult. It's quite important we get this right."
- **Where structure ends and feel begins:** you're not sure yet (2026-12-02).
- **How many results:** a remix gives you one (2026-12-02).
- **When you don't like a remix:** you ask for another remix (2026-12-02).
- **Replica:** "almost an exact copy."
- **Pieces are real** (2026-12-02): they work as real controls you can click, not just pictures in a clip.
- **Generative pieces follow the same flow** (2026-12-02): paste, then replicate, remix or document.
- **Where you play with a finished piece** (2026-12-02): within an artifact, as with the particle toggle today.
- **A library we don't know yet** (2026-12-02): it gets learned on the spot. The library is handed to the Libraries thread, which works out what it can do, and the work waits until it's finished before carrying on.
- **The inbox doesn't make things** (2026-12-02): "the inbox thread should not do the making. It should pass it on. Inbox thread is literally just for me to paste things." Whether it passes things on at all, you weren't sure: "What do you think?"
- **What the inbox does** (2026-12-02): option C of Claude's three.
  1. It analyses and documents every paste, calling on the Libraries thread when a library is new.
  2. It describes the piece and asks: replicate, remix or document only.
  3. For replicate or remix, it passes the reference and its analysis to the making thread.
  4. It never makes anything itself.

  *(The other options were A, it only collects, and B, it analyses and documents but never asks.)*
- **Seeing the reference library** (2026-12-02): "I want you to visualise the reference library somehow. Perhaps we make a Notion database, for example, or some kind of artefact that continuously gets updated. I think a database to begin with probably makes sense."
- **What the Libraries thread does** (2026-12-02): option C of Claude's three. It learns libraries on request from the inbox or the making thread, and a request always comes first. In between, it explores on its own, choosing what to explore from what the reference library keeps asking for. *(The other options were A, only on request, and B, only exploring on its own.)*
- **Where the reference library lives** (2026-12-02): option B of Claude's two. The project holds the library: each reference's analysis, frames and media stay here, where the threads work with them. A Notion database mirrors it, with a row per reference for you to browse and filter. *(The other option was A, Notion as the library itself.)*
- **One making thread** (2026-12-02): "there should probably be one thread … for creating."

### The next level (2026-12-02)
- "A lot of them were good, but I think we're taking it to the next level now, where I'm talking about producing rich UI that has only been possible to produce rapidly since AI."
- The particle toggle is "the strongest example that we've done so far that is rich UI": https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR

- *Claude's note: why the toggle is the next level* (you asked me to answer this, 2026-12-02):
  - **Every layer is working at once in one small control.** The switch behaves like a switch. The knob stretches as it travels. The knob is glass with a glowing rim and a haze. The icon is made of particles.
  - **The change happens inside the marks.** The moon breaks into particles and they re-form as the sun. It isn't a crossfade between two pictures.
  - **Light carries the state.** The rim and haze glow violet at night and gold by day.
  - **The whole world changes,** not just the control: the stage goes from night to day.
  - **The earlier pieces mostly worked in one layer:** layout motion (a highlight sliding, a width changing, text swapping) on flat surfaces. The toggle gets its life from material and from what it's drawn with.

### The quality bar (2026-12-02)
- What "finished" looks like isn't defined yet: "I think we focus on nailing the output."
- "We just need to make sure you have all the knowledge resources in place to output exactly what I'm envisioning. The quality bar is extremely high."

### Your taste, from feedback on the pieces we built
- **Motion should grow, not stick** (2026-10-11): pressing a nav item "feels like I am peeling on a sticker. I'd like it to feel more as though the background is growing into place."
- **Subtle and refined** (2026-10-11): "make it feel a bit more subtle/refined."
- **Jelly and gooey** (2026-10-12, 2026-10-13): "it doesn't really feel very 'jelly'"; "the reference kind elements join together when they get close"; "a bit more gooey".
- **Dark and glass** (2026-10-12): "put it on a dark background and make the UI 'glass'."
- **Closing matters as much as opening** (2026-10-12): you didn't like a close animation because "the outer container is so close to the other on close".
- **Rebuilds can improve on the original** (2026-10-11): "it's almost an exact copy if not improved."
- **Don't lose what you liked** (2026-10-11): "why did u eliminate the baseline snap version I was happy with also?"

### Thinking in MVP (2026-12-02)
- "I'm just thinking in terms of MVP and just getting it right: getting the bare sort of what we need right now solidified, and then building on top of it once it's working."
- **The Post button** (your idea from 2026-10-11): you may still want it in the future, but not for the MVP.

### Output formats (2026-12-02)
- "I should be able to change it if I want it to be square, rectangular, single post, multiple post, a single clip, multiple clip, single generation, multiple generation. Because sometimes posts that I share, for example, have more than one concept on them."

### The threads (2026-12-02)
- **Making:** a new Making thread, briefed only from DEFINITION.md. The unfinished "Last signal" piece is handed to it, and the Generative Art thread is retired. Replicator was never started, so it simply isn't. *(Option A of Claude's two.)*
- **Libraries:** the existing thread stays and is re-briefed from DEFINITION.md. Its catalogue is in files, so nothing is lost. *(Option A of Claude's two, "if you think that's logical".)*
- **Inbox:** a new thread.

### Foundations first (2026-12-02)
- "Everything should exist before the first run that needs to exist, that we're going to have ultimately. We want to have all the foundations in place, so the structure we're building on top of is right."

### The analysis format (2026-12-02)
Claude's four suggestions, agreed:
1. **One analysis per concept, grouped under its post.** The post's page holds where it came from: link, author, text, media. Each concept in it gets its own analysis, and each concept is a row in the library.
2. **Every property is marked structure or feel.** A remix keeps structure and changes feel. Correcting the marks on real references is how we find where your line sits.
3. **Two levels for every property:** the feel in plain words, then the exact values, each marked measured or estimated. Remixes need the words; replicas need the numbers.
4. **How it's built, with how sure the analysis is.** Your change: "We should be able to know that based on our library. The fact that we have so many libraries, we should be able to know which ones are applicable just by looking at it. Just by looking at it, we shouldn't need to look at the post details and stuff."

- **Recognising libraries by eye** (2026-12-02): yes to Claude's suggestion. Every catalogue entry gets a "how to recognise it" section: what the library's output looks like on screen (the visual signature that gives it away), with frames of what we made with it as examples. It's the knowledge the inbox matches against, and it's the Libraries thread's job.
- **When nothing matches** (2026-12-02): option A of Claude's two. The inbox asks the Libraries thread to find a library that could make it, and waits. *(The other option was B: note "no match", describe the technique, and carry on.)*
- **Notion filters** (2026-12-02): Claude's suggestion, agreed when you asked what made sense logically. The filters are kind, drawn with, material, motion feel, libraries, author and status, each with a fixed list of tags that only grows on purpose.
- **Recording what we made** (2026-12-02): Claude's suggestion, agreed. When something is made from a concept, its analysis records what matched, what fell short and what fixed it. Anything learned about a library also goes into that library's catalogue entry.
- **The template** (2026-12-02): written in [references/](references/README.md).
  - Two of Claude's additions, both agreed (2026-12-02):
    - A **Layout** section, for arrangement, sizes and spacing, because a replica needs it.
    - "**Confirmed**" means we've made it ourselves with that library and it matched. Since how it's built is judged by looking, not by reading the post, confirmation comes from our own making.

- **Where the Notion database lives** (2026-12-02): a new library in your Second Brain, under Work, next to Resources and Websites. "Why put it in a page within work when it can just be a database that sits under work and then might be able to be referenced by other projects in the future?" *(Option A of Claude's three. Claude had suggested C, a database on an Interaction Lab project page registered in the filing rules.)*

- **The Notion database, made** (2026-12-02): called 🎞️ References (your choice) and created under Work. It's listed in your Second Brain's filing rules (`notion-agent/rules/libraries.md`) and in the second-brain lookup skill. `/add` doesn't file into it: rows come from the Interaction Lab inbox.

### How the threads hand work to each other
- **You see the hand-offs in Notion** (2026-12-02): when the inbox passes a piece to the Making thread, its status changes in Notion as it moves along, rather than you only hearing when it's done.
- **The statuses** (Claude's proposal, "yes, that covers it", 2026-12-02): Analysing → Waiting on Libraries → Documented → To replicate or To remix → Making → Replicated or Remixed.
- **You decide when it's finished** (2026-12-02): "I want to find out here first because I should be the one that says if it's finished or if it's not good enough, and we have to iterate on it."
- **In review** (Claude's proposal, agreed 2026-12-02): when Making thinks a piece is ready, it comes to this thread with the artifact next to the reference. You approve it (Replicated or Remixed), or say what's off and it goes back to Making. Your notes go into the concept's "What we made from it".
- **Questions come here too** (2026-12-02): when Making has a question partway through, it asks in this thread, not its own.

### How a piece gets made
- **The artifact page** (2026-12-02): option B of Claude's three. The live piece on its stage, with a short sheet underneath: what it is, how it's built, which libraries, and a link to the reference post.
- **The page's look** (2026-12-02): "we can define the artifacts presentation layer that surrounds the stage once we are happy that we are actually able to achieve what we are doing here."
- **Libraries per piece** (2026-12-02): "shadcn and motion are our favourite things. but we dont have to use them." Option B of Claude's two: for this project, the catalogue decides per piece, and the fixed stack in the shared rules is just some of its entries.
- **The old reference rules go** (2026-12-02): yes to replacing "Recreating a UI from a reference" (a SPEC.md in `reference/`, then screenshot comparisons) with the reference library and your review. Both are written into CLAUDE.md as project-specific overrides. The shared rules themselves are untouched.
- **Three foundations, yes to all** (2026-12-02):
  - The finished particle toggle is now in master.
  - The Libraries batch is merged (53 registry entries and the instrument panel).
  - The Libraries thread's first job, once re-briefed, is a "how to recognise it" section in every catalogue entry, before the first run.
- **Clips aren't MVP** (2026-12-02): "dont worry about this i told u it was not MVP." *(Claude had asked about recording clips again, after you'd already put them with the Post button for later.)*

### The first run (2026-12-02)
The first five references to go through the inbox, picked by you to start with (the rest of the hand-picked list is not a queue; you reminded me, 2026-12-03):
- https://x.com/a1x45h/status/2125954480701329717 (agent task cards stacked in depth)
- https://x.com/dakshpixelup/status/2122713964056637514 (deep-tech art direction: dot-grid contour fields)
- https://x.com/dakshpixelup/status/2127364588459200705 ("more ascii": a landing page hero with scanning rings)
- https://x.com/Navedux/status/2119808000768741439 (dot-matrix butterfly with HUD reticles)
- https://x.com/stoicdesignn/status/2127646050039267684 (deployment card stack with dot-matrix progress)

### Showing the work
- **One page per piece** (2026-10-11): an artifact "can also be seen as a published document showcasing the component and we could have a single artefact for each component/design we replicate."
- **A "Post" button** (2026-10-11): it records an MP4 of the interaction and turns the page into "an editable preview of the X post".
- **Documents are Markdown** (2026-12-01): "we could just produce Markdown documents for this sort of stuff." You found the styled document pages inconsistent and ugly.

### How you want to work
- **Threads** (2026-12-01): the building happens in other threads "so I can continue to talk to you like this". Generative art is its own thread. You renamed the UI thread "Replicator". Libraries is its own thread.
- **Plain English, concise** (several times).
- **Take our time** (2026-12-01, 2026-12-02): "Let's do it properly and take our time with it."
- **Planning first** (2026-12-02): you started another project with planning documents, and "the way that I started this project was way better". This file follows that.
- **No opinions on the industry** (2026-12-01): "I'm not asking you to really have an opinion on Figma."
- **Briefs with only what's needed** (2026-12-02): "idk why we are giving it context it doesn't need in the first place."

### What exists today
This is context, not a plan. None of it is agreed as the way forward.
- **About 15 rebuilt interactions** from references, each with a showcase page. Among them: pill nav, code input, create group, jelly control, vibe select, halogen timer, action split, reveal to copy, segmented nav, ASCII field and collapsing sidebar.
- **Tools:**
  - the reference grabber (an X post into states and timings);
  - a recorder (a page into an MP4);
  - a motion analyser (which spring or easing curve a clip uses);
  - one teardown (stackedlol's ASCII sharks).
- **Generative art:** Splat Garden (a pixel-art splat scene). "Last signal" is in progress in its thread.
- **The particle toggle:** tuned, recorded and published (link above). *Claude's note:* the finished version exists only as uncommitted work in an old worktree (`.claude/worktrees/bold-ramanujan-5cb112`). Master has an earlier, untuned copy.
- **Library catalogue:** `docs/libraries/`, about 90 entries, with trial pages under `app/lab/`. More is waiting to merge.
- **Claude's documents, not agreed:** the Interaction Atlas (`docs/studies/interaction-atlas.md`) and the research brief (`docs/research/alive-ui-toolkit.md`).
- **Threads:**
  - Library Exploration: running;
  - Generative Art: idle;
  - Replicator: never started.

### Parked
- **A component hand-off for engineers** (2026-10-11): "we also can use this project to act as a component 'hand-off' for engineers to build from. But let's not do that just yet."

---

## Open questions
*(Collected as we go.)*
- ~~**Making threads:**~~ **Answered (2026-12-02):** one making thread.
- ~~**Rebuilds or originals:**~~ **Answered (2026-12-02):** both, chosen per reference: replicate (almost an exact copy) or remix (same structure, its own feel).
- ~~**Clip format:**~~ **Answered (2026-12-02):** changeable per piece: square or rectangular, one or several clips, one or several generations.
- ~~**What happens to what already exists:**~~ **Answered (2026-12-02):** option C of Claude's three.
  - Your hand-picked set goes through the new inbox flow first, as the test of the analysis format.
  - Once the format is right, the other references follow, with the rebuilt pieces linked as what we made from them.
  - The library catalogue carries on.
  - The Atlas and the research brief stay as Claude's old documents, for reference only.
- **Structure and feel in a remix:** where the line sits. You're not sure yet. To settle on a real remix.
- **Pace:** one piece at a time, or several in parallel?
- ~~**Made of marks:**~~ **Answered (2026-12-02):** it's common in this set rather than the core. It's very popular at the moment, and you like it.
- ~~**UI over art:**~~ **Answered (2026-12-02):** a one-off you liked there, "but it's still cool".
- ~~**More moments of use:**~~ **Answered (2026-12-02):** they get defined as they happen. "The difference between this project and another one is that the other one is very easy for me to define because I know exactly what I want, whereas with this, I don't know as much about what we're making here."

## The independent review (2026-12-02)
An Opus 5.5 reviewer read the documents cold (commit b7ebc6d), without Claude's opinions. It found 15 issues; 8 block the first run. Claude fixed the purely mechanical ones straight away:
- the clip line in DEFINITION.md;
- duplicate open questions in this file;
- the folder naming in the reference library;
- a broken header in the library index;
- the corrupted particle toggle spec, now repaired, with its colours matched to the tuned version;
- `reference/README.md`, which still pointed at the old SPEC.md routine.

The rest are questions for you, below.

**Blocking the first run**
1. **How threads hand work to each other.** Nothing says how the inbox reaches Making, how Libraries tells the inbox it's done, or how your answers here reach Making. Each thread is a separate session that nothing wakes up.
2. **Shared files.** Threads run in their own copies of the project. The reference media is kept out of git, so Making would never see the inbox's frames, and work on separate copies has to be merged by someone.
3. **Making checking its own work.** The CLAUDE.md change removed the step where the maker compares its piece frame by frame with the reference and fixes the differences. Without it, every obvious mismatch becomes a review round for you.
4. **Recognising libraries by eye.**
   - It can't spot a library we don't know.
   - Much top work is custom code: Navedux's post says "mostly webgl and custom code", and the toggle is hand-written. Those pieces would wait on Libraries for a library that may not exist.
   - Ignoring the post's text throws away evidence: Navedux names illos.dev, which is in the catalogue. You said we shouldn't *need* to read the post; the documents turned that into a ban.
5. **Older rules still loaded.** Claude's memory still tells threads things DEFINITION.md doesn't say or contradicts: the Post button on every page, placeholder copy instead of real brand names, variants next to approved work, asking before installs (with no way for Making or Libraries to ask you).
6. **Judging the analyses.** The first five are meant to prove the format, but nothing says who reads them, where, or what "right" looks like. You never see the structure or feel marks.
7. **What the artifact is.** The toggle's artifact is a hand-made copy of the project's component, with different library versions and colours that had already drifted. Is the artifact the piece itself, or a copy? Which one do you approve?
8. **The "how to recognise it" sections.** None exist yet. Most libraries have never been used, so there are no frames of "what we made with it".

**Not blocking**
9. **What the concept template is missing.** It can't hold:
   - continuous or pointer-driven motion;
   - source assets and mappings, such as the Navedux wing shape;
   - the card copy;
   - the reference's scale (most clips are 2× retina);
   - behaviour the clip never shows but a real control needs.

   Sound can't be judged by ear. Nothing says how to split a post into concepts.
10. **Where a remix's new feel comes from.** Claude picks it, it's taken from another reference, or you give a direction.
11. **Gaps in the statuses.** Nothing says:
    - who marks a piece approved;
    - how to keep the post's table in step;
    - which comes first, the row or the file;
    - how one concept can be both replicated and remixed.
12. **Shared rules that still apply where they shouldn't.** "No custom CSS or inline styles" sits badly with canvas and shader pieces.
13. **Scope.**
    - Structure or feel marks on every property, even for "document only".
    - Recognition sections for all ~100 libraries before the first run, rather than only the ones the first five need.
    - "Document only" waiting on Libraries.

**Your answers to the review**
- **1. How threads reach each other** (2026-12-02): option B of Claude's three. The threads message each other directly, and a message wakes a thread that's open but idle. Notion's status is the record of where everything is, so a thread that has been closed picks up its work from Notion when you open it next. *(The other options were A, you carry every hand-off, and C, threads only watch Notion.)*
- **2. Where threads work** (2026-12-02): option A of Claude's two. All threads work in the main project folder, so everyone sees the same files and reference media straight away. Each thread owns its own files and commits them: the inbox owns `docs/references/`, Libraries owns `docs/libraries/`, and Making owns the pieces. *(The other option was B, separate copies merged after every hand-off.)*
- **3. Making checks its own work first** (2026-12-02): option A of Claude's two. Before a piece comes to you, Making compares it frame by frame with the reference, fixes what it can, and tells you what's still different. A replica is compared on everything; a remix only on its structure, since its feel is meant to differ. *(The other option was B, you as the only check.)*
- **4. What the artifact is** (2026-12-02): option B of Claude's three. Each piece is built in the project, which is the source of truth. A small export step packs that same code into the artifact page, so nothing is re-made by hand and what you approve is the real piece. The export step doesn't exist yet, so it's a foundation to build before the first run. *Claude's note:* it's confident for interface pieces, not yet proved for heavy 3D or shader pieces. *(The other options were A, build straight into the artifact, and C, re-make the artifact by hand as today.)*
- **5. How it's built** (2026-12-02): option B of Claude's two. It's a recipe: what we should use to make the piece, not a guess at what the author used.
  - It's worked out mainly by looking at the piece and matching it against the catalogue.
  - The post's text counts as supporting evidence. You'd said we shouldn't *need* to read it; Claude had written that down as a ban.
  - "Custom technique" is a valid answer, described well enough to build from, and it doesn't make anything wait.
  - The inbox only asks Libraries, and waits, when a library looks like it would do the job better than custom code.

  *(The other option was A, what the author actually used.)*
- **6. The "how to recognise it" sections** (2026-12-02): option A. Every catalogue entry gets one before the first run. You asked whether this one was important, and Claude agreed it was more important than it had first made out: it's the core of the second goal, and it decides whether a recipe uses a proven library or falls back to custom code. Claude had first suggested B, doing only the libraries the first five references need. For libraries we've never used, a section describes the library's own demos and says so. Our own frames replace that once we've made something with it.
- **7a. The Post button note in Claude's memory** (2026-12-02): removed (option A), so no thread builds Post buttons. It stays in DEFINITION.md under "later". The old pages that already have one keep it.
- **7b. Real copy, stand-in brands** (2026-12-02): option A of Claude's two. A replica copies the reference's text exactly: titles, labels, status messages, numbers. Only brand names, logos and wordmarks get neutral stand-ins, matched in length, weight and shape so the layout doesn't move. *(Claude explained why: a published artifact can't pass itself off as a real company. The other option was B, the older, looser placeholder rule.)*
- **7c. Approved pieces are never overwritten** (2026-12-02): option A. Kept, and now written into DEFINITION.md. Once you've approved a piece, a later change ships as a variant next to it. *(Your rule from 2026-10-11, after Claude replaced the "snap" nav version you liked.)*
- **7d. Installs** (2026-12-02): option B of Claude's three. Free packages install freely from the official package registry, pinned to an exact version and recorded in the library catalogue. Spending money and creating accounts always need your yes, which isn't optional. *(The other options were A, approve every install, and C, free installs plus a daily list.)*
- **7e. The garment range note** (2026-12-02): option A. It's moved out of this project's memory into your home-folder memory (there's no garment project folder), so Interaction Lab threads no longer read it.
- **8. Judging the analyses** (2026-12-02): option A of Claude's three. For the first five, each analysis comes to this thread as a short summary in plain terms: what the piece is, what makes it good, the recipe, what was marked structure and what feel, and anything guessed. You correct what's wrong, and the corrections go back into the format. The format counts as right once your corrections stop being about the format itself. *(The other options were B, you read the files or Notion yourself, and C, no separate check.)*
- **9. What the template couldn't hold** (2026-12-02): yes, all added.
  - **Scale:** most clips are 2×, and every size is given at 1×.
  - **Content:** exact text, with stand-ins for brands only.
  - **Source assets and their mappings.**
  - **Motion that's always moving or follows the pointer.**
  - **Behaviour not shown in the clip,** marked "invented". Every value is now measured, estimated or invented.
  - **A rule for splitting a post into concepts.**
  - **Sound:** "has an audio track" only, since Claude can't listen.
- **10. Where a remix's new feel comes from** (2026-12-02): "go with what you think is right here." Claude's suggestion, A with B as one of the ways it chooses and C as an override:
  - Making picks the new feel itself, bold enough to be its own thing.
  - It draws on the whole reference library, which includes taking the feel from another reference, and on your taste as recorded in this file.
  - The piece's sheet says what feel it went for and what inspired it.
  - When you do have a direction ("make it glass"), yours wins.
- **11. The status gaps** (2026-12-02): yes to all of Claude's fixes.
  - This thread marks a piece approved or sends it back, on your word.
  - Status lives only in the concept's file and its Notion row, not in the post's table.
  - The file is written first, then the Notion row.
  - One status per concept shows the latest, and every piece made is listed under "Made".
  - Making uses "Waiting on Libraries" too.
- **12. The shared styling rules** (2026-12-02): option A of Claude's two. No custom CSS, no inline styles and Tailwind only cover ordinary UI: standard controls, page layout and the sheet under a piece. Inside a piece, Making uses whatever gets the result (canvas, shaders, custom CSS where it's needed), and still keeps colours and sizes as named values where it can, so a remix can swap them. Written into CLAUDE.md as a project-specific override; the shared rules themselves are untouched. *(The other option was B, strict everywhere.)*
- **13a. Structure-or-feel marks on every analysis** (2026-12-02): option A. Every analysis is marked, not only remixes, so any documented reference can feed a later remix, and there are more examples for finding your line. *(The other option was B, marks only when you choose remix.)*
- **13b. "Document only" never waits** (2026-12-02): option A. The analysis notes any library still to learn, and the Libraries thread learns it in its own time. Only replicate and remix wait for Libraries, because Making needs the full recipe. That means the inbox now asks its question before any waiting happens. *(The other option was B, everything waits.)*
- **13c. The Atlas** (2026-12-02): "I think the references have kind of become the atlas, right? … Is there anything that we can obtain from the atlas that's useful? Otherwise, just retire it." Retired. Two things carry over:
  - **The seven studies** are starting notes for the inbox when it analyses those same posts, re-checked against the frames.
  - **Which existing pieces already do what** gets folded into the catalogue's "what we made with it".

  Its layers already live on as the template's property sections. The catalogue's Atlas-based organisation (the "lookup by part" table and the "matches" fields) is retired as the Libraries thread writes the recognition sections.

## The second review (2026-12-02)
A second Opus 5.5 reviewer judged the whole setup. Its verdict: the plan is sound and mostly what you asked for, but the way it was running wasn't. You asked Claude to go through its 13 recommendations one at a time and apply its own recommendation for each, without asking. Claude checked the reviewer's main claims first: Making's work had already reached the main folder by then; Libraries' rules were still the old ones. Applied:
1. **Where threads run.** Recommended: reopen Libraries directly in the main folder. Claude can't open sessions in the main folder itself, so in practice:
   - Libraries is told to read the main folder's rules and preview from the main folder;
   - the briefs say any thread opened in a copy reads the main folder's CLAUDE.md;
   - new threads should be opened in the main folder where possible.
2. **The inbox is called "Lab Inbox",** so it can't be mixed up with your Second Brain "Inbox". Threads message each other by session ID, listed in `docs/briefs/README.md`.
3. **The inbox no longer waits on the export step.** That was moot by then, since both first jobs were already done.
4. **A known-answer test.** The first reference is the kaolti toggle, compared with the spec of the particle toggle you approved. Then come your five. As soon as one analysis is corrected, you're asked straight away whether to make it, so the format gets tested by building.
5. **Making treats the recipe as a starting suggestion.** It watches the reference first, records any change to the recipe and why, and uses the lab's tools (reference, record, analyse) for its self-check.
6. **Rules for shared files.** Threads commit only their own files, by name, and never stash or undo files that aren't theirs. Making owns the shared setup files (package list, global styles, shared UI). Each thread runs one dev server on its own port.
7. **Reliable hand-offs.** Every hand-off expects a reply. A reopened thread checks its queue in the concept files. The files are the record and Notion is a view, which fixes a contradiction. You open a closed thread when needed, and the main thread tells you when. *Not done by Claude:* putting all four sessions in the same permission mode. That's yours to set.
8. **You can tune a piece directly with Making** when you want quick back-and-forth. Making records your words verbatim. Reviews and questions still come here.
9. **A brief for this thread,** `docs/briefs/main.md`, and a note that a concept's status and its "What we made from it" are shared parts of the inbox's files.
10. **A test for "the MVP works"** is proposed in DEFINITION.md's open questions: one replica and one remix, each made through the whole flow and approved by you. It's yours to change.
11. **A "strong" library match** now needs the look to have actually been seen. A match on description alone is a guess. *Left for you:* who should understand the libraries, Claude or you too? If it's you, the catalogue needs pictures and a way to browse.
12. **Notion rows get a "Still":** one frame per reference, private, for browsing by eye.
13. **Small things.**
    - The catalogue's title is fixed (by Libraries).
    - Structure-or-feel marks stay for the first five, then you decide.
    - Making's one-line fix to the toggle's click area is kept, as Claude had recommended. It's a bug fix with no visual change, and the approved artifact is untouched.
- **The export step is proven for interface pieces** (2026-12-02). You compared the exported toggle (https://claude.ai/artifact/Unc7822CWgFuA9zZhNtP3H) with the approved one: "Yep, the exported toggle looks the same as the approved one." Heavy 3D and shader pieces are still unproven.

## The kaolti known-answer test (2026-12-02)
The first Lab Inbox analysed the kaolti toggle without reading our spec, then compared the two (`docs/references/kaolti-2119151022014894260/`). It agreed on most timings and details.
- **The format didn't ask for 8 things the spec had.** All were added to the template, at your yes (2026-12-02):
  - a working size and factor for zoomed clips;
  - how the marks move, phase by phase;
  - gradients as colour stops;
  - raised, flat or recessed;
  - both axes of a stretch;
  - arcs in degrees;
  - the control and state underneath, as two rows in the recipe;
  - spring settings for each moving part.

  Claude also added "what drives what", from the test's findings.
- **The analysis saw 4 things our approved toggle lacks:**
  - you can drag the knob, and theme, icon and rim follow;
  - the knob's position drives everything;
  - the rim sometimes swings the other way;
  - small details, such as the sun being 65 cells.

  **Agreed (2026-12-02):** Making builds these as a variant of the toggle after the first run, beside the approved one, never changing it.
- **Where the inbox works.** It couldn't write into the main folder from its own copy, because the app's guard blocked it. You chose to reopen it directly in the main folder (option A). The kaolti analysis was moved across.
- **Where the inbox works, revised** (2026-12-02): Claude can't open a session in the main folder. It has no tool for it, and the Claude app isn't one its computer-use tools can operate. You wanted it done without you, so it switched to option B: the existing Lab Inbox stays in its own copy and reads the brief and template from the main folder. Claude moves each analysis and its frames into the main folder before anything goes to Making. If a session is ever opened directly in the main folder, option A can replace this.
- **The evaluator's follow-up** (2026-12-02): asked about the setup now running, it said it had overstated point 1. At one reference at a time, the current setup is good enough. Its four safety habits, now applied:
  1. The inbox commits each analysis (and any new script) in its copy as soon as it's written.
  2. The main thread brings them across with git, not by hand, and copies the frames as files.
  3. Once copied, the main folder's version is the only one anyone edits.
  4. Nobody cleans up the inbox's worktree.
- **Hitting the ground running** (2026-12-02): "I don't want to waste my time reviewing them right now. I kind of just want to hit the ground running and see what happens." For the rest of the first run, Claude decides replicate, remix or document, and you review the finished pieces instead of the analyses. Claude's choice for daksh's art direction: replicate the green dot terrain (the first generative piece, and the first canvas test of the export step); document the violet and orange ones for now.

## The libraries database (2026-12-02)
- **A database you can browse** (2026-12-02): option A of Claude's three. It's a 📚 Libraries database in your Second Brain under Work, next to References, with one row per library. It mirrors the catalogue in `docs/libraries/` the way References mirrors `docs/references/`. It's added to the Second Brain filing rules and the lookup skill.
- **The whole shadcn directory** (2026-12-02): "I was expecting the libraries thread to go through everything in there (as well as the ones that it already has done) and build up a huge database of all the libraries based on the ones that it's catalogued." So the Libraries thread goes through all 631 registries, not only the ones your references call for.
  - **Corrected the same day:** "there's no need for every one of those 631 directories to get a basic row, right? It's just the ones that are relevant to what we're doing." Only the relevant registries get catalogued, with full entries and recognition sections. The rest are skipped.
  - Requests from the Lab Inbox and Making still come first.
- **Remotion's licence** (2026-12-02): "the Remotion licence doesn't apply to me". Remotion (and remocn, its shadcn components, which render to MP4) is free for you to use. It's relevant when clips come back into scope.
- **Making learns through its brief** (2026-12-02): you asked whether Making gets better the more it does. Claude said it does, but only through what's written down, and you agreed to a habit: after every review round, Making adds the lesson to a short "Lessons" list at the top of its brief, which it reads before every piece. The main thread checks it's been added.
- **How pieces get checked now** (2026-12-02): "I don't want to be involved in the mix here... I'm just going to tell you if it's not good enough and to go back and study it harder." The evaluator redesigned the loop around that, and Claude applied it to the briefs:
  - a blind second study of every reference before building;
  - an independent reviewer agent that has to say "good enough" before you see anything;
  - no hand-off with a known visible gap;
  - after your "no", fresh looks that assume every earlier check missed something, and a stricter reviewer;
  - a verdict log per piece;
  - lessons written as checks, each kind in one place;
  - analyses corrected in place.

  You're never asked for specifics.

## The libraries, after the evaluator (2026-12-03)
- **The evaluator's verdict on the Libraries work:** partly on the money. The libraries we've tried are well documented, and every piece so far was built from them. None of the 155 entries from the shadcn sweep has been used yet. Most can't be recognised from a clip, a few relevant kits were missed, and solo trials weren't picked from what the references need.
- **Your answer** (2026-12-03): "Yes, I think this is a great idea and actually, what it could do is within the notion library, it could create views for categories and i will go through and study the libraries myself also." So:
  - Libraries does Claude's four: finish the trial in hand, then compare look-alikes side by side for what the references keep needing; a "by need" table; recognition notes limited to what's visible; add the missed kits.
  - The Notion database gets a view per category, so you can browse it.
  - **You'll study the libraries too.** That answers the open question "Who should understand the libraries?": both of us.
- **Knowing which libraries fit a reference** (2026-12-03): "we need a way for us to know exactly which libraries are applicable based on a video or image i share and then make the call on which libraries to use to replicate it 1:1". Claude proposed a shortlist from the "by need" table, then a bake-off against the reference's own frames, judged blind, with the winner marked confirmed. Run it only on references to be made. You said yes, but asked for the evaluator to look at it before it goes into the plan.
- **The old artifacts** (2026-12-03): "making has a lot of work to do right now, ill share the old artifacts later one we have worked through refining what its working on currently." The quality-bar study waits until Making's current queue is done.

## The libraries database, reorganised (2026-12-03)
- **Views:** "I just want it to be a normal database with views. The list view is fine. Just allow me to filter." A view for every type of library, with a filter on what it makes. "Costs money" goes: "I don't even think we need a view for cost money."
- **Category and tags:** your idea. "Maybe we should have category and then tags … We can have as many tags as we want on a library, and that means that when the agent wants to search for which library to use, it can refer to the tags for more detail." Category is one or two broad types; tags are open-ended detail.
- **The evaluator's check:** category, tags and a one-line "use it for" go into the files too, not only Notion; a tag list keeps tags from duplicating; the agents are told to search tags; two more types (dot and pixel fields; retro, paper and ink). Your two ideas, a link to the source and what it's good for, already exist ("Link" and "Use it for").
- **Verdicts, not settled:** "I'm not sure I like this logic. I think we can think about it in more detail and make it better." So far: a verdict belongs **to each job** a library does, not to the whole library (Claude's recommendation, your pick). **Agents set it on evidence**, with the reason written down, and you can overrule (your pick). What the verdict should tell you: "I'm still not sure."
- **Fewer fields** (2026-12-03): "I don't even think the verdict metadata is a good thing to have. Or the 'how to recognize it' or the 'what it can't do.' Made with it should link what we've made. I don't think we need a still. I don't think we need details on the license." Also: libraries are rows down the left, like a normal database.
- **The new shape, agreed** (2026-12-03), after a second evaluator: eight fields (Name, Use it for, Category, Tags, Tried by us, Made with it, Link, Price), the same in the files and in Notion. The written text under each file's fields is the Notion row's page: what it is, how to recognise it, what it can and can't do (each point marked seen or read), what we tried, and "not this" only after a lost comparison. Which library to use for each job lives in one "by need" page, pinned in Notion. Tags: 5 to 12, from a shared tag list. The files are the master; Notion only copies from them. Your words: "this looks excellent", "this is definitely an improvement". No library needs re-running. Libraries copies by hand until you decide whether to create a Notion key for a sync script.

## One thread per piece (2026-12-03, an idea, not decided)
- "If we choose to replicate or remix it, I think what it should then do is spawn an agent (also known as creating a thread) to do that instead of sending it to the making agent. We just get rid of the making agent."
- "That then means that once a piece is ready to review, I can do the review work within that focused thread instead of it sending it to you, if that makes sense."
- Going to an evaluator first, like the library fields.
- **Your answers to the evaluator's design** (2026-12-03): (1) the Inbox's one-click card opens each piece thread: "Yes, I agree." (2) No fixed cap: "This is at my discretion. There's no reason why I couldn't have 10 threads building 10 replications/remixes at the same time." (3) Reviews inside the piece's thread: "Yes, I agree." (4) Who takes over Making's shared files: first summarise what pieces Making has made so far; you'll elaborate after. (5) Knowing a piece is ready (thread title, Notion status, overview): "Yes, makes sense."
- **Making retires** (2026-12-03): "Let's get Making to write down everything it knows and provide it to you before it retires. Then what you are going to do is create a thread for each piece that Making has created so far." Making writes the piece-thread brief, a handover in each concept file, and the rules for the shared files; then Main opens one thread per piece (toast stack, green terrain, Sonar, butterfly, deployment deck).
- **The plan, agreed** (2026-12-03): rewrite the rules first ("Yes, and don't forget that how the threads get made, it's through the inbox, remember?"), so Lab Inbox makes every thread card, the existing pieces included; a test thread first; open the three review threads; open the butterfly and deck threads too ("No, open those ones too"), not held back for usage; Lab Inbox makes a card on every replicate or remix from now on. You asked what the shared files are before deciding who looks after them.
- **Main makes the threads; the piece thread analyses** (2026-12-03): "Do we even need the lab inbox thread? Why don't you just act as the inbox?" and "analyzing the reference should be done by the agent that spawns as a thread." Main showed a click-to-start card from this thread: "Yeah, that's exactly what we're wanting." So: you paste a reference here, Main makes a card, you click it, and that reference's own thread analyses it, asks replicate, remix or document, builds it and is reviewed there. Lab Inbox is no longer needed (stays open until you archive it).
- **Main asks the question first** (2026-12-03): "Would it not make sense for you to ask me that question? Because if I only want to reference it, what's the point in creating the thread?" So: you paste a link in the main thread; Main asks document, replicate or remix. Document: Main has it analysed and saved to the reference library and Notion, with no thread. Replicate or remix: Main starts a thread, which analyses it and builds it, and you review it there. No real downside: a documented reference can be made later by saying so.
- **What a thread says when a piece is ready** (2026-12-03): only "The replication is ready for human review" or "The remix is ready for human review", the artifact link, and the link to the original reference (or, with no link, the video or image you provided, or its folder). When threads speak to you otherwise: not decided yet; "I need to understand the process that these agents take first."

## Going through the process step by step (2026-12-03)
- **Step 1, pasting:**
  - Several links at once: "an edge case. Let's not worry about that right now."
  - A video or image from your computer: "We should ensure that it works for those two."
  - A post with several pieces: "that one's important... when it gets sent to the agent, the thread that gets spawned asks if we want to create all the pieces that are within it or just some of them."
  - Starting threads without a click: you're sure the main session can; Claude is researching why this session's tools don't include it.
  - Main can't start threads directly (this session has the card tool, every other session has the direct-start tool; why is unclear). A fresh main session would fix it: "No, it's fine. It's not a deal breaker." Cards stay.
- **Documenting** (2026-12-03): documenting is for keeping a reference for later (find it again by look, make it later, borrow its feel in a remix), so it doesn't need the full analysis: "Exactly. You're on the money now." Plus: "documentation should fully download whatever the assets are, whether that's a video, an image, multiple videos, or multiple images." Going to an evaluator.
- **Documenting, agreed and set up** (2026-12-03, your "Yes" to the evaluator's version): all media downloaded; the post's page; one short file per piece (what it is, kind, drawn with, material, motion feel, Looks, author); no still, no measuring, no recipe. Notion shows the real media: images as they are, videos as GIFs under 10 MB (`npm run media:gif`, copied from Video Grabber). Notion's References: Still renamed Media, Analysed renamed Added, a Looks column, and a Gallery view. Reddit, TikTok and GIF-site downloading wait until a reference from one arrives.
- **Light grab** (2026-12-03): documenting keeps only the media, post.json, overview.png and MOTION.md; the big frame folders wait until a piece is made (`npm run reference -- --light`, then `--complete` later). The evaluator had recommended this; Claude had skipped it without saying. "Surely that makes sense?"
- **Link the folders instead of uploading media to Notion** (2026-12-03): "We don't have to put them into Notion. We could just link to the folders?" then "Let's do the linking for now." Notion gets a "Folder" column with the media folder's path; nothing is uploaded, so the GIF step isn't used for now. Also: "Can we please not test this? Just make sure we do it right." No trial run.

## Stepping back (2026-12-03, evening)
- The same rules had been copied into five or six documents, so every change left stale copies: "It just seems the most illogical thing I've ever heard." Root cause, in your words: "we haven't really nailed this down, which is why the rules are changing so much... we had a poor planning process, essentially."
- Agreed approach (going to the evaluator first): finish the step-by-step walkthrough of the whole process; record decisions only here while we do; then write the documents once, one home per rule; then one independent check.
- You've paused all running threads. "I'm willing to just completely strip out everything and start again. But I do think there are a lot of valuable things we have in our system already, so that's why I haven't done that just yet."

---

# The process, step by step

*Frozen on 2026-12-04 after the rewrite: the briefs are now the rules. New decisions go dated in NOTES and into the brief in the same commit.*

*The one page we agree the process on (started 2026-12-03). Each step holds its **current answer**, rewritten in place when it changes; the dated words that led to it sit underneath. Nothing else (briefs, DEFINITION, CLAUDE.md, memory) changes until every step here is agreed; then one writer rewrites them all from this page, and a fresh agent reads them back to check.*

*For every step we settle five things: **who** does it, what it **starts from**, what it **produces**, where it's **recorded**, and **who is told, in what words**. You decide what happens and what you see; Claude decides the technical mechanics.*

## 1. You paste a reference — agreed ("Yes", 2026-12-03)
- **Who:** you, in the main thread. A link, or a video or image from your computer.
- **Starts from:** the link or file, and anything you say with it.
- **Produces:** one question from Main: **document, replicate or remix?** (skipped if you already said).
- **Recorded:** nothing yet.
- **Told:** just the question.
- *Your words:* "Would it not make sense for you to ask me that question? Because if I only want to reference it, what's the point in creating the thread?" Several links at once: "an edge case… not right now". Videos and images from your computer: "we should ensure that it works for those two."

## 2. Document — agreed ("Yes", 2026-12-03)
- **Who:** a background helper Main starts. No new thread.
- **What happens, in order:**
  1. It checks Notion for this post. If it's already saved: "Already saved" plus the link, and it stops.
  2. It downloads everything in the post, lightly, to a folder in the project on your computer (kept out of git): the original videos and images, the post's text, one overview sheet per video and a rough timeline. Not the big frame-by-frame folders.
  3. It checks the author is in Notion's list; if new, it asks Main, Main adds them, and it carries on.
  4. It writes the post's page in the project: link, author, text, list of media.
  5. It adds **one Notion row for the post**: link, author, and the path to the media folder.
  6. It saves, and tells you in one line.
- **Not done when documenting:** no splitting into pieces, no tags, no judgement calls, no media uploaded, no still, no measuring, no recipe.
- **Told:** one line: "Documented: <post>, <Notion link>" (or "Already saved…" / "Couldn't save it…").
- *Your words:* "6 shouldn't be done, and 7 shouldn't be done" (splitting into pieces, and tags); "Yes, and I have told you that about five times at least by now." Earlier: "documentation should fully download whatever the assets are"; "We don't need a … still"; "Let's do the linking for now"; "does it store it lightly?" → yes.

## 3. Replicate or remix — agreed (2026-12-03)
- **What happens:**
  1. The documentation step (step 2), as agreed.
  2. Main puts up a card in the main thread.
  3. You click it.
  4. Only then does the new thread start, with the handover.
- **The handover** (agreed, "this is exactly correct"): the task (replicate or remix); your words exactly; the original link (or the file's location); the media folder; the post's page; and "before anything else, read your brief" (`docs/briefs/piece.md`). Nothing else: everything else comes from the brief and the files it points to.
  That's it for this step.
- *Your words:* "if I say I want to replicate or remix, that still means we need to do the documentation step that we've already agreed upon." / "if I choose to replicate or remix, you send a new thread with the media that you download. That's it." / "you don't hand it over until I click a button."

## What the piece's thread has to do — the whole brief agreed ("I'm happy with the brief now", 2026-12-03)
*"Not good enough" with words about the artifact page ("I don't like how we're presenting this") changes the page, not the piece; how the page looks is still to be decided later.*
1. If the post has several pieces, ask you which to make. **The same thread makes the chosen pieces one after another** (your decision, 2026-12-03). *(Swapped to first, 2026-12-03, so only the chosen pieces' videos get captured.)*
2. Get the media ready — **agreed ("Yes, put that in the notes", 2026-12-03):**
   - Capture **every single frame** of each video of the chosen pieces, the **whole clip**, at **full size**, as **PNG**.
   - Resample to a **steady rate at the clip's real frame rate**, worked out from the video (not a fixed number: the toast clip is really 60, and the old fixed 54 lost 11% of its frames).
   - The thread's tools read every frame; the thread itself looks at sheets and close-ups made from them.
   - **Looking at the frames — agreed ("Yes, put that in the notes", 2026-12-03):** the thread runs the sheets tool, which makes a standard set automatically: a timeline strip of the clip, a paged overview of the whole clip (24–30 frames a page), a "change map" for each stretch (one image showing everywhere anything changed, including the pointer's path), and full-rate sheets, cropped to the area, of every stretch where something actually moved. The tool suggests the stretches; the thread confirms them. The thread must look at every change map, then adds close-ups where it needs them (enlarged in whole steps, dark areas boosted with one fixed setting, labelled). Every frame is labelled with its number and time. **No cap on sheets (your decision, 2026-12-03, replacing the evaluator's ~40 limit: "It could be 200."):** every sheet gets looked at. The thread hands the sheets out in batches to helpers; each helper looks at its batch and writes down what it sees (what changes, when, where); the thread reads all their notes and looks itself only where something matters. **The seven rules for the helpers (evaluator, added on your "yes add those rules", 2026-12-03):** (1) batches follow the stretches: a movement is never cut between helpers; a very long stretch is split with a one-page overlap; (2) every helper also gets the whole-clip view (timeline strip, overview, the change maps for its stretches); (3) the thread first writes one list of named parts, and every helper uses those names and marks anything new; (4) one fixed note format: frames, part, where, what happens; every sheet gets a line, even "nothing changed except the pointer"; a "not sure" list; no numbers guessed by eye; (5) every helper gets the same neutral instructions, with brightened copies of dark areas included; (6) the thread still looks at the timeline strip, the overview and every change map itself, then opens the sheets behind every "not sure", new part and disagreement; (7) the thread spot-checks one sheet per helper; a miss means a fresh helper redoes that batch, **once at most**; after that the thread looks at that batch itself; rest and hover stretches get two helpers each. *(Evaluator: leaving the choice to the thread is how the toast's hover and the butterfly's drift were missed.)*
   - **Note when a clip has sound** (frames don't capture it).
   - *Your words:* "I think that we should capture every single frame." Evaluator: right, with the real-rate, look-via-sheets and ask-first corrections. Cost about 0.1–4 GB a clip; takes seconds.
3. **Understand the reference — agreed with the evaluator's changes ("put all of that in the notes", 2026-12-03):**
   - It doesn't watch the clip again: it merges the helpers' notes into one timeline, then **measures**. **This is the one place measuring happens** (timings, sizes, colours, by scripts, not by eye), with one fresh helper re-checking the key numbers. That settles "measure once or twice?": **once**; the second full study later in the build goes.
   - It writes: what it is (one line, what it's like to watch); what happens and when; how it moves (feel in words + measured timings); what it's made of; what it's drawn with; layout and the working size; every input and state (rest, hover, things that follow the pointer); random effects as a range, not one sample; the exact text, with stand-ins for brand names; shapes or maps copied straight from the clip; behaviour the clip doesn't show but a real control needs (marked "invented"); what makes it good; what a viewer notices first; and **the list of stretches the final check and the reviewer must cover** (the toast passed nine reviews on clicks only and was rejected on rest and hover).
   - Every value is marked **measured, estimated or invented** (kept: made-up and eyeballed values caused real errors).
   - **No "structure or feel" mark on every detail** (costly, never seen or used). For a remix, a two-line "keeps / changes" summary instead.
   - It creates the piece's record file (documenting no longer does), with the helpers' raw notes kept beside the frames, and the record kept short.
   - *Why (evaluator):* every past analysis was corrected after building: the terrain's "band" was a ring; the toast's timings were ~2.2× slow and its hover missed; the butterfly's and deck's grid sizes were wrong. Nearly all were numbers judged by eye, stretches nobody watched, or guesses at how it works.
4. **Decide how to make it — agreed with the evaluator's changes (same day):**
   - It reuses the parts list from step 2 (no second split).
   - Per part: **the pick, a runner-up, and our own code** (not a forced 2–3; many jobs have one option or none), from the project's library catalogue (`docs/libraries/`, which Notion mirrors), with how sure it is (guess / strong / won a comparison).
   - **The recipe is a starting point,** not a decision: it was overturned during building in 4 of 5 past pieces.
   - **Comparisons are rare and small:** only when the look is the whole point, a library's own demo really rivals the reference, and that kind of look hasn't been compared before; then at most 2–3 candidates plus ours, judged on step 3's stretches including rest and hover. (They're hours of work while the piece waits, and all three so far picked our own code.)
   - **For a remix, the new feel is chosen here,** before building.
   - If a part needs a library learned or compared, the thread asks the Libraries thread, which is running (corrected 2026-12-03: it was never paused; it's finishing the Notion update).
   - **Notion: one row per piece, linked to the post's row** (your decision, 2026-12-03: "one row per piece, linked to the post"). The piece's thread creates its row when it creates the piece's record (step 3). How the link is made in Notion is Main's to set up.
   - **Decisions it makes on its own** (now stated, not hidden): the working size, brand stand-ins, made-up behaviour for what the clip doesn't show, whether to compare, copying the clip's own layout versus a lookalike (the terrain only matched once it used the clip's own map).
   - **What you're told at steps 3–4:** nothing normally; one line if a piece is waiting on Libraries; one line if a library costs money or needs an account; for a remix, one line naming the feel before building starts **only when you ask** (default, 2026-12-03).
5. **Build it — agreed: "We should do what the evaluators are suggesting" (2026-12-03):**
   - **Build to step 3's list:** every measured value goes into the piece, marked measured, estimated or invented; every state on the list gets built (rest, hover, press, things that follow the pointer), and so does any made-up behaviour.
   - **Small checks while building:** after each part, film just that part, put it next to the clip, measure its key number. If two tries can't close a gap, change technique (and write down why). The later check then confirms rather than discovers.
   - **For a replica, copy from the clip by default:** its maps, masks, per-cell colours, movement curves (used directly as the easing) and the mechanism the frames show; no lookalikes or shapes traced by eye.
   - **One settings file per piece for every value** (timings and randomness included), split into "structure" and "feel", so a remix swaps only the feel.
   - **Make the piece easy to film frame by frame,** and save how it's filmed in the piece's folder; the checks, the reviewer and the final video reuse it.
   - Real clickable controls; the actual typeface identified and bundled; the description under the artifact kept up to date; one line on reduced motion; its own folder and styles file; the WebGL freeze check before showing any new or changed WebGL.
   - **Handover note** updated at every checkpoint, not just every round (the butterfly's thread was cut off mid-round).
   - **Previewing:** the thread builds and films the artifact version in its own copy; it merges into the main project only once, at hand-off (for the live-app check and publishing). A preview slot is needed only while a server is actually running.
   - **Installs:** threads install free packages themselves, as you first decided (2026-12-02), pinned and recorded; the turn-taking (one install at a time, since every thread shares one package list) is made automatic, not routed through Main.
   - **Things you should know (once, not per piece):** pieces are built at one size for desktop Chrome; phones, Safari and Firefox have never been checked.
   - **Hand-off to step 6:** building checks one part at a time and decides how it's made; step 6 only judges, filming the whole piece fresh on every stretch from step 3, with the same saved views, in the live app and the artifact.
6. **Check it against the reference — agreed with the evaluator's stop rule ("yes to both, put it in the notes", 2026-12-03). Steps 6 and 7 merge:** step 6 gathers the evidence and makes one round of fixes; step 7 gives the only verdict.
   - **Evidence:** film the whole piece fresh with the saved filming setup (clip's rate and size, frozen clock), every stretch on step 3's list (rest, hover, each action, each arrival); the same views as the reference (clip over piece over difference, same crop, zoom and boost); every key number re-measured against step 3's values; live app and artifact compared.
   - **Three kinds of difference, judged at normal speed:** **must-fix** (wrong behaviour or mechanism, a bug, wrong at a glance); **worth a look** (only visible side by side); **frame-only** (listed, never chased).
   - **Tolerances set in advance:** about 0.1 s, about 3 px, colour within the clip's own noise; anything inside them passes.
   - **A part flagged in opposite directions is frozen** at its measured value.
   - "Never hand over a known gap" becomes "never hand over a must-fix you haven't tried".
   - For a remix, only the structure is compared.
   - Helpers in batches only when there are too many sheets for one reviewer; they report must-fix items only.
   - Your observation (2026-12-03): "this 'check it against the reference' step seems to repeat itself over and over again… it repeated loads for the deployment deck and also for the tracked pixel butterfly… it's trying to get it absolutely identical, to the point where it's just getting things identical that almost don't even matter. To a certain extent, we need a human involved rather than it just running endless review cycles… These review cycles would run infinitely, potentially."
   - *What the evaluator found:* the butterfly ran four checks (12, 15, 12, 11 differences; reviewers contradicting each other; ~740,000 tokens); the deck ran about six rounds then a 16-item check where three mattered; the toast ran nine checks and was rejected at a glance on the hover; neither the butterfly nor the deck has reached you since round 1. It loops because the rules require it: "repeat until nothing visible remains" with no limit, fresh strict reviewers who never see the previous list, no tolerances, and you hearing nothing until the end.
7. **Get an independent reviewer's verdict — agreed (same day):** **at most two checks.** The second only confirms the first's list, looks for anything that got worse, and for new must-fix items. **Then it comes to you, whatever the result,** with what's still different written down. Earlier if the first check finds no must-fix, or if the second's must-fix list isn't shorter than the first's. No re-check after a pass for polish. **You are the real check;** a work-in-progress link on a piece's first round **only when you ask** (default, 2026-12-03).
8. **Publish it — agreed ("yes, put that in the notes", 2026-12-03, after the evaluator):**
   - Build the artifact version (one self-contained page from the piece's own code); the WebGL freeze check runs on it.
   - **Publish exactly the page the reviewer checked:** it's saved per round and published from the thread's own copy (the route that has actually worked), and the published file is confirmed to match it.
   - **A stronger freeze check:** it also fails on errors, missing files or a blank page (retried once on its own before failing).
   - **The description is checked** against a short list before publishing (what it is, how it's built, which libraries, the link to the original post; nothing about licences), and the round number is added automatically. No reference videos or images on the page.
   - **"What's still different"** goes in a short section at the bottom of the artifact page (settles the step 7 / step 9 question: the message to you stays one line plus two links).
   - **Every publish is a new artifact, titled "<Piece> (round N)"; nothing is ever republished.** Every published version counts as a round, pulled-back ones included; the numbers just keep going up. Artifacts start private.
   - **Before telling you it's ready, Main opens the new page in the built-in browser (or your Brave, when the piece doesn't preview well there)** to check it works in the real viewer, so a broken page never reaches you. If your Chrome can't be reached, it still comes to you, marked "not checked in the viewer".
   - **If publishing fails:** you get one line, "Couldn't publish <piece>: <reason>", and the piece goes back to building.
   - **Links live in one place,** the piece's record, mirrored to Notion with every round.
   - **Not done at this step (told once):** pieces are only built and checked in desktop Chrome at one size; 3D/splat pieces (Last Signal) can't be published yet; the MP4 for X isn't made here; the butterfly's wing and the terrain's map, copied from the original clips, appear on their published pages (only matters if you share an artifact).
9. **Tell you it's ready** — agreed ("yes, put that in the notes", 2026-12-03, after the evaluator): in the piece's thread, only "The replication is ready for human review" (or "The remix…"), the artifact link, and the original post's link (or the file's location). Behind the scenes: " · in review" on the thread's title; status In review in the record and Notion; the details (what's still different, the reviewer's verdicts, lessons used) go to Main and the record, not to you. You answer **good enough** or **not good enough**, with any words you like; the thread never asks for specifics. **If the two-check cap handed it over with must-fix items still open, the message says so:** "The replication is ready for human review (2 known issues)". What's still different is at the bottom of the artifact page (step 8). *Know once:* if you review on your iPhone and something looks broken, the checks can't see it (they only use desktop Chrome); just say "it's broken on my phone".
10. Act on your verdict.
    - **Good enough — agreed ("exactly", then "yes, put that in the notes" after the evaluator, 2026-12-03):** it writes your words down exactly in the record; status becomes Replicated or Remixed (record and Notion); " · in review" comes off the title; all its work is saved into the main project; it tells Main (lessons) and Libraries (the library catalogue's "made with it" gets this piece: **approved pieces only**; the four unapproved ones listed today come out); the frames are deleted to save space (the original videos stay), **but only when no other piece from the same post is still being made**; the piece is locked: **the approved page is never republished, the approved code is marked, and changes go in their own new version**; **then, once nothing it was asked to make is still open** (other chosen pieces of the post, a "change X" version), **the thread sends Main the final result (the artifact link, where its record is, the libraries it used, and any lessons for the next pieces; Main adds the lessons to the lessons file; the thread tells Libraries, which adds the piece to the library catalogue) and closes itself** ("yes, put that in the notes") (your decision, 2026-12-03: "when I'm happy with it… the thread then does is it sends the final result to you and closes itself"; this replaces "the thread stays open until you archive it"). You're told nothing more.
    - **Your answer:** only a clear "good enough" counts as approval; "almost" counts as not yet. If your answer is genuinely unclear, the thread may ask one question: "Good enough, or not yet?" "Good, but change X" = this round is approved and locked, and X is made as a new version beside it. A direction for a replica ("make it warmer") is done as you asked and recorded as your direction.
    - **Not good enough — agreed (same day, after the evaluator):** it writes your words down exactly; status back to Making; " · in review" off; the verdict log notes "reviewer yes, you no". **The effort matches your words:** something broken gets fixed; pointed words get a fresh look at those moments plus rest and hover; vague words get the full fresh study (two new helpers: one at normal speed for feel, one part by part on enlarged frames). **It acts only on must-fix items, your words first.** After a rejection the reviewer is **shown more, not made stricter**. What the earlier checks missed goes to Main as a lesson. It rebuilds, checks under the stop rule (**the two-check limit resets each round**), publishes a new round (never overwriting the rejected one), and tells you as in step 9. **A remix rejected for its feel gets a new feel**, not a fix. **The same complaint twice** means changing the technique, or comparing libraries. You're told nothing until the next round is ready.
    - **Parked:** a status for paused pieces (five are paused today with nothing saying so).
    - *Evaluator:* "start fresh" doesn't bring back the endless loop (each round is capped and ends with you), but every "no" getting the same heavy response, helpers told to assume everything was missed, and a stricter reviewer each time all push toward over-polishing; hence the fixes above.

## Tool changes for Main (not steps for the thread)
- **Step 19:** build the install queue (one lock, main folder, also for shadcn and heavy jobs; Libraries uses it); a saved tools folder per piece thread; copy the terrain's shared code into Sonar and the butterfly, and make the export refuse cross-piece imports; a separate lessons file (drop the 8 lessons already built in); drop the shared published-pages list; Libraries' lab pages that use the terrain's first-round code get their own copies too.
- **Steps 9–10:** a "Parked" status (records and Notion), used only when you say a piece is parked (the five paused pieces all go to review instead); "made with it" approved-only (Libraries removes today's four unapproved links); mark approved code (e.g. a git tag); the " · in review" title marker is untested (the first thread is its test).
- **Publishing (step 8):** keep each round's checked page and publish that copy; a freeze check that also fails on errors, missing files or a blank stage, behind a one-heavy-job-at-a-time lock; automatic round number on the page; a description checklist; fix the deck's licensing line and the terrain's "(round 2)" title in their next versions; one home for links (the record) mirrored to Notion; tidy the export list's stale rows and the memory note that says "republish"; Main checks each new page in the user's Chrome (Claude in Chrome) before step 9.
- **Tool fixes (your yes, 2026-12-03, from the tools check):** rotated (phone) videos; re-running not losing or mixing up earlier work; readable sheets for small areas; the over-size piece-mode page; the frames:pair crash on different-size frames; stack-edges' times. **Plus a brightened change map for every stretch** (and boosted copies of dark stretches), so faint changes in quiet stretches can't be missed. Then checked again.
- Automatic one-at-a-time installs for threads (a simple lock), so they don't need to ask Main.
- Try whether Next's live preview can run inside a thread's own copy (a setting in Next's docs; untested).
- Preview slots: enough for "no cap on threads", or slots only while a server runs.
- Sonar and the butterfly use the green terrain's code directly: give them their own copies, so changing the terrain can't quietly change them.
- The deployment deck's artifact description still gives licensing as a reason: correct it in its next version.
- Set up Notion so a piece's row links to its post's row (for example a relation column in 🎞️ References), and say in the brief how a piece thread fills it.
- **The library catalogue (evaluator, 2026-12-03):** the files are sound (all 268 entries in the new shape, consistent; the reshape batches are committed), but: "proven in a piece" is overstated (it counts five pieces you haven't approved; only the particle toggle counts); only 56 libraries have actually been tried; tags are at 99 of Notion's 100-option limit; Sonar's record wrongly lists textmode.js and d3; **the reshape is finished** (Libraries, 2026-12-03, on your "yes, sync the rest and do step 5"): all 268 Notion rows match the files, the old columns and the stray row are gone, one view per category plus All and Try next. **One exception to one-to-one:** Notion keeps a "Rank" column (the Try next order), which isn't one of the files' eight fields; the order lives in the catalogue's README instead. To decide whether that's acceptable. Files and Notion must map one to one (your words again, 2026-12-03).
- Build the sheets tool: timeline strip, paged overview, change maps, cropped full-rate sheets, close-ups (whole-step zoom, fixed labelled boost), frame number and time on every frame, suggested stretches for the thread to confirm. It saves every view (frames, area, zoom, boost) so the checking step can make the same views of the piece; the existing side-by-side tool (pair-frames) folds into it, keeping its command working. Sheets live beside the frames (out of git) and are deleted with them after approval; the list of stretches and of saved views are kept.
- The grab tool stops making the automatic "moments" and movement sheets; the overview sheet and rough timeline stay as the map.
- The frame tool works out each clip's real frame rate, does the whole clip by default, and records how the frames were made.
- Frames are kept in the media folder (out of git), apart from the piece's own captures, so they're easy to delete after approval.

## 4–15. Covered by the piece thread's brief above (agreed 2026-12-03)
*(Several pieces in a post, analyse, recipe, waiting on Libraries, measuring, build, self-check, review gate, publish, ready for review, and both verdicts are all in "What the piece's thread has to do".)*

## 16. A documented reference made later — agreed ("yes, put that in the notes", 2026-12-03)
1. You tell Main which one, and replicate or remix (its Notion link, the post's link, or a name). If Main can't tell which you mean, it asks.
2. Main finds what documenting saved: the media folder and the post's page. Nothing is downloaded again, so it works even if the original post has been deleted.
3. The author was already checked when it was documented.
4. Main puts up the card with the usual handover (task, your words, the link, the media folder, the post's page).
5. You click it; the thread starts and follows the same brief from step 1, capturing frames from the saved originals.
- **Judgement calls:** only which reference you mean; if unsure, Main asks. **Told:** just the card.
## 17. A thread lost or closed — dropped ("Do we really need to think about this? I don't think we do.", 2026-12-03)
## 18. The five paused pieces — agreed ("Yeah, I essentially think everything gets published for human review that is paused.", 2026-12-03)
- **Everything paused goes to you for review.** After the brief is rewritten from this page, each open thread re-reads it first.
  - **Butterfly:** round 2 published as it stands, for your review.
  - **Deployment deck:** published **as it stands** for your review, marked "(3 known issues)": the wrong stage showing for 1.6 s in run 2, the early reset, the LED texture ("as it stands, with the known issues marked").
  - **Green terrain** (round 2) and **Sonar** (round 1): already published; you review them in their threads.
  - **Toast stack:** its thread is gone; Main puts up a card for a new thread that only shows you round 3 for your verdict.

## 19. Lessons, tools and shared files between pieces — agreed ("yes, put that in the notes", 2026-12-03, after the evaluator)
- **Lessons:**
  - Lessons travel with **every** message a thread sends Main (not only at the end; paused pieces never sent theirs), and each record keeps a list Main can collect from.
  - **Urgent** lessons (something that can freeze the app, a tool quietly giving wrong numbers, a mistake every running thread is about to make) go to every building thread straight away.
  - Lessons live in **their own file**, not in the brief (the brief is what you agreed). A lesson that would change an agreed step comes to you as a one-line question. Lessons already built into a step or a tool are dropped (8 of today's 10).
  - A library quirk goes to Libraries for that library's entry. Your review words become "taste" notes **exactly as you said them**, never paraphrased.
- **Tools:**
  - Each piece thread keeps its own tools in a saved tools folder of its own (not temporary folders). A tool becomes shared once a second piece needs it.
  - A bug in a shared tool: the thread tells Main; Main fixes it.
  - Shared tools are changed and tested **in a separate copy** (by a background helper of Main's), then brought in all at once, so no thread runs half-finished tools.
- **Shared files — Main stays the owner, permanently** (settles the "for now" question), with very few changes needing Main:
  - **Any thread:** installs and standard UI parts (shadcn components), through **one install queue with a lock that runs in the main folder** (all threads share one folder of installed packages; a thread installing from its own copy could wipe the others'). Libraries uses the same queue. The lock also covers heavy jobs like exports.
  - **Each piece's thread:** its own styles (its own CSS file, or its existing block in the global styles) and its own tools folder.
  - **Main, through a background helper:** the shared tools.
  - **Main only:** the few setup files (Next config, preview config, TypeScript config).
- **Pieces never use each other's code:** Sonar and the butterfly get their own copies of the terrain's code (an exact copy changes nothing visible), and the export step refuses pieces that reach into another piece's folder.
- **Approved pieces:** the thread tells Libraries directly (Libraries owns the catalogue), not Main.
- **The shared list of published pages is dropped;** each piece's record holds its links.
- **Told:** nothing, except a lesson that would change an agreed step (a one-line question).

## The whole process, checked (2026-12-03)
- The evaluator: the process holds together and works end to end; nothing contradicts your decisions. Your answers ("yes, put that in the notes"): a thread closes only when nothing it was asked to make is still open; several pieces from one post are made one after another by the same thread; the optional work-in-progress link and remix-feel line happen only when you ask.
- **Before the rewrite:** save the evaluator reports somewhere permanent (they're in a temporary folder); the writer doesn't carry over the old checking instructions or the old lessons list. **After the rewrite, this page is frozen** (so it can't become a second copy). The cold read walks on paper through: a post with several pieces, a "not good enough", a "good, but change X", and a paused thread picking up again; and checks every command the briefs name exists.
- **The paused threads** are told to use the main folder's new brief, which beats their old handover notes.
- **Before any thread restarts:** the publishing changes (publish the saved checked page, the stronger freeze check, one heavy job at a time, Main's Chrome check); the deck's licensing line fixed before its publish; Sonar and the butterfly get their own copies of the terrain's code before the export starts refusing borrowed code; a way to mark approved code; the install queue. **Before the first new piece:** the Notion link from a piece's row to its post's row. (The frame tools' re-check did run and passed, 2026-12-03, with one small fix.) One to watch: Notion's library tags are at 99 of 100.

## The rollout order (2026-12-03; evaluator-checked, "put that in the notes")
**Order:** step 0 (tidy-up) → 1 the must-do tool work (builder in a separate copy, then a checker) → 2 the rewrite → 3 the cold read → 4 restart the paused threads. The rewrite comes after the tools so the documents describe the tools as they really are. (Evaluator report: docs/history/evaluations-2026-12-03/rollout-eval.md.)

**Step 0, before the tool work:**
- Bring the deployment deck's latest work into the main project (one saved change the main copy doesn't have, plus one unsaved fix), then correct its licensing sentence.
- **Documenting is paused until the rewrite lands** (its brief still splits posts into pieces and tags them). A paste before then is documented by Main straight from this page.
- Correct the paused pieces' records: the butterfly's out-of-date handover; the butterfly and deck still saying "Making" and holding slots; Sonar wrongly listing textmode.js and d3; **the particle toggle (the only piece you've approved) marked "Documented"**.
- Rewrite or delete the four memory notes that contradict the process (planning-by-questions, showcase-artifact-per-component, making-retired-piece-threads, making-worktree-workflow), and fix one line in several others.

**Before the writer starts:**
- The Notion shape: one row per post, plus one row per piece linked to it (Main sets it up while the tools are built).
  - **Set up (Main, 2026-12-03, rollout step 1):** a new database **📮 Posts** on the Work page (collection://42b2b168-f27f-81ba-adcd-000ba36dad38): one row per post with Name ("@author: a few words", the post page title), Post (link), Author, Folder (full media path), Page (post page path), Added, and **Pieces** (two-way link). **🤖 References** stays the piece rows, with a new **Post row** column (the other end of that link) and a new status **Parked**. Documenting adds a Posts row only; a piece thread adds its References row and fills Post row. The six existing posts have rows, linked to their eight pieces. Old columns (Looks, Media, Analysis) and old statuses are left as they are; the writer names only the columns the process uses.
- **Which document wins:** the new briefs become the rules; DEFINITION only says what the lab is and why (today DEFINITION "wins" but is out of date).
- Only this project's CLAUDE.md gets edited; never the shared rules folder other projects use.
- The writer: rewrite the briefs, DEFINITION, the references README and templates, and CLAUDE.md's project section; move making.md, the library-fields plan and the Atlas study to docs/history; fold analyse.md into piece.md; reduce reference/README.md to a pointer.
- The cold read adds two cases: a new paste that's documented, and a new paste that's replicated.
- OVERVIEW.md is retired: remove its mentions from main.md and the briefs README in the rewrite.

**In the restarts:**
- Libraries re-reads the new brief too (its old one adds pieces to "made with it" as soon as they're published; six entries already link unapproved pieces).
- Each paused thread's copy of the project is updated to the latest first, and the restart message says the new brief beats its handover and everything earlier in its conversation.

**Can wait:** old copies of the project left behind, archiving Making (your call), about 357 MB of old build folders, the old frame folders.

**Open questions for you:** (1) ~~the deck's unsaved fix~~ **included** ("include it. I don't even know why you need me to ask"; a bug fix is Main's call); (2) ~~which browser~~ **the browser built into the Claude app when it can; your Brave (with the Claude in Chrome extension, added and connected 2026-12-03) when a piece doesn't preview well in the built-in one** ("we want to use the browser built in when we can. It's just that some of the libraries don't preview well in the inside Claude app browser"); (3) ~~the overview page~~ **retired** ("Okay, yeah, get rid of it then"): moved to docs/history/OVERVIEW-2026-12-03.md; Notion shows where every piece is, and this file holds what you want for later.

---

# Decisions after the freeze

*Dated decisions made after the process page was frozen go here, and into the brief that holds the rule, in the same commit.*

- **Libraries skips the remocn trial for now** (2026-12-04). Libraries proposed trying remocn (and remotionui) to render pieces straight to MP4. Claude recommended skipping it: `npm run record` already renders a piece frame by frame on a frozen clock to an MP4 X accepts, and Remotion only helps for pieces written as Remotion compositions. Asked whether Libraries should do its two small leftovers, skip remocn and wait for requests, you said: "Yes." No brief changes: it's a one-off direction, and requests already come first in libraries.md.

- **An MP4 of every approved piece, kept in the project** (2026-12-04). You asked: "I'm wondering whether it makes sense, when we're happy with the result that a thread has made, that it also saves an MP4 of it somewhere? That way, libraries can link the location of the MP4." Claude agreed and first suggested uploading it to the Notion row; you corrected it: "Sorry, no. The MP4 should be saved within the codebase and linked to from Notion because Notion has a file limit." So on approval the piece thread records the approved round (`npm run record -- <piece> --round <N>`) to `showcase/videos/<piece>-round-<N>.mp4`, committed with its work; the record's `video:` and the References row's new Video column hold a `file:///` link to it, and Libraries adds that link beside the artifact in "made with it". The two pieces already approved (Particle Toggle, Green dot terrain) get theirs now. In piece.md step 10, libraries.md, references/README.md, the record template and DEFINITION's known limits.

- **Making the project a public GitHub repo** (2026-12-04), decided item by item after a scan of every file and commit: the 7 early commits' Gmail address is rewritten to the GitHub no-reply address; the four reference/nav-*.png screenshots (another site, a real person's photo and name) come out of history and stay local only, and reference/SPEC.md no longer names them or the person; the `C:\Users\Jack` paths stay ("I don't mind people finding out my first name"); the made-up card number in Reveal to Copy stays ("It's just a random number"); NOTES, the Notion and claude.ai links and session IDs stay, with the two lines naming another of your projects reworded. No secrets were ever committed.
  - Licence and README (same day): MIT for the lab's own code; a README for visitors that describes the process and credits nobody: "This is purely for: if we think about what this process does, it grabs any media that we provide it, so it might be from a post, or it might just be media we upload, right? Then it duplicates it. There's no need to credit anybody."
- **Working in branches** (2026-12-04): "Say we have `main` or `master` … which is what we're working on currently. I set up a branch, work on that branch, and then, if I'm happy with what we've done, we merge it to `master`. If I'm not happy with it, we can always revert back to what we have in `master`. … if I wanted to keep it like that for now but try a different version, what I could do is go to `master` and create another branch to work on. The branch that we were working on stays intact." Agreed setup ("Yes, set it up"): the whole lab works on one branch at a time, the one the main folder has checked out, and every thread saves onto it; the user starts, switches, merges and drops branches by asking Main; GitHub gets only `master` and the approval tags, pushed only when the user asks ("Only when I ask"), after a check of what's about to go public. An evaluator had advised against branches for publishing alone; this setup is for trying things safely, which is what the user wants it for. In briefs/README.md ("Where you work", "Git"), main.md ("Branches", "Commits and GitHub"), piece.md and scripts/queue.mjs.
  - Branch names (same day): a themed set that never runs out; you chose asteroids ("Let's do asteroids"), in order of discovery, never reusing a name. **Used:** `ceres` (started 2026-12-04 from master).
- **Branches on GitHub, with a pull request each, and an automatic push guard** (2026-12-04). You wanted the app's GitHub status icon, and pointed out that nothing automatic checked what goes into `master` anyway: "Even if we do do what I want to do, which is showing the icon, it doesn't matter either way, right?" So, with your yes ("I think that's a good idea, and then I get the icon. Yes."): a push guard (`scripts/push-guard.mjs`, run by git before every push) blocks reference media, secrets, keys, stray recordings, wrong authors and private strings; GitHub's secret scanning and push protection are on; each branch goes to GitHub with a pull request "X → master", which the app shows in its header; `master` on GitHub changes only when that pull request is merged; a branch's new work is pushed only when you ask. In briefs/main.md ("Branches", "Commits and GitHub") and scripts/README.md.
