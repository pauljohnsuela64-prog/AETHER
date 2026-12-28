# AETHER v1.0.0 · Release notes

[Open AETHER](https://aether-three-flame.vercel.app/) · December 28, 2026 · [Source at a6e98e5](https://github.com/pauljohnsuela64-prog/AETHER/commit/a6e98e56516400b9a77e16c427c1c37f9fe2f8f0)

Explore eight planets and eight deep-space destinations, design a world, run a gravity experiment and take a cosmic photograph. The Observatory connects scenes to comparisons, scientific profiles, a logarithmic scale and a timeline.

## A first journey

1. Start at [Home](https://aether-three-flame.vercel.app/) and choose Explore. Visit Saturn, follow a feature and open Capture.
2. Switch to Discover and visit Orion. Try a portrait crop and save a PNG.
3. Build a planet in Create, then compare a stable orbit and a collision in Simulate.
4. Save an object in Observatory and revisit it after reloading.

No account is needed. Worlds, photographs and observations stay in the current browser and site address. Save edits before changing experiences. Export important work before clearing site data or switching browsers. Storage permissions and quotas can prevent saves. Keep the [artwork credits](https://aether-three-flame.vercel.app/CREDITS.txt) with derivative images.

## What we verified

All seven experiences and 23 public routes passed direct navigation and refresh in production. The hosted checks covered keyboard navigation, saved data, a 1080 × 1920 PNG, WebGL and the static fallback. Nine automated accessibility scans reported zero violations.

| Cold transfer | Initial JavaScript | Homepage |
| --- | ---: | ---: |
| Brotli | 75.36 KiB | 147.38 KiB |
| Gzip | 74.27 KiB | 145.80 KiB calculated |
| Mandatory limit | 100 KiB | 150 KiB |

Both profiles passed. The gzip total combines measured responses with browser overhead. The smallest homepage margin was 2,682 bytes. The preferred 135 KiB target remains unmet.

## Compatibility and accepted limitations

- **Browsers and devices.** Chrome completed regression testing. Firefox and WebKit received limited smoke tests. Full export and persistence coverage on those engines, actual Safari, physical smartphones and broader GPU qualification remain open. Mobile checks used touch emulation. An intermittent early mobile export failure remains unexplained.
- **Accessibility.** WebKit skipped links on the first Tab. Manual screen-reader speech, actual 200% and 400% browser zoom and unobstructed focus in every state remain unverified. Automated samples do not establish full WCAG conformance.
- **Graphics.** GPU support affects image detail and export resolution. Static views remain available when 3D fails. Hardware pixel differences and driver rounding remain unresolved. Only the byte-exact screenshot test uses an isolated software renderer. Short resource checks cannot exclude long-term leaks.
- **Performance.** Earlier lab tests showed slower homepage paint and some longer interactions after optimization. Both tested laptop GPUs met their thresholds, although average frame rates during motion fell. The 33.3 ms phone target remains unverified. The deferred renderer still triggers a bundle-size warning. Field Core Web Vitals remain unknown. CDN compression worked in both formats despite missing Vary on sampled JavaScript. Search crawling is enabled. Search inclusion and external social-card rendering are unverified.
- **Science.** Illustrations, scale, feature locations and orbits are approximate. The gravity model limits the number of bodies to 16. Fast objects can pass through each other, and mergers change mechanical energy. Scientific spot checks cover only a sample of the catalog.

See the [QA evidence](https://github.com/pauljohnsuela64-prog/AETHER/blob/v1.0.0/docs/qa.md), [performance trade-offs](https://github.com/pauljohnsuela64-prog/AETHER/blob/v1.0.0/docs/phase13.md) and [asset register](https://github.com/pauljohnsuela64-prog/AETHER/blob/v1.0.0/docs/assets.md) for details.
