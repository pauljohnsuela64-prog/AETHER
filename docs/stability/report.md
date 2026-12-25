# Phase 03.2 · Focused rendering stabilization

> Historical record. Decisions and replay instructions below describe the tested builds. See the [December 25 policy and provisional assessment](../performance.md) for current status.

**Decision pending. Keep the desktop gate open.** The seven-case pilot passed 13/21 baseline and 11/21 candidate. Worst P95 was 26.4 → 27.7 ms. This subset deliberately concentrates on previous misses. Do not compare its pass rate directly with the [03.1 full run](../optimization/report.md). No repeatable frame-time improvement, so the conditional new 72-trial matrix and RTX verification were withheld. Last complete results remain Intel 25/36 desktop, 36/36 emulated phone and supplemental RTX 12/12 desktop. No change to 16.7 ms desktop or 33.3 ms mobile.

## Interleaved production pilot

[42 raw trials](pilot-intel.json) · [Trial metrics](trials.csv). Each row lists the three P95 results in trial order, median of trial medians, median FPS and summed measured resolution changes. Baseline → candidate. All intervals including stalls retained, no warmup frames counted. FPS uses the reciprocal of mean frame interval. Frame marks follow JavaScript render submission, not actual display presentation.

| Scene | P95 ms | Median ms | FPS | Changes |
|---|---|---:|---:|---:|
| Earth Low | 10.6, 12.9, 9.4 → 11.2, 11.6, 9.3 | 6.5 → 6.3 | 143.24 → 140.74 | 0 → 0 |
| Mars Low | 8.5, 11.3, 11.1 → 10.9, 11, 11 | 6.5 → 6.5 | 139.86 → 140.18 | 0 → 0 |
| Mars Medium | 26.4, 8.1, 7.8 → 11.4, 8.5, 7.2 | 6.1 → 6.2 | 159.06 → 155.06 | 0 → 0 |
| Mars High | 7.6, 23.5, 23.1 → 23.3, 27.7, 15 | 12.9 → 10.7 | 70.28 → 93.39 | 0 → 0 |
| Saturn Low | 18.4, 17.1, 17.1 → 21.4, 17, 17.6 | 8 → 7.9 | 107.49 → 109.29 | 0 → 0 |
| Saturn Medium | 19.6, 16.7, 15.4 → 24.4, 23.4, 22.4 | 8.1 → 13.7 | 105.21 → 70.94 | 0 → 0 |
| Saturn Adaptive | 18.3, 11.1, 10.9 → 18.9, 18.2, 11.1 | 6.7 → 6.8 | 126.88 → 118.81 | 5 → 3 |

Chrome 159.0.8154.113 headless, actual WebGL ANGLE Intel UHD 0x4688 D3D11, Windows Acer plan 5cc98954-d688-410a-bd00-5d2c88cd3038, AC online. 1920 × 1080 device scale 1. New page context per trial. Adjacent pairs AB, BA, AB within each case. Fixed three-second rest after power and thermal checks, load paused, play, warm five seconds, measure thirty seconds, ArrowRight every 500 ms. Same local assets, separate production builds served through identical Playwright interception. Power source and plan checked at both ends. System thermal zone before trials 350.2–362.2 K (raw tenths K), not GPU temperature. No locked clocks or thermal equilibrium. Contiguous scene blocks still confound cross-planet comparisons. Original desktop sites and prior evidence remain unchanged.

Only Adaptive changed in the pilot. Fixed modes are controls. Even with identical filtering Mars Low passed 6/6, Mars High missed 4/6 and Saturn Low missed 6/6. All 15 fixed-mode misses had zero observed main-thread long tasks. The 50 ms long-task cutoff cannot exclude shorter stalls. Fixed-mode differences cannot establish a controller effect.

## Mars isolation

[33 raw diagnostic runs](focus.jsonl). Same adapter, plan, browser and viewport. Forward, reversed and rotated blocks. Each used two seconds of rest, three seconds playing warmup, six seconds of orbit inputs, then a separate four-second GPU timer probe. Results below are three full-frame P95 values and the three median surface draw times from asynchronous WebGL queries. No disjoint events. Query hooks add overhead. These diagnostic overrides were confined to test pages.

| Variant | Frame P95 ms | GPU surface median ms |
|---|---|---|
| Low/base | 6.6, 9.3, 10.8 | 0.178, 0.220, 0.244 |
| Low/x1 | 6.7, 11.1, 10.5 | 0.124, 0.177, 0.178 |
| Low/bilinear | 6.6, 6.8, 11 | 0.152, 0.229, 0.232 |
| Low/x2 | 6.6, 9.5, 11.2 | 0.144, 0.191, 0.210 |
| Low/constant | 7.1, 11.5, 11.1 | 0.089, 0.090, 0.108 |
| Low/unlit | 6.6, 11.9, 10.7 | 0.188, 0.281, 0.236 |
| Low/native | 7, 9.8, 8.2 | 0.214, 0.352, 0.365 |
| Low/noMSAA | 6.7, 11.5, 11.3 | 0.155, 0.193, 0.169 |
| Medium/base | 10.2, 9.2, 7.8 | 0.334, 0.361, 0.397 |
| Medium/x2 | 9.5, 10.5, 11.7 | 0.377, 0.467, 0.408 |
| High/base | 8, 10.8, 10.1 | 0.497, 0.576, 0.433 |

- Base uses 4× anisotropy and trilinear mipmaps. Low 1× saved about 0.04–0.07 ms per surface draw but lost two frame comparisons. Low 2× and Medium 2× did not reliably improve frame time. Bilinear uses 1× without mip interpolation, compare to 1×. Retain resident 4× textures.
- Constant replaces the day texture read. Unlit keeps the lookup but bypasses surface lighting. Neither consistently helps full frames. Disabling antialiasing reduced surface cost without a corresponding P95 win. Low normally renders at 1536 × 864. Raising only its DPR to 1 increased surface cost every time, yet the third native run was faster overall. Medium and High both use native pixels at device scale 1.
- [Scheduling controls](schedule.jsonl) repeat three Mars Low variants without timer hooks. Normal P95 10, 28, 33.1 ms. Native 8, 7.9, 36.7 ms. With drawElements and drawArrays suppressed 11.2, 11.9, 24.3 ms, versus animation callback timestamp gaps of 11.1, 12.1, 24.2 ms. Clear, browser compositing and CPU work remain. The late miss without scene draws rules out shading as a necessary cause. Scheduling and system contention can dominate. No direct evidence distinguishes driver queues, power behavior, competing work or thermal throttling.

## Adaptive response

The old controller ignored four windows then required two more over budget. The branch candidate ignores the first post-drop window and permits another drop at the fourth only when all three subsequent windows miss. The first drop still requires two consecutive misses. Recovery still needs four hold windows and eight fresh samples under 70%. An increase cannot reverse early. Floor 0.6 and existing caps retained. Tests cover sustained pressure, isolated spikes and direction changes.

In Saturn Adaptive pair 1 the baseline started measurement at 0.9 and reached 0.6 at 14.98 s. Candidate started at 0.7 and reached 0.6 at 4.81 s. Warmup already differed. Candidate pair 2 shows two drops separated by 4.01 s. Sampling occurs on HUD updates. Fewer observed changes do not imply smoother delivery. Candidate P95 lost all three pairs and the floor still missed. Earlier pixel loss is a trade-off. Do not promote this candidate on the strength of controller latency alone.

## Owner review and proposed policy

1. Open /engine after npm run build and npm run preview. Check focus, orbit, lighting and repeated switching. Watch Saturn Adaptive DPR and judge loss of detail under sustained pressure. Inspect all repeats including misses and compare High frames.
2. Keep both original deadlines binding. A future candidate should improve repeated paired frame times under comparable load before a fresh 72-trial Intel run and RTX verification. The scheduling probe suggests capturing OS GPU queue and clock traces under controlled idle conditions first.
3. **Proposal only.** Require independent results per named adapter and browser. Qualify a desktop configuration only when all 36 desktop trials meet 16.7 ms. Label a failing Intel configuration unqualified and allow a separate compatibility designation only by explicit owner exception. Require the same 36 repeats on RTX before qualifying it. Require 33.3 ms on a named physical phone before mobile qualification. Keep emulation separate. Never pool adapters or drop outliers. Record owner decision and date in PROGRESS.md. Phase 04 requires separate authorization.

## Reproduction

Use an isolated checkout with an empty docs/stability folder. Build the baseline and preserve its dist outside the build directory. Build the candidate. In PowerShell set BROWSER_CHANNEL to chrome and GPU_HINT to both. Run npm run test:e2e -- e2e/focus.spec.ts with FOCUS32 set to 1 on baseline or schedule on candidate. The diagnostic transforms match the recorded Vite output and must be checked after bundler changes. Unset FOCUS32. Set BASELINE32 to the absolute saved dist path, STABILITY32 to pilot and run npm run test:e2e -- e2e/controlled.spec.ts. Use full only after the improvement gate. Existing paired files resume by key. Raw frame gaps are microseconds. Preserved Vite playground identifiers are BBvwEuhi baseline and Cbk7HuLP pilot. Final BXPUEuNf includes one additional event-driven camera diagnostic publication at the end of a focus flight after the regression test exposed a stale 4.551 reading at 4.550. The orbit workload does not initiate focus flights during measurement. No final build timing claim inferred from this change.

## Final verification

Lint, strict types, 19 Vitest cases, production build, 20 standard Chrome cases and eight opt-in cases passed across separate invocations. The initial focus assertion failed before the camera fix. Its unchanged assertion passed afterwards. Shell 74.51 kB gzip JS and 131,579 bytes total under 100 KiB and 150 KiB. Zero external runtime requests observed. Shared lazy chunk 949.79 kB warning persists.

[Switching probe](current-allocation.json) found zero texture uploads, shader creations or long tasks during six High/Medium switches per body on Earth and Saturn. Each still transferred 72 geometry buffers with matching deletions. Persistent star buffers and the single-channel cloud mask remain. Five engine round trips retained stable Earth counts. [Final High comparison](fidelity.json) against 03.1 paused planet regions matched exactly except one Earth phone pixel with maximum delta 1/255. Moving images and physical phones remain unverified.

[Later GPU probe](current-cost.json) recorded Mars High native surface median 0.49–0.53 ms but P95 14.72–15.25 ms. Earth cloud median varied from 5.52 to 12.27 ms at the same DPR. Query durations can include GPU stalls. Quick legacy A/B/C desktop Intel checks reported P95 53.7/64.8/57.8 ms and phone viewport 23.4/30.2/17.5 ms. These are smoke captures, not matched performance trials. Engine quick desktop Earth/Mars/Saturn reported 20.6/20.7/19.5 ms, emulated 9/7.8/10.4 ms.

High views from the final quick profiler use local [Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/) maps under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with procedural layers, lighting and shading. See [inventory](../assets.md).

| Planet | Desktop | Phone viewport |
|---|---|---|
| Earth | [1920](Earth1920.jpg) | [390](Earth390.jpg) |
| Mars | [1920](Mars1920.jpg) | [390](Mars390.jpg) |
| Saturn | [1920](Saturn1920.jpg) | [390](Saturn390.jpg) |
