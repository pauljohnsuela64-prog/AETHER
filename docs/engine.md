# AETHER · Universe rendering engine

Phase 03 provides a single-body engine and diagnostic playground. The [homepage](home.md) shares the planet renderer. Playground controls and adaptive resolution stay independent. The engine has its own scene definitions and leaves the three visual studies intact.

## Open the playground

From C:\AETHER with Node 24 run `npm ci`, `npm run build` and `npm run preview`. Open /engine on the printed origin or choose Engine playground in the shell footer. Use /engine?body=Saturn&quality=High to set an initial view. Body and quality values are case sensitive. Unknown values use Earth and Adaptive. The brand returns to /design-system. Reload resets the playground controls.

| Intent | Pointer or touch | Keyboard |
| --- | --- | --- |
| Choose Earth, Mars or Saturn | Planet selector | 1, 2 or 3 |
| Orbit | Drag on the scene | Arrow keys |
| Zoom | Wheel, pinch or − / + buttons | − and + |
| Reframe | Focus reticle | F |
| Freeze or resume rotation | Pause / Play | Tab to button, Enter or Space |
| Change lighting | Sun angle or intensity slider | Tab to a slider, arrows, Home or End |
| Choose rendering quality | Quality list | Tab to list and use arrows |

The slider and native select retain their own keyboard controls. Focus returns the camera to the default direction without resetting rotation or lighting. The sun angle slider sweeps one turn. Its midpoint lights the front, and either endpoint reveals the night side. The sun stays above the horizon of the scene's reference plane. Intensity adjusts direct light, leaving a small ambient floor and city emission. Pausing stops the frame loop. Input, resize, texture updates and context recovery request fresh draws. The HUD shows zero FPS and P95 while paused and keeps the resource counts. Play starts a fresh timing window.

The operating system motion preference and the shell's local aether.reducedMotion flag start the engine paused. Manual Play opts back into motion. A system change to reduce stops motion. Higher contrast reads aether.highContrast on entry. The showcase keeps its own preference controls. The playground reuses the brand, Cormorant Garamond headings, Manrope controls, IBM Plex Mono telemetry, palette tokens, buttons, icon controls, tooltips and sliders. Narrow viewports move controls and diagnostics below the touch surface. Scroll outside the canvas to reach them.

## Visual evidence

| Body | Desktop | Phone viewport |
| --- | --- | --- |
| Earth | [1920 × 1080](engine/Earth1920.jpg) | [390 × 844](engine/Earth390.jpg) |
| Mars | [1920 × 1080](engine/Mars1920.jpg) | [390 × 844](engine/Mars390.jpg) |
| Saturn | [1920 × 1080](engine/Saturn1920.jpg) | [390 × 844](engine/Saturn390.jpg) |

[Earth with the sun behind it](engine/night.jpg). The six matched images use High and paused motion. Full-page images include controls below the fold. The short counters in screenshots include startup and are separate from the [benchmark](engine/benchmark.md).

Maps adapted from [Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Local 2K equirectangular JPEGs are unchanged. Rendered images incorporate original shading, city emission, cloud blending and procedural geometry. Keep this credit with screenshots. See [asset inventory](assets.md).

## Boundaries and lifecycle

| Source under src/engine | Responsibility |
| --- | --- |
| catalog.ts | Registry of the three bodies, local map dependencies, axial presentation, color and spin. Defines quality levels, adaptation thresholds and timing statistics without importing Three.js. |
| Playground.tsx | Accessible DOM controls, diagnostics presentation, preference reads, shortcut handling, retry and fallback. |
| Universe.tsx | Owns the shared React Three Fiber canvas, scene composition, frame submission, WebGL lifecycle listeners, quality and timing. |
| Camera.tsx | OrbitControls and spherical positioning. Uses one imperative command ref for buttons and keyboard shortcuts. |
| assets.ts | Bounded per-document image cache and per-mounted-body GPU texture ownership. |
| Planet.tsx and shaders.ts | Single reusable globe with body-specific material inputs, optional weather, atmosphere and rings. |
| Stars.tsx | Deterministic position and color buffers sized to the requested star count. |
| playground.css | Playground layout and controls scoped under .engine. |

The shell dynamically imports Playground only for /engine. The production bundler shares a deferred Three.js, Fiber and OrbitControls chunk with Laboratory. No engine imports from experimental scene code. One Canvas survives normal body changes. A body key replaces only the planet and sampling window. One positive-priority frame callback submits the scene after the camera and globe updates. Live metrics reach React about once a second. Frame sample arrays reset each interval. Profiling marks are opt-in through ?profile and are intended for bounded benchmark sessions.

### Asset and context ownership

The first visual is a lightweight sphere. After the surface decodes, Earth requests clouds and night lights together, binding them in that order. The shader skips the light texture where daytime illumination leaves zero night contribution. Mars and Saturn require one JPEG each. A URL maps to one decode promise for the life of this document. Rejected entries are evicted for retry. No preload of other planets occurs. The cache is bounded by five known images. Switching creates new GPU textures from decoded images. Cleanup disposes each owned texture and guards late completions. Filtering stays at 4× across quality changes. Only the red channel is stored on the GPU for clouds. Fiber manages the declarative geometries and materials. Controls, listeners and pending flights are cleaned up on teardown. The browser may retain CPU image data until the document closes.

On context loss the monitor prevents default handling, suspends submission and presents a recovery message. Three.js rebuilds WebGL state after restoration. The monitor resets timing and resumes. Retry creates a fresh canvas. Missing WebGL 2, rendering exceptions or map decode failure leave readable planet details and retry controls. No remote fallback is fetched.

## How the image is made

- **Sun and materials.** Unit surface normals and the directional sun vector give a signed cosine. A smooth transition around zero softens the day-night boundary. Color maps decode to linear light. The shader converts output back to display space. Earth estimates ocean glints from blue dominance, Mars uses a warmer diffuse response, and Saturn uses a softer cream tint.
- **Atmosphere.** A grazing-angle surface term and an additive back-face shell at 1.043 radii approximate the longer optical path near a limb. Illumination on the tangent direction confines most of the glow to the sunlit side. This is an artistic approximation of scattering without volumetric or spectral integration.
- **Earth.** The local night map emits warm light where the sun is below the visible surface. The cloud mask sits at 1.009 radii and rotates 1.23 times the display rate, producing relative motion. Clouds are a transparent shell without simulated weather or volumetric shadows.
- **Saturn.** Procedural bands and gaps determine opacity. For each lit surface point, a ray toward the sun intersects the equatorial plane. The band profile at that radius attenuates light. For the reverse shadow, the closest approach of a sunward ray from the ring to the origin determines whether the planet occludes the light. Vary Sun angle to see the shadow move. The model uses a thin plane and spherical planet.
- **Stars.** A seeded sequence samples directions uniformly in solid angle with a smaller inclined concentration. Varying radii from 30 to 86 scene units, sparse bright points, warm/cool colors and perspective attenuation provide depth. These are illustrative stars without catalogue coordinates.
- **Camera.** Pointer input cancels the cinematic focus flight. The flight eases the spherical angles and radius over roughly 1.15 seconds with a small outward arc. Immediate focus is used while paused. Resize recomputes framing. Planet switches reframe the camera without simulating travel between bodies.

Planet sizes, axis tilts, spin periods, lighting, atmospheric depths, star distances and ring profiles serve visual comparison. They are unsuitable for scientific inference.

## Quality and diagnostics

| Tier | Sphere segments | Stars | Maximum DPR | Requested anisotropy |
| --- | ---: | ---: | ---: | ---: |
| Low | 48 × 24 | 1,800 | 0.8 | 4 |
| Medium | 80 × 40 | 4,200 | 1.15 | 4 |
| High | 128 × 64 | 8,200 | 2 desktop, 1.5 narrow | 4 |

The actual pixel ratio cannot exceed the device ratio. Adaptive keeps High meshes and stars and starts at up to 1×. Each visible one-second window compares P95 with 16.7 ms at widths ≥760 px or 33.3 ms below. Two consecutive over-budget windows reduce DPR by 0.1 (0.2 above 150% of budget). Recovery requires eight consecutive windows below 70% and adds 0.1. Neutral samples reset the streak. After any change Adaptive ignores four windows. A further drop requires two fresh misses. The [faster pilot](stability/report.md) was reverted. See the separate [hardware acceptance policy](performance.md). The minimum is 0.6 subject to the device cap and maximum is the High limit. The HUD shows actual Adaptive DPR. See [controlled comparison](optimization/report.md). Fixed tiers retain the same map resolution, cloud and ring features.

The HUD reports average FPS, 95th percentile frame interval in milliseconds, draw calls, triangles, textures, geometries, shader programs and active tier. Point sprites are counted separately from triangles by WebGL. Counts describe the current renderer, not total system resources. Frame intervals include browser scheduling. They do not directly measure GPU execution time, utilization, temperature or VRAM.

See [test reproduction](testing.md), [measurements](engine/benchmark.md) and [owner checklist](acceptance.md).

### Paused screenshot checks

The [Phase 12 equality investigation](testing.md#phase-12--engine-screenshot-equality) identified a one-level color difference across repeated hardware draws with identical inputs. Only the byte-exact lighting and camera test requests SwiftShader. The playground and other tests continue to use their normal browser renderer. This fixture is unsuitable for hardware performance measurements.
