# AETHER · Planet workshop

The owner accepted Phase 08 on December 26, 2026 (15/15 original checks). Phase 08 closed via PR #8 at bcfd0c5d4b7c4d898eee8c03f0557a2a70d4563c. Main CI 51944154596 passed per owner. Branch feat/aether-phase-08 · ₱0 · No new dependencies.

Create supports six deterministic procedural presets, live customization, gas giant band controls without a solid surface, a local planet library and validated JSON import/export. The responsive editor supports keyboard, touch, reduced motion and a static fallback.

## Preview

Use Node 24 and the existing installation in C:\AETHER. Run `npm run build` then `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`. Open [Create](http://127.0.0.1:4173/create) or choose Create under Find your path on the homepage. Keep the same browser profile, host and port when checking saved designs. Ctrl+C stops preview.

## Owner checklist · 15/15 confirmed

- [x] Open Create from the homepage and directly. Check the current navigation marker.
- [x] Switch among all six presets. Each starts with its own defaults. Save edits before switching or leaving.
- [x] Change seed or Randomize to vary geography. Reset restores the current preset and centers the camera.
- [x] Edit terrain scale, surface color and ocean level.
- [x] Compare low and high atmosphere, cloud cover and rings.
- [x] Check Gas giant for band color and density. It has no solid surface or ocean.
- [x] Change lighting, pause, adjust spin speed and resume. Zero speed holds still.
- [x] Drag to orbit, pinch or scroll to zoom.
- [x] Focus the preview and use arrows, +, − and Home.
- [x] Check the narrow layout, display preferences and system reduced motion. Rotate starts motion explicitly.
- [x] Save a planet, rename it, reload the page, open Save & library and load it. Compare while paused and centered. Delete the test save.
- [x] Export JSON, randomize and import the file. Try an invalid file and confirm the current design survives.
- [x] With WebGL unavailable check the static illustration and export.
- [x] With storage blocked check the library notice.
- [x] Revisit Explore, Discover, the playground and visual studies. Record feedback before publication.

## Captures

Chrome desktop at 1440 × 900 and touch emulation at 390 × 844. Full-page images include controls below the fold.

[Rocky](workshop/rocky.png) · [Ocean](workshop/ocean.png) · [Desert](workshop/desert.png) · [Ice](workshop/ice.png) · [Volcanic](workshop/volcanic.png) · [Gas giant](workshop/gas-giant.png) · [Mobile editor](workshop/mobile.png)

## Boundaries

These are artistic worlds. Terrain is shaded on a sphere. Atmosphere is an edge-light effect. Cloud patterns rotate with the globe. The fallback represents the color and broad type only. GPU precision can vary. The seed and settings reproduce a design, while camera pose, elapsed spin and playback state are temporary.

The local library stores named snapshots, up to 40 characters per name. Save adds a copy. Browser data clearing removes the library. Export a backup first. A JSON file contains one design without a library name. Version 1 requires an exact preset name, integer seed 0–999999, six-digit hex color and integer detail, water, air, clouds, rings, light and speed from 0 to 100. Gas giant requires water 0. Extra fields, incompatible versions and files above 8 KiB are rejected.

## Validation · December 26, 2026

Lint, strict typecheck, Vitest 33/33 and production build passed. Full Chrome regression with one worker took 2.8 minutes. 40 passed, 8 opt-in skipped, 0 failed. Workshop 4/4 passed including axe scans on desktop, library, mobile and static fallback. Early preview checks exposed a shader compilation error, stale numeric shader inputs and an ambiguous rename selector. Fixed and recaptured all presets. Physical phones and manual screen readers remain unverified.

Cold Chrome at 390 × 844 and 1440 × 900 measured 75,633 B initial homepage JavaScript and 147,541 B total transfer, within the 100 KiB and 150 KiB limits. Create transferred 394,425 B at each size with one canvas and a 1.35 pixel ratio cap. No historical GPU matrices repeated. Phase 13 retains physical device and GPU qualification and the deferred 929.69 kB renderer warning.

Phase 14 follow-up · The owner reported another intermittent keyboard-focus failure in Phase 07 CI. The unchanged rerun passed. The cause remains open. Capture the active element, navigation timing and focus sequence on recurrence. Retain the existing screenshot-equality and GitHub Actions Node.js 20 follow-ups.
