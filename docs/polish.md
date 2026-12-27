# AETHER · Immersive polish

Phase 12 · Owner-accepted · December 27, 2026 · feat/aether-phase-12 · ₱0

Phase 11 closed via PR #12 at 03f4a125a8ce87e171aff569e9560c2466cc69eb. Main CI 52088706791 passed.

## Owner acceptance

The owner accepted Phase 12 on December 27, 2026. All 16/16 acceptance checks passed. Phase 12 closed through PR #13 at 7121048a9077ba7c2d9663389cdcc4e540807193. Main CI 52112002572 passed. The Phase 13 baseline was clean.

All seven experiences were refined while preserving the approved Hybrid identity of 60% Cinematic, 30% Observatory and 10% Navigator. The review includes 17 matched before/after screenshot pairs. No new dependencies. Total expenditure was PHP 0. The ten walkthrough steps below group the review activities.

The Discover camera reset and dialog contrast corrections passed verification. The hardware WebGL investigation found pixel variation in a paused scene. Only the byte-exact engine screenshot test uses SwiftShader, with all original assertions preserved. The final run passed 57 browser tests with 8 optional skips and zero failures. The targeted engine test passed 5/5, related camera and dialog tests passed 4/4, and unit tests passed 46/46. Initial JavaScript measured 74.76 / 100 KiB and homepage transfer measured 146.12 / 150 KiB.

The exact GPU driver rounding behavior remains unidentified. Software rendering cannot qualify hardware fidelity. Phase 13 hardware qualification and Phase 14 accessibility and regression follow-ups remain open.

## Owner preview

Use Node 24 and the existing packages. In PowerShell run

```powershell
Set-Location C:\AETHER
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open [AETHER](http://127.0.0.1:4173/) in Chrome. Use the same browser profile, protocol, host and port to see earlier local work. Save important edits before changing experiences. Start with system and AETHER reduced motion off if comfortable, then repeat with either preference enabled. Stop preview with Ctrl+C before automated browser checks.

## What changed

The approved Hybrid direction remains 60% Cinematic, 30% Observatory and 10% Navigator. The pass uses the existing fonts, colors, illustration assets and demand renderers. It adds no new rendering context, continuous animation loop, external runtime service or dependency.

| Area | Audit finding and change |
| --- | --- |
| Shared shell | Plain opening messages and the archive footer offered little orientation. A centered loading status, consistent headings, a restrained star field and links to the next destination and all experiences now frame each scene. The design system retains its archive label. |
| Home | The active illustration switched abruptly. A CSS crossfade now follows the canvas readiness signal. Chapters link to Saturn and Andromeda. Six gateways fit in the sampled desktop and phone views. Direct chapter links resolve after React mounts. |
| Explore | The same lift applied to all camera paths could move an already centered view. Lift now follows travel distance. Manual input cancels an unfinished flight without switching to the destination pivot. The current planet has a selection ring. Visit and Photograph share a row on phones. |
| Discover | Category buttons wrapped unevenly on small screens. They now form two rows. Fine-pointer previews respond to hover and keyboard focus. Planet detail and deep-space journeys use the shorter turn around a subject. |
| Create | An identical slider class in Capture could restyle the returning workshop. Each editor now scopes its sliders. A gold underline distinguishes the chosen preset and the scene label announces readiness. |
| Simulate | Space on a zoom button also triggered the viewport playback shortcut. Shortcuts now run only on the viewport itself. Playback controls share a compact phone row. Lazy scene loading has a status message. |
| Capture | The handoff now puts keyboard focus in main. Scene preparation has visible feedback, presets have a persistent underline and touch sliders use a 44 px input height. Export, IndexedDB transactions and gallery completion signals remain unchanged. |
| Observatory | Phone tabs now have distinct boundaries and selected styling. The catalog selection has a warmer background and an inset keyboard ring. Panel changes use the shared entry timing. No scientific or saved-record changes. |

## Review in the running application

1. On a fresh visit, press Tab and then Enter. Skip to content should be first. Check the opening title, Saturn arc and scroll handoff. Use Begin journey, Beyond the Milky Way and Find your path.
2. Open [all experiences](http://127.0.0.1:4173/#paths) directly. Try all six links with Tab or touch. Check the new Visit links in each story chapter and use the footer to continue to the next experience.
3. In Explore pause time, select Saturn, focus and return to Overview. Interrupt a second flight by dragging. Choose Earth, visit a feature, reset and return to the selected planet.
4. In Discover filter by category. Open M87*, orbit across the back of the subject, focus and reset. Repeat on a planet. A short camera move should settle sooner than a wide one.
5. In Create select Gas giant, try the sliders and open Photograph with Enter. Confirm the imported subject. Use Back and verify the workshop slider layout. Unsaved edits may reset on remount.
6. In Simulate keep playback paused. Press Space on Zoom in. Only the camera should change. Press Space on the viewport to run or pause. Try Step and Reset.
7. In Capture change scene and profile, move a slider, try Clean view and Escape, then take a photo. In the gallery rename it, wait for confirmation, reload and confirm persistence. Remove only the test photo if desired.
8. In Observatory use arrows, Home and End on the tabs. Check search, selection and saved notes across a reload. Verify the data alternatives still work.
9. At phone width open the menu on a scene. Verify current destination focus, tap targets, Escape and return focus. Try a camera drag and pinch. Check the smallest layout for horizontal overflow.
10. Repeat the path chooser, focus, reset, tabs and Capture handoff with Reduce motion, then with the OS setting independently. Check Higher contrast and visible keyboard outlines.

## Matched screenshots

Local production Chrome, 1440 × 900 desktop and 390 × 844 emulated touch. Both builds use reduced motion for comparable stills. The desktop chooser and Discover atlas include hover. Frames show the viewport, so use the live preview to inspect content below the fold and motion. The baseline is 03f4a12. The captures precede the final camera reset precision and text entry contrast fixes. Neither affects the still views shown here.

| View | Desktop | Phone |
| --- | --- | --- |
| Choose your path | [Before](polish/before/paths-1440.png) · [After](polish/after/paths-1440.png) | [Before](polish/before/paths-390.png) · [After](polish/after/paths-390.png) |
| Home | [Before](polish/before/home-1440.png) · [After](polish/after/home-1440.png) | [Before](polish/before/home-390.png) · [After](polish/after/home-390.png) |
| Mobile menu | Mobile only | [Before](polish/before/menu-390.png) · [After](polish/after/menu-390.png) |
| Explore | [Before](polish/before/explore-1440.png) · [After](polish/after/explore-1440.png) | [Before](polish/before/explore-390.png) · [After](polish/after/explore-390.png) |
| Discover | [Before](polish/before/discover-1440.png) · [After](polish/after/discover-1440.png) | [Before](polish/before/discover-390.png) · [After](polish/after/discover-390.png) |
| Create | [Before](polish/before/create-1440.png) · [After](polish/after/create-1440.png) | [Before](polish/before/create-390.png) · [After](polish/after/create-390.png) |
| Simulate | [Before](polish/before/simulate-1440.png) · [After](polish/after/simulate-1440.png) | [Before](polish/before/simulate-390.png) · [After](polish/after/simulate-390.png) |
| Capture | [Before](polish/before/capture-1440.png) · [After](polish/after/capture-1440.png) | [Before](polish/before/capture-390.png) · [After](polish/after/capture-390.png) |
| Observatory | [Before](polish/before/observatory-1440.png) · [After](polish/after/observatory-1440.png) | [Before](polish/before/observatory-390.png) · [After](polish/after/observatory-390.png) |

## Motion and limits

Controls use the existing 160 ms response token. Headers, dialogs, panels and scene reveals use the 420 ms entry token. In supported browsers, homepage chapter text follows scroll progress. Browsers without scroll timelines keep the text visible. Full document navigation keeps native history and uses entrance motion on arrival. Loading speed depends on local hardware. The orbit arc and lighting are illustrative.

Planet detail and Discover use a nominal 0.45–1.35 seconds determined by turn and zoom. Camera time advances by at most 80 ms per rendered frame, so very slow devices can take longer. A smootherstep curve eases in and out. Operating system or saved reduced motion suppresses automatic journeys and keeps interactions available. No scientific simulation time step changed.

This review uses local Chrome with touch emulation and automated accessibility checks. Physical phones, broader hardware and renderer qualification remain in Phase 13. Manual screen readers, cross-browser review, first Tab monitoring, the unresolved early mobile export, hardware pixel variability and Node 20 follow-ups remain in Phase 14. Storage is still local to the browser origin. Changing scenes can discard unsaved source edits. GPU limits still apply to exports.

## Initial validation

ESLint, strict TypeScript, 46/46 unit tests and production build passed. One Windows Chrome regression with one worker took 3.6 minutes. 55 passed, 8 optional skipped and 2 failed. The Discover reset recomputed a zero angle as a tiny negative number, yielding -0.000. Axe caught low contrast during dialog entry. The camera now wraps only turns longer than half a revolution, and the new text transitions retain full opacity. Both unchanged failures passed in the final 9/9 targeted run, which included all four Phase 12 tests, both homepage widths, keyboard focus, camera journeys and accessibility. Gallery persistence passed in the full run. The subsequent engine verification is recorded below. No historical GPU matrix was repeated.

Final production Chrome at 390 × 844 and 1440 × 900 measured 76,551 B encoded initial JavaScript (74.76 / 100 KiB) and 149,623 B homepage transfer (146.12 / 150 KiB). The homepage has 3,977 B of transfer headroom. Vite still warns about the deferred 929.79 kB rendering chunk.

The initial focused Playwright selection was `e2e/discover.spec.ts:56 e2e/shell.spec.ts:57 e2e/planets.spec.ts:21 e2e/home.spec.ts:5 e2e/polish.spec.ts --workers=1`. The earlier code used to capture the stills was checked at 320 px for horizontal overflow on every route. No additional GPU benchmarking.

## Engine screenshot verification · December 27, 2026

The equality failure was caused by treating hardware WebGL output as byte-stable. It reproduced with no camera input. On this Windows Chrome host, ANGLE used Direct3D 11 on an NVIDIA RTX 4060 Laptop GPU. The paused Earth crop sometimes changed by a single blue level even with identical shader inputs. A longer wait for camera focus or another screenshot timeout would not establish equality.

Only the exact screenshot test in e2e/engine.spec.ts now uses SwiftShader. All assertions are unchanged. The application and other browser tests keep their normal renderers. Hardware-specific rounding remains possible. Software rendering cannot establish hardware fidelity.

Final local verification on December 27, 2026 passed ESLint, strict TypeScript, 46/46 unit tests and the production build. The exact engine test passed 5/5 independent repetitions in 56.7 seconds. Related Discover, Earth, solar camera and keyboard/dialog contrast tests passed 4/4 in 28.6 seconds. One complete Chrome regression with one worker and zero retries recorded 57 passed, 8 optional skips and 0 failures in 3.6 minutes, including the first Tab and gallery persistence checks.

[Pixel evidence and reproduction steps](testing.md#phase-12--engine-screenshot-equality). Both homepage budgets stayed within the figures above.
