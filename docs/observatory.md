# AETHER · Observatory

Phase 11 · Owner-accepted · December 27, 2026 · feat/aether-phase-11 · ₱0

The owner accepted Phase 11 on December 27, 2026. All 16/16 original checks passed, plus a separate check confirming that browser-local saved observations persist across reloads. Phase 11 closed via PR #12 at 03f4a125a8ce87e171aff569e9560c2466cc69eb. Main CI 52088706791 passed.

Observatory includes 16 celestial objects, 24 logarithmic scale reference lengths, 8 cosmic timeline milestones and 17 glossary terms.

## Preview

With Node 24 and the existing packages, run the following from Git Bash.

```bash
cd /c/AETHER
npm run build
npm run preview -- --host 127.0.0.1
```

Open [Observatory](http://127.0.0.1:4173/observatory) or use the address Vite prints. The header and the homepage's Choose your path section also open it. Stop the preview with Ctrl+C before running Playwright.

## Owner walkthrough

1. Inspect the [desktop encyclopedia](observatory/desktop.png) and [phone layout](observatory/mobile.png). The desktop list scrolls. On phones, use the object selector. Each profile includes an illustration, a scientific summary, data and a source.
2. Search for M 31, Messier 42, Seven Sisters and Red Spot. Filter by Galaxies, Nebulae, Black holes, Star clusters or Planets. Combine a planet filter and Orion to get no results, then clear the filters.
3. Visit a planet and a deep-space object from their profiles. Check the links to Explore, Discover, Create, Simulate and Capture below the tools.
4. Add an optional note and save a profile. Reload, choose Saved, reopen the [observation](observatory/observation.png), edit and update it. Remove it and reload again. Saved observations use this browser and origin only. They are separate from the photography gallery.
5. In [Compare](observatory/compare.png), compare Earth and Jupiter, then Orion and Andromeda. Switch between km, astronomical units and light-years. Try one planet and one galaxy. Each row keeps a common unit. Mixed pairs have different distance origins, so there is no distance ratio.
6. Open [Scale](observatory/scale.png). Drag the marker, use arrows or jump directly to a reference. Shift + right arrow multiplies the selected length by ten. Choose Earth · from Sun and AU to see 1 AU. Expand the reference table to access all 24 lengths, including overlapping points.
7. In the [timeline](observatory/timeline.png), choose First stars, then Later. Check the endpoints, the [phone layout](observatory/mobile-timeline.png) and the complete text chronology. Spacing indicates sequence only.
8. In the [glossary](observatory/glossary.png), search for light-year, CMB, gravity and redshift. Search also matches definitions. Open a source to check a term.
9. Use Tab, Enter, Space, Home, End and the left and right arrow keys on the tabs. Try reduced motion and higher contrast. The charts have no automatic motion. Try browsing with site storage disabled.

## Reading the science

The encyclopedia reuses eight planetary profiles and eight Discover objects. Planetary equatorial diameters, average distances from the Sun and orbital periods are rounded scientific measurements. Deep-space distances from Earth are approximate estimates. The illustrations, orbit positions in the 3D experience and display sizes are never used for calculations.

The comparison bars are linear. For two planets their widths represent equatorial diameters. For two deep-space objects the widths represent distances from Earth. The larger quantity fills the row and the text compares it to the smaller one. A dash marks properties that are absent or do not apply. Very different values can make a short bar smaller than one display pixel. Read the table for the values.

The logarithmic axis maps a positive length in kilometers to a fraction of the plot using `(log10(km) − 3) / 18`. This puts 10³ km at the left and 10²¹ km at the right. Equal steps represent equal multiplication factors. The closest reference minimizes the difference between logarithms, so it is closest by factor. The axis stays in kilometers when the readout changes units. One AU is 149,597,870.7 km. One light-year is the distance light travels in vacuum in a Julian year of 365.25 days, or 9,460,730,472,580.8 km. Converting an estimate does not increase its precision.

The timeline uses eight selected milestones with approximate ages after the Big Bang. The first stars have no exact start date. The early star clusters entry gives an observational example from Webb, not a claim that it dates the first cluster. Solar system formation at about 9.2 billion years follows from the rounded cosmic age of 13.8 billion years minus about 4.6 billion years. The decorative orbital motif is illustrative.

## Sources and attribution

- [NASA/JPL scale reference](https://www.jpl.nasa.gov/_edu/pdfs/scaless_reference.pdf), [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) and [JPL astrodynamic parameters](https://ssd.jpl.nasa.gov/astro_par.html) support dimensions, periods and unit conversions.
- The profile links lead to individual NASA planet, Hubble Messier and Caldwell pages, [JPL's Sagittarius A* distance](https://www.jpl.nasa.gov/edu/resources/gallery/black-holes-by-the-numbers/) and [NASA's M87 observations](https://science.nasa.gov/svs/m87-telescopes-unite-in-unprecedented-observations-of-famous-black-hole/).
- The chronology draws on [Hubble and the Big Bang](https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-big-bang/), [Webb's early universe overview](https://science.nasa.gov/mission/webb/early-universe/) and [NASA Solar System Facts](https://science.nasa.gov/solar-system/solar-system-facts/). Definitions point to the [Hubble glossary](https://science.nasa.gov/mission/hubble/multimedia/hubble-glossary/) and topic-specific references.
- All illustrations on this route use AETHER's local procedural Discover posters, CSS planet discs or original SVG. Scientific sources are reader links. No remote runtime requests are needed.

## Limits

The local catalog and 17 terms are curated and do not update automatically. Estimates can differ between publications. Saved observations hold one note of up to 300 characters per object. Use Save or Update before changing objects. Clearing browser data, switching origins or private browsing can remove or hide notes. No cloud sync or user account. Malformed records disable saving to avoid overwriting them. External science links require internet access. Chrome touch emulation and automated checks cannot establish physical phone or screen-reader compatibility.

## Validation · December 27, 2026

ESLint, strict TypeScript, 43/43 unit tests and the production build passed. Targeted Observatory tests passed 4/4. One full Windows Chrome regression with one worker took 2.9 minutes. 53 passed, 8 optional tests skipped and 0 failed, including passes for first Tab focus and gallery persistence. Axe found no violations in the eight sampled views. Checks included reduced motion, keyboard, touch emulation, 320 px layouts and blocked storage.

At 390 × 844 and 1440 × 900, Chrome measured 75,980 B of initial homepage JavaScript (74.20 / 100 KiB) and 147,893 B total homepage transfer (144.43 / 150 KiB). A direct Observatory load transferred 565,249 B at both sizes with local images, no canvas and no 3D renderer. Vite still warns about the deferred 929.79 kB rendering chunk.

No new dependencies or external runtime services.
