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
