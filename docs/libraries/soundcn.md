---
name: soundcn
use_it_for: Quiet click, switch and notification sounds on interface controls, kept opt-in
category: [Sound and sound-reactive]
tags: [ui sound, switch, plain ui, snappy, web audio]
tried: yes
made_with: []
link: "https://www.soundcn.xyz"
price: Free
---

# soundcn

## What it is

816 short UI sound effects (clicks, switches, notifications, transitions, game sounds) installed as source through the shadcn CLI, by Kapish Dima. The repo is MIT, last pushed June 2026, with about 1,000 stars. **It's our first entry in the sound layer.**

Source: https://github.com/kapishdima/soundcn · MIT code; sounds mostly CC0 (Kenney); the World of Warcraft set is Blizzard's and not free to use

## How to recognise it

- **Sound, not sight** (seen, in our lab): short, soft UI sounds (clicks, switch on and off) from Kenney's CC0 packs.
- **Our frames** (seen): `/lab/soundcn`: an opt-in settings card.

## What it can do, and what it can't

**Install** (seen, in our trial):
- `@soundcn` is in shadcn's registry directory. The CLI adds it to `components.json` by itself.
- Each sound is a `.ts` module in `lib/`, holding a base64 mp3 data URI. They're small:
  - `click-soft`: 1.1 KB, 0.007 s;
  - `switch-off`: 3.4 KB, 0.21 s;
  - `switch-on`: 4.7 KB, 0.36 s.
- Each sound also brings `lib/sound-engine.ts` and `lib/sound-types.ts`.
- **The `useSound` hook is a separate item** (`@soundcn/use-sound`, into `hooks/`). Installing a sound alone gives only the lower-level `playSound()`.

**Licences** (read, from the registry metadata):
- Every sound's registry entry carries author, licence and duration. Our three are CC0, by Kenney.
- Check each sound's licence there: CC0 or OGA-BY, and OGA-BY needs a credit.
- **Avoid the World of Warcraft collection** (110 sounds): it's Blizzard's property and only for non-commercial reference.

**What worked** (seen):
- `const [play] = useSound(switchOnSound, { volume, soundEnabled, interrupt: true, onPlay })`.
  - We checked by patching `AudioBufferSourceNode.start`: the three sounds started with the AudioContext `running`, at their real durations.
  - With `soundEnabled: false`, toggling a switch played nothing.
- **No autoplay warnings in the console.** The hook decodes on mount, and resumes the AudioContext on the first play, which comes from a click.
- **Nothing is fetched at runtime;** the sounds are in the bundle.

**Watch out** (seen):
- The hook decodes every sound when its component mounts, so many sounds on one screen means decoding on every mount (decoded buffers are cached by data URI).
- There's no global mute or volume: pass `soundEnabled` and `volume` yourself. Keep sound opt-in (our master switch starts off), quiet (volume about 0.5) and short.
- Good for any control that should be heard: a toggle, a done chime, a dismiss swish.

**Not measured:** decode time, and the latency from click to sound.

## What we tried

### 2026-12-02: Opt-in sound settings card

- **Version:** through shadcn 4.21.4, in Next 16.4 and React 19.3.
- **Install:** `npx shadcn@latest add @soundcn/use-sound @soundcn/switch-on @soundcn/switch-off @soundcn/click-soft`.
- **Route:** `app/lab/soundcn/`, at http://localhost:3010/lab/soundcn: a settings card.
  - **Master switch:** "UI sounds", off by default, and silent itself.
  - **Volume:** a slider.
  - **Three settings switches:** switch-on and switch-off sounds.
  - **"Save settings":** click-soft.
  - **Readout:** a log of what played.
- **Where it lives now:** we moved the hook, the engine, the types and the three sounds to `components/lab-vendor/soundcn/` (see the index), and rewrote their `@/` imports.
- **What we saw:** the three sounds played at their real durations, with no autoplay warnings.
- **What bit us:** installing a sound alone gave only `playSound()`; the `useSound` hook is its own item.
