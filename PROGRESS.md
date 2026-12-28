# AETHER progress

## Phase 15 · Released and closed

[AETHER v1.0.0](https://github.com/pauljohnsuela64-prog/AETHER/releases/tag/v1.0.0) was published on December 28, 2026. All 16 phases (00–15) are complete. Total expenditure was PHP 0.

[PR #16](https://github.com/pauljohnsuela64-prog/AETHER/pull/16) merged at [a6e98e56516400b9a77e16c427c1c37f9fe2f8f0](https://github.com/pauljohnsuela64-prog/AETHER/commit/a6e98e56516400b9a77e16c427c1c37f9fe2f8f0). [Main CI 52227228871](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52227228871) and [tag CI 52245460764](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52245460764) passed. The annotated tag v1.0.0 resolves to that commit. The public release is neither a draft nor a prerelease.

[Production](https://aether-three-flame.vercel.app/) runs dpl_ETZWEiAw8tP6dbDd6v3Ev93WboyK on Vercel Hobby. All 109 deployment input hashes matched the published build inputs. The 23 public URLs returned HTTP 200 with matching canonical tags and indexing enabled. [robots.txt](https://aether-three-flame.vercel.app/robots.txt) allows crawling and names the [sitemap](https://aether-three-flame.vercel.app/sitemap.xml). Preview protection remains in place.

[Final verification and rollback](docs/hosted.md) · [Accepted limitations](docs/release-notes.md). Closure documentation follows the release commit separately.

## Phase 15 · Historical candidate verification

December 28, 2026 · feat/aether-phase-15 from ae6647d. Prepared Vite static entries, Vercel configuration, security headers, 23 canonical routes, production-only sitemap, social card and distribution notices. No dependencies added. PHP 0 spent.

Lint, strict TypeScript, 48/48 unit tests, production build and npm audit passed. One Chrome run passed 62 tests in 3.4 minutes with 8 optional skips and no failures or retries. Local cold loads measured 64,778 B JS and 137,926 B total. Gzip measured 75,337 B JS and 148,485 B calculated total. Prior QA and performance limitations remain.

The owner approved all eight candidate and hosting checks on December 28, 2026, including personal non-commercial use and asset rights. Vercel requires production for the first deployment. The owner separately authorized that initial deployment with indexing disabled. The owner accepted the controlled candidate at [aether-three-flame.vercel.app](https://aether-three-flame.vercel.app). Deployment dpl_D8DN3De3VfBnPEhV6bLQ39mRJZeW is READY on Hobby. Cost PHP 0. The candidate preceded Git publication and tagging.

Direct loads, refreshes, Workshop, gallery, observations, WebGL and static fallback passed. The original candidate blocked indexing until replaced. First-deployment recovery requires authorization to pause the project or deploy a correction. No earlier deployment existed at that time.

On December 28, 2026 the owner accepted the hosted candidate (16/16 checks), authorized final production indexing and accepted the documented limitations and narrow transfer margins. Publication followed the candidate checks recorded here.

All seven experiences and 23/23 canonical routes passed. Nine hosted accessibility scans reported zero violations. PNG export measured 1080 × 1920. All 109 recorded source input hashes matched the verified candidate based on ae6647d plus working-tree changes. The manifest predates the indexing edits. Hosted initial JS and homepage sizes were 75.36 and 147.39 KiB with Brotli, and 74.27 and 145.80 KiB with gzip (homepage calculated). Mandatory budgets passed with just 2,677 B of homepage headroom under Brotli. PHP 0 spent. Zero new dependencies.

Local final configuration passed npm run check (lint, strict types, 50/50 tests and build), 4/4 targeted SEO tests and a production build for https://aether-three-flame.vercel.app/. All 23 public pages matched the sitemap, canonical and social URLs. The default build kept 29 pages noindex and omitted the sitemap. Chrome at 390 and 1440 px measured 64,778 B initial JS and 137,953 B total with Brotli. Gzip measured 75,337 B JS and 148,512 B calculated total. Both mandatory budgets and git diff --check passed. The deferred renderer still triggers the chunk-size advisory.

[Hosted evidence and rollback](docs/hosted.md) · [Candidate evidence and checklist](docs/release.md) · [Deployment and maintenance](docs/deployment.md)

## Phase 14 · Quality assurance · Owner-accepted

**Owner-accepted on December 28, 2026.** All 16/16 acceptance checks passed. The owner explicitly accepted the documented limitations subject to hosted CI verification. Phase 14 closed via PR #15 at ae6647db29d35abb514edee3572f9b48b8dfa18a. Main CI 52217336417 passed. The Node.js 20 Actions warning was resolved in the reported run.

Phase 14 on feat/aether-phase-14 from e734866 corrected SEO metadata and production license notices. GitHub Actions checkout and setup-node moved to Node.js 24-compatible v6. QA found no confirmed release-blocking application defects. Zero new dependencies. Total expenditure was PHP 0.

ESLint, strict TypeScript, 46/46 unit tests and the production build passed. The dependency audit found zero known vulnerabilities. Chromium passed 62 tests in 3.4 minutes with 8 optional skips, zero failures and zero retries. Firefox and WebKit smoke tests covered all seven experiences. Sixteen automated accessibility scans reported zero violations. Initial JavaScript measured 63.26 KiB (64,778 B) and homepage transfer measured 134.79 KiB (138,030 B).

WebKit skipped links on first Tab even on a control page. Three rapid emulated exports persisted, but the historical intermittent mobile export failure remains unexplained. Physical smartphone qualification, actual Safari behavior, manual screen-reader testing and field Core Web Vitals remain unverified. No full WCAG conformance or additional hardware qualification is claimed. Retain Phase 13 performance trade-offs and Phase 15 production delivery checks.

[QA report, browser matrix and defect register](docs/qa.md)

## Phase 13 · Optimization · Owner-accepted

**Owner-accepted on December 28, 2026.** All 16/16 acceptance checks passed. The owner explicitly accepted provisional mobile qualification and the documented performance trade-offs. PR #14 merged at e734866. Main CI 52144648627 passed.

Implementation on December 27, 2026 · `feat/aether-phase-13` from `7121048`. No new dependencies. Total expenditure was PHP 0.

The showcase loads separately. The deferred renderer shrank from 929.80 to 733.40 kB before compression. Hidden catalog images no longer download on mobile. Earth overlaps detail downloads, omits zero-weight night lookups and sleeps when paused. Star buffers follow the chosen count. Loading layouts reserve space to reduce shifts.

Initial JavaScript measured 64,778 B with Brotli and 75,337 B with gzip. Chrome measured 137,857 B for the homepage with Brotli. The calculated gzip total is 148,416 B. Both encodings fit the mandatory budgets. Only Brotli met the preferred 135 KiB page target.

On Adaptive Earth at 1920 × 1080, worst P95 was 14.5 ms on the RTX 4060 Laptop and 18.2 ms on Intel UHD. Both recorded zero unnecessary frames during three seconds paused. Each of five round trips returned to 3 textures, 4 geometries and 4 shader programs. WebGL recovered while paused and during playback.

Mean moving FPS fell from 117.95 to 103.62 on RTX and from 114.96 to 100.41 on Intel. Median homepage LCP increased from 292 to 396 ms at 390 px and from 288 to 380 ms at 1440 px. Maximum recorded preferences-click duration rose from 120 to 144 ms and from 40 to 56 ms respectively. Mobile results came from touch emulation on the laptop. Physical smartphone qualification remains unverified. Laboratory measurements do not establish field Core Web Vitals.

ESLint, strict TypeScript, the production build, 46/46 unit tests and 11/11 performance and lifecycle tests passed. The final Chrome regression on the CSS-corrected build recorded 61 passed, 8 optional skips, zero failures and zero retries in 3.4 minutes with one worker.

[Measurements and limitations](docs/phase13.md) · [Validation history](docs/testing.md). Phase 14 retains the QA backlog. Phase 15 must verify Brotli and gzip delivery on the production host.

## Phase 12 · Immersive polish · Owner-accepted

The owner accepted Phase 12 on December 27, 2026. All 16/16 acceptance checks passed. Phase 12 closed through PR #13 at 7121048a9077ba7c2d9663389cdcc4e540807193. Main CI 52112002572 passed. The Phase 13 baseline was clean.

All seven experiences were refined while preserving the approved Hybrid identity of 60% Cinematic, 30% Observatory and 10% Navigator. The review includes 17 matched before/after screenshot pairs. No new dependencies. Total expenditure was PHP 0. The final run passed 57 browser tests with 8 optional skips and zero failures. The targeted engine test passed 5/5, related camera and dialog tests passed 4/4, and unit tests passed 46/46. Initial JavaScript measured 74.76 / 100 KiB and homepage transfer measured 146.12 / 150 KiB.

December 27, 2026 · feat/aether-phase-12 from 03f4a12 · ₱0. No new dependencies, render loops, contexts or external services.

Audited Home, Explore, Discover, Create, Simulate, Capture and Observatory. Shared scene entrances, responsive navigation, local sky treatment, clearer selections, direct story links and shorter camera turns retain the 60/30/10 Hybrid design. Fixed cold chapter navigation, keyboard focus during camera handoff, slider style leakage on Back and Space activating playback from zoom controls. Data models, gallery transactions and scientific content are unchanged.

Initial validation passed ESLint, strict TypeScript, 46/46 unit tests and production build. The first Windows Chrome regression with one worker took 3.6 minutes. 55 passed, 8 optional skipped and 2 failed. The Discover reset recomputed a zero angle as a tiny negative number, yielding -0.000. Axe caught low contrast during dialog entry. The camera now wraps only turns longer than half a revolution, and the new text transitions retain full opacity. Both unchanged failures passed in the final 9/9 targeted run, which included all four Phase 12 tests, both homepage widths, keyboard focus, camera journeys and accessibility. Gallery persistence passed in the full run. See the final engine verification below. No historical GPU matrix was repeated.

Final production Chrome at 390 × 844 and 1440 × 900 measured 76,551 B encoded initial JavaScript (74.76 / 100 KiB) and 149,623 B homepage transfer (146.12 / 150 KiB). The homepage has 3,977 B of transfer headroom. Vite still warns about the deferred 929.79 kB rendering chunk.

The 34 screenshots cover 17 matched desktop and emulated phone views. All seven routes fit at 320 px in a separate layout check. Scroll-linked reveals depend on browser support. Unsaved source edits can still reset on scene changes. Phase 13 retains physical phones, wider GPU testing and the deferred renderer warning. Phase 14 retains manual accessibility, browser coverage, focus monitoring, early mobile export, screenshot equality and Node 20 investigations.

[Owner preview, audit and screenshot pairs](docs/polish.md)

### Engine screenshot verification · December 27, 2026

The equality failure was caused by treating hardware WebGL output as byte-stable. It reproduced with no camera input. On this Windows Chrome host, ANGLE used Direct3D 11 on an NVIDIA RTX 4060 Laptop GPU. The paused Earth crop sometimes changed by a single blue level even with identical shader inputs. A longer wait for camera focus or another screenshot timeout would not establish equality.

Only the exact screenshot test in e2e/engine.spec.ts now uses SwiftShader. All assertions are unchanged. The application and other browser tests keep their normal renderers. Hardware-specific rounding remains possible. Software rendering cannot establish hardware fidelity.

Final local verification on December 27, 2026 passed ESLint, strict TypeScript, 46/46 unit tests and the production build. The exact engine test passed 5/5 independent repetitions in 56.7 seconds. Related Discover, Earth, solar camera and keyboard/dialog contrast tests passed 4/4 in 28.6 seconds. One complete Chrome regression with one worker and zero retries recorded 57 passed, 8 optional skips and 0 failures in 3.6 minutes, including the first Tab and gallery persistence checks.

[Pixel evidence and test scope](docs/testing.md#phase-12--engine-screenshot-equality)

## Phase 11 · Observatory · Owner-accepted

The owner accepted Phase 11 on December 27, 2026. All 16/16 original checks passed, plus a separate check confirming that browser-local saved observations persist across reloads. Phase 11 closed via PR #12 at 03f4a125a8ce87e171aff569e9560c2466cc69eb. Main CI 52088706791 passed.

December 27, 2026 · feat/aether-phase-11 from 1e4cb56 · ₱0. No new dependencies or external runtime services.

The homepage and navigation open /observatory. The lazy-loaded guide reuses 16 existing objects with category and text search, scientific sources and direct experience links. Compare objects in common units, explore 24 lengths on a logarithmic scale, follow eight cosmic events or search 17 glossary terms. Visitors can reopen, update and remove saved observations across reloads as specified by the roadmap.

ESLint, strict TypeScript, 43/43 unit tests and the production build passed. Targeted Observatory tests passed 4/4. One full Windows Chrome regression with one worker took 2.9 minutes. 53 passed, 8 optional tests skipped and 0 failed, including passes for first Tab focus and gallery persistence. Axe found no violations in the eight sampled views. Checks included reduced motion, keyboard, touch emulation, 320 px layouts and blocked storage.

At 390 × 844 and 1440 × 900, Chrome measured 75,980 B of initial homepage JavaScript (74.20 / 100 KiB) and 147,893 B total homepage transfer (144.43 / 150 KiB). A direct Observatory load transferred 565,249 B at both sizes with local images, no canvas and no 3D renderer. Vite still warns about the deferred 929.79 kB rendering chunk.

The catalog is curated. Planetary measurements are rounded, deep-space distances and event ages are estimates, and images are illustrative. Each object supports one browser-local note of up to 300 characters. Physical phones and manual screen readers remain unverified.

[Owner guide and screenshots](docs/observatory.md)

## Gallery persistence · December 27, 2026

Push 52078790174 and PR 52078806209 failed after an immediate reload interrupted Rename in the gallery test. Local tracing reproduced pagehide before IndexedDB opened for writing. The existing UI reports success after transaction completion. Only e2e/photography.spec.ts changed in code. It waits for those messages and verifies save, rename and delete across reloads. No application, timeout, retry or keyboard changes.

Local Windows Chrome, one worker · 10/10 independent gallery repetitions, 6/6 photography tests, one full regression with 49 passes, 8 optional skips and zero failures including the first Tab check. ESLint, strict TypeScript, 38/38 unit tests and production build passed. At 390 and 1440 px, initial JS was 75,879 B and homepage transfer was 147,787 B, within 100 and 150 KiB respectively.

Resolved by f1bc625 in PR #11. Main CI 52083366440 passed.

[Reproduction and transaction evidence](docs/testing.md#gallery-persistence--december-27-2026)

## Phase 10 · Cosmic photography · Owner accepted 16/16

The owner accepted Phase 10 on December 27, 2026 (16/16 checks). Phase 10 closed via PR #11 at 1e4cb562be8081491bc1c396ff3a72a3ffec3cf0. Main CI 52083366440 passed. Gallery persistence test synchronization is resolved.

All five primary experiences are implemented and owner-accepted — Explore, Discover, Create, Simulate and Capture. The owner approved Cinematic, Natural, Dramatic and Monochrome across the four framing options (16:9, 9:16, 1:1 and 21:9), along with PNG exports, the local gallery and cross-experience capture.

December 27, 2026 · feat/aether-phase-10 from d369401 · ₱0. Capture supports eight planets, eight deep-space subjects and frozen scene handoffs from Explore, Discover, Create and Simulate. One demand-driven canvas supports orbit, camera shifts, zoom, field of view, roll, framing guides, four film profiles, five grade controls, four aspect ratios and two PNG sizes. Credits travel in PNG metadata. IndexedDB supports preview, rename, download and deletion. No new dependencies, external runtime services, accounts or Phase 11 work.

ESLint, strict TypeScript, 38/38 unit tests and production build passed. Full Chrome regression with one worker took 3.0 minutes. 49 passed, 8 optional skipped, 0 failed. All 6/6 photography tests and the first Tab check passed. Axe scans covered desktop, gallery preview, phone and static fallback. Two mobile retests passed after synchronizing on export completion. An early mobile export failed without a recorded cause. It did not recur in the final run. All four sample files passed PNG checksum, decompression, dimensions and credit checks. Saturn exports with guides on and off matched byte for byte.

Chrome production preview at 390 × 844 and 1440 × 900 measured 75,879 B encoded initial JavaScript (74.10 / 100 KiB) and 147,787 B homepage transfer (144.32 / 150 KiB). The default Saturn camera transferred 615,056 B at both sizes with one canvas. These are transfer samples. No historical GPU matrices repeated. Vite still warns about the deferred 929.79 kB rendering chunk.

High resolution depends on available GPU resources. Gallery contents are local to one browser origin. A source remount can reset unsaved edits. Static mode provides reference images and gallery access without rendering new photographs. Phase 13 retains physical phones and broader GPU testing. Phase 14 retains manual screen-reader qualification, focus monitoring, intermittent screenshot equality and Node.js 20 follow-ups.

[Owner walkthrough and sample files](docs/photography.md)

## Keyboard focus · December 27, 2026

Keyboard-focus stabilization closed via PR #10 at d3694018ba6e647fb35e057efe7d32d8e46880be. Main CI 52069130978 passed.

On fix/aether-keyboard-focus from 92685f6, a production preview reproduced Tab reaching BODY before React inserted the skip link. At 6× CPU slowdown, Tab arrived at 603 ms and the link appeared at 1,012 ms. The shell test now waits for the accessible link before sending Tab. Both 6× follow-up probes passed. The real keypress, focus assertions and default timeouts remain. No application change. Historical CI event timing is unknown.

ESLint, strict TypeScript, 36/36 unit tests and production build passed. Keyboard test 10/10. Full Chrome regression with one worker passed 43 with 8 optional skips and zero failures. Both 390 and 1440 px homepage checks passed at 75,693 B initial JS and 147,601 B transfer (100 KiB and 150 KiB limits).

[Timing evidence](docs/testing.md#keyboard-focus--december-27-2026)

## Phase 09 · Gravity laboratory · Owner accepted 16/16

The owner accepted Phase 09 on December 27, 2026 (16/16 original checks). Phase 09 closed via PR #9 at 92685f6225a6f96c7b1cb065b269153ecef0dd7f. Main CI 52058060278 passed on rerun.

feat/aether-phase-09 from bcfd0c5. Six interactive presets use softened Newtonian N-body gravity and fixed-step velocity Verlet integration (1/512 T). The laboratory supports celestial body editing, collision merging, orbital trails, scientific telemetry, camera tracking, playback controls, responsive layouts, keyboard and touch access, reduced motion and a static fallback. No new dependencies. Total expenditure was ₱0.

The educational model caps systems at 16 bodies. Softening weakens close-range gravity. Extreme velocities can skip collisions between steps. Mergers conserve mass and linear momentum but change mechanical energy.

ESLint, strict TypeScript, 36/36 unit tests and production build passed. Full Chrome regression with one worker took 2.4 minutes. 43 passed, 8 opt-in skipped, 0 failed. All three gravity tests passed including axe scans for desktop, mobile and WebGL fallback. A subsequent focused phone test also verified drag and pinch. Maximum sampled relative binary energy drift was reported as 3.63 × 10⁻¹² over 128 T, below the 10⁻⁷ tolerance. The first binary radius test caught an initial speed that ignored softening. Correcting that speed passed the original tolerance.

Cold local Chrome at 390 × 844 and 1440 × 900 measured 75,693 B initial JavaScript (73.92 / 100 KiB) and 147,601 B homepage transfer (144.14 / 150 KiB). Simulate transferred 394,365 B at both widths with one canvas. These are sampled transfer checks. No GPU matrix was repeated. The deferred 929.73 kB renderer still triggers a Vite warning. Physical phones and broader GPU qualification remain Phase 13 work.

Manual screen-reader testing and physical phones remain unverified. Keep Phase 03 performance policy and evidence. Phase 14 retains intermittent keyboard focus, screenshot equality and GitHub Actions Node.js 20 follow-ups. On focus failure capture the active element, navigation timing and focus sequence.

[Owner preview and screenshots](docs/gravity.md) · PR #9 merged at 92685f6. Main CI 52058060278 passed on rerun.

## Phase 08 · Planet workshop · Owner accepted 15/15 · December 26, 2026

feat/aether-phase-08 from 8684fb5 · ₱0 · Local changes only. Create supports six deterministic procedural presets, live customization, gas giant band controls without a solid surface, a local planet library and validated JSON import/export. The responsive editor supports keyboard, touch, reduced motion and a static fallback. One lazy canvas supports orbit, zoom, lighting and spin. Rendering is artistic, saves are browser-local and the static fallback is simplified. No new dependencies, simulation or photography.

Lint, strict typecheck, Vitest 33/33 and production build passed. Full Chrome regression with one worker took 2.8 minutes. 40 passed, 8 opt-in skipped, 0 failed. Workshop 4/4 passed including axe scans on desktop, library, mobile and static fallback. Early preview checks exposed a shader compilation error, stale numeric shader inputs and an ambiguous rename selector. Fixed and recaptured all presets. Physical phones and manual screen readers remain unverified.

Cold Chrome at 390 × 844 and 1440 × 900 measured 75,633 B initial homepage JavaScript and 147,541 B total transfer, within the 100 KiB and 150 KiB limits. Create transferred 394,425 B at each size with one canvas and a 1.35 pixel ratio cap. No historical GPU matrices repeated. Phase 13 retains physical device and GPU qualification and the deferred 929.69 kB renderer warning.

Phase 14 follow-up · The owner reported another intermittent keyboard-focus failure in Phase 07 CI. The unchanged rerun passed. The cause remains open. Capture the active element, navigation timing and focus sequence on recurrence. Retain the existing screenshot-equality and GitHub Actions Node.js 20 follow-ups.

Phase 08 closed via PR #8 at bcfd0c5d4b7c4d898eee8c03f0557a2a70d4563c. Main CI 51944154596 passed per owner.

## Phase 07 · Deep space · Owner accepted · December 26, 2026

The owner accepted Phase 07 on December 26, 2026 (14/14 checks). Phase 07 closed via PR #7 at 8684fb5. Main CI 51935109574 passed per owner. The owner approved the galaxy, nebula, black hole and star cluster visuals. All eight destinations across four filterable categories are accessible through Discover and direct links. Cinematic camera journeys, playback controls, scientific profiles and accessibility passed review. The visuals and gravitational lensing are artistic approximations. Total expenditure was ₱0.

feat/aether-phase-07 from 5fddeb1. Total expenditure ₱0. Published via PR #7.

[Preview, scientific references and screenshots](docs/discover.md) · [Owner checks](docs/acceptance.md). Eight directly linked destinations in four filterable categories. The homepage opens Discover. One lazy canvas renders spiral galaxies, layered nebulae, animated accretion disks with optional illustrative lensing, and open or globular clusters. Camera travel, orbit, zoom, focus, playback, background stars, reduced motion, keyboard and touch controls, and static fallback are available. NASA references accompany the profiles. No physical gravity simulation, new dependencies, paid services or Phase 08/09 work.

Lint, strict typecheck, Vitest 31/31 and production build passed. Final Playwright run in Chrome with one worker took 2.2 minutes. 36 passed, 8 optional skipped, zero failures. Discover passed 4/4 including destination, mobile and fallback axe scans. The shell suite also audited the catalog. The first full run had 35 passes and one ambiguous homepage link failure. Rewording the Discover description preserved the strict Explore selector. Earlier targeted checks caught horizontal overflow, inactive lensing and a missed mobile zoom tap. All passed on the final build.

Cold local Chrome preview at 390 × 844 and 1440 × 900 measured 75,559 bytes of encoded initial JavaScript and 147,467 bytes of total homepage transfer. Both remain within 100 KiB and 150 KiB respectively. Discover transferred 555,554 bytes with zero canvases. Desktop M87* transferred 445,086 bytes and mobile Orion 430,835 bytes with one canvas each. The eight original local JPEGs total 411,996 bytes. Device pixel ratio is capped at 1.35 on destination pages. These are transfer checks only. No historical GPU benchmark matrices were repeated.

Phase 13 retains physical phone and broader hardware qualification and the deferred 929.69 kB renderer warning. Phase 14 retains manual screen-reader qualification, intermittent browser failures and the owner-reported GitHub Actions Node.js 20 deprecation warning. The project still builds with Node 24. No CI workflow changes.

## Phase 06 · Planetary exploration · Owner accepted December 26, 2026

feat/aether-phase-06 from 0920b3a. The owner accepted Phase 06 on December 26, 2026 (12/12 checks). Phase 06 closed via PR #6 at 5fddeb1. Main CI 51911404220 passed per owner. Total expenditure was ₱0. No packages added.

[Walkthrough and screenshots](docs/planets.md) · [Owner checks](docs/acceptance.md). All eight planetary detail views and 16 interactive features are complete, including surface landmarks and atmospheric features. The cinematic camera, visualization controls, scientific profiles and illustrated moons are complete. Accessibility, navigation and previous functionality are preserved. The static fallback retains profiles and navigation. No surface landing, traversal, Phase 07 or Phase 09 work.

Lint, strict TypeScript, Vitest 31/31 and production build passed. Full Chrome run had 30 passes, 8 optional skips and 2 failures. Rotation needed an explicit redraw on idle canvases, now fixed. The existing engine screenshot equality check timed out once and passed unchanged on rerun. Final targeted run passed 7/7 including targeted planetary tests (4/4), both homepage budgets and the engine check. Automated axe scans passed on desktop, mobile and static views. No historical GPU benchmarks repeated. Final Phase 06 regression on a fresh production build passed in Chrome with one worker in 2.0 minutes. Playwright recorded 32 passed, 8 optional skipped and 0 failed. Rotation and the unchanged engine screenshot assertion both passed. The earlier intermittent timeout did not recur.

Cold Chrome preview at 390 × 844 and 1440 × 900 measured 75,452 B encoded initial homepage JavaScript and 147,360 B total transfer, within 100 KiB and 150 KiB. Earth desktop transferred 866,235 B and Jupiter mobile 402,848 B, each with one canvas. These are sampled loads, not hardware qualification. Vite still warns about the deferred 929.69 kB rendering chunk. Five planetary illustrations are procedural. Feature locations are approximate. Phase 13 covers physical smartphone qualification, broader hardware testing and the renderer bundle warning. Phase 14 covers manual screen-reader qualification and historical intermittent browser failures involving keyboard focus and screenshot equality.

## Phase 05 · Interactive solar system · Owner accepted December 25, 2026

Implementation and [owner acceptance](docs/acceptance.md) complete. The owner confirmed all 11 checks passed. Phases 00–04 remain intact. Phase 05 closed via PR #5 at 0920b3a. Main CI 51806386869 passed per owner.

feat/aether-phase-05 from main ac7767b. Phase 04 closed through PR #4 with main CI 51761734139 passed per owner. ₱0 total. No new packages.

[Explore](docs/solar.md) opens from the homepage header and gateway. One lazy canvas renders the Sun and eight selectable planets, with camera flight and tracking, direct orbit and zoom, playback, speed, quality, labels, tracks and reset. Reduced motion starts paused with instant focus. The static diagram and sourced measurements remain usable without WebGL. Orbital animation and spin are illustrative. Body sizes and orbital distances use separate compressed scales. The model is not an ephemeris. Phase 06 and Phase 09 are untouched.

Local lint, strict typecheck, Vitest 22/22, production build, Playwright 28 passed with 8 optional skips, targeted Explore 3/3 and git diff --check passed. Axe checks covered desktop, mobile and fallback. Touch drag and pinch, keyboard, all selectors, reset and shell regression checks passed. Separate smoke check selected Jupiter directly, focused it and confirmed static recovery after WebGL context loss. Screenshot review led to wider camera framing and continuous orbit lines. Existing keyboard focus assertions unchanged.

[Performance](docs/performance.md) recorded initial homepage JS 75,439 B, cold homepage 147,347 B, Explore 1,809,874 B. No matrix repeated. Phase 13 covers physical smartphone qualification, broader hardware testing and the deferred renderer bundle warning. Physical touch and assistive technology coverage is incomplete.

## Phase 04 · Cinematic homepage · Owner accepted December 25, 2026

Implementation complete. The owner confirmed [all ten checks passed](docs/acceptance.md). The approved Hybrid identity and Phases 00–03 are preserved. Scroll storytelling uses the shared Phase 03 engine. All five gateways lead to their planned experience placeholders.

Branch feat/aether-phase-04 from main 9f335b0. Phase 03 closed via PR #3 before homepage work. Main CI 51723634686 passed per owner. Total expenditure ₱0.

The [homepage](docs/home.md) now opens at /. The Phase 02 library remains at /design-system. A static engine render precedes the scroll-driven Saturn camera. Andromeda, five planned experience links, credits and the Saturn playground CTA complete the journey. Shared Planet and existing routes remain intact. Screenshot review found Saturn overlapping the next chapter. The scene now ends at the chapter boundary with regression coverage.

Local lint, strict typecheck, Vitest 20/20, production build and git diff --check passed. Playwright (Chrome) 25 passed, 8 optional diagnostics skipped. Separate homepage checks 5/5 passed, including axe, keyboard focus, emulated touch, reduced motion and blocked WebGL. [Shell budgets](docs/performance.md) passed with 75,269 bytes of initial JavaScript and 147,165 bytes of cold homepage transfer. No Phase 03 matrix repeated.

Phase 04 closed via PR #4 at ac7767b. Main CI 51761734139 passed per owner. Phase 13 covers physical smartphone qualification and the 929.69 kB deferred renderer bundle warning. The [historical intermittent CI focus issue](docs/testing.md) stays in Phase 14 with assertions intact.

## Phase 03 · Universe Rendering Engine · Owner accepted · December 25, 2026

Implementation and [owner acceptance](docs/acceptance.md) complete. The owner confirmed all eight final checks passed. Phase 03 closed via PR #3 at 9f335b0. Main CI 51723634686 passed per owner. Total expenditure was ₱0.

Owner approved the [hardware policy](docs/performance.md). Performance provisionally accepted using historical 03.1 results only. Intel desktop 36/36 under the integrated target (25/36 originally), RTX 12/12 with one repeat per case, phone emulation 36/36. No new matrix on final code. Phase 13 owns physical smartphone tests, broader hardware qualification and comprehensive optimization.

Reverted the unsuccessful 03.2 adaptive-resolution experiment. Retained the 03.1 optimizations and the 03.2 camera position fix. Kept resident filtering, star buffers, R8 clouds, shader and telemetry improvements, exact camera endpoint reporting and regression tests. All 324 measurements retained (72 original + 168 controlled + 42 pilot + 33 diagnostic + 9 scheduling). Hashes matched for all 68 non-Markdown evidence files including screenshots and profiles. Earlier entries below describe historical decisions.

Local checks passed on feat/aether-phase-03 at b794562 with uncommitted changes. Lint, strict types, Vitest 19/19, production build, Playwright (Chrome) 20 passed with 8 opt-in skips, targeted camera 2/2, Adaptive 6/6 and git diff --check. Phases 00–02 passed shell, studies, navigation and preference regressions. Shell JS 74.52 kB gzip under 100 KiB, transfer 131,582 B under 150 KiB, zero external requests or canvas on shell. Deferred 949.79 kB chunk warning remains.

## Phase 00 · Closed

Owner accepted and published 8540789. Owner confirmed successful GitHub Actions run 51514817283. Local foundation checks passed including Vitest, two browser sizes and a 68.43 kB gzip JS build.

## Phase 01 · Closed · Owner accepted · December 24, 2026

Branch feat/aether-phase-01. All six owner checks passed. Merged through PR #1 at 873a342. Owner confirmed passing post-merge CI run 51540395114.

2026-12-24 · Three interactive prototypes, four local CC BY maps, eight screenshots, controls and text fallback implemented. See docs/experiments.md and docs/performance.md.

Lint, strict types, three Vitest tests and production build passed. Six Chrome checks including both foundation regressions passed. The optional profile passed separately with 18 trials. Large lazy chunk warning retained. Physical phone performance and total GPU memory were not measured. No known implementation blocker. ₱0 spent.

The owner approved [D — Hybrid](docs/experiments.md#owner-decision) to combine cinematic presentation with readable scientific data and selective technical controls. Creative priorities are 60% Cinematic, 30% Observatory and 10% Navigator. These weights allow design judgment without fixed implementation quotas. The original studies and benchmarks remain intact. The Hybrid shell follows in Phase 02.

## Phase 02 · Closed · Owner accepted

December 24, 2026 · feat/aether-phase-02 · base 873a342 · ₱0

Implemented the Hybrid design system, local fonts, shell, five placeholders, display preferences and interactive library. See [the guide and screenshots](docs/design-system.md). No Phase 03 engine, Phase 04 homepage or later features.

Lint, strict types, 10 Vitest cases, production build and 13 default Chrome cases passed. Seven automated accessibility scans reported no violations. The additional five-cycle test passed separately. Original study benchmark retained. Initial JS 74.40 kB gzip, measured transfer 131,456 bytes. The deferred JS warning persists. Physical phone performance and manual assistive technology review are unverified.

On December 24, 2026, the owner confirmed [all seven checks](docs/acceptance.md) passed and approved D — Hybrid as the permanent visual identity, including the six colors, three typefaces, reusable components and responsive application shell.

Recorded validation passed Vitest 10/10, Playwright 13/13 and accessibility scans 7/7. Initial JavaScript measured 74.40 kB gzip and the full shell transferred 128.4 KiB with zero external runtime requests. All three Phase 01 prototypes remain preserved. Total expenditure was ₱0.

Merged through PR #2 at b794562. Owner confirmed successful post-merge CI run 51578875316. Physical smartphone performance, manual accessibility testing and cross-browser verification remain open. The experimental 3D bundle warning persists. Phase 03 is authorized.

## Phase 03 · Implemented, owner review pending

December 24, 2026 · feat/aether-phase-03 · base b794562 · ₱0

The [engine playground](docs/engine.md) at /engine adds the registry, three bodies, shaders, local city lights, cloud drift, sunlight, Saturn shadows, seeded stars, camera commands, texture lifetime management, WebGL fallback and recovery, quality presets and diagnostics. Existing study routes and shell components remain independent. No later experience, rendering library dependency or homepage was added.

Lint, strict TypeScript, production build and 13 unit tests passed. Chrome passed all 20 standard cases. Three opt-in cases ran separately — five experimental round trips, the original study profiler in quick mode with scratch captures and the new full engine matrix. The engine quick mode produced six matched screenshots plus a separate night view from the lighting test. Existing accessibility scans covered the shell. No claim of full engine accessibility or cross-browser verification.

The [72-trial matrix](docs/engine/benchmark.md) ran on Intel UHD. At 1920 × 1080, 23/36 trials met 16.7 ms p95 and only 4/12 combinations passed all repeats. Worst Saturn Medium p95 was 73.9 ms. The 390 × 844 emulated viewport met 33.3 ms in 36/36 trials using a smaller canvas. Physical phones, GPU utilization and total driver memory remain unverified. The 949.78 kB shared deferred chunk warning persists. Shell budgets passed with 74.51 kB JS gzip, 131,577 B transfer and zero remote runtime requests.

Owner decision, desktop performance disposition and Phase 03 hosted CI are pending. See [acceptance](docs/acceptance.md). No publication or Phase 04 authorization.

## Phase 03.1 · December 24, 2026 · Acceptance pending

[Controlled comparison](docs/optimization/report.md) and [paired trials](docs/optimization/comparison.csv). Intel desktop 25/36 before and after, worst P95 72.2 → 31.5 ms. Intel phone viewport 36/36 both, RTX desktop supplementary 12/12 both. Physical devices unverified. Seven of eleven remaining misses are Mars. No waiver, publication or Phase 04 approval. ₱0 spent.

Adaptive changes DPR with hysteresis and cooldown. Resident filtering, star buffers, R8 clouds, shader and telemetry changes preserved High captures within one channel level. Lint, strict types, 17 unit tests, build, 20 Chrome regressions, seven separate opt-in checks and git diff --check passed. Shell 74.51 kB JS gzip, 131576 bytes total, zero external requests. Deferred 949.79 kB chunk warning remains.

## Phase 03.2 · December 25, 2026 · Owner acceptance pending

The [focused comparison](docs/stability/report.md) retained 33 Mars probes, nine scheduling checks and 42 paired-build trial records. Intel desktop 13/21 baseline and 11/21 candidate on previous misses only. Faster sustained downscaling did not improve Saturn Adaptive P95. Filtering unchanged. Fixed stale final focus telemetry. No repeatable improvement, so no new full matrix or RTX run. Original 16.7/33.3 ms deadlines stand. Hardware policy proposed only. No publication or Phase 04 authorization.

Lint, strict types, 19 unit, 20 standard Chrome and eight opt-in cases, production build and diff check passed. Six High regions within 1/255. No switching texture uploads. Shell 74.51 kB gzip JS, 131579 B total and no remote runtime requests. ₱0.
