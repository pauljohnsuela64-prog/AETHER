# Performance budgets

Phase 00 gate for a clean production build is at most 100 KiB gzip across initial JavaScript, 150 KiB gzip for the full page, zero remote runtime requests and zero rendering contexts. Measure dist HTML, CSS and JS with gzip, excluding source maps. Inspect a cold preview in browser Network tools. Investigate any excess before acceptance.

## Owner-approved policy · December 25, 2026

| Hardware | Minimum FPS | Maximum P95 frame interval |
| --- | ---: | ---: |
| Dedicated desktop GPU | 60 | 16.7 ms |
| Integrated desktop GPU | 30 | 33.3 ms |
| Supported smartphone | 30 | 33.3 ms |

Unsupported hardware must provide an accessible static fallback with readable planet details and navigation. These are acceptance criteria. Adaptive still uses viewport-based timing as described in [engine controls](engine.md).

### Scene resource budgets

| Metric | Desktop 1920 × 1080 | Mobile 390 × 844 |
| --- | --- | --- |
| Initial scene transfer | ≤ 8 MiB | ≤ 4 MiB |
| Estimated live texture memory | ≤ 256 MiB | ≤ 96 MiB |
| Pixel ratio cap | 2 | 1.5 |

Record hardware, browser and resolution. Measure transfer cold, then profile a 30-second orbit after five seconds of warmup, three times on each agreed device. Report the worst run. Check renderer resource counts after five enter/exit cycles for sustained growth. Reduce resolution, effects and texture sizes before raising limits. These future targets await device validation.

## Phase 01 · Earth comparison, 2026-12-24

Chrome 159.0.8154.113 headless on Windows, ANGLE D3D11, NVIDIA GeForce RTX 4060 Laptop GPU. 1920 × 1080 and 390 × 844 viewports, DPR 1. The narrow viewport still uses the laptop GPU. No physical phone result or battery measurement is implied.

Production preview over localhost. Each trial uses a fresh browser context in the same browser process. Matched screenshots captured paused on trial one. Play starts automatic motion, followed by five seconds of warmup and a 30-second sample with a right arrow every 500 ms. The optional ?profile flag marks each React Three Fiber frame. Mean FPS is frame intervals divided by elapsed seconds. P95 is the nearest-rank 95th percentile of those intervals, not GPU execution time. First frame proxy is time from navigation start to the second world callback, allowing one draw after textures resolve. It includes local decoding and startup and is not a guaranteed presentation timestamp. The first browser launch may incur extra startup cost.

| Mode | Width | Mean FPS by run | P95 ms by run | First frame proxy ms by run | Worst P95 ms |
| --- | ---: | --- | --- | --- | ---: |
| A | 1920 | 108 / 129 / 97 | 14.3 / 15.1 / 16.6 | 1970 / 1076 / 1027 | 16.6 |
| B | 1920 | 107 / 103 / 116 | 14.4 / 14.4 / 14.4 | 1035 / 1133 / 1116 | 14.4 |
| C | 1920 | 127 / 135 / 103 | 14.3 / 14.4 / 14.2 | 1203 / 1025 / 1088 | 14.4 |
| A | 390 | 102 / 111 / 100 | 13.2 / 14.5 / 13.4 | 1077 / 1077 / 997 | 14.5 |
| B | 390 | 111 / 105 / 109 | 14.5 / 14.5 / 14.5 | 1044 / 1052 / 1049 | 14.5 |
| C | 390 | 104 / 135 / 108 | 14.3 / 13.9 / 14.1 | 1075 / 1073 / 1126 | 14.3 |

Read columns in trial order. The short rolling HUD counter has different sampling windows. Compare the worst P95 against 16.7 ms desktop and 33.3 ms phone viewport. Do not rank visual quality by FPS. These trials cover Earth only. Browser scheduling, thermal state and other laptop activity can affect results.

### Download and resource costs

- Vite gzip, decimal kB. Foundation JS 70.01 versus 68.43 at Phase 00, +1.58. HTML 0.31. No study CSS, map or 3D import on the root path.
- Lazy JS 958.98 kB minified, 252.88 kB gzip. Lazy CSS 5.43 kB minified, 2.04 kB gzip. Vite warns above 500 kB minified. All three studies share this cost on first entry. No warning threshold was changed.
- Earth page navigation plus resource transfer from the browser timing API was 1,753,051 bytes. This includes HTML, code and maps. Local JPEG payloads are 463,087 B Earth, 965,676 B clouds, 750,547 B Mars and 199,916 B Saturn. Initial Earth transfer fits the smaller 4 MiB target.
- Earth after warmup reported four draw calls, 36,288 triangles, four geometries and three renderer textures. Two 2048 × 1024 RGBA8 maps with mipmaps would occupy about 21.3 MiB combined. That estimate excludes internal textures, decoded images, buffers, browser overhead and driver allocations. The browser does not give a reliable total GPU utilization or VRAM reading here.
- See [verification](testing.md) for reproduction. Real-device budgets, sustained thermal performance and driver memory behavior remain unverified.

Five full page round trips between the foundation and Observatory at 1280 × 720 returned the same counts on each entry. That checks fresh renderer counts only and cannot exclude driver-level leaks. All measured P95 values were within the corresponding targets for this hardware.

## Phase 03 · Provisional performance acceptance

Reassessment of the [03.1 optimized build](optimization/comparison.csv) under the approved policy. Counts require both thresholds. Extremes are across trials.

| Historical sample | Within target | Lowest FPS | Worst P95 (ms) |
| --- | ---: | ---: | ---: |
| Intel UHD desktop | 36/36 | 58.22 | 31.5 |
| RTX desktop, one trial per combination | 12/12 | 100.29 | 14.6 |
| Intel phone viewport, emulation only | 36/36 | 84.17 | 26.6 |

The [original evaluation](optimization/report.md) remains 25/36 Intel desktop at 16.7 ms, with all 11 misses retained. The [03.2 pilot](stability/report.md) passed 13/21 baseline and 11/21 candidate under that same deadline. The faster reduction was reverted. Final code retains the camera position fix and 03.1 Adaptive behavior. No matrix was run on this final combination. Physical smartphone testing, broader hardware qualification and comprehensive optimization remain Phase 13 work. The owner accepted Phase 03 on December 25, 2026. Phase 03 closed via PR #3 at 9f335b0. Main CI 51723634686 passed per owner.

## Phase 04 · Cold homepage

Production Vite preview, local Chrome at 390 × 844 and 1440 × 900. At both sizes the shell transferred 147,165 B including fonts, star tile and poster (limit 153,600 B). Initial JS encoded body 75,269 B (limit 102,400 B). No remote requests, live canvas, map, galaxy or renderer module on cold entry. The design library transferred 134,489 B.

The first motion-enabled scroll loads the shared renderer (929.69 kB uncompressed deferred chunk warning), a single canvas and Saturn map. The 96,022 B illustration loads near its chapter. These are transfer and functional checks only. Phase 03 historical frame timings do not qualify the homepage. Physical devices and comprehensive performance work remain in Phase 13.

## Phase 05 · Bounded Explore smoke check

Local production build in Chrome. The homepage kept zero initial rendering contexts, 75,439 B encoded JavaScript and 147,347 B total transfer at both 390 × 844 and 1440 × 900. The 100 KiB and 150 KiB limits remain unchanged. The component library transferred 134,671 B.

The 1440 × 960 Explore check transferred 1,809,874 B including one renderer and three local 2K day maps. This is within the initial scene transfer budget. The renderer remains a deferred 929.69 kB uncompressed chunk with a Vite warning. The default quality is Medium. Pixel ratio stays at or below 1.5.

A single two-second requestAnimationFrame timing sample after one second of settling at 1400 × 896, canvas 992 × 474, Medium overview, headless Chrome on ANGLE RTX 4060 Laptop D3D11 measured 212 intervals, 105.7 callbacks/s and P95 14.4 ms. This measures browser scheduling, not GPU completion or display presentation. It does not qualify hardware against the policy above. No benchmark matrix or GPU profiling. Physical phone, integrated GPU and sustained testing remain Phase 13 work.

## Phase 06 · Individual planets

Cold Chrome preview at 390 × 844 and 1440 × 900 measured 75,452 B encoded initial homepage JavaScript and 147,360 B total transfer, within 100 KiB and 150 KiB. Earth desktop transferred 866,235 B and Jupiter mobile 402,848 B, each with one canvas. These are sampled loads, not hardware qualification. Vite still warns about the deferred 929.69 kB rendering chunk. Physical phone and broader GPU qualification remain Phase 13 work.

## Phase 07 · Discover

Cold local Chrome preview at 390 × 844 and 1440 × 900 measured 75,559 bytes of encoded initial JavaScript and 147,467 bytes of total homepage transfer. Both remain within 100 KiB and 150 KiB respectively. Discover transferred 555,554 bytes with zero canvases. Desktop M87* transferred 445,086 bytes and mobile Orion 430,835 bytes with one canvas each. The eight original local JPEGs total 411,996 bytes. Device pixel ratio is capped at 1.35 on destination pages. These are transfer checks only. No historical GPU benchmark matrices were repeated.

## Phase 08 · Planet workshop

Cold Chrome at 390 × 844 and 1440 × 900 measured 75,633 B initial homepage JavaScript and 147,541 B total transfer, within the 100 KiB and 150 KiB limits. Create transferred 394,425 B at each size with one canvas and a 1.35 pixel ratio cap. No historical GPU matrices repeated. Phase 13 retains physical device and GPU qualification and the deferred 929.69 kB renderer warning.

## Phase 09 · Gravity laboratory

Cold local Chrome at 390 × 844 and 1440 × 900 measured 75,693 B encoded initial homepage JavaScript and 147,601 B total transfer, within 100 KiB and 150 KiB. Simulate transferred 394,365 B at both widths with one canvas. These are sampled transfer checks. No GPU matrix was repeated. The deferred 929.73 kB renderer still triggers a Vite warning. Physical phones and broader GPU qualification remain Phase 13 work.

## Phase 10 · Cosmic photography

Chrome production preview at 390 × 844 and 1440 × 900 measured 75,879 B encoded initial JavaScript (74.10 / 100 KiB) and 147,787 B homepage transfer (144.32 / 150 KiB). The default Saturn camera transferred 615,056 B at both sizes with one canvas. These are transfer samples. No historical GPU matrices repeated. Vite still warns about the deferred 929.79 kB rendering chunk.

## Phase 11 · Observatory

At 390 × 844 and 1440 × 900, Chrome measured 75,980 B of initial homepage JavaScript (74.20 / 100 KiB) and 147,893 B total homepage transfer (144.43 / 150 KiB). A direct Observatory load transferred 565,249 B at both sizes with local images, no canvas and no 3D renderer. Vite still warns about the deferred 929.79 kB rendering chunk. These are cold production preview samples. Phase 13 retains physical device and GPU qualification.

## Phase 12 · Immersive polish

Final production Chrome at 390 × 844 and 1440 × 900 measured 76,551 B encoded initial JavaScript (74.76 / 100 KiB) and 149,623 B homepage transfer (146.12 / 150 KiB). The homepage has 3,977 B of transfer headroom. Vite still warns about the deferred 929.79 kB rendering chunk. The cold page still defers the renderer and galaxy artwork. No historical GPU benchmark matrices were repeated.

## Phase 13 · Optimization

**Owner-accepted on December 28, 2026.** All 16/16 acceptance checks passed. The owner explicitly accepted provisional mobile qualification and the documented performance trade-offs. Git publication and post-merge CI verification are pending.

Initial JavaScript measured 64,778 B with Brotli and 75,337 B with gzip. Chrome measured 137,857 B for the homepage with Brotli. The calculated gzip total is 148,416 B. The minified deferred renderer shrank from 929.80 to 733.40 kB. The gzip estimate replaces the Brotli entry body while keeping the other 73,079 B constant. Both encodings fit 100 KiB JS and 150 KiB total. Brotli meets the preferred 135 KiB page budget with 383 B to spare. Verify actual content negotiation and transfer on the production host in Phase 15.

On Adaptive Earth at 1920 × 1080, worst P95 was 14.5 ms on the RTX 4060 Laptop and 18.2 ms on Intel UHD. Both recorded zero unnecessary frames during three seconds paused. Each of five round trips returned to 3 textures, 4 geometries and 4 shader programs. WebGL recovered while paused and during playback.

Mean moving FPS fell from 117.95 to 103.62 on RTX and from 114.96 to 100.41 on Intel. Median homepage LCP increased from 292 to 396 ms at 390 px and from 288 to 380 ms at 1440 px. Maximum recorded preferences-click duration rose from 120 to 144 ms and from 40 to 56 ms respectively. These homepage comparisons use the saved three-load sweep. The later CSS-corrected visits were single samples. Mobile results came from touch emulation on the laptop. Physical smartphone qualification remains unverified. Laboratory measurements do not establish field Core Web Vitals.

[Measurements, route transfers, hardware conditions, visual evidence and limits](phase13.md). The historical Phase 03 records above remain unchanged.
