# Architecture and decisions

## Foundation boundary

Vite transforms index.html and src/main.tsx into static files. The entry point finds the root element and mounts App, the component that describes the status screen. React StrictMode helps expose unsafe side effects during development. TypeScript checks contracts separately because bundling alone does not verify types. The app needs no server logic, router, storage, GPU or remote assets.

## Planned boundaries

Introduce these modules only when their first approved use arrives. This keeps the initial download small and avoids guessing interfaces.

- The app shell will own accessible DOM navigation and a text fallback. Load experience modules on demand. Features may import shared rendering, domain and storage modules. Shared modules must never import features.
- Explore and Discover will read typed, attributed catalogues. Separate physical units from compressed scene distances and label illustrative scales.
- A shared React Three Fiber canvas will manage Three.js objects. Use Drei helpers selectively and isolate GLSL in material modules. Dispose resources on exit. GSAP may animate camera transitions with cleanup and reduced-motion alternatives. Give each property one animation owner.
- Zustand will hold low-frequency selections and settings. Keep frame updates in the render loop to avoid rerendering the interface every frame.
- Simulate will use pure TypeScript math. Web Workers move heavy calculations off the interface thread. Send versioned parameters and job IDs, discard stale replies and terminate unused workers. Start with fixed time steps and seeded generation for reproducible tests.
- Capture will export on demand. Observatory will access versioned IndexedDB records through a storage adapter. Handle quota failures visibly, support deletion and keep user content local. Browser data can be cleared, so provide export before promising persistence.

No backend, tracking or cloud synchronization is planned. Revisit these decisions only with explicit scope and budget review.

## Phase 01 · Isolated experiments

src/main.tsx matches the three explicit paths using experiments/study.ts. React.lazy defers Laboratory.tsx, its CSS, Three.js and React Three Fiber until a study opens. The root still renders App without creating a GPU context. Browser history switches concepts in place. No router or global store is needed.

Laboratory owns the accessible buttons, selected planet, fallback and motion preference. Scene.tsx owns one Canvas, seeded points, a single lit target, orbit controls and GLSL materials. OrbitControls from Three.js handles gestures. The React ref forwards explicit keyboard and button commands to the camera. Frame callbacks update the planet directly and send a summary to React roughly once per second. Resource counters describe the prior completed render. Texture objects come from useLoader. On target changes the previous GPU maps are disposed and Three can upload cached images again. Canvas unmount frees scene geometry. The experiment is not the Phase 03 engine.

Browser support is checked before the scene renders. Context loss, failed asset loads or rendering errors switch to text mode. Reload restores the trial after resolving the problem.

## Phase 02 · Shared shell

main.tsx gives the exact experiment paths priority, then passes the current pathname to App. Native anchors and browser history are the shared navigation state. A link opens a fresh document, which resets demo controls. App owns menu and dialog state and two preference booleans. The usePreference hook reads and writes aether.reducedMotion and aether.highContrast with a memory fallback. No runtime store or router dependency is needed for this scope. Zustand remains a possible future choice for cross-feature subscriptions.

src/ui/components.tsx holds reusable DOM controls. Showcase composes them and owns sample data. Eclipse is static inline SVG. The CSS tokens are scoped under .shell so experiments stay visually independent. Loading the shell never constructs a renderer. See [design system](design-system.md) for contracts, layout and measurements.

## Phase 03 · Universe engine

The /engine lazy entry loads src/engine/Playground.tsx and its independent Universe component. The permanent registry and typed options separate scene data from camera, monitoring, map ownership and shader code. The library and original studies remain independent of the engine. The build shares a deferred Three.js chunk between both lazy entry points. No new runtime, router, global state or postprocessing dependency was introduced. See [engine architecture and shader notes](engine.md) and [measurements](engine/benchmark.md).

## Phase 04 · Cinematic homepage

App routes / to Home and keeps the component library at /design-system. The HTML story and static Saturn poster work without WebGL. A first scroll with motion enabled imports Orbit. Its single demand-driven React Three Fiber canvas uses the existing Planet, Saturn maps, geometry and shaders. Flight changes camera distance with scroll and offsets the view slightly for a mouse. Calling invalidate requests a fresh frame when the view changes. The DPR cap is 1.25. The playground retains its separate Adaptive controller.

The poster stays until the live surface is ready and returns on failure or context loss. The chapter boundary clips the sticky scene before Andromeda. A proximity observer loads the galaxy illustration. Normal links handle section focus, history and gateway navigation. No new dependencies or services.

## Phase 05 · Solar system

App lazy-loads Explore at /explore. Explore owns accessible controls and keeps the static diagram independent of Three.js. Scene owns one demand-driven canvas, the engine star field, OrbitControls, camera flight and projected labels. A flight interpolates both the view and the moving target. Once focused, the camera follows the same position change as the planet. Paused views redraw on input, resource updates or a flight.

system.ts separates sourced quantities from drawing radii and calculates each position from elapsed model days. Bodies.tsx uses local surfaces or procedural color shaders. The optional surfaceOnly argument on the shared map loader stops after the first map. Its default preserves the engine and homepage behavior. WebGL failure, context loss or a failed lazy scene returns to the diagram and DOM controls.

## Phase 06 · Globe camera

Explore resolves the slug and loads Detail separately. A single demand-driven canvas uses the shared Stars, World, Rings, OrbitControls and map loader. The profile and feature buttons live outside that canvas. If rendering fails, Boundary keeps the page usable.

Lens converts each latitude and longitude into a direction from the center. It eases the camera angles along the shorter longitude arc and changes distance at the same time. This keeps the camera outside the planet. Projecting each direction onto the screen keeps the numbers attached. A dot product checks whether the point faces the camera before showing a marker.

## Phase 07 · Deep space

App loads Discover separately. The catalog needs no WebGL. The destination loads the local poster and text while the scene module opens a single canvas. The shared Boundary restores the poster on render failure. The camera uses OrbitControls and interpolates angles and distance for travel. Reduced motion skips interpolation. Input wakes the canvas when paused.

Field creates typed arrays once per galaxy or cluster. The GPU reuses the same positions, colors and point sizes as the group rotates. The nebula shader blends nine cloud slices along the viewing direction. The black hole shader varies disk brightness with time and uses an optional screen-space warp for the arcs. Neither shader calculates gravity. The background uses the engine Stars component.

## Phase 08 · Planet workshop

App loads the editor only on /create. A second lazy import opens one demand-driven canvas with the engine star field, OrbitControls and the existing error boundary. When idle, input requests the next frame. An integer seed selects a repeatable offset in a three-dimensional noise field. Sampling the sphere in object coordinates keeps features attached as the planet turns. The slider values are uniforms, small shader inputs that change without rebuilding meshes, textures or programs. Gas giants use latitude bands.

Small versioned JSON snapshots fit localStorage without storing pixels. Only explicit library operations write the list. Malformed records block overwrites. The editor and file export remain usable if storage is denied. No new packages, workers or services.

## Phase 09 · Gravity laboratory

App lazy-loads Gravity for /simulate. The independent model.ts uses double-precision numbers for the solver. At 16 bodies a force pass has at most 120 pairs, so it runs locally without a worker. Scene drives fixed steps from elapsed time, updates meshes and uses the engine Stars, OrbitControls and one demand-driven Fiber canvas capped at DPR 1.35. The solar error boundary switches to a manual projection. No persistence. See [equations and limits](gravity.md).

## Phase 10 · Cosmic photography

The lazy Capture route receives scene snapshots through history state. It composes existing scene components in one demand-driven canvas. The camera renders a graded frame, encodes an on-demand PNG with credit metadata and restores the preview. IndexedDB stores local images separately from the planet library. [Rendering, transfer and storage limits](photography.md).

## Phase 11 · Observatory

The lazy /observatory route adapts the existing solar system, planet profile and Discover catalogs into 16 entries. The local model converts units, matches search text and separates the Earth and Sun distance origins. Shared keyboard tabs retain panel state. CSS and SVG diagrams use the same values as their text alternatives. No graphics engine or network data service is required. The aether.observations.v1 localStorage record maps catalog IDs to notes. Reads validate keys and lengths. Writes reread the list and change only the selected record. Other AETHER storage keys are untouched.

## Phase 12 · Immersive polish

The existing shell keeps native document links and lazy scene imports. The Photograph handoff and history traversal focus main when the pathname changes. First load and same-page fragments retain their own focus behavior. Home resolves its three story fragments after mount if the browser missed the target. Saved preferences and operating system settings control CSS timing and scene motion. Each camera keeps its existing demand-driven renderer. Planetary detail and Discover share src/engine/flight.ts for short orbital turns and distance-sensitive timing. The solar overview interpolates the moving target separately. No data format, storage migration or additional render pass.
