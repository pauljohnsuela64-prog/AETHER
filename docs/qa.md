# Phase 14 · Release-readiness QA

December 28, 2026 · feat/aether-phase-14 · baseline e73486640eb4a4c60ee731225169dbadf8e4de0d. Phase 13 closed through PR #14 with passing main run 52144648627.

**Owner-accepted on December 28, 2026.** All 16/16 acceptance checks passed. The owner explicitly accepted the documented limitations subject to hosted CI verification. Phase 14 closed via PR #15 at ae6647db29d35abb514edee3572f9b48b8dfa18a. Main CI 52217336417 passed. The Node.js 20 Actions warning was resolved in the reported run.

Phase 14 on feat/aether-phase-14 from e734866 corrected SEO metadata and production license notices. GitHub Actions checkout and setup-node moved to Node.js 24-compatible v6. QA found no confirmed release-blocking application defects. Zero new dependencies. Total expenditure was PHP 0.

## Browser compatibility

| Windows engine | Automated scope | Result and boundaries |
| --- | --- | --- |
| Chrome 159.0.8154.113 | Production regression, direct loads, keyboard, touch emulation, axe, screenshots | 62 passed in 3.4 minutes, 8 optional skips, zero failures |
| Firefox 162.0 | Seven landing views at 390 × 844, reduced motion and touch emulation, representative interactions | Smoke passed including first Tab to skip |
| Playwright WebKit 27.2 | Same seven views and interaction sample | Rendering and interaction smoke passed with a keyboard limitation below |

Firefox and WebKit used available cached executables (1586 and 2405) with Playwright 1.66.1. These are limited engine checks outside the default browser pairing. Opened Home, Explore, Discover, Create, Simulate, Capture and Observatory. Sampled Andromeda navigation, Orion's Observatory link and portrait capture readiness. Four canvas landings exposed WebGL2. No uncaught page errors observed. Full exports and persistence require separate verification on those engines. No Safari, real phone or new GPU qualification.

Chrome also loaded /explore/earth, /discover/orion, /engine, /design-system, /experiments/a, /experiments/b, /experiments/c and /not-found. Checked route titles, page content and document widths at 320 × 740 and 2560 × 1080. No horizontal document overflow. The accompanying evidence pack contains 16 screenshots of the seven primary views and engine at those widths.

## Defect register

| Finding | Impact | Disposition |
| --- | --- | --- |
| Hosted job 161241302217 warned about checkout and setup-node v4 running on forced Node 24 | CI compatibility | Updated both to v6. [Checkout](https://raw.githubusercontent.com/actions/checkout/v6/action.yml) and [setup-node](https://raw.githubusercontent.com/actions/setup-node/v6/action.yml) declare node24. Observed runner 2.338.2 exceeds 2.327.1. Main CI 52217336417 passed without the warning per the owner. |
| Built site lacked bundled JS notices | Distribution licensing | Vite now emits THIRD-PARTY-LICENSES.md with ten entries. Nine include license text. FIBER-LICENSE.txt supplies the missing upstream notice for Fiber 9.8.2. Ship both. |
| Entry document lacked a description | Search snippets | Added a static description. New production test checks metadata and runtime notices. |
| WebKit first Tab skips link | Keyboard discoverability | First stop was Display preferences. A plain link/button page reproduced link skipping. Verify full keyboard access on Safari. No forced focus or changes to first-Tab assertions. |
| Historical early phone export failure | Possible loss of a shot | Unreproduced in three rapid attempts. Cause unknown. Keep open for real devices. |

## Validation and boundaries

- ESLint with zero warnings, strict TypeScript, 46/46 unit tests, production build and whitespace checks passed. One production Chrome run, one worker, retries disabled. 62 passed in 3.4 minutes, 8 optional skips, zero failures. Optional diagnostics excluded. Byte-exact engine screenshot alone retains explicit SwiftShader isolation. Hardware pixel rounding remains unexplained.
- At 390 and 1440 px, encoded JS measured **63.26 KiB / 100 KiB** (64,778 B) and the cold homepage **134.79 KiB / 150 KiB** (138,030 B) including transfer overhead. The latter rose 173 B from Phase 13. Laboratory preview results only. Field Core Web Vitals remain unverified. Retain Phase 13 timing trade-offs and Phase 15 production compression checks.
- Regression coverage includes navigation, camera reset, dialog contrast, invalid gravity input, Workshop saves, committed gallery rename and deletion across reload, saved observations, denied storage, quota and encoding errors, GPU failure, fallback, URL release and paused/active context recovery. Five engine returns held at 3 textures, 4 geometries and 4 programs. This finite check cannot exclude longer-term leaks.
- Extra Chrome touch sample at 390 × 844 with reduced motion used a fresh Capture navigation, Saturn to Orion, portrait 9:16, thirds, zoom in and immediate shutter when enabled. Three valid 1080 × 1920 PNGs of 2,010,861 B each survived gallery reload. No timing workaround. Record browser, GPU, scene, shutter readiness and error if it recurs.
- Automated axe scans used WCAG 2 A/AA, 2.1 A/AA and 2.2 AA tags on 15 narrow views plus ultrawide Home. Zero reported violations. Sampled focus visibility, skip activation into main, headings and landmarks through Chrome's accessibility tree. Seven primary routes reflowed at 640 × 480 and 320 × 240 (200% and 400% viewport equivalents from 1280 × 960). These approximate zoom. Actual browser zoom, screen-reader speech, focus obstruction in every state and full WCAG conformance remain unverified. Narrator was present without an interactive audio session.
- npm audit reported zero known vulnerabilities across 196 dependencies. Tracked-file checks found no obvious credential files, private key headers or sampled provider token patterns. Scope excludes history, ignored files and unknown secret formats.
- Manual source and attribution review covered the 22 baseline public files, including three local fonts with OFL notices, procedural artwork, and six map assets including a Saturn derivative under [Solar System Scope CC BY 4.0](https://www.solarsystemscope.com/textures/). Keep credits with exported work. See [Fiber's original notice](https://github.com/pmndrs/react-three-fiber/blob/v9.8.2/LICENSE). This is a provenance review, not legal clearance.

## Science review

Spot checks compared Earth's 1 AU and displayed 365.2 days with [NASA Earth](https://science.nasa.gov/earth/facts/) at 365.25 days. Jupiter's 4,331 days differs slightly from the 4,333-day figure in [NASA's overview](https://science.nasa.gov/jupiter/jupiter-facts/). Retain the catalog's source-specific values. The approximate 13.8 billion year timeline agrees with [NASA](https://science.nasa.gov/universe/). Reviewed distance conversions (149,597,870.7 km per AU and 9,460,730,472,580.8 km per light-year), chronology and source coverage. This sample does not independently validate every number or outbound URL.

Compressed circular orbits and illustrative imagery convey relative relationships. Gravity uses up to 16 bodies, fixed 1/512 steps and 0.04 softening in simulation units. Mergers conserve mass and momentum but change mechanical energy. Fast bodies may tunnel. These are educational approximations.

## Accepted limitations

WebKit keyboard behavior and the historical mobile export failure remain open as described above. Actual Safari behavior, physical smartphone qualification and manual screen-reader testing remain unverified. These checks establish neither full WCAG conformance nor additional hardware qualification.

## Owner preview

1. From C:\AETHER run `npm run build` then `npm run preview`. Open the printed local URL. Tab and activate Skip to content. Check the preferences dialog, Escape and reduced motion.
2. Try all gateways and reload a deep link. Save a temporary planet, photo and observation in a separate browser profile. Rename the photo, reload, delete the test items and reload again.
3. On an available phone try the rapid portrait sequence above. With a screen reader check headings, skip navigation, dialog entry and return, gallery save announcements and accessible science tables. Check actual 200% and 400% zoom. Record device and browser versions.
4. Before release verify candidate CI, deployment routing and HTTP status for unknown paths, site origin and canonical/social metadata, indexing policy, sitemap and production compression. No release action authorized here.
