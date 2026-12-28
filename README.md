# AETHER

**v1.0.0 release candidate** · [Hosted candidate](https://aether-three-flame.vercel.app/) · [Verification and rollback](docs/hosted.md). On December 28, 2026 the owner accepted the hosted candidate (16/16 checks), authorized final production indexing and accepted the documented limitations and narrow transfer margins. Git publication, final production deployment and official v1.0.0 release remain pending.

[Release report and owner checklist](docs/release.md) · [Hosting, rollback and verification](docs/deployment.md) · [Changelog](CHANGELOG.md) · [Draft release notes](docs/release-notes.md) · [Portfolio screenshots](docs/portfolio.md)

![AETHER homepage with Saturn and its rings](public/social.jpg)

Saturn artwork adapts [Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep [credits](public/CREDITS.txt) with distributions. Saves belong to the current browser and origin. Export important work before clearing site data or switching hosts.


An interactive universe for curious visitors, learners and creators. The [cinematic homepage](docs/home.md) opens at /. [Explore](docs/solar.md) opens the interactive solar system at /explore. Choose Visit on any planet to open its [planetary view](docs/planets.md). [Discover](docs/discover.md) opens eight deep-space destinations at /discover. [Create](docs/workshop.md) opens the planet workshop at /create. [Simulate](docs/gravity.md) opens the gravity laboratory at /simulate. [Capture](docs/photography.md) opens the photography studio at /capture. [Observatory](docs/observatory.md) opens the local astronomy reference and saved observations at /observatory.

## Local development

Use Node 24 and npm from the repository root. Run `npm ci`, then `npm run dev` and open the local URL Vite prints. Stop with Ctrl+C. No account, keys, API or paid service is required.

Run `npm run check` for lint, types, unit tests and a production build in dist/. Use `npm run preview` to inspect that build. Stop preview before [browser testing](docs/testing.md).

## Project records

- [Architecture](docs/architecture.md) and [performance budgets](docs/performance.md)
- [Asset policy](docs/assets.md) and [agent instructions](AGENTS.md)
- [Acceptance](docs/acceptance.md) and [progress](PROGRESS.md)

PolPol slug is `aether`. The source repository owns implementation and progress. The central workspace holds the brief and local continuity records.

## Phase 01 · Visual experiments

Use the comparison link at / or visit /experiments/a, /experiments/b or /experiments/c directly. See [routes, controls, screenshots and trade-offs](docs/experiments.md), [measurements](docs/performance.md) and [owner acceptance](docs/acceptance.md). The homepage defers 3D until scrolling. The owner approved D — Hybrid for the Phase 02 shell. A, B and C remain the three working studies.

## Phase 02 · Design system and application shell

Open /design-system to try the interactive library. Explore opens the solar system. Discover, Create, Simulate and Capture are also available. The archive opens the three original studies. See [design tokens, components, screenshots and measurements](docs/design-system.md) and [owner checks](docs/acceptance.md).

## Phase 03 · Universe rendering engine

Use the Engine playground link in the shell footer or /engine directly. See [controls, screenshots and renderer internals](docs/engine.md), [measured performance](docs/engine/benchmark.md), [verification](docs/testing.md) and [owner review](docs/acceptance.md). The 3D dependencies remain deferred. The owner accepted Phase 03 on December 25, 2026. Phase 03 closed via PR #3 at 9f335b0. Main CI 51723634686 passed per owner. [Provisional performance acceptance](docs/performance.md) uses historical 03.1 data. Physical smartphone testing remains pending.

## Phase 12 · Immersive polish

See the [Phase 12 preview and interaction review](docs/polish.md) for motion settings, cross-experience navigation and matched desktop and mobile captures.
