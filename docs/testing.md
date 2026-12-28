# Verification

Use Node 24 with npm ci. Run npm run check in order. Each failure stops the chain.

- npm run lint checks JS, TS and TSX with zero warnings allowed.
- npm run typecheck checks strict TypeScript including tests and configuration.
- npm test runs Vitest against src. Static rendering verifies the semantic shell without WebGL.
- npm run build produces dist. Run npm run test:e2e after building with port 4173 free. Playwright starts and stops Vite preview and checks the heading, phase, absent canvas, page errors and horizontal overflow at 360 and 1280 pixels.

For installed Chrome in PowerShell use `$env:BROWSER_CHANNEL='chrome'` before browser tests. Otherwise install the matching browser with `npx playwright install chromium` after approval.

GitHub Actions repeats the clean install, checks and Chromium smoke tests on push, pull request or manual dispatch. No deployment. Confirm free runner allowance before enabling hosted runs. Inspect the failing step locally before retrying.

As features arrive, test seeded math and orbit error bounds in Vitest, worker cancellation and IndexedDB migrations in integration tests, and keyboard, touch, reduced motion, GPU failure and export in browser tests. Compare deterministic scene screenshots on a fixed browser and GPU. Review real-device performance separately.

## Phase 01

npm run check also checks route isolation and frame statistics. The default browser run includes the original two foundation checks, the unavailable-WebGL path and live mode switching. Use a WebGL 2 capable browser for the live path.

For the optional evidence run, build first and stop preview. In Git Bash run `BROWSER_CHANNEL=chrome STUDY=full npm run test:e2e -- profile --reporter=list`. It writes six matched images in docs/screens and prints one JSON record per trial. STUDY=quick shortens the run for troubleshooting and also rewrites the images. Leave STUDY unset during ordinary test runs. No network service is required after installing packages and a browser.

Use `BROWSER_CHANNEL=chrome CAPTURE_TARGETS=1 npm run test:e2e -- --workers=1` to include five entry cycles and regenerate Saturn and Mars captures. The long profile is separate.

## Phase 02

Use npm run check and then BROWSER_CHANNEL=chrome npm run test:e2e -- --workers=1 in Git Bash. The shell suite includes route, keyboard, contrast preference, blocked storage, local asset, viewport and axe checks. Use SHELL_EVIDENCE=1 to refresh only the Phase 02 screenshots under docs/shell. Run BROWSER_CHANNEL=chrome CAPTURE_TARGETS=1 npm run test:e2e -- --grep 'five round trips' to repeat the optional cycle test without refreshing Phase 01 images. Leave STUDY unset. See [results and limitations](design-system.md).

## Phase 03 · Engine verification

Use Node 24 and the existing lockfile. Run npm run check first, then stop any preview on port 4173. From Git Bash use the installed Chrome channel. The browser checks require WebGL 2 and the context-loss extension. The touch case uses Chrome DevTools Protocol.

```bash
BROWSER_CHANNEL=chrome npm run test:e2e -- --workers=1
BROWSER_CHANNEL=chrome CAPTURE_TARGETS=1 npm run test:e2e -- --grep 'five round trips'
BROWSER_CHANNEL=chrome ENGINE_EVIDENCE=1 npm run test:e2e -- engine.spec --workers=1
BROWSER_CHANNEL=chrome ENGINE_PROFILE=quick npm run test:e2e -- engine-profile --workers=1
BROWSER_CHANNEL=chrome ENGINE_PROFILE=full npm run test:e2e -- engine-profile --workers=1 --reporter=list
```

The ordinary suite covers shell isolation, frame statistics, registry and quality behavior, pixel changes with sunlight and rotation, keyboard motion, preference inheritance, touch orbit and pinch, resizing, load failure, context loss and restoration. A single canvas makes five Earth → Mars → Saturn → Earth loops. Each stage checks texture and geometry counts and the test verifies five unique map fetches and stable program counts. The separate older cycle check reloads the experimental scene.

ENGINE_EVIDENCE refreshes the night view. Quick captures six matched engine images and samples one second per view. Full runs 72 sequential samples and replaces docs/engine/results.json incrementally, taking about 45 minutes on the reference laptop. Preserve a copy of earlier data before intentionally rerunning. Check the row count and refresh benchmark.md when changing the reference run. An interrupted run may leave a partial file. A passing collection test means frames were submitted. Compare the numerical worst runs separately with the budgets.

See [Phase 03.1 profiling and replay](optimization/report.md) for GPU guards, paired timing, allocation probes and High fidelity comparisons.

[03.2 replay instructions](stability/report.md#reproduction) cover pilot pairs, Mars isolation, scheduling and full comparison mode.

For final regression checks run npm test -- src/engine/resolution.test.ts and npm run test:e2e -- engine.spec.ts --grep "focus|keyboard" after building. Keep profiling flags unset. Historical pilot instructions refer to archived behavior and can overwrite evidence.

## Phase 04 · Homepage

After the build, run npm run test:e2e -- home.spec.ts with the browser channel above. Set HOME_EVIDENCE=1 only to refresh docs/home screenshots. The tests check cold bytes, local requests, the lazy canvas, chapter separation, skip and anchor focus, axe WCAG A/AA rules, touch gateways, final CTA, reduced motion and unavailable WebGL. The existing library keyboard test now opens /design-system. All its focus assertions remain intact.

Phase 14 follow-up — an intermittent keyboard-focus assertion failure occurred historically in CI. The owner reports the final Phase 03 main run passed. Cause unconfirmed. Retain the assertions and collect a trace, focused element and browser version on recurrence. Recheck skip, tabs, menu and dialog restoration on hosted runners.

## Phase 05 · Solar system

After npm run check, run npm run test:e2e -- solar.spec.ts with installed Chrome as described above. SOLAR_EVIDENCE=1 refreshes only docs/solar captures. The bounded checks cover a cold scene, local map count, one canvas, pause, playback speed, all eight keyboard selectors, camera flight, reset, toggles, quality, drag, pinch, instant focus, narrow layouts, static WebGL fallback and axe checks. The full suite also exercises the homepage gateway. The existing library focus assertions remain unchanged. No benchmark flags are needed.

## Phase 06 · Planetary exploration

After npm run check use BROWSER_CHANNEL=chrome npm run test:e2e -- --workers=1 in Git Bash. For the bounded planet checks alone append planets.spec.ts. Set PLANET_EVIDENCE=1 to refresh the two captures. No GPU profiling flags. The tests exercise direct links, centering, keyboard, touch, rotation, reduced motion, fallback, local transfer and automated WCAG A/AA checks. Physical devices and manual screen-reader testing remain unverified.

## Phase 07 · Discover

Run npm run check, then BROWSER_CHANNEL=chrome npm run test:e2e -- --workers=1 in Git Bash. To isolate the four deep-space checks add discover.spec.ts. DEEP_EVIDENCE=1 writes only docs/discover screenshots. Coverage includes all eight direct links, category counts, no external requests, one active canvas, screenshots, lensing and animation changes, keyboard camera travel, touch drag and pinch, reduced motion, transfer samples, axe A/AA and fallback. The homepage and blocked-storage tests now expect Discover to be live. The other three placeholders retain their checks.

Phase 14 follow-up · The owner reported a GitHub Actions Node.js 20 deprecation warning alongside passing main CI 51911404220. Review the action runtimes for checkout@v4 and setup-node@v4 and verify supported replacements in CI. The build already selects Node 24 for project commands. No workflow changes in Phase 07.

## Phase 08 · Create

Run npm run check, then npm run test:e2e -- --workers=1 with BROWSER_CHANNEL=chrome. For focused evidence set WORKSHOP_EVIDENCE=1 and pass workshop as a test filter after the double dash. The suite checks a single canvas, paused edits and reset, rotation, rings, keyboard orbit, touch zoom, persistence, file round trips, blocked storage, no WebGL, transfer size and axe. No historical benchmark flags required.

Phase 14 follow-up · The owner reported another intermittent keyboard-focus failure in Phase 07 CI. The unchanged rerun passed. The December 27 investigation below reproduced the first Tab race. Capture the active element, navigation timing and focus sequence on recurrence. Retain the existing screenshot-equality and GitHub Actions Node.js 20 follow-ups.

## Phase 09 · Gravity laboratory

Use Node 24 and run `npm run check`. With BROWSER_CHANNEL=chrome run `npm run test:e2e -- --workers=1`. Set GRAVITY_EVIDENCE=1 to refresh the six desktop and two phone captures. To isolate the laboratory, pass gravity as the Playwright filter. The unit suite compares 30 and 60 Hz schedules, binary radius and energy, momentum, impact mass and invalid edits. [Numerical tolerances and owner checks](gravity.md) apply to the named presets only.

## Keyboard focus · December 27, 2026

The first Tab on /design-system intermittently missed Skip to content in Phases 03, 07 and 09. The old test sent Tab immediately after page.goto. The document load event can fire while #root is empty. In src/main.tsx React createRoot renders into that empty container without hydration. The link is the first tab stop in src/App.tsx. The title effect does not move focus. Both dialogs start closed and the menu and tab focus handlers require interaction.

A temporary production-preview probe used a MutationObserver for link insertion and recorded load, keydown, focusin, keyup and document.activeElement from a fresh page. Times below are milliseconds from navigation start on Windows Chrome 159. CPU throttling was diagnostic only.

| Condition | Load | Link inserted | Tab down | Outcome |
| --- | ---: | ---: | ---: | --- |
| Original, normal example | 64 | 77 | 110 | Link focused at 111. All four normal probes passed |
| Original, 6× slowdown | 590 | 1012 | 603 | Keyup at 613, BODY still active after the 5 s assertion |
| Original, 16× slowdown | 4926 | 10320 | 4969 | BODY remained active, mount also exceeded the assertion window |
| Fixed, 6× slowdown | 870 | 1300 | 3192 | Link focused at 3259 |
| Fixed, 6× slowdown | 807 | 1192 | 2639 | Link focused at 2653 |

The 6× failure isolates the ordering problem. The link arrived inside the assertion window but the browser had already processed Tab. Polling focus cannot replay a key. There was no focusin followed by a competing focus change. The test now waits for the named link to be attached using its accessible role before sending Tab. It still verifies actual focus, Enter navigation to main and dialog focus restoration. No application behavior or timeout changed.

The Foundation workflow uses Ubuntu, Playwright Chromium and default worker scheduling. This local regression uses Windows, installed Chrome and one worker. The probes demonstrate a sufficient failure mechanism, but the historical CI runs lack equivalent event traces. Keep Phase 14 monitoring. If it recurs, capture the same sequence and identify whether any focusin occurred before the failure.

After npm run check, set BROWSER_CHANNEL=chrome locally and run `npm run test:e2e -- shell.spec.ts -g "keyboard interaction" --repeat-each=10 --workers=1`, then `npm run test:e2e -- --workers=1`. No benchmark flags are needed.

ESLint, strict TypeScript, 36/36 unit tests and production build passed. Keyboard test 10/10. Full Chrome regression with one worker passed 43 with 8 optional skips and zero failures. Both 390 and 1440 px homepage checks passed at 75,693 B initial JS and 147,601 B transfer (100 KiB and 150 KiB limits).

## Phase 10 · Cosmic photography

Keyboard-focus stabilization closed via PR #10 at d3694018ba6e647fb35e057efe7d32d8e46880be. Main CI 52069130978 passed. The first Tab readiness check is retained. Run npm run check and npm run test:e2e -- --workers=1 with BROWSER_CHANNEL=chrome. Use the photography filter for focused tests and PHOTO_EVIDENCE=1 to refresh local PNGs. Coverage includes frame sizes, matching exports with and without guides, gallery persistence, editable names, deletion, object URL revocation, simulated quota and GPU failures, failed encoding, blocked storage, fallback, touch, scene handoffs and axe scans. No benchmark flags required.

## Gallery persistence · December 27, 2026

The Ubuntu [push run](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52078790174) and [pull request run](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52078806209) both saw Andromeda 21×9 instead of Blue spiral after reload at the original e2e/photography.spec.ts line 86. Both ran with two workers.

Playwright finishes a click while the React handler can still be awaiting IndexedDB. In src/photo/model.ts, gallery opens the database, writes the same photo ID and reads the list in one read/write transaction. It resolves on transaction completion and rejects on abort. In src/photo/Photography.tsx, save awaits that promise before updating the list and reporting success. Closing the dialog alone is ambiguous because the failure path also closes it.

A temporary Chrome probe used one fixed ID and the Andromeda sample. It traced database open, write, completion and pagehide across reloads. With immediate reload, one of four attempts retained the old title. At normal speed pagehide followed the open request before open success or put. The three throttled attempts (6×, 12×, 6×) completed before pagehide. This ruled out selecting the wrong card in the reproduction and showed why slowing the CPU alone need not trigger it. With the success signal, both normal and 6× probes recorded put → complete → pagehide and restored the new title. The historical CI logs establish the symptom but contain no IndexedDB event trace.

The regression test waits for each operation's success message. It verifies the saved Andromeda card after reload, Blue spiral before and after the rename reload, and the remaining count and absence of Blue spiral after the delete reload. Each reload clears the previous status. Keep the original post-reload checks. A fixed delay cannot establish that a transaction committed.

With the built preview server stopped, set BROWSER_CHANNEL=chrome on Windows. Run `npm run test:e2e -- photography.spec.ts -g "clean PNGs" --repeat-each=10 --workers=1`, then `npm run test:e2e -- photography.spec.ts --workers=1` and the full suite once. These repetitions are independent runs with no retries.

Local Windows Chrome, one worker · 10/10 independent gallery repetitions, 6/6 photography tests, one full regression with 49 passes, 8 optional skips and zero failures including the first Tab check. ESLint, strict TypeScript, 38/38 unit tests and production build passed. At 390 and 1440 px, initial JS was 75,879 B and homepage transfer was 147,787 B, within 100 and 150 KiB respectively.

## Phase 11 · Observatory

Phase 10 gallery synchronization resolved in PR #11. Main CI 52083366440 passed. With Node 24, run npm run check. Set BROWSER_CHANNEL=chrome on Windows and run npm run test:e2e -- observatory --workers=1 to isolate the four browser checks. OBSERVATORY_EVIDENCE=1 refreshes screenshots. Run npm run test:e2e -- --workers=1 for the default regression. The tests cover keyboard and touch input, source presence, filtered searches, conversions, mixed comparison rows, text alternatives, local saved notes after reload, blocked storage, narrow screens and axe. Source checks validate URL structure and data coverage without issuing network requests to every citation.

## Phase 12 · Immersive polish

The owner accepted Phase 12 on December 27, 2026. All 16/16 acceptance checks passed. Phase 12 closed through PR #13 at 7121048a9077ba7c2d9663389cdcc4e540807193. Main CI 52112002572 passed. The Phase 13 baseline was clean. The Discover camera reset and dialog contrast corrections passed verification. The hardware WebGL investigation found pixel variation in a paused scene. Only the byte-exact engine screenshot test uses SwiftShader, with all original assertions preserved.

[Final verification and hardware limitations](#phase-12--engine-screenshot-equality)

Run npm run check, then npm run test:e2e -- e2e/polish.spec.ts --workers=1 with BROWSER_CHANNEL=chrome on Windows. The four tests cover a keyboard trip from Create to Capture and Back, phone navigation and axe, zoom button activation without starting simulation time, and repeat navigation with the saved motion preference. Three flight unit tests cover short turns, preserved destinations, timing, instant arrival and exact centerline reset. Run npm run test:e2e -- --workers=1 once for the full default regression, including homepage budgets, first Tab and gallery commit signals. Leave optional GPU suites off. [Matched screenshots and owner checklist](polish.md).

ESLint, strict TypeScript, 46/46 unit tests and production build passed. One Windows Chrome regression with one worker took 3.6 minutes. 55 passed, 8 optional skipped and 2 failed. The Discover reset recomputed a zero angle as a tiny negative number, yielding -0.000. Axe caught low contrast during dialog entry. The camera now wraps only turns longer than half a revolution, and the new text transitions retain full opacity. Both unchanged failures passed in the final 9/9 targeted run, which included all four Phase 12 tests, both homepage widths, keyboard focus, camera journeys and accessibility. Gallery persistence passed in the full run. The later full regression is recorded below. No historical GPU matrix was repeated.

## Phase 12 · Engine screenshot equality

December 27, 2026 · feat/aether-phase-12 · Windows Chrome · baseline 03f4a12

The equality failure was caused by treating hardware WebGL output as byte-stable. It reproduced with no camera input. On this Windows Chrome host, ANGLE used Direct3D 11 on an NVIDIA RTX 4060 Laptop GPU. The paused Earth crop sometimes changed by a single blue level even with identical shader inputs. A longer wait for camera focus or another screenshot timeout would not establish equality.

### Evidence

On the corrected build the earlier verification stopped at e2e/engine.spec.ts:31 after the pose assertion passed. The engine playground, its renderer sources and the original test were unchanged from 03f4a12. Explore and Discover use a separate flight helper. We compared the same production build with different browser rendering backends to isolate the engine test.

- Four independent High quality, reduced-motion runs captured a 260 × 240 center crop before ArrowRight, + and F and again after focus. Two disagreed at one of 62,400 pixels. At crop coordinate (178, 136), screen (688, 376), the color changed from RGB (144, 120, 98) to (144, 120, 97). The reset and subsequent sample agreed in all four runs.
- Three additional no-input sequences all exhibited differences between paused frames. The camera position returned to (0, 0, 4.55) at display precision. Submitted view, projection, globe and cloud matrices, sun direction and intensity matched, the night texture was enabled and there were no active DOM animations.
- In two readback controls, the same blue channel took both values in WebGL readPixels after the third indexed planet draw, before screenshot encoding. Across 131 and 103 ready draws respectively, each trace had one distinct set of monitored inputs before keyboard input. The difference therefore exists in the rendered pixels. Waiting for a ready label, an extra frame or matching rounded pose cannot remove it.
- In the SwiftShader control, 61 paused ready draws had a stable sampled color and crop byte sum. All six successive idle PNG comparisons and the restored crop were byte-identical. These were targeted observations, not GPU performance measurements.

| Paused control with no input | Ready frames sampled | Blue 97 | Blue 98 |
| --- | ---: | ---: | ---: |
| Direct3D 11, first run | 131 | 16 | 115 |
| Direct3D 11, second run | 103 | 3 | 100 |
| SwiftShader | 61 | 0 | 61 |

The table counts the blue value at the differing pixel, independently of PNG compression. The probes observed WebGL calls on temporary pages. The application has no added readback or telemetry.

### Scope and reproduction

Only the local shaders, directional lighting, keyboard and reduced motion test uses a Playwright fixture with --use-angle=swiftshader. Chrome runs the same WebGL scene and shaders in software for that comparison. The original test body still requires byte equality after reset, changed pixels after relighting and playback, and the original pose and keyboard checks. No screenshot tolerances, delays, timeout increases, retries, application changes or new packages. Other tests retain their existing browser settings.

The exact driver or rasterization operation responsible for the one-level variation was not isolated. The evidence identifies a test environment assumption, with no observed camera restoration or timing defect. SwiftShader can be slower and does not certify hardware rendering fidelity. Browser and driver coverage remains a Phase 13–14 concern. No hosted CI was run.

After building, with no preview server occupying port 4173, use PowerShell in C:\AETHER.

```powershell
$env:BROWSER_CHANNEL='chrome'
npm run test:e2e -- -g "local shaders, directional lighting" --repeat-each=5 --workers=1 --retries=0
npm run test:e2e -- e2e/discover.spec.ts:56 e2e/shell.spec.ts:57 e2e/planets.spec.ts:21 e2e/solar.spec.ts:14 --workers=1 --retries=0
npm run test:e2e -- --workers=1 --retries=0
```

Final local verification on December 27, 2026 passed ESLint, strict TypeScript, 46/46 unit tests and the production build. The exact engine test passed 5/5 independent repetitions in 56.7 seconds. Related Discover, Earth, solar camera and keyboard/dialog contrast tests passed 4/4 in 28.6 seconds. One complete Chrome regression with one worker and zero retries recorded 57 passed, 8 optional skips and 0 failures in 3.6 minutes, including the first Tab and gallery persistence checks.

Final production Chrome at 390 × 844 and 1440 × 900 measured 76,551 B encoded initial JavaScript (74.76 / 100 KiB) and 149,623 B homepage transfer (146.12 / 150 KiB). The homepage has 3,977 B of transfer headroom. Vite still warns about the deferred 929.79 kB rendering chunk.

## Phase 13 · Optimization · Owner-accepted on December 28, 2026

ESLint, strict TypeScript, 46/46 unit tests, production build and the 11/11 targeted resource and performance checks passed. One full regression before the last Observatory CSS correction passed 61 tests in 4.3 minutes, with 8 optional skips and zero failures. After the CSS correction the build, lint, types, unit tests and 4/4 targeted production checks passed (18.6 seconds for the browser checks).

**Final verification on the corrected build.** The complete production Chrome run passed 61 tests in 3.4 minutes (206.81 seconds including command overhead), with 8 optional skips, zero failures and zero retries. One worker ran the suite. The Observatory thumbnail alignment, first Tab, gallery persistence, WebGL recovery and isolated byte-exact screenshot checks passed. Both homepage widths reproduced 64,778 B of encoded JavaScript and 137,857 B total transfer. The build and `git diff --check` passed. The owner accepted all 16 checks, provisional mobile qualification and the documented trade-offs. PR #14 merged at e734866. Main CI 52144648627 passed.

On a production build, run `npm run test:e2e -- e2e/optimization.spec.ts e2e/engine.spec.ts --workers=1 --retries=0`. These tests cover idle draws, input wakeup, paused and active context recovery, resource reuse, progressive maps, parallel requests, responsive art, thumbnail alignment and identical decoded entry bytes across encodings. The full suite keeps the original SwiftShader boundary. [Performance evidence and final verification](phase13.md).

## Phase 14 · Quality assurance

Run npm run check then npm run test:e2e -- --workers=1 --retries=0 with BROWSER_CHANNEL=chrome. The new foundation test requires production license outputs. [Results, smoke coverage and limitations](qa.md).
