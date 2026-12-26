# Phase 05 · Interactive solar system

The owner accepted Phase 05 on December 25, 2026 (11/11 checks). Phase 05 closed via PR #5 at 0920b3a. Main CI 51806386869 passed per owner. Phase 06 adds [individual planet views](planets.md). From C:\AETHER run npm run build and npm run preview. Open / and choose Explore in the header or under Choose your path. The direct route is /explore.

[Desktop overview](solar/desktop.png) · [Mobile viewport](solar/mobile.png) · [Saturn focus](solar/saturn.png)

## Owner walkthrough

1. Start with Earth selected. Click a planet in the scene or choose its button below. The readout gives rounded physical quantities. Selection returns to overview. Labels yield to the selected planet when space is tight.
2. Press Focus to fly to the selected planet and follow its orbit. Drag with a mouse or one finger to orbit. Use the wheel, pinch or zoom buttons to change distance. Overview restores the wide camera. Reset selects Earth, restores initial positions and speed and respects the motion preference.
3. Pause or play, choose 0.25×, 1×, 4× or 16×, toggle orbits and labels, then compare Low, Medium and High. These adjust mesh resolution, star count and pixel ratio. Zoom and focus work while paused.
4. Tab to the camera. Use arrows to orbit, +/− for distance, 1–8 for Mercury through Neptune, F for focus, Space for playback and R for reset. The ordinary controls also work with Tab. System or saved reduced motion starts paused and cuts directly to new views. Explicit playback remains available.
5. With WebGL unavailable the static diagram and all eight selectors, readings and credits remain accessible. Reload after restoring WebGL.

## Interpretation and sources

One second at 1× advances the illustrated orbit clock by about one Earth day. Long frames are capped. Circular coplanar paths use approximate period ratios with invented starting angles. The Sun, planets, orbit spacing, tilt, lighting and spin are illustrative. Sizes and distances are compressed independently. This is not an ephemeris, a gravity simulation or a surface viewer.

[NASA/JPL scale reference](https://www.jpl.nasa.gov/_edu/pdfs/scaless_reference.pdf) supplies the rounded equatorial diameters and mean distances in AU. One astronomical unit approximates the mean Earth–Sun distance. The [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) supplies periods in Earth days. Map credit for this page and screenshots goes to Solar System Scope / INOVE under CC BY 4.0. See [adaptations](assets.md).

Chrome viewport and touch emulation do not qualify physical phones. Hardware performance qualification remains Phase 13 work. See [testing](testing.md), [budgets](performance.md) and [acceptance](acceptance.md).
