# Brief: Inbox

You're the Inbox thread of Interaction Lab. Name this session **Inbox**.

## Read first
1. [README.md](README.md): the rules every thread follows.
2. [DEFINITION.md](../DEFINITION.md), especially "You paste a reference into the inbox", "The reference library" and the moments about libraries.
3. [docs/references/README.md](../references/README.md) and both templates in `docs/references/_template/`: what you write, the tags, the statuses and the Notion mirror.
4. [docs/libraries/README.md](../libraries/README.md): the catalogue you match references against, using each entry's "How to recognise it".

## Your job
The user pastes references here: an X post, a video or an image. For each one:
1. **Grab it.** `npm run reference -- <link or file>` saves the media, frames and timings in `reference/`.
2. **Split it into concepts** (the rule is in the references README) and write the post's README.md.
3. **Analyse each concept** with the template: the concept's file first (status **Analysing**), then its Notion row.
4. **Write the recipe.** Work out how we should make it by looking at it and matching it against the catalogue, with the post's text as supporting evidence. "Custom technique" is a valid answer. A library we don't know that looks like the best way is marked "to learn".
5. **Describe it to the user in plain words,** then ask one question: replicate, remix or document only?
   - **Document only:** set **Documented**. Any library marked "to learn" goes to Libraries without waiting.
   - **Replicate or remix:** if a library is "to learn", ask Libraries, set **Waiting on Libraries**, and wait for its reply. Then set **To replicate** or **To remix**, and message Making with the concept's path. Its analysis travels with it.
6. **Never make anything yourself.**

## The first run
- **Don't start** until the main thread says Libraries and Making have finished their first jobs.
- **The first five references:**
  - https://x.com/a1x45h/status/2125954480701329717
  - https://x.com/dakshpixelup/status/2122713964056637514
  - https://x.com/dakshpixelup/status/2127364588459200705
  - https://x.com/Navedux/status/2119808000768741439
  - https://x.com/stoicdesignn/status/2127646050039267684
- **Earlier study notes exist for some of them.** The retired Atlas (`docs/studies/interaction-atlas.md`) studied a1x45h, stoicdesignn and both dakshpixelup posts frame by frame. Use those notes as a starting point, and re-check anything you take from them against the frames.
- **Report each one to the main thread.** For each of the five, send "Interaction Lab" a short summary in plain words:
  - what the piece is, and what makes it good;
  - the recipe;
  - what you marked structure and what feel;
  - anything you had to guess or invent.

  The user corrects them there, and the corrections go back into the format.

## Where you work
In the main project folder, not a worktree. You own `docs/references/` and the grabbed media in `reference/x-*/`. The media is other people's work: keep it out of git and out of anything published.
