# Phase 07 · Deep space

The owner accepted Phase 07 on December 26, 2026 (14/14 checks). Phase 07 closed via PR #7 at 8684fb5. Main CI 51935109574 passed per owner. Branch feat/aether-phase-07. Total cost ₱0.

## Preview

Use Node 24 in C:\AETHER. Run `npm run build`, then `npm run preview`. Open the printed local address. Select Discover from the header or Choose your path on the homepage. Stop the preview with Ctrl+C.

[Catalog](discover/catalog.png) · [Andromeda](discover/andromeda.png) · [Eagle](discover/eagle.png) · [Sagittarius A*](discover/sagittarius-a.png) · [Omega Centauri](discover/omega-centauri.png) · [Mobile catalog](discover/mobile-catalog.png) · [Mobile Orion](discover/mobile-orion.png)

1. Filter the catalog by category. Each filter yields two destinations. All restores eight. Tab through the controls and press Enter to follow a link.
2. Open Andromeda and drag to see its disk from another angle. Compare the companion in Whirlpool with the single disk. In Orion and Eagle, look at how the overlapping layers change as you orbit.
3. Open Sagittarius A* and M87*. Toggle Lensing to compare the accretion disk with its bent image. Pause and resume the moving bands. Compare the open Pleiades with the concentrated core of Omega Centauri.
4. Drag with one finger or a mouse. Pinch, scroll or use the zoom buttons. Focus moves closer. Reset restores framing. Tab to the camera to use arrows, +/−, F for focus, R for reset and Space to play or pause. Toggle Background stars independently.
5. Follow the next destination link or return to Discover. Each direct URL opens a fresh view. Hosting must serve index.html on direct routes. The catalog starts on All when reopened.
6. Try reduced motion in Display preferences or the operating system. Playback starts paused and camera journeys finish instantly. Explicit playback remains available. Without WebGL or after context loss, the same local illustration, science profile and links remain accessible. Reload to retry 3D.

## Science and illustration

Distances are rounded light-years from Earth using the linked NASA profiles. Estimates can vary by source. NASA links open only on request.

| Destination | Direct route | Light-years | Source |
| --- | --- | ---: | --- |
| Andromeda | /discover/andromeda | 2.5 million | [NASA Andromeda](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/) |
| Whirlpool | /discover/whirlpool | 31 million | [NASA Whirlpool](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-51/) |
| Orion | /discover/orion | 1,500 | [NASA Orion](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-42/) |
| Eagle | /discover/eagle | 7,000 | [NASA Eagle](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-16/) |
| Sagittarius A* | /discover/sagittarius-a | 26,000 | [NASA Sagittarius A*](https://science.nasa.gov/image-article/apod-2013-september-6-the-quiet-sagittarius-a/) |
| M87* | /discover/m87 | 55 million | [NASA M87*](https://science.nasa.gov/svs/m87-telescopes-unite-in-unprecedented-observations-of-famous-black-hole/) |
| Pleiades | /discover/pleiades | 445 | [NASA Pleiades](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-45/) |
| Omega Centauri | /discover/omega-centauri | 17,000 | [NASA Omega Centauri](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/caldwell-80/) |

AETHER generates every view. The star fields are seeded arrangements, nebulae use layers of colored noise, and the black hole views bend an illustrated disk into arcs. The lensing switch affects the disk only. No relativistic equations, gravity simulation or measured photon trajectories are used. Motion, distance on screen, orientation, colors, star counts and brightness are illustrative. No telescope photographs or remote assets are used. The local JPEG previews and screenshots are original AETHER renders. The existing local font licenses still apply.

Chrome viewport and touch emulation do not qualify physical phones. Smaller GPUs may draw the stars or clouds differently. Physical device testing and the deferred renderer bundle warning remain Phase 13 work. Manual screen-reader qualification, historical intermittent browser checks and the GitHub Actions Node.js 20 deprecation warning remain in Phase 14.
