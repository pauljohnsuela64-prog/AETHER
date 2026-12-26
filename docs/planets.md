# Planetary exploration · Phase 06

The owner accepted Phase 06 on December 26, 2026 (12/12 checks). Phase 06 closed via PR #6 at 5fddeb1. Main CI 51911404220 passed per owner. Branch feat/aether-phase-06. Total expenditure was ₱0.

[Earth desktop](planets/desktop.png) · [Jupiter mobile](planets/mobile.png)

## Owner preview

From C:\AETHER with Node 24 run `npm run build` and `npm run preview`. Open the printed URL and choose Explore. Select a world and choose Visit. Bookmark or reload any of these paths on the preview origin.

| Path | Focus targets | Profile |
| --- | --- | --- |
| /explore/mercury | Caloris Basin and northern plains | [NASA Mercury](https://science.nasa.gov/mercury/facts/) · [Lava plains](https://science.nasa.gov/photojournal/lava-plains-and-ghost-craters/) |
| /explore/venus | Equatorial winds and cloud streaks | [NASA Venus](https://science.nasa.gov/venus/facts/) |
| /explore/earth | Sahara Desert and Indian Ocean | [NASA Earth](https://science.nasa.gov/earth/facts/) · [Sahara](https://science.nasa.gov/earth/earth-observatory/the-red-sea-hills-of-sudan-152073/) |
| /explore/mars | Olympus Mons and Valles Marineris | [NASA Mars](https://science.nasa.gov/mars/facts/) |
| /explore/jupiter | Great Red Spot and equatorial zone | [NASA Jupiter](https://science.nasa.gov/jupiter/facts/) |
| /explore/saturn | North polar hexagon region and equatorial jet | [NASA Saturn](https://science.nasa.gov/saturn/facts/) |
| /explore/uranus | Equatorial and high-latitude winds | [NASA Uranus](https://science.nasa.gov/uranus/facts/) |
| /explore/neptune | Historical Great Dark Spot and methane clouds | [NASA Neptune](https://science.nasa.gov/neptune/facts/) |

1. Tap a numbered marker or activate the corresponding feature row with Enter. The globe turns to face the feature and the note appears below the list. Use the list to reach features on the far side.
2. Drag with one finger or a mouse. Pinch, scroll or use the zoom buttons. Tab to the camera for arrow keys, +/−, Space to toggle rotation and R to reframe. Reset stops rotation. Hide markers to examine the illustration. Reduced motion cuts directly to targets. Rotation requires explicit playback.
3. Read the moon panel and follow its NASA reference. Use the next planet link to cycle through all eight. Solar system returns to the matching selection. The overview clock and camera restart. The server must route deep links to index.html.
4. Try a narrow viewport and Display preferences. Without WebGL the schematic disc, notes, measurements, moon guide and links remain. Reload to retry 3D.

## Interpretation

The three mapped globes use local day maps. The other five use procedural colors, craters or cloud bands. A marker locates a region, even where the map lacks local detail. Venus shows clouds above rocky ground. The four giant planets have no solid surface. Weather positions are illustrative. Neptune's historical storm has disappeared. View-relative lighting, camera speed, spin, north-up orientation and ring geometry are artistic choices. The satellite icons suggest colors and shapes at independent scales. They are not orbital models. No live observations, landing or terrain traversal.

The [overview references](solar.md) explain equatorial diameters, astronomical units and Earth days. Moon references include [Earth](https://science.nasa.gov/moon/facts/), [Mars](https://science.nasa.gov/mars/moons/), [Jupiter](https://science.nasa.gov/jupiter/moons/), [Saturn](https://science.nasa.gov/saturn/moons/), [Uranus](https://science.nasa.gov/uranus/moons/) and [Neptune](https://science.nasa.gov/neptune/moons/). [Map and screenshot licensing](assets.md) · [Tests](testing.md) · [Performance limits](performance.md).
