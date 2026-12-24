# Architecture and decisions

## Current boundary

Vite transforms index.html and src/main.tsx into static files. The entry point finds the root element and mounts App, the component that describes the status screen. React StrictMode helps expose unsafe side effects during development. TypeScript checks contracts separately because bundling alone does not verify types. The app needs no server logic, router, storage, GPU or remote assets.

## Planned boundaries

Introduce these modules only when their first approved use arrives. This keeps the initial download small and avoids guessing interfaces.

- The app shell will own accessible DOM navigation and a text fallback. Load experience modules on demand. Features may import shared rendering, domain and storage modules. Shared modules must never import features.
- Explore and Discover will read typed, attributed catalogues. Separate physical units from compressed scene distances and label illustrative scales.
- A shared React Three Fiber canvas will manage Three.js objects. Use Drei helpers selectively and isolate GLSL in material modules. Dispose resources on exit. GSAP may animate camera transitions with cleanup and reduced-motion alternatives. Give each property one animation owner.
- Zustand will hold low-frequency selections and settings. Keep frame updates in the render loop to avoid rerendering the interface every frame.
- Create and Simulate will use pure TypeScript math. Web Workers move heavy calculations off the interface thread. Send versioned parameters and job IDs, discard stale replies and terminate unused workers. Start with fixed time steps and seeded generation for reproducible tests.
- Capture will export on demand. Observatory will access versioned IndexedDB records through a storage adapter. Handle quota failures visibly, support deletion and keep user content local. Browser data can be cleared, so provide export before promising persistence.

No backend, tracking or cloud synchronization is planned. Revisit these decisions only with explicit scope and budget review.
