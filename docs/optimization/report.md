# AETHER · Phase 03.1 controlled rendering comparison

> Historical record. Decisions and replay instructions below describe the tested builds. See the [December 25 policy and provisional assessment](../performance.md) for current status.

**Owner acceptance remains pending.** Intel desktop met the 16.7 ms deadline in 25/36 trials on both builds. Five of twelve combinations passed all repeats after optimization. The worst tail narrowed, but median FPS decreased for all Earth and Mars desktop combinations. Mars Low fell from 144.96 to 67.28 FPS. One Earth Low, seven Mars fixed-mode and three Saturn runs failed. Adaptive passed 8/9 after versus 7/9 before. Emulation passed 36/36 though the worst P95 increased to 26.6 ms. RTX passed 12/12 in each build. None of these substitutes for the Intel desktop gate.

## Results

Before → after. Each row gives the worst P95, median of trial medians, median of trial FPS and total observed changes. The [paired CSV](comparison.csv) includes all repeats. Final calls / geometries / textures / programs stayed at Earth 4/4/3/4, Mars 3/3/1/3 and Saturn 4/4/1/4. Low / Medium / High triangles were Earth 6624/18720/48384, Mars 4416/12480/32256 and Saturn 4608/12800/32768. Adaptive now maintains High counts through resolution changes.

### Intel UHD · 1920 px

Passes, worst P95 (ms), changes and long tasks went from 25 / 72.2 / 14 / 12 to 25 / 31.5 / 6 / 5.

| Planet and preset | Worst P95 ms | Median ms | FPS | Changes |
|---|---:|---:|---:|---:|
| Earth Low | 13.4 → 18.2 | 6.1 → 8 | 150.58 → 108.23 | 0 → 0 |
| Earth Medium | 21.1 → 14.6 | 6.3 → 8 | 139.64 → 112.38 | 0 → 0 |
| Earth High | 15.1 → 16.2 | 7.4 → 9.2 | 127.69 → 104.13 | 0 → 0 |
| Earth Adaptive | 13.5 → 15 | 7.3 → 8.8 | 131.42 → 107.55 | 6 → 0 |
| Mars Low | 10 → 31.5 | 6.1 → 11.8 | 144.96 → 67.28 | 0 → 0 |
| Mars Medium | 13.5 → 24.5 | 6.1 → 8.3 | 146.23 → 99.6 | 0 → 0 |
| Mars High | 16.3 → 19.4 | 6.5 → 6.7 | 132.3 → 112.63 | 0 → 0 |
| Mars Adaptive | 19.2 → 14.6 | 6.1 → 7.2 | 128.59 → 120.49 | 8 → 3 |
| Saturn Low | 30.8 → 26.9 | 12.3 → 8.4 | 64.19 → 110.09 | 0 → 0 |
| Saturn Medium | 42 → 27.2 | 12.3 → 7.9 | 67.15 → 111.25 | 0 → 0 |
| Saturn High | 72.2 → 13.9 | 10 → 7.9 | 88.52 → 114.83 | 0 → 0 |
| Saturn Adaptive | 14.3 → 25.2 | 8.8 → 8.1 | 107.67 → 110.35 | 0 → 3 |

### Intel UHD · 390 px

Passes, worst P95 (ms), changes and long tasks went from 36 / 14.6 / 0 / 0 to 36 / 26.6 / 0 / 0.

| Planet and preset | Worst P95 ms | Median ms | FPS | Changes |
|---|---:|---:|---:|---:|
| Earth Low | 14.5 → 16 | 7.9 → 11 | 123.65 → 89.75 | 0 → 0 |
| Earth Medium | 12.9 → 17 | 7.1 → 7.4 | 128.62 → 117.38 | 0 → 0 |
| Earth High | 12.7 → 15 | 8.5 → 8.6 | 116.08 → 111.43 | 0 → 0 |
| Earth Adaptive | 11.2 → 26.6 | 8.1 → 9 | 122.69 → 102.68 | 0 → 0 |
| Mars Low | 9.6 → 14.6 | 7.5 → 9.8 | 134.4 → 102.03 | 0 → 0 |
| Mars Medium | 14.4 → 14.5 | 10.3 → 9.9 | 99.08 → 102.15 | 0 → 0 |
| Mars High | 14.5 → 14.5 | 7.7 → 8.9 | 113.12 → 107.79 | 0 → 0 |
| Mars Adaptive | 14.5 → 14.1 | 8.8 → 9.6 | 113.44 → 101.79 | 0 → 0 |
| Saturn Low | 14.6 → 15 | 9 → 8.9 | 107.05 → 107.67 | 0 → 0 |
| Saturn Medium | 13.3 → 14.5 | 10 → 9.3 | 100.22 → 102.08 | 0 → 0 |
| Saturn High | 12.7 → 14.6 | 8.4 → 7.4 | 113.89 → 110.83 | 0 → 0 |
| Saturn Adaptive | 12.6 → 14.5 | 9.3 → 10.4 | 107.12 → 95.41 | 0 → 0 |

### RTX 4060 Laptop · 1920 px

Passes, worst P95 (ms), changes and long tasks went from 12 / 14.6 / 1 / 0 to 12 / 14.6 / 0 / 0.

| Planet and preset | Worst P95 ms | Median ms | FPS | Changes |
|---|---:|---:|---:|---:|
| Earth Low | 12.2 → 14.2 | 10.1 → 9.5 | 98.95 → 100.29 | 0 → 0 |
| Earth Medium | 13.5 → 14.2 | 10.8 → 8.4 | 92.67 → 112.21 | 0 → 0 |
| Earth High | 13.7 → 14.6 | 9 → 8.8 | 104.57 → 105.42 | 0 → 0 |
| Earth Adaptive | 13.7 → 14.6 | 9.6 → 7.7 | 102.94 → 110.98 | 0 → 0 |
| Mars Low | 13.8 → 14.5 | 10.2 → 6.5 | 97.59 → 115.23 | 0 → 0 |
| Mars Medium | 13.8 → 13.8 | 11 → 8.7 | 91.44 → 109.72 | 0 → 0 |
| Mars High | 14.5 → 11.5 | 9.7 → 8 | 103.65 → 120.09 | 0 → 0 |
| Mars Adaptive | 12.6 → 11.1 | 9.9 → 8.1 | 104.26 → 120.3 | 1 → 0 |
| Saturn Low | 13.8 → 12.9 | 10.4 → 8.3 | 96.16 → 115.4 | 0 → 0 |
| Saturn Medium | 13.5 → 13.1 | 8.8 → 8.9 | 109.33 → 108.21 | 0 → 0 |
| Saturn High | 14.4 → 14 | 9.7 → 9 | 100.48 → 105.22 | 0 → 0 |
| Saturn Adaptive | 14.6 → 14.3 | 9.3 → 8.9 | 104.47 → 105.19 | 0 → 0 |

## Variability

[Windows thermal zone](thermal.csv) recorded 180 observations from 21:50 to 23:20 local, covering part of the sequence. The system zone ranged from 352.2 to 364.2 K with throttle indicator 0 and passive limit 100. Intel GPU temperature was unavailable. RTX endpoint samples via nvidia-smi ranged from 85.63–87.27 °C before and 84.62–87.41 °C after. These readings cannot establish or rule out thermal throttling. The phases and planet blocks ran sequentially. Even the Mars High regression occurred without changing its filtering level. Browser scheduling, background load, changed filtering and temperature remain confounded. A follow-up should interleave builds under stable clocks and isolate fixed-tier filtering on Mars before attributing the regression to any one cause.

## Controls and evidence

The [historical Phase 03 matrix](../engine/benchmark.md) recorded 23/36 desktop and 36/36 phone viewport passes on Intel. Its worst desktop Saturn Low, Medium, High and Adaptive P95 values were 20.9, 73.9, 25.7 and 50.2 ms. Earth Adaptive reached 22.5 ms. The earlier Phase 01 RTX study had a different workload and adapter. Even the unchanged Intel build in this session produced 25/36, Saturn 30.8, 42, 72.2 and 14.3 ms, and Earth Adaptive 13.5 ms. These shifts before any edits make a single historical comparison unreliable.

Both production builds ran sequentially on this Windows laptop with Chrome 159.0.8154.113 headless, AC online, Acer power plan 5cc98954-d688-410a-bd00-5d2c88cd3038, default scheduling and device scale 1. Each pair checks the WebGL debug renderer on the actual canvas, browser version, plan and power source. ANGLE D3D11 reported Intel UHD 0x4688 or RTX 4060 Laptop 0x28E0. Default selection varied. A mismatched adapter stopped preflight before timed collection. The second launch used both hyphenated and underscored GPU hints. No global power setting changed. No CPU clock, fan or temperature lock. The builds used entry/Playground hashes Dl2R916u/BxWS8Sx4 and CAEqaq2L/BBvwEuhi respectively.

For each build Intel ran 3 planets × 4 modes × 3 repeats × 2 viewports. RTX adds one desktop observation per combination, outside those 72 trials. Fresh context per trial, same browser per adapter batch. Wait for scene and diagnostics with reduced motion, capture first Intel High view paused, play, warm 5 seconds, measure 30 seconds with ArrowRight every 500 ms. Intervals come from successive engine-frame marks after JS render submission. This includes scheduling and GPU backpressure, without measuring display presentation. Nearest-rank P95 and median, FPS from total intervals divided by elapsed seconds. Keep every interval including stalls. Desktop must reach P95 ≤16.7 ms at 1920 × 1080 and the 390 × 844 emulation ≤33.3 ms. Phone canvas about 390 × 438 at 1×. No physical handset tested.

[All pairs](comparison.csv) give frame metrics, observed changes, final draw and resource counts, first frame submission timing and long tasks. [Intel before](before-intel.json) · [Intel after](after-intel.json) · [RTX before](before-rtx.json) · [RTX after](after-rtx.json) retain microsecond intervals and sampled timelines. Use top-level metrics for full trials. Nested resources show the latest HUD window. A change means a new observed tier or backing size during measurement, sampled through HUD updates, excluding warmup. Counts are renderer objects, not VRAM. Heap deltas include garbage collection.

## Profiling and changes

- [Before](before-cost.json) and [after](after-cost.json) WebGL timer queries separated draw costs in paused High at desktop DPR 1, 0.7 and 1 over four-second windows. These instrumented probes add overhead. Earth’s transparent cloud pass cost roughly 2.67–3.09 ms at 1× before, about 1.54 ms at 0.7×. After, 2.76–2.98 and 1.43 ms respectively. Scaling pixels helps fill cost. Single-channel R8 replaces RGBA for the red mask, saving an estimated 8 MiB including mipmaps (10.67 → 2.67 MiB). The [intermediate RGBA measurement](candidate-cost.json) remains available. Cloud lighting reuses the sun dot product.
- Saturn ring draws were small at roughly 0.375–0.421 ms before and 0.441–0.463 ms after at 1×. The shader evaluates bands once, limits shadow band evaluation to lit intersections in the ring annulus and uses products for the atmospheric fourth power. Neither these probes nor the small halo cost establishes a shader speedup or explains 70 ms frame tails. Both transparent features remain enabled.
- [Allocation probe before](before-allocation.json), [intermediate](candidate-allocation.json) and [after](after-allocation.json) counted WebGL calls during steady rendering and six forced High/Medium changes. Earth went from 18 texture uploads, 84 bufferData calls and six long tasks to zero uploads, 72 bufferData calls and no long tasks. Its longest interval fell from 215.6 to 47 ms. Saturn went from six uploads to zero and 78.9 to 60.1 ms maximum. Manual mesh changes still allocate. Anisotropy is fixed at High’s 4× across modes to prevent texture cache churn. This increases requested filtering from 1×/2× on Low/Medium and can cost throughput. A resident seeded star buffer uses draw ranges. Camera telemetry updates on change and loading stage writes follow asset changes.
- Old Adaptive could repeatedly rebuild resources even when the full trial P95 passed. One Earth run changed six times, logged seven long tasks and peaked at 197.9 ms. New Adaptive keeps High geometry and filters resident, trading a larger fixed vertex load for stable allocations. It changes only backing resolution. See [controller rules](../engine.md#quality-and-diagnostics). Lower resolution cannot fix all scheduling stalls and the controller cannot erase missed frames already in the sample. In Saturn Adaptive repeat 3, the buffer narrowed from 1920 to 1728, 1344 and 1152 pixels at about 13, 19 and 25 seconds with unchanged object counts. P95 still reached 25.2 ms.

## Fidelity and reproduction

[Pixel comparison](fidelity.json) checks central planet regions of paused High, excluding changing telemetry. Desktop regions and mobile Mars matched exactly. Maximum channel delta on mobile Earth and Saturn was 1/255. This covers a fixed pose only. Maps from [Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with AETHER shaders and procedural layers. See [credits](../assets.md).

| Planet | Desktop before / after | Phone viewport before / after |
|---|---|---|
| Earth | [before](before-Earth1920.png) / [after](after-Earth1920.png) | [before](before-Earth390.png) / [after](after-Earth390.png) |
| Mars | [before](before-Mars1920.png) / [after](after-Mars1920.png) | [before](before-Mars390.png) / [after](after-Mars390.png) |
| Saturn | [before](before-Saturn1920.png) / [after](after-Saturn1920.png) | [before](before-Saturn390.png) / [after](after-Saturn390.png) |

Use an isolated Windows copy with an empty docs/optimization directory for new measurements. Existing rows resume by index. Preserve the evidence here. Run npm ci, npm run build, set BROWSER_CHANNEL=chrome, GPU_HINT=both and MATRIX=before then run npm run test:e2e -- e2e/controlled.spec.ts --workers=1. Repeat with the candidate build and MATRIX=after in the same evidence directory. The original uncommitted Phase 03 build is represented by its measurements, not a separate Git revision. For future comparisons start with the current code as baseline. Unset MATRIX and set GPU_COST=before or after for gpu-cost.spec.ts and allocation.spec.ts separately. Use CHECK_HIGH=1 with fidelity.spec.ts to compare captures. The controlled harness assumes both named adapters and the local preview origin. Keep other loads idle and verify the renderer on every run.

Adaptive changes DPR with hysteresis and cooldown. Resident filtering, star buffers, R8 clouds, shader and telemetry changes preserved High captures within one channel level. Lint, strict types, 17 unit tests, build, 20 Chrome regressions, seven separate opt-in checks and git diff --check passed. Shell 74.51 kB JS gzip, 131576 bytes total, zero external requests. Deferred 949.79 kB chunk warning remains. See the [owner checklist](../acceptance.md).
