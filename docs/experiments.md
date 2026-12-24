# Phase 01 visual comparison

The three original studies remain available for repeatable comparison. [D — Hybrid](#owner-decision) is the approved future direction. Start Vite from the repository root with `npm run dev`, or run `npm run build` and `npm run preview` for the measured build. Append these paths to the printed origin.

| Route | What to compare | Trade-off |
| --- | --- | --- |
| /experiments/a · Observatory | Cool side light, mean radius and class, numbered orbital diagram with the selected orbit highlighted | Easier to read values. Panels take room, so phone layouts retain the radius and trim the orbit diagram. |
| /experiments/b · Cinematic | Warm grazing light, dark terminator, stronger atmosphere, close framing, slow camera orbit and serif title | Strong silhouette. Much of the night side is intentionally dark. Pause before comparing details. |
| /experiments/c · Navigator | Target lock brackets, instrument grid, amber lock indicator, square controls and compact display | Clearly framed selection. Greater visual density. Reticle is illustrative and does not measure distance. |

## Matched captures

Production Chrome, Earth, initial focus, reduced motion, 1920 × 1080 and 390 × 844 CSS pixels. The live counter in a still represents a short startup interval. Use the [benchmark](performance.md) for comparisons. Maps adapted with simulated lighting and clouds from [Solar System Scope](https://www.solarsystemscope.com/textures/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

| Observatory | Cinematic | Navigator |
| --- | --- | --- |
| [Desktop](screens/a1920.jpg) | [Desktop](screens/b1920.jpg) | [Desktop](screens/c1920.jpg) |
| [Phone viewport](screens/a390.jpg) | [Phone viewport](screens/b390.jpg) | [Phone viewport](screens/c390.jpg) |

## Controls

- Choose the top buttons with touch, mouse or Tab and Enter. Back and Forward restore the study. Selecting another study keeps the target and motion preference and refocuses the view.
- Choose Earth, Mars or Saturn with the bottom controls or number keys 1, 2 and 3. Only the selected planet is in the scene. Each fresh URL starts on Earth.
- Drag or use the arrow keys to orbit. Pinch, scroll or use + and − to zoom. Press F or Focus to reset the viewpoint. Pause stops automatic rotation and camera drift. Manual controls remain active. Play resumes them.
- The operating system reduced-motion setting starts the study paused. If WebGL 2 is unavailable, the text view still lets you compare the targets. Reload to retry. The brand returns to the foundation.

## Limits

These are isolated rendering studies. No live telemetry, physically scaled orbits, simulated gravity, production navigation, capture tool or hybrid is implemented. Sun order and mean radius are reference facts. Planet sizes in the viewport, star positions, ring bands, tilt, rotation, clouds and atmospheric scattering are artistic approximations. The same rim shader is used even for Saturn. Camera motion can take the viewer behind the planet. Focus returns to the lit viewpoint.

The renderer continues drawing when paused to support immediate manual input. GPU power-saving, low-end phone tuning and physical-device validation are open. Cloud and surface JPEGs are local. Attribution links navigate externally only when activated. A static host would need an index.html fallback for direct study URLs.

## Owner decision

On December 24, 2026, the owner accepted Phase 01 after [all six checks](acceptance.md) passed and approved **D — Hybrid**. Publication and remote CI remain pending.

The percentages express creative priorities. Designers can vary the balance by context without meeting numerical implementation quotas.

| Influence | Creative priority | Where it leads |
| --- | ---: | --- |
| Cinematic | 60% | Primary visual identity, typography, lighting, planetary presentation and transitions |
| Observatory | 30% | Scientific data, exploration interfaces and readability |
| Navigator | 10% | Advanced controls, simulation interfaces and technical navigation |

Future rendering work should explore subtle atmospheric scattering, Earth night-side illumination, greater cloud depth, planetary and ring shadows, more natural star fields and cinematic camera journeys. These ideas remain proposals. No Hybrid route or Phase 02 work has started.

Physical smartphone performance remains unverified. The experimental JavaScript chunk still triggers a Vite size warning at 958.98 kB minified and 252.88 kB gzipped. See the original [measurements](performance.md).

Additional target captures include [Saturn in Cinematic](screens/saturn.jpg) and [Mars in Navigator](screens/mars.jpg). The same Solar System Scope attribution and lighting adaptations apply.
