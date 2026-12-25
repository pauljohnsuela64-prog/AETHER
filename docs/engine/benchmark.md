# Phase 03 performance · December 24, 2026

> Historical record. Decisions and replay instructions below describe the tested builds. See the [December 25 policy and provisional assessment](../performance.md) for current status.

**Desktop goal missed.** 23 of 36 individual desktop trials passed. Four of twelve desktop combinations passed all three runs. No Saturn preset consistently met the desktop target. All 36 narrow-viewport trials passed the 33.3 ms goal using the same laptop GPU. These are not physical phone measurements.

## Protocol

Windows, Chrome 159.0.8154.113 headless, ANGLE Intel UHD Graphics 0x4688 D3D11, device scale factor 1. Production preview on localhost. Each trial used a fresh browser context in one browser process. Sequential order was desktop then mobile viewport, Earth then Mars then Saturn, Low through Adaptive, three runs per combination. No forced CPU or network throttling. No second browser benchmark during collection. Other laptop activity, power management and thermal behavior were not isolated.

The page starts paused for loading. After maps resolve and the first HUD report arrives, Play starts rotation. Each run warms for five seconds, then records 30 seconds with a right-arrow step every 500 ms. Marks are taken after frame submission. FPS is interval count divided by elapsed seconds. P95 is the nearest-rank 95th percentile in ms. Ready is milliseconds from navigation to first submitted frame with all target maps available, not display presentation latency. Counters and active tiers are the last HUD sample. A tier can change between that sample and reading the buffer size. See [raw records](results.json) for each run's transfer, renderer, buffer size and resource counters.

The gate uses the **worst of three** p95 values. The browser test validates sample collection. Completing the benchmark does not imply a timing pass.

## Desktop · 1920 × 1080 · target 16.7 ms

Low renders 1536 × 864. Medium and High render at 1920 × 1080. Adaptive can switch between these sizes.

| Planet | Quality | FPS by trial | P95 ms by trial | Worst ms | Ready ms by trial | End tiers | Result |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| Earth | Low | 134 / 134 / 133 | 10.8 / 10.7 / 10.8 | 10.8 | 1123 / 823 / 1046 | Low | Pass |
| Earth | Medium | 133 / 132 / 128 | 10.6 / 10.5 / 11.6 | 11.6 | 801 / 778 / 763 | Medium | Pass |
| Earth | High | 113 / 110 / 93 | 13 / 13.2 / 18.8 | 18.8 | 958 / 808 / 832 | High | Miss |
| Earth | Adaptive | 87 / 106 / 105 | 22.5 / 13.9 / 14.1 | 22.5 | 1202 / 904 / 844 | Medium / High / Medium | Miss |
| Mars | Low | 147 / 146 / 134 | 10.7 / 10.5 / 11 | 11 | 678 / 982 / 698 | Low | Pass |
| Mars | Medium | 149 / 142 / 114 | 9.2 / 10.1 / 17.9 | 17.9 | 653 / 852 / 682 | Medium | Miss |
| Mars | High | 123 / 125 / 104 | 12.9 / 15.6 / 18.4 | 18.4 | 732 / 765 / 894 | High | Miss |
| Mars | Adaptive | 136 / 124 / 140 | 11.2 / 15.5 / 10.4 | 15.5 | 720 / 947 / 808 | High / Medium / High | Pass |
| Saturn | Low | 149 / 101 / 92 | 10.2 / 20.6 / 20.9 | 20.9 | 736 / 883 / 981 | Low | Miss |
| Saturn | Medium | 36 / 52 / 62 | 73.9 / 27.6 / 26.2 | 73.9 | 948 / 1136 / 956 | Medium | Miss |
| Saturn | High | 68 / 129 / 122 | 25.7 / 11 / 11.4 | 25.7 | 927 / 1068 / 820 | High | Miss |
| Saturn | Adaptive | 100 / 68 / 42 | 25.6 / 30.1 / 50.2 | 50.2 | 725 / 883 / 1126 | Medium / Low / Low | Miss |

## Mobile viewport · 390 × 844 · target 33.3 ms

The compact layout reserves space for controls below the scene. The actual canvas buffer is 312 × 351 on Low and 390 × 438 on Medium and High. The measurements use the Intel laptop GPU. They do not validate a mobile GPU, battery usage, memory pressure or physical touch hardware.

| Planet | Quality | FPS by trial | P95 ms by trial | Worst ms | Ready ms by trial | End tiers | Result |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| Earth | Low | 116 / 107 / 135 | 18.5 / 23.6 / 18.3 | 23.6 | 1292 / 1214 / 1308 | Low | Pass |
| Earth | Medium | 119 / 150 / 150 | 17.7 / 10.8 / 10.4 | 17.7 | 1393 / 1044 / 1032 | Medium | Pass |
| Earth | High | 152 / 157 / 160 | 9.6 / 7.7 / 7.8 | 9.6 | 1072 / 1003 / 1287 | High | Pass |
| Earth | Adaptive | 131 / 105 / 103 | 19 / 25.1 / 25.4 | 25.4 | 1250 / 1283 / 1427 | High / Low / High | Pass |
| Mars | Low | 144 / 165 / 156 | 15 / 6.6 / 7.7 | 15 | 964 / 766 / 709 | Low | Pass |
| Mars | Medium | 131 / 135 / 144 | 18.2 / 17.2 / 15.2 | 18.2 | 1033 / 941 / 1020 | Medium | Pass |
| Mars | High | 165 / 165 / 163 | 6.8 / 6.9 / 6.8 | 6.9 | 837 / 870 / 680 | High | Pass |
| Mars | Adaptive | 159 / 165 / 165 | 7.6 / 6.9 / 6.9 | 7.6 | 732 / 669 / 857 | High / High / High | Pass |
| Saturn | Low | 152 / 150 / 150 | 9.9 / 12.8 / 8.9 | 12.8 | 720 / 876 / 896 | Low | Pass |
| Saturn | Medium | 162 / 165 / 164 | 7 / 6.8 / 7 | 7 | 623 / 734 / 688 | Medium | Pass |
| Saturn | High | 165 / 162 / 163 | 6.9 / 6.9 / 7 | 7 | 792 / 716 / 743 | High | Pass |
| Saturn | Adaptive | 165 / 162 / 157 | 6.9 / 7.3 / 8.1 | 8.1 | 681 / 816 / 926 | High / High / High | Pass |

## Resource footprint

| Planet | Initial transfer B | Calls | Triangles Low / Medium / High | Textures | Geometries | Programs |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| Earth | 2,072,531 | 4 | 6,624 / 18,720 / 48,384 | 3 | 4 | 4 |
| Mars | 1,138,428 | 3 | 4,416 / 12,480 / 32,256 | 1 | 3 | 3 |
| Saturn | 587,797 | 4 | 4,608 / 12,800 / 32,768 | 1 | 4 | 4 |

Transfer includes HTML, fonts, JS, CSS, maps and browser timing overhead. Every initial scene is below the smaller 4 MiB transfer budget. Assuming 2048 × 1024 RGBA8 plus a full mip chain, Earth maps require approximately 32 MiB and Mars or Saturn 10.7 MiB each. Both are below the 96 MiB narrow and 256 MiB desktop texture estimates. CPU images, render targets, depth buffers, internal textures and driver allocations are excluded. No direct total GPU memory measurement is available.

## Phase 01 comparison

[Phase 01](../performance.md) measured Earth only, on an RTX 4060 Laptop GPU. Its worst desktop p95 for A/B/C was 16.6 / 14.4 / 14.4 ms. The phone-sized values were 14.5 / 14.5 / 14.3 ms with a taller 390 × 844 canvas. Phase 03 Earth on Intel UHD ranged from 10.8 to 22.5 ms across desktop preset worst runs, and 9.6 to 25.4 ms on a smaller phone canvas. Earth transfer rose by 319,480 B from 1,753,051 B with the added night map, fonts and shell controls. The ready marker also differs from Phase 01's second world callback. Hardware and viewport changes prevent attributing timing differences to engine code alone.

Saturn Medium varied from 26.2 to 73.9 ms and Saturn High from 11 to 25.7 ms. Low was not consistently faster. Adaptive reached Low on two Saturn trials yet still missed the desktop deadline. Investigate frame traces, device power state, shader and fill costs under controlled conditions before claiming a cause. Keep fixed presets available for comparison. Do not use these numbers as a physical-device guarantee.

## Bundle split

Vite gzip sizes in decimal kB. Shell entry JS is 74.51 versus Phase 02's 74.40, a 0.11 kB increase. Initial CSS is 3.15 and HTML 0.33. The deferred shared chunk named OrbitControls includes Three.js and Fiber, 949.78 kB minified and 249.29 kB gzip. Vite's large chunk warning remains. Engine-specific JS adds 6.44 and CSS 1.55 only on /engine. The separate experiment entry adds 4.03 JS and 2.04 CSS on the study routes. No warning limits were changed.

The measured shell transferred 131,577 B (128.5 KiB), up 121 B from 131,456 B. Both 100 KiB initial JS and 150 KiB total budgets passed. No external runtime requests or eager engine assets were detected. Shell load-event end across the five Phase 02 widths was 88–108 ms in the regression suite. These are unthrottled local observations.

## Lifecycle checks

Five Earth → Mars → Saturn → Earth cycles on one canvas returned to 3 textures, 4 geometries and 4 programs on every Earth visit. Mars and Saturn each released Earth textures, leaving one active texture. Exactly five map requests occurred in total. Separate tests confirmed same-canvas context restoration, retry after a failed night map, WebGL-unavailable recovery, resizing and touch interactions. Stable renderer counters cannot rule out CPU or driver leaks.
