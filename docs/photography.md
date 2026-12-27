# AETHER · Cosmic photography

The owner accepted Phase 10 on December 27, 2026 (16/16 checks). Phase 10 closed via PR #11 at 1e4cb562be8081491bc1c396ff3a72a3ffec3cf0. Main CI 52083366440 passed. Gallery persistence test synchronization is resolved.

All five primary experiences are implemented and owner-accepted — Explore, Discover, Create, Simulate and Capture. The owner approved Cinematic, Natural, Dramatic and Monochrome across the four framing options (16:9, 9:16, 1:1 and 21:9), along with PNG exports, the local gallery and cross-experience capture.

Branch feat/aether-phase-10 · December 27, 2026 · ₱0. No new dependencies, backend, accounts or external runtime services.

## Preview

Use Node 24 with the existing dependencies. From Git Bash in C:/AETHER run `npm run build` then `npm run preview -- --host 127.0.0.1`. Open [Capture](http://127.0.0.1:4173/capture) or the address Vite prints. Stop the server with Ctrl+C. Use the same browser profile, host and port each time to see the same gallery.

[Desktop](photography/desktop.png) · [Phone](photography/mobile.png) · [Gallery](photography/gallery.png)

| Frame | Standard PNG | High PNG | Actual download |
| --- | --- | --- | --- |
| Landscape 16:9 | 1920 × 1080 | 3840 × 2160 | [Saturn](photography/saturn.png) |
| Portrait 9:16 | 1080 × 1920 | 2160 × 3840 | [Orion](photography/orion.png) |
| Square 1:1 | 1440 × 1440 | 2880 × 2880 | [Saturn](photography/square.png) |
| Ultrawide 21:9 | 2016 × 864 | 4032 × 1728 | [Andromeda · High](photography/andromeda.png) |

## Owner walkthrough

1. Open Capture from the homepage. Confirm the Saturn preview is stationary. Switch among eight planets and eight Discover subjects.
2. Drag or touch to orbit. Pinch, scroll or use the zoom buttons. Focus the frame and try arrows, +, − and Home. Move the camera horizontally and vertically, adjust its field of view and roll, then reset.
3. Try all four frame ratios. Toggle Thirds and Guides. Guides mark a six-percent margin. Clean view hides the panels and guides. Escape or Show controls returns to editing.
4. Compare Cinematic, Natural, Dramatic and Monochrome. Adjust exposure, bloom, contrast, saturation and temperature independently. A profile restores its five settings without changing the camera.
5. Use Photograph in Explore. The overview isolates the selected planet. A focused view carries the camera offset in planet radii. Planet detail carries the viewing position. Labels, markers and orbit guides stay out of the picture.
6. In Discover change Background stars, orbit and photograph a destination. For a black hole try Lensing off. The camera freezes the current procedural animation phase.
7. In Create change the seed, color or rings and photograph the design. In Simulate edit or merge bodies and photograph the result. Check that body positions, trails and the tracking target are frozen without the selection ring.
8. Enable the guides and choose Take photo. Inspect the downloaded PNG at full size. Confirm the guide lines and interface are absent and the camera still responds. Try High where supported.
9. Open a gallery card, rename it, reload, download it, then delete it with confirmation. Wait for “Photograph renamed.” before reloading and “Photograph deleted.” before leaving after a deletion. These messages follow the IndexedDB commit. Reloading while a write is pending can interrupt it. The label changes independently of the image. Try the phone layout, system reduced motion and keyboard navigation.
10. With WebGL unavailable verify the static reference and existing gallery. With storage unavailable check that a successful render can still be downloaded.

## How it works and limits

The Photograph button makes a snapshot in browser history. Capture reads it on entry. A fresh /capture link starts with Saturn. History stores the subject for that entry, not a saved editable project. Returning to the source remounts it. Save important Create designs first. The laboratory snapshot is a still image source and cannot resume a simulation. Photo lighting, framing, aspect and field of view can differ from the source scene.

The camera reuses the engine star field, planetary surfaces, Discover point fields and shaders, workshop design and laboratory bodies. Saturn uses additional procedural dust bands and an illustrative shadow. The camera looks at a stationary scene. Moving the camera by 100 slider units translates it one scene unit along its local axis. Roll and field of view are degrees. The grade applies exposure in stops (100% is one stop), an approximate 16-sample bright-neighbor glow, a warm/cool balance, contrast, saturation and highlight compression. These are artistic controls. Temperature is a relative tint, not a calibrated Kelvin reading.

A single demand-driven WebGL canvas renders the view and a full-screen color pass. Its preview pixel ratio is capped at 1.35. Guides and controls live outside WebGL. Export checks GPU size limits, temporarily sets the drawing buffer to the requested dimensions and renders again. It requests a PNG snapshot immediately, releases the export texture and restores the original dimensions and pixel ratio in a finally block. It never enables preserveDrawingBuffer. Rendering uses a copied camera so the orbit pose remains intact. At different output sizes point widths and procedural edge detail can vary.

High uses four times the pixels of Standard. Available GPU memory, driver limits and browser PNG encoding affect success. A size check cannot guarantee allocation. Try Standard after a failure. A lost context switches to a static reference. Reload to retry. Without WebGL, deep-space subjects use their own local posters. Other subjects use a labeled Saturn reference. Camera export is disabled in fallback. The gallery remains usable if storage works.

IndexedDB stores full PNG blobs, titles, dimensions and attribution on this origin. No sync or backup is provided. Clearing site data, private browsing or eviction can remove pictures. Large collections can consume substantial disk and thumbnail memory. If saving fails, download the current result before switching subjects or taking another shot. Each preview and download link revokes its temporary URL when replaced or removed.

## Sharing and attribution

Earth, Mars and Saturn adapt [Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/) textures under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include lighting, cropping, color grading and procedural effects. The same credit applies to Saturn screenshots and samples. PNG downloads include a Description text chunk. Keep the credit with shared images, particularly if another editor strips metadata. Other subjects are procedural AETHER illustrations.

## Validation

ESLint, strict TypeScript, 38/38 unit tests and production build passed. Full Chrome regression with one worker took 3.0 minutes. 49 passed, 8 optional skipped, 0 failed. All 6/6 photography tests and the first Tab check passed. Axe scans covered desktop, gallery preview, phone and static fallback. Two mobile retests passed after synchronizing on export completion. An early mobile export failed without a recorded cause. It did not recur in the final run. All four sample files passed PNG checksum, decompression, dimensions and credit checks. Saturn exports with guides on and off matched byte for byte.

Chrome production preview at 390 × 844 and 1440 × 900 measured 75,879 B encoded initial JavaScript (74.10 / 100 KiB) and 147,787 B homepage transfer (144.32 / 150 KiB). The default Saturn camera transferred 615,056 B at both sizes with one canvas. These are transfer samples. No historical GPU matrices repeated. Vite still warns about the deferred 929.79 kB rendering chunk.

High resolution depends on available GPU resources. Gallery contents are local to one browser origin. A source remount can reset unsaved edits. Static mode provides reference images and gallery access without rendering new photographs. Phase 13 retains physical phones and broader GPU testing. Phase 14 retains manual screen-reader qualification, focus monitoring, intermittent screenshot equality and Node.js 20 follow-ups.
