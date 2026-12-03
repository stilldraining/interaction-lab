# Evaluator report on the Libraries work (2026-12-03)

## Verdict: partly on the money
The core of the catalogue works: about 40 tried or adopted entries, plus the loop where Making's lessons go back into them. The 155 registry entries are honestly labelled, but none has influenced a build yet, and their "How to recognise it" sections mostly can't do the by-eye job.

## Findings
1. **Serving goal 2?** For the core, yes. Across all 9 concept analyses, recipes name only Motion, Paper shaders, textmode.js, d3 and custom techniques. No registry entry is named in any recipe. When a kit was considered (SmoothUI Time Machine, Skecher deployment-process, Paper Dithering), Making built its own because it was closer. Every recipe says "Sent to the Libraries thread: nothing needed". The README's custom-techniques table is cited more often than any registry entry.
2. **Recognition by eye:**
   - Works for adopted libraries, whose entries point to our own frames.
   - 201 of 210 candidates say "not seen running".
   - About 96 "Gives it away" lines are invisible in a clip: item names, install commands, READMEs, licence badges. Examples: Glint's "oddly named items", usva's "Finnish names", Motiq's "descriptions quote spring constants".
   - Look-alikes pile up with nothing to tell them apart: hold-to-confirm in 17 entries, split-flap 14, odometer or rolling digits 25, glass 31, dither 40, dot grids 38. Only 17 entries have a "Not to confuse with" line.
3. **The relevance rule is right, but has two leaks.** The directory holds 641 registries (10 added on 3 Dec), and 423 aren't catalogued. A sample of 32 uncatalogued registries: 28 correctly skipped. Arguable misses: animbits, loadercn (inconsistent, since Shadcn Loaders and Loading UI are catalogued), heyompatil and darx.
   - **Leak 1:** none of the 63 registries marked "unavailable" is catalogued. Some are dead (motion-menu 404, pane doesn't resolve, scrollxui and xevrion 402). Some are live: remotionui (fits MP4 output), evilbuttons, animbits. ElevenLabs UI is an agent and audio kit with WebGL orbs and visualisers; its site returned 429, so this rests on its description.
   - **Leak 2:** kits with bland descriptions were screened out on the description alone.
     - @clover-ui: grain-cube, thermal-flow, token-fall, nucleus-text, glitchy-text.
     - @abushaidislam: task-notification-stack (bears on the a1x45h toast stack), number-wheel-switch, fm-radio-tuner, ascii-spotlight-error, liquid-morph-text, thermal-receipt, card-shuffle-deck.
   - **New and relevant:** dots-engine, s7ui, rhoe, motionkit.
4. **Entry quality:**
   - Adopted and tried entries are good and useful for decisions: Paper shaders, textmode.js, Kokonut, Motion.
   - Registry entries are filler ("idea bank, try X, Y, Z first").
   - 142 entries say "try", so the verdicts don't rank anything.
   - Untried status is honest.
   - The index is ordered by registry number, which is useless for lookup.
5. **Five solo trials?** Not as chosen: Motiq wasn't picked from what references need. References keep calling for:
   - dot, pixel and dither fields;
   - glyph and ASCII fields;
   - stacked or morphing toasts and cards;
   - ring and sweep reveals.
6. **Waste:**
   - 40-line entries for skins and narrow kits (8bitcn, neobrutal, react95, Glass UI, crd-ui, stickies) where one line would do;
   - mirroring 210 untried rows with no pictures into Notion.

## Ranked recommendations
1. **Swap solo trials for three look-alike comparisons. Now.**
   - Dot, dither and pixel fields: Paper Dithering, dotgrain, Doto UI, Crucible stipple, Componentry, dots-engine, against our own canvas.
   - Toast and card stacks: Ding, Cloudlet, Kinematic, affectUI, easeUI notification-stack, abushaidislam task-notification-stack, SmoothUI.
   - Glyph and ASCII fields: textmode.js, Morphiq, Yi UI glyph-field, ns-ui, dotgrain ASCII.

   Output: a "for X use A, not B, because…" table, with recognition sections rewritten from what was seen.
2. **A "by need" index of about 20 needs. Now.** Each row gives a proven pick, a runner-up, what to avoid, and an untried flag.
3. **Honest recognition sections. Now.** Remove or label the non-visual tells; say plainly when no on-screen signature is known.
4. **Close the coverage leaks. Now.**
   - State the unavailable-registry rule.
   - Read registry.json item names before skipping a bland one.
   - Add ElevenLabs UI, Clover UI, abushaidislam and remotionui.
   - Check the 3 December additions.
5. **Later:** promote custom techniques to their own catalogue.
6. **Later:** cut the 142 "try" verdicts to a ranked shortlist of about 15.

## What's right as it is
- The honesty machinery (status, "not seen running", confirmed/strong/guess).
- The feedback loop from Making.
- The adopted entries' use-for/not-for guidance.
- The relevance rule's wording.
- Licence kept as a plain fact.
- Vendor-install hygiene.
- Small lab routes per library.
