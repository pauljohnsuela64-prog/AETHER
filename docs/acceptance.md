# Owner acceptance records

## Phase 00 · Accepted by owner

Historical prompts below are preserved as originally written. The closure record in PROGRESS.md supersedes their unchecked state.

- [ ] Confirm PolPol resolves aether to C:\AETHER using the locate command in AGENTS.md. Verify only AETHER records were added.
- [ ] Review phases 00–15, architecture, budgets, asset rights, test strategy and read-only CI permissions. Confirm zero spend.
- [ ] Follow README setup and docs/testing.md. Require a clean install, lint, type check, Vitest, production build and both browser checks to pass.
- [ ] Open npm run preview at phone and desktop widths. Confirm PHASE 00, AETHER and Project foundation are legible, including at 200% zoom. Check console and network for errors or external requests. Verify no scene, animation or experience controls.
- [ ] Review git status and PROGRESS.md. Record owner name or initials, date and acceptance or outstanding fixes there. Phase 01 requires separate authorization.

## Phase 01 · Owner accepted on December 24, 2026

The owner confirmed all six checks passed and approved [D — Hybrid](experiments.md#owner-decision). Publication and remote CI subsequently passed through PR #1 and run 51540395114. Acceptance covers the visual studies. Physical smartphone performance remains unverified, and the large experimental JavaScript chunk remains a documented limitation.

- [x] Follow experiments.md. Open / first and confirm the network panel has no Laboratory chunk or maps. Visit all three URLs directly.
- [x] Compare the same target in each study. Try Earth, Mars and Saturn. Check rings, atmospheric edge, directional light, stars and rotation. Review the orbital diagram in A, camera drift in B and lock display in C.
- [x] Test orbit, zoom, Focus, Pause and Play by pointer and keyboard. Verify back navigation and persistent selection when changing studies. Check pinch and drag on a real phone.
- [x] Enable reduced motion before reload. Confirm no automatic camera or planet movement until Play. Confirm text mode with WebGL 2 unavailable.
- [x] Review the six matched screenshots, license credits, performance limits, large lazy chunk and any budget misses. Decide whether another experiment is needed.
- [x] Owner decision, rationale and date recorded in PROGRESS.md. Hybrid implementation and Phase 02 require separate approval.

## Phase 02 · Owner accepted December 24, 2026

The owner confirmed 7/7 checks passed and approved the [permanent D — Hybrid identity](design-system.md), six palette colors, three typefaces, reusable components and responsive shell. Merged through PR #2 at b794562. Post-merge CI run 51578875316 passed.

The checklist records the owner decision. Physical smartphone performance, manual accessibility testing and cross-browser verification remain unverified. The 958.98 kB minified experimental 3D chunk still triggers a Vite warning.

Phase 01 closed through PR #1, merge 873a342 and passing post-merge run 51540395114 per owner. This supersedes Phase 01's historical publication status.

- [x] Start production preview following [the guide](design-system.md). Review / and /design-system, all three tabs and the Hybrid balance of editorial headings, readable data and restrained controls.
- [x] Check the five named routes, visible placeholder labels, active navigation, return link and browser history. Confirm there is no homepage or experience implementation.
- [x] Use only the keyboard. Try the skip link, arrows, Home, End, Enter, Escape, slider adjustment, lock, dialog focus and return, tooltip dismissal and error recovery.
- [x] Try both display preferences and reload. Enable system reduced motion independently. Confirm that changes affect the shell and leave the studies independent.
- [x] Review 320 px, tablet and desktop layouts, browser zoom to 200%, a physical phone and a screen reader. Check contrast, focus visibility and menu reachability.
- [x] Compare /experiments/a, /experiments/b and /experiments/c with the original evidence. Review bundle costs, local licenses and automated test limits.
- [x] Record decision, date and any fixes in PROGRESS.md. No subsequent phase is authorized automatically.

## Phase 03 · Universe Rendering Engine · Owner accepted December 25, 2026

Implementation complete. The owner confirmed all eight final checks passed (8/8). Phase 03 closed via PR #3 at 9f335b0. Main CI 51723634686 passed per owner. Total expenditure was ₱0.

- [x] Open [the playground](engine.md) from the shell and directly at /engine. Confirm the earlier three studies, design system, saved preferences and five placeholder links still work.
- [x] Switch Earth, Mars and Saturn repeatedly. Inspect the limb, cloud drift, Mars material, rings and mutual shadows. Compare the night side with both endpoints of the sun angle slider. Confirm no missing maps or external runtime requests.
- [x] Try dragging, wheel, touch orbit and pinch in emulation. Resize and rotate the display. Check buttons, arrow keys, +, −, F, 1–3 and native slider controls. Pause and confirm immediate focus with reduced motion.
- [x] Test all four quality choices and read the active tier and frame statistics. Review [the worst runs](engine/benchmark.md) including the desktop misses. Review the revised assessment below.
- [x] Review fallback and retry with WebGL 2 disabled. Review the automated recovery evidence and repeat on other hardware where available.
- [x] Review the seven captures and CC BY notices, the large shared chunk, performance and scientific limitations, manual accessibility and cross-browser gaps.
- [x] Compare High captures and inspect moving rings, shadows, clouds and night lights. Verify fixed modes, Adaptive reductions and recovery, camera focus and context restoration.
- [x] Confirm final Phase 03 acceptance with physical smartphone tests, broader hardware qualification and comprehensive optimization deferred to Phase 13.

### Decision and evidence

The owner approved the [hardware policy](performance.md). Dedicated desktop GPUs target 60 FPS with P95 ≤16.7 ms. Integrated desktop GPUs and supported smartphones target 30 FPS with P95 ≤33.3 ms. Unsupported hardware uses an accessible static fallback. Performance acceptance remains provisional based on historical Phase 03.1 evidence only.

The accepted implementation retains Phase 03.1 optimizations and the Phase 03.2 camera position fix. The unsuccessful [adaptive-resolution experiment](stability/report.md) was reverted. All 324 measurements and 68 verified evidence files remain intact. See [final validation results](../PROGRESS.md).

## Phase 04 · Cinematic homepage · Owner accepted December 25, 2026

Implementation and owner acceptance complete. The owner confirmed 10/10 checks passed. Phase 04 closed via PR #4 at ac7767b. Main CI 51761734139 passed per owner. Total expenditure was ₱0.

- [x] Preserve the approved Hybrid identity, typography and responsive composition.
- [x] Use the shared rendering engine for Saturn and the scroll-driven camera pullback.
- [x] Review the transition to Andromeda, chapter separation, facts and source credits.
- [x] Reach Explore, Discover, Create, Simulate and Capture by keyboard and touch with planned availability indicated.
- [x] Open Saturn in /engine from the final call to action.
- [x] Check skip navigation, the compact menu and visible keyboard focus.
- [x] Check contrast and reduced motion.
- [x] Confirm the static poster, facts and links remain usable without WebGL.
- [x] Preserve Phases 00–03, including the design library, studies and engine.
- [x] Review shell budgets, validation results and deferred work.

[Final validation](../PROGRESS.md) recorded Vitest 20/20, Playwright 25 passed with 8 optional skips and targeted homepage checks 5/5. Initial JavaScript was 75,269 bytes and cold homepage transfer was 147,165 bytes. See [preview and captures](home.md).

Phase 13 covers physical smartphone qualification and the 929.69 kB renderer bundle warning. Phase 14 retains the [historical intermittent keyboard-focus CI failure](testing.md) with existing assertions intact.

## Phase 05 · Interactive solar system · Owner accepted December 25, 2026

[Owner walkthrough and screenshots](solar.md). Implementation and owner acceptance complete. The owner confirmed 11/11 checks passed. Phase 05 closed via PR #5 at 0920b3a. Main CI 51806386869 passed per owner. Total expenditure was ₱0.

- [x] Open Explore from both homepage links.
- [x] Check the Sun and all eight planets.
- [x] Select each planet, compare the scientific data and review source credits.
- [x] Confirm that orbital motion is illustrative and that visual scales are compressed.
- [x] Try camera orbit and zoom.
- [x] Check cinematic focus during playback and pause, then return to overview and reset.
- [x] Check playback speeds, rotation, tracks, labels and quality changes.
- [x] Test keyboard navigation, contrast and reduced motion.
- [x] Test touch controls and small-screen layouts.
- [x] Confirm the static diagram and data remain accessible without WebGL.
- [x] Confirm Phases 00–04 are preserved and review shell budgets and qualification limits.

[Recorded validation](../PROGRESS.md) includes Vitest 22/22, Playwright 28 passed with 8 optional skips and targeted solar checks 3/3. Initial homepage JavaScript was 75,439 bytes. Cold homepage transfer was 147,347 bytes and Explore transfer was 1,809,874 bytes. Phase 13 covers physical smartphone qualification, broader hardware testing and the deferred renderer bundle warning.

## Phase 06 · Planetary exploration · Owner accepted December 26, 2026

The owner accepted Phase 06 on December 26, 2026 (12/12 checks). Phase 06 closed via PR #6 at 5fddeb1. Main CI 51911404220 passed per owner. Total expenditure was ₱0.

[Walkthrough and screenshots](planets.md) · [Validation history](../PROGRESS.md)

- [x] Open all eight planetary detail views and reload their direct URLs.
- [x] Return to the solar system with the same planet selected.
- [x] Select two interactive features per planet, 16 in total.
- [x] Check cinematic camera journeys and close-up framing.
- [x] Review scientific profiles, source attribution and illustrated moons.
- [x] Distinguish atmospheric features from surface landmarks and review scale disclosures.
- [x] Check keyboard accessibility and touch controls.
- [x] Verify orbit, zoom, rotation, marker visibility and reset.
- [x] Review responsive panels and desktop and mobile screenshots.
- [x] Check reduced motion and static WebGL fallback.
- [x] Confirm the initial JavaScript and homepage transfer budgets.
- [x] Verify earlier routes, experiments and existing functionality.

Vitest passed 31/31 and targeted planetary tests passed 4/4. Final Playwright regression recorded 32 passed, 8 optional skipped and zero failures. The rotation fix was verified and the screenshot assertion passed unchanged. Initial JavaScript measured 75,452 bytes and homepage transfer measured 147,360 bytes.

Five planetary illustrations are procedural. Feature locations are approximate. Phase 13 covers physical smartphone qualification, broader hardware testing and the renderer bundle warning. Phase 14 covers manual screen-reader qualification and historical intermittent browser failures involving keyboard focus and screenshot equality.

## Phase 07 · Deep space · Owner accepted December 26, 2026

Use the [preview guide and screenshots](discover.md). The owner accepted Phase 07 on December 26, 2026 (14/14 checks). Phase 07 closed via PR #7 at 8684fb5. Main CI 51935109574 passed per owner. The owner approved the galaxy, nebula, black hole and star cluster visuals. All eight destinations across four filterable categories are accessible through Discover and direct links. Cinematic camera journeys, playback controls, scientific profiles and accessibility passed review. The visuals and gravitational lensing are artistic approximations. Total expenditure was ₱0.

- [x] Open Discover from the homepage gateway and header.
- [x] Filter all four categories and restore all eight destinations.
- [x] Reload direct URLs and navigate between the views and catalog.
- [x] Compare Andromeda and Whirlpool, including the companion.
- [x] Compare the Orion cloud and Eagle pillars.
- [x] Inspect both animated disks and toggle illustrative lensing.
- [x] Compare the Pleiades and Omega Centauri star distributions.
- [x] Review scientific sources, distances, credits and illustration disclosures.
- [x] Test camera travel, orbit, zoom, focus and reset.
- [x] Test playback and background star controls.
- [x] Check keyboard, touch, responsive panels and reduced motion.
- [x] Confirm fallback illustrations and profiles remain useful without WebGL.
- [x] Review homepage budgets.
- [x] Verify previous routes and experiments.

Recorded results after the homepage link description correction include a passing full Playwright regression with 36 passed, 8 optional skipped and zero failures. Vitest passed 31/31 and Discover passed 4/4. Initial JavaScript measured 75,559 bytes and homepage transfer measured 147,467 bytes. See [progress](../PROGRESS.md) for Phase 13 and 14 follow-ups.

## Phase 08 · Planet workshop · Owner accepted 15/15

The owner accepted Phase 08 on December 26, 2026 (15/15 original checks). Phase 08 closed via PR #8 at bcfd0c5d4b7c4d898eee8c03f0557a2a70d4563c. Main CI 51944154596 passed per owner. See the [checklist, screenshots and validation](workshop.md).

Create supports six deterministic procedural presets, live customization, gas giant band controls without a solid surface, a local planet library and validated JSON import/export. The responsive editor supports keyboard, touch, reduced motion and a static fallback. No new dependencies. Total expenditure ₱0.

Lint, strict TypeScript, automated accessibility checks and production build passed. Unit tests passed 33/33. Browser regression passed 40 with 8 optional skips, including 4/4 workshop passes. Initial JavaScript measured 75,633 B / 100 KiB and homepage transfer measured 147,541 B / 150 KiB.

Rendering is artistic, saves are browser-local and the static fallback is simplified. Phase 13 retains the deferred renderer bundle warning and physical smartphone qualification. Phase 14 retains manual screen-reader testing and the existing CI follow-ups.

## Phase 09 · Gravity laboratory

The owner accepted Phase 09 on December 27, 2026 (16/16 original checks). Phase 09 closed via PR #9 at 92685f6225a6f96c7b1cb065b269153ecef0dd7f. Main CI 52058060278 passed on rerun.

Six interactive presets use softened Newtonian N-body gravity and fixed-step velocity Verlet integration (1/512 T). The laboratory supports celestial body editing, collision merging, orbital trails, scientific telemetry, camera tracking, playback controls, responsive layouts, keyboard and touch access, reduced motion and a static fallback. No new dependencies. Total expenditure was ₱0.

ESLint, strict TypeScript, 36/36 unit tests, targeted accessibility and touch checks, and the production build passed. Chrome regression recorded 43 passes, 8 optional skips and 0 failures. Initial JavaScript measured 73.92 / 100 KiB and homepage transfer measured 144.14 / 150 KiB. Maximum sampled relative binary energy drift was reported as 3.63 × 10⁻¹² over 128 T, below the 10⁻⁷ tolerance.

The educational model caps systems at 16 bodies. Softening weakens close-range gravity. Extreme velocities can skip collisions between steps. Mergers conserve mass and linear momentum but change mechanical energy.

The [gravity guide](gravity.md) groups the walkthrough into eight sections and includes screenshots, numerical tolerances and validation evidence.

## Phase 10 · Cosmic photography

The owner accepted Phase 10 on December 27, 2026 (16/16 checks). Phase 10 closed via PR #11 at 1e4cb562be8081491bc1c396ff3a72a3ffec3cf0. Main CI 52083366440 passed. Gallery persistence test synchronization is resolved.

All five primary experiences are implemented and owner-accepted — Explore, Discover, Create, Simulate and Capture. The owner approved Cinematic, Natural, Dramatic and Monochrome across the four framing options (16:9, 9:16, 1:1 and 21:9), along with PNG exports, the local gallery and cross-experience capture.

Unit tests passed 38/38 and photography tests passed 6/6. Browser regression recorded 49 passes, 8 optional skips and zero failures. Initial JavaScript measured 74.10 KiB and homepage transfer measured 144.32 KiB. No new dependencies. Total expenditure was ₱0.

High resolution depends on GPU resources. The gallery is browser-local and returning to a source can reset unsaved edits. The early mobile export failure remains unexplained. Phase 13 retains hardware qualification and Phase 14 retains accessibility and regression investigations.

[Grouped walkthrough, sample exports and screenshots](photography.md)

## Phase 11 · Observatory

The owner accepted Phase 11 on December 27, 2026. All 16/16 original checks passed, plus a separate check confirming that browser-local saved observations persist across reloads. Phase 11 closed via PR #12 at 03f4a125a8ce87e171aff569e9560c2466cc69eb. Main CI 52088706791 passed.

Observatory includes 16 celestial objects, 24 logarithmic scale reference lengths, 8 cosmic timeline milestones and 17 glossary terms. The [nine-step walkthrough and screenshots](observatory.md) group the features for review.

Unit tests passed 43/43 and Observatory tests passed 4/4. Browser regression recorded 53 passes, 8 optional skips and zero failures. Accessibility checks passed across 8 sampled views. Initial JavaScript measured 74.20 / 100 KiB and homepage transfer measured 144.43 / 150 KiB. Zero new dependencies. Total expenditure was PHP 0.

## Phase 12 · Immersive polish

The owner accepted Phase 12 on December 27, 2026. All 16/16 acceptance checks passed. Phase 12 closed through PR #13 at 7121048a9077ba7c2d9663389cdcc4e540807193. Main CI 52112002572 passed. The Phase 13 baseline was clean.

All seven experiences were refined while preserving the approved Hybrid identity of 60% Cinematic, 30% Observatory and 10% Navigator. The review includes 17 matched before/after screenshot pairs. No new dependencies. Total expenditure was PHP 0.

The Discover camera reset and dialog contrast corrections passed verification. The hardware WebGL investigation found pixel variation in a paused scene. Only the byte-exact engine screenshot test uses SwiftShader, with all original assertions preserved.

The final run passed 57 browser tests with 8 optional skips and zero failures. The targeted engine test passed 5/5, related camera and dialog tests passed 4/4, and unit tests passed 46/46. Initial JavaScript measured 74.76 / 100 KiB and homepage transfer measured 146.12 / 150 KiB.

The exact GPU driver rounding behavior remains unidentified. Software rendering cannot qualify hardware fidelity. Phase 13 hardware qualification and Phase 14 accessibility and regression follow-ups remain open.

[Polish walkthrough and screenshots](polish.md) · [Pixel evidence and test scope](testing.md#phase-12--engine-screenshot-equality)

## Phase 13 · Optimization · Owner-accepted

**Owner-accepted on December 28, 2026.** All 16/16 acceptance checks passed. The owner explicitly accepted provisional mobile qualification and the documented performance trade-offs. PR #14 merged at e734866. Main CI 52144648627 passed. No new dependencies. Total expenditure was PHP 0.

Initial JavaScript measured 64,778 B with Brotli and 75,337 B with gzip. Chrome measured 137,857 B for the homepage with Brotli. The calculated gzip total is 148,416 B. The minified deferred renderer shrank from 929.80 to 733.40 kB. On Adaptive Earth at 1920 × 1080, worst P95 was 14.5 ms on the RTX 4060 Laptop and 18.2 ms on Intel UHD. Both recorded zero unnecessary frames during three seconds paused. Each of five round trips returned to 3 textures, 4 geometries and 4 shader programs. WebGL recovered while paused and during playback.

ESLint, strict TypeScript, the production build, 46/46 unit tests and 11/11 performance and lifecycle tests passed. The final Chrome regression on the CSS-corrected build recorded 61 passed, 8 optional skips, zero failures and zero retries in 3.4 minutes with one worker.

The owner accepted lower mean moving FPS and higher laboratory homepage paint and interaction timings. Mobile results came from touch emulation on the laptop. Physical smartphone qualification remains unverified. Laboratory measurements do not establish field Core Web Vitals. Phase 14 retains the QA backlog. Phase 15 must verify Brotli and gzip delivery on the production host.

[Measurement methods, trade-offs and hardware coverage](phase13.md) · [Regression history](testing.md)

## Phase 14 · Quality assurance · Owner-accepted

**Owner-accepted on December 28, 2026.** All 16/16 acceptance checks passed. The owner explicitly accepted the documented limitations subject to hosted CI verification. Phase 14 closed via PR #15 at ae6647db29d35abb514edee3572f9b48b8dfa18a. Main CI 52217336417 passed. The Node.js 20 Actions warning was resolved in the reported run.

Phase 14 on feat/aether-phase-14 from e734866 corrected SEO metadata and production license notices. GitHub Actions checkout and setup-node moved to Node.js 24-compatible v6. QA found no confirmed release-blocking application defects. Zero new dependencies. Total expenditure was PHP 0.

ESLint, strict TypeScript, 46/46 unit tests and the production build passed. The dependency audit found zero known vulnerabilities. Chromium passed 62 tests in 3.4 minutes with 8 optional skips, zero failures and zero retries. Firefox and WebKit smoke tests covered all seven experiences. Sixteen automated accessibility scans reported zero violations. Initial JavaScript measured 63.26 KiB (64,778 B) and homepage transfer measured 134.79 KiB (138,030 B).

WebKit skipped links on first Tab even on a control page. Three rapid emulated exports persisted, but the historical intermittent mobile export failure remains unexplained. Physical smartphone qualification, actual Safari behavior, manual screen-reader testing and field Core Web Vitals remain unverified. No full WCAG conformance or additional hardware qualification is claimed. Retain Phase 13 performance trade-offs and Phase 15 production delivery checks.

[Owner preview and outstanding checks](qa.md#owner-preview)

## Phase 15 · Release accepted and closed

[AETHER v1.0.0](https://github.com/pauljohnsuela64-prog/AETHER/releases/tag/v1.0.0) was published on December 28, 2026. All 16 phases (00–15) are complete. Total expenditure was PHP 0.

[PR #16](https://github.com/pauljohnsuela64-prog/AETHER/pull/16) merged at [a6e98e56516400b9a77e16c427c1c37f9fe2f8f0](https://github.com/pauljohnsuela64-prog/AETHER/commit/a6e98e56516400b9a77e16c427c1c37f9fe2f8f0). [Main CI 52227228871](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52227228871) and [tag CI 52245460764](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52245460764) passed. The annotated tag v1.0.0 resolves to that commit. The public release is neither a draft nor a prerelease.

### Candidate checks

[Owner checklist and local evidence](release.md#owner-checklist). The owner approved all eight candidate and hosting checks on December 28, 2026, including personal non-commercial use and redistribution rights. Separately authorized first production deployment completed with indexing blocked. [Hosted results](hosted.md). On December 28, 2026 the owner accepted the hosted candidate (16/16 checks), authorized final production indexing and accepted the documented limitations and narrow transfer margins. The release followed the production checks recorded in [hosted evidence](hosted.md).

All seven experiences and 23/23 canonical routes passed. Nine hosted accessibility scans reported zero violations. PNG export measured 1080 × 1920. All 109 recorded source input hashes matched the verified candidate based on ae6647d plus working-tree changes. The manifest predates the indexing edits. Hosted initial JS and homepage sizes were 75.36 and 147.39 KiB with Brotli, and 74.27 and 145.80 KiB with gzip (homepage calculated). Mandatory budgets passed with just 2,677 B of homepage headroom under Brotli. PHP 0 spent. Zero new dependencies. Keep the Phase 14 limitations above.
