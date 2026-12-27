# Phase 13 · Optimization

**Owner-accepted on December 28, 2026.** All 16/16 acceptance checks passed. The owner explicitly accepted provisional mobile qualification and the documented performance trade-offs. Git publication and post-merge CI verification are pending.

Implementation on December 27, 2026 · `feat/aether-phase-13` · PHP 0 expenditure.

Phase 12 closed through PR #13 at 7121048a9077ba7c2d9663389cdcc4e540807193. Main CI 52112002572 passed. The Phase 13 baseline was clean. All measurements below use local production builds. No new dependencies, services, paid tools, saved-data migrations or scientific catalog edits.

## Reproduce the review

From C:\AETHER on Node 24 with the existing install, run `npm run build`, then `npm run preview -- --host 127.0.0.1`. Open the URL Vite prints. The default is http://127.0.0.1:4173/. Stop preview before Playwright runs.

1. Open / in a new Chrome profile. Check the Network panel with cache disabled. Only the entry script should load before scrolling. Verify the three local typefaces, Saturn and the original navigation. Begin the journey to trigger 3D. Check the six destinations and the first Tab on /design-system.
2. At 390 × 844 open /observatory. Andromeda should be the only catalog JPEG. Change the object, save a note and reload. Widen the window beyond 880 px and check the illustrated list. Compare /explore and /discover during loading and once settled.
3. Open /engine?quality=Adaptive&profile. Pause and leave the scene untouched. The timing counters settle at zero. Move the camera, change sunlight, select Mars or Saturn and resume. Check quality and framing after resize. Under reduced motion it starts paused. With WebGL disabled, confirm planet details and retry remain accessible. The profile flag adds a timing mark per completed render call. Use it only for short measurements.
4. Inspect a saved world in Create, orbital trails in Simulate and a gallery preview in Capture. Check reduced motion, keyboard controls and touch. No data conversion is required.
5. For release verification in Phase 15, compare actual production compression and transfer against the cold delivery figures below. Physical smartphone qualification remains unverified.

## What changed

- The design-system showcase loads only when requested. The shell, skip link and first Tab behavior remain available immediately. Its server-rendering test waits for the real lazy content and checks the same semantics.
- The production build narrows the Three.js constructors registered by Fiber Canvas. Named Three imports and controls still use the original library. Add future JSX constructors to `src/engine/catalogue.ts`. Recheck the scoped entry path and bundle size when upgrading Fiber. The deferred chunk still exceeds Vite’s 500 kB warning. Its limit was left intact.
- Node writes Brotli sidecars for larger JavaScript chunks after Vite finishes rewriting preload references. Preview negotiates the compressed response with Vary on Accept-Encoding. The ordinary scripts remain deployable by themselves. A static host must serve the matching .br file with Content-Encoding br, JavaScript MIME type and Vary, or provide equivalent compression, to achieve these transfer numbers. The production response test compares decoded bytes and checks gzip fallback.
- Observatory uses a responsive picture source for decorative list images. A tiny inline SVG fills hidden rows below the desktop breakpoint. Hidden rows avoid downloads and the visible profile keeps its original image. The loading shell reserves space for the route so the footer no longer jumps out of the viewport.
- The playground draws on demand while paused. Camera changes, restored contexts, loaded textures and control changes wake the same renderer. Timing windows restart on playback changes so the adaptive controller ignores paused time. The original DPR bounds and hysteresis remain. Per-scene GPU ownership and the bounded five-image cache remain in force.
- Earth presents the day map first and starts both detail decodes together. Publication stays in cloud then night order. Holding the cloud response used to block the night request. The new test sees that request while the day surface is already visible. The surface-only paths still stop after one map.
- Earth skips the night texture where its lighting weight is exactly zero. Taking texture gradients before the branch preserves mip selection across the day/night boundary. In a separate diagnostic draw at 1920 × 1080, a two-color mask identified 251,490 fully day-side and 98,576 night or transition pixels. About 71.8% of fully classified pixels could omit the lookup at this pose. This describes shader work eligible to be skipped. Compiler decisions, border samples and GPU execution time were not measured.
- Star buffers contain the requested prefix of the same deterministic sequence. A count change replaces the geometry so Fiber can release the old buffers. The measured position and color uploads together dropped from 196,800 bytes to 100,800 on Explore and Create, 108,000 on Simulate and 120,000 on Capture. High quality retains all 8,200 stars.

## Measurement conditions

The initial investigation and baseline finished in under nine minutes, within the 20-minute cap. Windows, Intel Core i7-13700HX, 165 Hz display setting, Acer power plan, AC power and 100% charge at spot checks. Headless Chrome 159.0.8154.113 on ANGLE Direct3D 11. Both builds used Vite preview on loopback, the same local assets, no throttling and one workload at a time. No thermal lock or fixed clocks. The code and workload differ from older matrices. Historical evidence is untouched.

Each route used a fresh browser context, DPR 1, reduced motion, network idle and ready fonts. Desktop was 1440 × 900. The 390 × 844 viewport used touch emulation on the laptop. The web probe recorded resource timings, paint, layout shifts, Event Timing and float buffer uploads. Navigation and resource transferSize include Chrome’s header estimates. JavaScript uses encodedBodySize. The full regression independently gates the homepage at 100 KiB JS and 150 KiB total. Raw evidence is under [phase13](phase13/).

### Cold delivery

| Asset | Baseline raw B | Optimized raw B | Baseline gzip B | Optimized gzip B | Optimized Brotli B |
| --- | ---: | ---: | ---: | ---: | ---: |
| Entry JS | 244,293 | 240,336 | 76,551 | 75,337 | 64,778 |
| Deferred Fiber and Three | 929,798 | 733,397 | 243,071 | 191,503 | 159,436 |

Gzip figures use Node zlib defaults matching the preview response. Production preview now negotiates Brotli for larger scripts. The original gzip-only homepage was 74.76 KiB JS and 146.12 KiB overall. With Brotli it measured 63.26 KiB JS and 134.63 KiB overall. With gzip alone the same asset set would be 73.57 KiB JS and 144.94 KiB overall. Both satisfy mandatory limits. Only Brotli meets the preferred page target. The entry CSS changed from 5,721 to 5,728 encoded bytes. Three WOFF2 files still total 52,364 bytes. Saturn remains 10,990 bytes. No font, illustration or texture was recompressed. The separately loaded showcase costs 1,650 gzip bytes on its route.

The minified renderer fell from 929.80 to 733.40 kB. The final cold homepage transferred 137,857 B with Brotli, including the 64,778 B entry. Keeping the remaining 73,079 B constant and substituting 75,337 B of gzip gives **148,416 B calculated**. The preview test verified identical decoded JavaScript. A gzip-only wire measurement remains unverified. In Phase 15 verify production negotiation, Content-Encoding, Vary, decoded content and cold sizes for both paths.

| Cold route | Touch viewport before → after B | Desktop before → after B | Touch layout shift before → after |
| --- | ---: | ---: | ---: |
| Home | 149,623 → 137,857 | 149,623 → 137,857 | 0.0002 → 0.0002 |
| Explore | 1,817,311 → 1,721,468 | 1,817,311 → 1,721,468 | 0.3427 → <0.001 |
| Discover | 443,601 → 431,807 | 560,605 → 548,811 | 0.2257 → <0.001 |
| Create | 399,426 → 303,382 | 399,426 → 303,382 | 0.1887 → <0.001 |
| Simulate | 399,327 → 302,109 | 399,327 → 302,109 | 0.2262 → <0.001 |
| Capture | 618,362 → 521,523 | 618,362 → 521,523 | 0.2269 → <0.001 |
| Observatory | 568,467 → 193,415 | 568,467 → 555,784 | 0.2231 → <0.001 |

### Web Vitals signals

Three cold homepage contexts per width per build. Median Largest Contentful Paint was 292 → 396 ms at 390 px and 288 → 380 ms at 1440 px. The first narrow sample took 1,340 → 2,104 ms. The smaller transfer did not improve these local paint samples. Layout shift sums exclude recent input and cover only this short loading window. The median desktop homepage shift was 0.0011 → 0.0011. A display preferences click yielded maximum recorded Event Timing durations of 120 → 144 ms narrow and 40 → 56 ms desktop across the samples. Some clicks produced no entry above the 16 ms observer threshold. No field INP, long-session CLS or real network speed claim follows from these short local observations. Other routes were sampled once per width per build.

The three-load sweep preceded the last Observatory CSS correction. Single homepage visits on the corrected build recorded LCP of 1,604 ms at 390 px and 252 ms at 1440 px. The desktop click registered 144 ms. The narrow click had no qualifying entry. These individual checks cannot establish a new median. The owner accepted the measured trade-offs. **Field Core Web Vitals remain unverified**, including real-user LCP, session CLS and INP.

### Hardware evidence

Adaptive Earth, 1920 × 1080, DPR 1. One fresh browser per adapter, one tab per build and adapter. The WebGL renderer string was checked before sampling. Default Chrome selected NVIDIA. A single low-power flag still selected NVIDIA and was excluded as a duplicate adapter before timing. Both Chromium low-power flag spellings together selected Intel. The laptop panel setting alone does not establish presentation cadence.

After the paused view settled, a three-second idle interval counted engine-frame marks and the Chrome DevTools Protocol TaskDuration delta. This measures renderer task time, excluding GPU execution. After Play, three consecutive windows each used five seconds of warmup and 30 seconds of orbit, with ArrowRight dispatched every 500 ms. Each window continued from the previous camera position. Mean FPS uses intervals divided by elapsed seconds between marks. P95 uses nearest rank over successive post-render marks. It includes scheduling and submission stalls. The HUD samples shorter intervals. No outliers were dropped. Only the separate byte-exact regression uses SwiftShader.

| Adapter and driver | Build | FPS, three trials | P95 ms, three trials | Final DPR per trial | Worst P95 vs target |
| --- | --- | --- | --- | --- | --- |
| RTX 4060 Laptop 32.0.16.2140 | Before | 118.32 / 115.99 / 119.54 | 18.6 / 15.2 / 14.5 | 0.6 / 0.6 / 0.6 | 18.6 > 16.7 |
| RTX 4060 Laptop | After | 99.61 / 103.74 / 107.53 | 14.5 / 14.3 / 14.5 | 1 / 1 / 1 | 14.5 ≤ 16.7 |
| Intel UHD 31.0.101.4146 | Before | 116.59 / 116.12 / 112.17 | 17.8 / 14.2 / 14.0 | 0.6 / 0.6 / 0.6 | 17.8 ≤ 33.3 |
| Intel UHD | After | 98.90 / 91.53 / 110.80 | 14.7 / 18.2 / 16.8 | 1 / 0.7 / 0.6 | 18.2 ≤ 33.3 |

Both laptop adapters met the P95 and minimum FPS thresholds for this workload. Worst Intel P95 increased by 0.4 ms. Mean moving FPS across the three trials declined from 117.95 to 103.62 on RTX and from 114.96 to 100.41 on Intel. Adaptive ended several windows at higher resolution. These measurements do not isolate shader speed or establish a universal improvement. The owner accepted mobile qualification provisionally based on laptop emulation. Physical smartphone qualification remains unverified. The 33.3 ms smartphone target and broader GPUs remain unverified. The unsupported WebGL path was exercised by blocking context creation in Chrome.

| Paused Earth over 3 seconds | Render calls before → after | Task time ms before → after |
| --- | ---: | ---: |
| RTX | 320 → 0 | 598.27 → 1.72 |
| Intel | 299 → 0 | 498.58 → 2.07 |

The Earth route transferred 2,082,175 → 1,986,187 bytes in the adapter comparison. Five Mars → Saturn → Earth round trips on the same canvas returned to 3 textures, 4 geometries and 4 programs on every pass, with only five distinct map requests. This bounds observable resource growth during that scenario. It cannot rule out driver-level leaks. The browser retains up to five decoded maps until document exit.

Hardware timing preceded the final Explore loading-space and Observatory image-source adjustments. Those changed neither engine code nor renderer settings. Only the web samples and browser checks needed refreshing for those changes. The initial mobile Explore shift was still 0.2311 after reserving the shell. Two isolated renderer-load checks showed the heading shrinking by 8 px and the Visit link moving from x=217 to x=25. After reserving the controls and shortening the temporary label, both checks kept those coordinates stable. Native lazy loading alone left hidden image decode promises pending in the mobile Observatory test. Responsive picture sources resolved it without changing the existing test.

## Visual review and validation

[Homepage before](phase13/before/home-1440.png) · [after](phase13/after/home-1440.png) · [Mobile Explore before](phase13/before/explore-390.png) · [after](phase13/after/explore-390.png) · [Observatory before](phase13/before/observatory-1440.png) · [after](phase13/after/observatory-1440.png)

The standalone owner comparison contains 16 pairs, covering all seven experiences at both widths and two hardware Earth views. All seven mobile pairs match pixel for pixel. The desktop homepage, Create and Simulate match. The final desktop Observatory also matches pixel for pixel. Desktop Explore and Capture varied by one channel level at 18 and 2 pixels respectively. Discover varied in the first illustration, with unchanged source art and card layout. The RTX Earth comparison found 566 pixels differing above the diagnostic strip. The Intel captures have broader differences in sharpness across the star field and globe. Both used Adaptive. The baseline could adjust during idle and its rolling HUD is not an exact record of backing resolution at the instant of the shot. The specific cause of the pixel differences remains unconfirmed. These comparisons did not replace the byte-exact automated assertion.

The first desktop review caught a wrapped arrow in the Observatory results. Keeping the picture as a single grid item restored the row. The raw [seven-route sweep](phase13/sweep.json) includes the homepage timings before this final CSS correction. [Final route samples](phase13/after/web.json) substitute the fresh homepage and Observatory checks at both widths. Bundler filename changes can move encoded sizes by a few bytes. The other five pages use the sweep. See [pixel counts](phase13/pixels.json), [baseline web data](phase13/before/web.json), [RTX before](phase13/before/gpu.json), [RTX after](phase13/after/gpu.json), [Intel before](phase13/before/intel.json) and [Intel after](phase13/after/intel.json).

- ESLint, strict TypeScript, 46/46 unit tests and production build passed. Build-time Brotli adds CPU work and sidecar storage. The deferred renderer warning remains visible.
- The engine and optimization suite passed 11/11. The corrected mobile checks passed 2/2. One full regression before the last Observatory CSS correction passed 61 tests in 4.3 minutes, with 8 optional skips and zero failures. After the CSS correction the build, lint, types, unit tests and 4/4 targeted production checks passed (18.6 seconds for the browser checks).
- The final full regression on the CSS-corrected build passed 61 tests in 3.4 minutes with 8 optional skips, zero failures and zero retries. One Chrome worker ran the suite. The Observatory arrow alignment, keyboard stabilization, gallery persistence and isolated SwiftShader screenshot assertion passed. WebGL recovery passed both during playback and while paused.
- No historical GPU matrices, dependency changes or external services. The previous driver-rounding question, early mobile export investigation, manual assistive-technology and cross-browser checks, first-Tab monitoring and Actions runtime warning remain open for their existing follow-up. No Phase 14 work began.
