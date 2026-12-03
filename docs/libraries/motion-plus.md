---
name: Motion+
use_it_for: "Paid ($399 one-off): premium components (Ticker, Carousel, ScrambleText, FX), sections, example source. Not bought; researched from public info"
category: [Interface motion, Kinetic type]
tags: []
tried: no
made_with: []
link: "https://motion.dev/plus"
price: "Personal $399 one-off (one developer, lifetime updates); teams on a yearly per-seat plan"
---

# Motion+

## What it is

The paid tier of [Motion](motion.md), made by Matt Perry and the Motion team. We haven't bought it and the user hasn't signed in, so this entry comes from the public [Motion+ page](https://motion.dev/plus), read on 2 December 2026, and from the free `motion` MCP's search results. **Nothing here has been tried.**

Source: no public repo · mostly MIT once added to a site; FX and a few APIs under the Motion+ Licence (use anywhere, no redistributing or porting)

## How to recognise it

- **On screen:** Motion's premium components: a looping Ticker marquee, a Typewriter, a Carousel, ScrambleText, AnimateNumber, Cursor effects and Motion FX.
- **Gives it away:** no on-screen signature known yet; it would need seeing running. Motion-quality springs are hard to tell from custom Motion work.
- **From its own demos** (read from its pages, not seen running): https://motion.dev/plus

## What it can do, and what it can't

**What the page lists:**
- **Motion UI components:**
  - Gallery, Motion FX, Carousel, Ticker, Cursor;
  - AnimateNumber, Typewriter, ScrambleText, AnimateView, Curtains, splitText;
  - AnimateActivity (early access).

  They install through shadcn or Motion's AI kit.
- **About 50 Motion UI sections:** animated page sections such as bento grids and heroes.
- **Source for 570+ examples and 110+ tutorials.** The free `motion` MCP already returns these as metadata (title, APIs used, MotionScore grade and a live demo link), but not their code.
- **Motion Studio:** a visual timeline editor for timing, easing and springs, with "apply to code" and "edit with local agent".
- **The AI kit's paid parts:** examples search, a CSS spring generator, an MCP transition editor and a Performance Doctor skill. Docs search and best-practice guidance are free.
- **Membership:** early access, a private Discord, and a private GitHub repo, which is how the code arrives (not an npm token).

**Price and licence:**
- **Personal:** $399 one-off for one developer, with lifetime updates. Teams of two or more are on a yearly per-seat plan; the page gives no price. Student and regional discounts are available on request.
- **Refunds:** full within 14 days, but only if GitHub hasn't been linked and no source has been accessed.
- **Licence:** most Motion+ code is MIT once it's in your site. FX and a few other APIs are under a separate Motion+ Licence: usable in any site or app, client work included, but not to be redistributed or ported. Reselling its features as a product needs a Builder's Licence.

**Free without it:** Motion itself (MIT), Studio's basic editor, basic examples and tutorials, docs search, and Motion's agent skill (`npx motion-ai`, MIT).

**Can't (for us, today):** be evaluated hands-on. Claude doesn't make purchases, and the `motion-plus` MCP needs the user to sign in through `/mcp`.

## What we tried

*Install, from its docs (not run):* `buy, link GitHub for the private repo, then npx motion-ai --plus for the Motion+ MCP (sign in via /mcp)`

Nothing. The free `motion` MCP did show that some searches return paid matches. For example, "motion blur rotation" returned two Motion+ examples (Loading ripple, Fill text) and one section (Feature expand bento), with free alternatives listed beside them.

## When to reach for it

- **Only for a specific paid part with no good free route.** Likely candidates are a marquee Ticker, a physics Carousel, ScrambleText, or Motion FX for a rotational motion blur.
- **Before buying,** search the free `motion` MCP first: it names the paid match and its free alternatives.
- **If the user owns it** or buys it, sign in to the `motion-plus` MCP via `/mcp`, then try the component on a lab route and update this entry.
