# Performance budgets

Phase 00 gate for a clean production build is at most 100 KiB gzip across initial JavaScript, 150 KiB gzip for the full page, zero remote runtime requests and zero rendering contexts. Measure dist HTML, CSS and JS with gzip, excluding source maps. Inspect a cold preview in browser Network tools. Investigate any excess before acceptance.

Future targets after loading a scene

| Metric | Desktop 1920 × 1080 | Mobile 390 × 844 |
| --- | --- | --- |
| 95th percentile frame time | ≤ 16.7 ms | ≤ 33.3 ms |
| Initial scene transfer | ≤ 8 MiB | ≤ 4 MiB |
| Estimated live texture memory | ≤ 256 MiB | ≤ 96 MiB |
| Pixel ratio cap | 2 | 1.5 |

Record hardware, browser and resolution. Measure transfer cold, then profile a 30-second orbit after five seconds of warmup, three times on each agreed device. Report the worst run. Check renderer resource counts after five enter/exit cycles for sustained growth. Reduce resolution, effects and texture sizes before raising limits. These future targets await device validation.
