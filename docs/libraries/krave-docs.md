---
name: Krave Docs (Vision Lab)
use_it_for: A piece driven by hand or face tracking from the webcam
category: [Tools and directories]
tags: [image, vector, dots, hud, plain ui]
tried: no
made_with: []
link: "https://computer-vision-mediapipe.vercel.app"
price: Free
---

# Krave Docs (Vision Lab)

## What it is

Made by an unnamed author under the name krave-docs. Real-time computer vision components powered by MediaPipe. The homepage currently shows a "Restricted Access" page, and no repo was found. Found in the shadcn registry directory pass (`@krave-docs`).

Source: no public repo · none stated

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): a webcam feed with boxes, hand skeletons or face meshes drawn over it, with a camera on/off control and a position setting for the camera.
- **Gives it away** (read): boxes, hand skeletons or face meshes drawn live over a webcam image.
- **Not visible in a clip** (read): single-file components (`components/FaceDetection.tsx`) depending on `@mediapipe/tasks-vision`, with props such as `position` and `boxColor`.
- **From its own demos** (read from its pages, not seen running): https://computer-vision-mediapipe.vercel.app (restricted page when read; the registry declares krave-docs.vercel.app as its homepage, which returned 200 but was not read)

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. All points are read.

- 3 items, all `registry:ui`: `face-detection`, `hand-land-marker`, `face-land-marker`.
- One dependency, `@mediapipe/tasks-vision`; it needs camera permission and a model download at runtime.
- Docs site restricted, no licence, no repo found.
- Thin: three items only. They would give hand-controlled interactions, but the lab outputs MP4s, so a webcam input is awkward. Only worth it if a piece is driven by hand or face tracking.

## What we tried
