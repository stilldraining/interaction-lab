---
name: Krave Docs (Vision Lab)
url: "https://computer-vision-mediapipe.vercel.app"
repo: null
licence: none stated
cost: free
layers: [behaviour]
install: null
status: candidate
verdict: watch
good_for: [webcam hand tracking overlays, face detection and landmark demos]
tried_on: null
example: null
---

# Krave Docs (Vision Lab)

## What it is

Made by an unnamed author under the name krave-docs. Real-time computer vision components powered by MediaPipe. The homepage currently shows a "Restricted Access" page, and no repo was found.

## How to recognise it

- **On screen:** a webcam feed with boxes, hand skeletons or face meshes drawn over it, with a camera on/off control and a position setting for the camera.
- **Gives it away:** boxes, hand skeletons or face meshes drawn live over a webcam image.
- **Not visible in a clip:** single-file components (`components/FaceDetection.tsx`) depending on `@mediapipe/tasks-vision`, with props such as `position` and `boxColor`.
- **From its own demos** (read from its pages, not seen running): https://computer-vision-mediapipe.vercel.app (restricted page when read; the registry declares krave-docs.vercel.app as its homepage, which returned 200 but was not read)

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 3 items, all `registry:ui`: `face-detection`, `hand-land-marker`, `face-land-marker`.
- One dependency, `@mediapipe/tasks-vision`; it needs camera permission and a model download at runtime.
- Docs site restricted, no licence, no repo found.
- Thin: three items only. They would give hand-controlled interactions, but the lab outputs MP4s, so a webcam input is awkward.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@krave-docs`).

## When to reach for it

Only if a piece is driven by hand or face tracking. Otherwise skip for now.
