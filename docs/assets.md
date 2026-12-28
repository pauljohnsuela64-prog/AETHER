# Asset licensing

Phase 00 inventory is empty. The screen uses system fonts and original markup.

Before adding any texture, model, dataset, audio, font, shader snippet or generated asset, record its path, creator, original URL, retrieval date, license and version, proof of terms, edits, required credit and reviewer in this file. Confirm web distribution, modification and inclusion in exported photographs are allowed. Check each item individually, including agency imagery and logos.

Prefer original work, verified public domain or CC0. For attribution licenses include visible credits and required notices in distributions and exports. Block unclear, paid or incompatible terms pending owner review. A free download alone proves no rights. Review package licenses and retain required notices before release. Use local copies only where permitted.

## Phase 01 · Solar System Scope

Reviewer Codex, 2026-12-24. Solar System Scope / INOVE, [texture catalogue and license evidence](https://www.solarsystemscope.com/textures/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Catalogue covers all four 2K downloads below. Keep original JPEGs under public/maps/ using these filenames.

- [2k_earth_daymap.jpg](https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg)
- [2k_earth_clouds.jpg](https://www.solarsystemscope.com/textures/download/2k_earth_clouds.jpg)
- [2k_mars.jpg](https://www.solarsystemscope.com/textures/download/2k_mars.jpg)
- [2k_saturn.jpg](https://www.solarsystemscope.com/textures/download/2k_saturn.jpg)

Distribution and adaptation permitted with credit. Original files unchanged. Rendered views and screenshots adapt these maps with lighting, cloud blending and original shader effects. Preserve creator, source, license link and changes in any export or redistribution. Stars, ring pattern and atmosphere are authored in src/experiments. No external fonts or icons.

Planetary values in src/experiments/study.ts use rounded mean radii in kilometers and orbital order from [NASA Science, Solar System Sizes](https://science.nasa.gov/resource/solar-system-sizes/), consulted 2026-12-24 by Codex. Only individual numerical facts and classifications are used. No NASA graphics, branding or prose copied. docs/screens contains local rendered adaptations credited in experiments.md.

## Phase 02 · Local fonts

Reviewed by Codex on December 24, 2026. Original Latin WOFF2 files from Fontsource under SIL OFL 1.1. Unmodified, with copyright and license notices alongside each file. Redistribute these notices with the fonts. Rendered text may appear in screenshots and exports. No remote font requests at runtime.

- [cormorant-garamond 5.3.1](https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5.3.1/files/cormorant-garamond-latin-500-normal.woff2) in public/fonts/cormorant-garamond/. Copyright 2015 The Cormorant Project Authors (github.com/CatharsisFonts/Cormorant) CormorantGaramond-Italic[wght].ttf: Copyright 2015 The Cormorant Project Authors (github.com/CatharsisFonts/Cormorant). [License](https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5.3.1/LICENSE).
- [manrope 5.3.2](https://cdn.jsdelivr.net/npm/@fontsource/manrope@5.3.2/files/manrope-latin-400-normal.woff2) in public/fonts/manrope/. Copyright 2019 The Manrope Project Authors (https://github.com/googlefonts/manrope). [License](https://cdn.jsdelivr.net/npm/@fontsource/manrope@5.3.2/LICENSE).
- [ibm-plex-mono 5.3.2](https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-mono@5.3.2/files/ibm-plex-mono-latin-400-normal.woff2) in public/fonts/ibm-plex-mono/. Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ThinItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLight.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Light.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-LightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Regular.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Italic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Medium.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-MediumItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Bold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-BoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved.. [License](https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-mono@5.3.2/LICENSE).

The Phase 02 eclipse graphic in src/ui/Eclipse.tsx and controls in src/ui/components.tsx use original inline SVG geometry. The brand mark follows the existing AETHER study. docs/shell contains local application screenshots with no external photography. The Earth example uses the previously credited radius.

## Phase 03 · Rendering engine

Reviewed December 24, 2026 by Codex. Solar System Scope / INOVE [2k_earth_nightmap.jpg](https://www.solarsystemscope.com/textures/download/2k_earth_nightmap.jpg) stored unchanged at public/maps/2k_earth_nightmap.jpg. [Catalogue license statement](https://www.solarsystemscope.com/textures/) and [CC BY 4.0 terms](https://creativecommons.org/licenses/by/4.0/). The renderer reuses all four Phase 01 maps. The displayed images adapt the originals through lighting, night masking, moving clouds and atmosphere. Give the same attribution, source, license and modification notice in screenshots and exports. Star positions, shaders and ring profiles are original procedural work.

## Phase 04 · Homepage

The static poster public/saturn.webp and [homepage captures](home.md) adapt the [Solar System Scope / INOVE Saturn map](https://www.solarsystemscope.com/textures/download/2k_saturn.jpg) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). AETHER applied engine lighting, atmosphere, procedural rings, framing and WebP compression. Retain attribution when sharing. The star tile and Andromeda illustration are original seeded procedural graphics. Neither is a catalogue or photograph. NASA sources in the [preview guide](home.md) support the facts. No remote files are fetched at runtime.

## Phase 05 · Solar system

The interactive scene and [captures](solar.md) adapt the existing Solar System Scope / INOVE [Earth](https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg), [Mars](https://www.solarsystemscope.com/textures/download/2k_mars.jpg) and [Saturn](https://www.solarsystemscope.com/textures/download/2k_saturn.jpg) maps under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include lighting, scaling, orientation and procedural rings. Retain these credits when sharing. AETHER draws the other five planets, Sun, star field and orbit paths procedurally. [Data sources](solar.md) are linked for readers only. No new external assets or runtime services.

## Phase 06 · Planetary exploration

The [detail views and captures](planets.md) reuse the Phase 05 Earth, Mars and Saturn maps credited above to Solar System Scope / INOVE under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include new lighting, framing, marker overlays and rings. Maintain attribution when sharing the Earth screenshot. AETHER generates the remaining planets, stars, satellite icons and fallback discs locally. The Jupiter capture uses original procedural clouds. No new third-party media, packages or remote runtime requests.

## Phase 07 · Deep space

All eight public/discover JPEGs are original 840 × 560 Chrome captures of the procedural destination scenes with reduced motion, controls hidden and default framing. The catalog and static fallback reuse the same files. The [screenshots and NASA references](discover.md) cover the four categories. The science profiles paraphrase NASA information and link to sources. No third-party images or new font files were imported. Existing local font credits apply. No service keys or runtime network dependencies.

## Phase 08 · Create

Original AETHER work, December 26, 2026 · src/workshop/shaders.ts, CSS fallback and docs/workshop screenshots. The procedural color, noise, atmosphere and ring patterns use local math and the existing star field. No external texture, source URL, third-party shader or additional credit. Existing shell font terms remain in force. The owner accepted Phase 08 on December 26, 2026.

## Phase 09 · Gravity laboratory

The gravity scene uses local sphere geometry, procedural glow, the engine star field and computed line paths. The screenshots in docs/gravity are local Chrome captures. No new external assets or licenses.

## Phase 10 · Cosmic photography

The Earth, Mars and Saturn photography exports use the Phase 05 Solar System Scope / INOVE maps under CC BY 4.0, modified by lighting, framing, color and procedural effects. Retain the [credit and license](photography.md#sharing-and-attribution) for screenshots and samples as well as PNG downloads. Saturn ring detail, the image processing shader and other photographs are generated locally. No new third-party assets.

## Phase 11 · Observatory

The route and [screenshots](observatory.md) reuse the eight local Phase 07 procedural Discover posters. Planet discs, timeline artwork and charts are original CSS and SVG. The scientific links in the reference guide are citations, not remote media. No new third-party assets.

## Phase 12 · Immersive polish

Original interface line icons in src/ui/components.tsx and CSS geometry reuse AETHER's visual language and existing local sky.svg. The evidence in docs/polish consists of local Chrome screenshots of the application at the Phase 11 merge and the Phase 12 working tree. Existing scene and texture credits remain applicable. No additional third-party assets, licenses or remote requests.

## Phase 14 · Runtime notices

Keep THIRD-PARTY-LICENSES.md from the Vite build alongside the font notices and public/FIBER-LICENSE.txt. The installed Fiber package lacks a license file, so its text comes from [upstream 9.8.2](https://github.com/pmndrs/react-three-fiber/blob/v9.8.2/LICENSE). Recheck on version changes. [QA review](qa.md).

## Phase 15 · Public release inventory

Reviewed December 28, 2026. The 1200 × 630 public/social.jpg is a local Chrome capture of the AETHER homepage with a visible credit. It adapts the Saturn poster above through framing, typography, rings and lighting. Preserve the [Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/) source, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) attribution and change notice on redistribution. The [portfolio](portfolio.md) reuses documented local captures.

The three unmodified font files retain their adjacent notices under [SIL OFL 1.1](https://openfontlicense.org/open-font-license-official-text/). The build emits the runtime notices listed above. [Production credits](../public/CREDITS.txt) link the map terms and list all notice paths. Keep visible in-app and exported-image credits. Scientific links provide attribution and do not permit copying third-party imagery or branding.
