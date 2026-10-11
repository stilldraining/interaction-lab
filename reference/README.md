# Reference

Drop screenshots of the UI to recreate in this folder (PNG/JPG). Name them by screen or state, e.g. `dashboard.png`, `dashboard-menu-open.png`.

Then ask the agent to follow the `reference-ui` rule: it will write `SPEC.md` first, build, and compare its own screenshots against these.

## From an X post

To use a post's image, GIF or video as a reference:

```bash
npm run reference -- https://x.com/user/status/1234567890
```

This downloads the media into `reference/x-<user>-<id>/` and, for GIFs and videos, splits it into still states (`states/`) and frame-by-frame sheets of each movement (`transitions/`), with a `MOTION.md` timeline of how long each state and transition lasts. It also works on a local file (`npm run reference -- path/to/clip.mp4`) if X won't hand the media over.

Only public posts work. These folders hold other people's work, so they're kept out of git and out of published pages.
