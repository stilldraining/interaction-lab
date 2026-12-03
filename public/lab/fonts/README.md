# Lab fonts

`Geist-Regular.ttf`: Geist by Vercel, copied from `next/dist/compiled/@vercel/og/` (Next 16.4.0) so troika-three-text can load a local font (it reads TTF/OTF/WOFF, not WOFF2) instead of fetching from cdn.jsdelivr.net. Licensed under the SIL Open Font License 1.1; the full licence text is in `OFL.txt` beside it (from https://github.com/vercel/geist-font).

`departure-mono/DepartureMono-Regular.woff2`: Departure Mono v1.500 by Helena Zhang, from https://github.com/rektdeckard/departure-mono (`public/assets/`). Licensed under the SIL Open Font License 1.1; the licence text is `departure-mono/OFL.txt`, copied from the same folder.

`departure-mono/DepartureMono-Regular.otf`: the same font's OTF from the same folder (3 December 2026). `departure-mono/DepartureMono-Regular.ttf` is converted from it (CFF curves to TrueType, with fonteditor-core) because textmode.js reads only TrueType outlines. Same licence; the font declares no Reserved Font Name, so the converted copy keeps its name.
