# Pill nav: spec

Source: four screenshots of the original post (kept locally, not in the repo). They show four states of the same bottom-nav component, shown on a dark demo card. The surrounding page (header, cards, creator footer) is context only and is not being recreated.

Pixel values below are measured from the 923px-wide screenshots and scaled by about 0.415 so the nav is 56px tall. That matches the size of a typical mobile tab bar.

## Layout
- Stage: a dark square card with the nav centred both ways.
- Nav: a horizontal row of 4 items with 4px inner padding. Its overall width stays about the same (≈ 280px) whichever tab is active.
- Inactive item: icon only, ≈ 54px wide and 48px tall.
- Active item: a light pill containing the icon and label, ≈ 108–112px wide depending on label length. Padding is 16px left and right, with a 12px gap between icon and label.
- Item order: Home, Saved, Inbox, Profile.

## Spacing and radius
- Fully rounded everywhere: the nav, the active pill and the badge.
- Nav height 56px; active pill height 48px.

## Typography
- Label: 18px, medium weight (500), tight line height, normal tracking, in the project's sans font (Inter).
- Badge digit: 12px, semibold.

## Colours
| Token | Value (approx.) | Use |
|---|---|---|
| `--nav-stage` | `#141414` | demo card background |
| `--nav-surface` | `#232323` | nav track |
| `--nav-pill` | `#f2f2f2` | active pill |
| `--nav-pill-foreground` | `#111111` | active icon and label |
| `--nav-icon` | `#c4c4c4` | inactive icons |
| `--nav-badge` | `#ffffff` / `#111111` | badge fill; it swaps when Inbox is active |

There are no shadows. The badge has a 2px ring in the colour behind it (the surface when inactive, the pill when active), so it looks cut out.

## Components (shadcn mapping)
- Nav: **Tabs**, **TabsList** and **TabsTrigger** from shadcn, so Radix provides tab roles and arrow-key navigation.
- Unread count: shadcn **Badge**, shown on the Inbox icon at the top right.
- Icons: lucide `House`, `Bookmark`, `MessageCircle` and `User`. The outline version is used when inactive and the filled version (`fill="currentColor"`) when active.

## Interactions
- Clicking or tapping an item makes it active. The active tab is kept in the URL (`?tab=`) with nuqs, so it survives a reload and can be linked to.
- Arrow keys move between tabs (handled by Radix).
- Hover on an inactive item: the icon brightens to white. *(Guess: the screenshots only show a cursor resting on the active item.)*
- Focus: a visible ring on the focused trigger.

## Motion
Two versions are kept, both supported; the settings live in `components/pill-nav-motion.ts`, and `?motion=original|refined` switches between them (default `original`). In both, the pill slides between items with a shared `layoutId` and the tabs reflow with `layout`.
- **Original**: the nav as first built. Spring `duration: 0.45`, `bounce: 0.2`, no press squash, label fades in from `blur 4px`, 0.25s after 0.1s.
- **Refined**: spring `visualDuration: 0.32`, `bounce: 0.12`, press `scale: 0.97`, label from `blur 2px`, 0.2s after 0.14s, icon colours fade over 300ms.
- **Track (both):** every active tab is 122px wide (the widest label, Profile), so the centred track never changes width or shifts sideways, and the track clips the pill so a bounce can't carry it past the ends. Without this, the jump from Profile to Home misaligns.
- The icon swaps between outline and filled instantly. With reduced motion turned on, changes happen instantly.
- Trialled and dropped: Snap (quick and bouncy), Grow (pill grows in place) and Arc (pill swoops on a curve).

Recording: `npm run record -- pill-nav` (Original) and `npm run record -- pill-nav-refined` write `showcase/media/`.
