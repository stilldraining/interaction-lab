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
The first five references to go through the inbox:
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
- **Made of marks:** most of your references are built from dots, pixels, glyphs or particles. Is that the core of what you want, or just common in this set?
- **UI over art:** is putting interface pieces over generative or painted backdrops (disarto) a direction, or a one-off?
