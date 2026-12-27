# AETHER · Design system and application shell

Phase 02 implements the approved Hybrid direction. Cinematic composition leads with a display serif, restrained entry motion and an original static eclipse illustration. Observatory conventions keep labels and data easy to scan. Navigator conventions are reserved for icons, precision input and status. The 60 / 30 / 10 preference guides creative decisions without imposing implementation quotas.

## Permanent identity · Owner accepted December 24, 2026

All seven owner checks passed. D — Hybrid is the permanent identity. The owner approved Deep Void, Space Surface, Stellar White, Celestial Blue, Solar Gold and Signal Teal at the exact values below, with Cormorant Garamond, Manrope and IBM Plex Mono. Approval includes the reusable component library and responsive application shell. The verification limits below still apply.

## Preview

Use Node 24. Run `npm ci`, `npm run build` and `npm run preview` in the source root. Open /design-system on the printed origin. The [homepage](home.md) at / reuses these tokens, navigation, display preferences, focus indicators, actions and typography. The library retains the foundation identifier and visual study link.

| View | Captures |
| --- | --- |
| Components | [1440](shell/components-1440.png) · [1024](shell/components-1024.png) · [768](shell/components-768.png) · [390](shell/components-390.png) · [320](shell/components-320.png) |
| Navigation | [Tablet](shell/menu-768.png) · [Phone](shell/menu-390.png) · [Narrow phone](shell/menu-320.png) |
| Examples | [Foundations](shell/foundations.png) · [States](shell/states.png) · [Preferences](shell/preferences.png) · [Placeholder](shell/placeholder.png) |

Explore and Discover now open the solar system and deep-space catalog. Create opens the planet workshop and Simulate opens the gravity laboratory. Capture opens [cosmic photography](photography.md). Unknown paths show a recovery link. The archive opens /experiments/a. Direct /experiments/b and /experiments/c links remain available. Deep links require an index.html fallback on any future static host.

## Tokens

The permanent source is src/ui/tokens.css. The .shell boundary keeps Phase 01 independent. Use semantic variables in components. Use plain color values only for the swatch reference, illustration and specialized surface effects.

| Palette | Token | Value | Intended role |
| --- | --- | --- | --- |
| Deep Void | --void | #05070D | Page and primary button text |
| Space Surface | --surface | #0D1420 | Cards and dialogs |
| Stellar White | --white | #F0F3F8 | Headings and foreground |
| Celestial Blue | --blue | #7DBCE8 | Focus, numeric readings and quiet actions |
| Solar Gold | --gold | #C9A77C | Primary actions, selected tabs and editorial details |
| Signal Teal | --teal | #779C91 | Status icons paired with text |

Against Space Surface the contrast ratios are 16.59 for white, 8.99 for blue, 8.17 for gold and 6.11 for teal. Deep Void on Solar Gold is 8.92. Secondary text uses --muted (#AAB8CA, 9.15). Interactive borders use --control (#64778D, 4.01). The softer --divider (#283445) is decorative only. Errors combine --danger (#FFAB9E), an icon and text. Higher contrast strengthens outlines and secondary copy. Check actual composited backgrounds whenever new surfaces are introduced.

- Typography uses --editorial (Cormorant Garamond 500) for large titles and panel headings. Its fine strokes work best at larger sizes. --body (Manrope 400) keeps controls and long text legible. --mono (IBM Plex Mono 400) aligns numbers and short technical labels. Latin WOFF2 files load locally with swap and serif, system or monospace fallbacks. Other scripts use platform fallback glyphs. See [font licenses](assets.md).
- --title ranges from 3 to 6.25 rem, reduced to 2.35–3.4 rem on narrow layouts. --section ranges from 1.7 to 2.2 rem. --text, --small and --label are 1, 0.875 and 0.75 rem.
- --xs, --sm, --md, --lg, --xl and --xxl are 4, 8, 12, 16, 24 and 32 px. The layout caps at 1280 px with a 16–96 px fluid gutter.
- --border and --outline separate surfaces and controls. --radius is 8 px and --panel-radius is 16 px. --lift elevates tooltips. --float separates native dialogs from the dim backdrop.
- --fast is 160 ms for color changes. --enter is 420 ms for an 8 px entry and bounded loading feedback. --ease uses a gentle deceleration. Both durations become zero with system or shell reduced motion.

## Component contracts

Import the following from src/ui/components.tsx. See src/ui/Showcase.tsx for working examples. The demo changes local samples only.

| Export | Usage |
| --- | --- |
| Button | Choose primary for the main action, secondary for alternatives and quiet for supporting actions. Supply meaningful text and an onClick. |
| Icon, IconButton, Tooltip | Icon is decorative. Give IconButton a label and an icon key. The same label appears on hover or focus. Escape dismisses the hint. Preserve an accessible name independently of any tooltip. |
| Panel | Pass title, optional number and semantic children. Use inside a level-two section. |
| Tabs | Pass a label and nonempty items with unique names, icons and content. Left and Right wrap. Home and End jump. Hidden panels retain local state. |
| Slider | Pass label, value from 0 to 100 and change. The native range announces percentages. The lock example disables all adjustment controls together. |
| Dialog | Supply title, open and close. A native modal keeps focus inside and returns focus on close. Escape cancels. |
| DataDisplay | Provide a record of labels and formatted values, including units. The definition list preserves relationships. |
| Notice | Choose loading, empty, ready or error. Errors use an alert. Other statuses use polite announcements. Place a recovery action after the message. |

## Responsive and accessibility behavior

Above 920 px the shell uses centered navigation and two example columns. At 920 px and below the menu expands inline and the panels stack. Opening the menu focuses the first experience. Escape within the header returns to the toggle. At 640 px and below tab icons yield space to labels, navigation uses two columns and the static illustration is cropped. The narrowest layout stacks action buttons. Buttons and navigation targets have at least 44 px height.

The first Tab exposes Skip to content. A 3 px blue outline marks keyboard focus. Preferences are shared by the shell and persist locally when storage is available. In blocked storage they last until the document changes. The experimental routes retain their independent controls and motion handling.

## Measurements · December 24, 2026

Production Vite preview, Windows, headless Chrome, fresh Playwright contexts, one local observation per viewport. Each route loaded the three local fonts. No canvas, map, Laboratory chunk or remote resource request appeared on the library. Width tests also visited each library tab.

| CSS pixels | Load event end | Fonts confirmed ready by | Transfer | Overflow |
| --- | ---: | ---: | ---: | --- |
| 320 × 844 | 45 ms | 180 ms | 131,456 B | None |
| 390 × 844 | 53 ms | 170 ms | 131,456 B | None |
| 768 × 960 | 53 ms | 144 ms | 131,456 B | None |
| 1024 × 960 | 62 ms | 167 ms | 131,456 B | None |
| 1440 × 960 | 69 ms | 194 ms | 131,456 B | None |

Load event end comes from navigation timing. The second time is the observation after waiting for the Components tab and document.fonts.ready, including test overhead. Transfer includes browser-reported navigation and resource transfer sizes. These are local checks, without network or CPU throttling. They do not predict physical smartphone behavior.

| Asset | Phase 01 gzip | Phase 02 gzip |
| --- | ---: | ---: |
| Initial JS | 70.01 kB | 74.40 kB |
| Initial CSS | — | 3.15 kB |
| HTML | 0.31 kB | 0.34 kB |
| Deferred study JS | 252.88 kB | 252.88 kB |
| Deferred study CSS | 2.04 kB | 2.04 kB |

Vite reports decimal kB. Initial JS grew by 4.39 kB and stays below 100 KiB. The three WOFF2 files total 52,364 B. The measured page transfer of 128.4 KiB leaves 21.6 KiB under the 150 KiB page budget. Vite still warns about the 958.98 kB minified deferred study chunk. It remains separate. The three original studies, screenshots and [18-trial benchmark](performance.md) are preserved. The five-cycle regression returned four draw calls, 36,288 triangles, four geometries and three textures per Earth entry.

## Verification limits

Ten unit checks and thirteen default browser checks passed. Five study round trips passed separately. The long Phase 01 profiling job was deliberately excluded to preserve its matched captures. Seven axe scans covered two screen sizes for Components, Foundations, States, the sample dialog, the preferences dialog and an experience placeholder. No violations were reported by the selected WCAG A and AA rules through 2.2. Automated checks do not establish full WCAG conformance. Screen reader use, real phone input, browser zoom and other browsers still require review. Physical smartphone performance, manual accessibility testing and cross-browser verification remain open. Phase 02 was merged through PR #2 at b794562. Post-merge CI run 51578875316 passed.

## Phase 12 · Motion and controls

Keep the approved 60% Cinematic, 30% Observatory, 10% Navigator balance. Use the existing 160 ms token for control feedback and 420 ms for a single entrance. The local sky, fine orbital line and gradient washes sit behind content. Preserve readable labels, visible outlines and pressed states without requiring movement. Scene headers and tab panels settle over 8 px. The homepage supports scroll-linked chapter reveals where available. Reduced motion sets the timing tokens to zero and bypasses scroll-driven movement. High contrast omits the new scene background wash. See [owner walkthrough](polish.md).
