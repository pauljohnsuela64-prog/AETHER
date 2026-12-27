# Gravity laboratory · Phase 09

The owner accepted Phase 09 on December 27, 2026 (16/16 original checks). Phase 09 closed via PR #9 at 92685f6225a6f96c7b1cb065b269153ecef0dd7f. Main CI 52058060278 passed on rerun. Branch feat/aether-phase-09. No new dependencies. Total expenditure was ₱0. Changes stay in this tab and reset on reload.

## Preview

From Git Bash in C:/AETHER with Node 24 and the existing dependencies, run `npm run build` followed by `npm run preview -- --host 127.0.0.1`. Open [Simulate](http://127.0.0.1:4173/simulate) or use the address Vite prints if the port differs. Stop the preview with Ctrl+C.

## Owner walkthrough and screenshots

The desktop captures use 1440 × 900. The phone captures use Chrome touch emulation. Each link opens a full-page PNG.

1. Open the homepage, choose Simulate under Choose your path, and confirm the [planetary system](gravity/preset-0.png) starts paused. Select Azure on the canvas or in the list. Check the selection ring, speed and distance.
2. Choose [binary stars](gravity/preset-1.png). Step once to see 0.0020 T after rounding. Play at several speeds and pause. Check the separation stays close to 2 L and momentum near zero. Reset restores time zero and 1×.
3. In the [three-body system](gravity/preset-2.png), follow the crossing paths. Drag, zoom and enable Track body. Switch targets. Restore view resets the viewing angle and distance. Uncheck tracking to return to the origin.
4. Play [planetary collision](gravity/preset-3.png). Two spheres become one with mass 1 M and the same total momentum. Energy changes on impact. Reset restores both bodies.
5. Play [gravitational flyby](gravity/preset-4.png) at 0.125×. Track Visitor as its direction changes and it escapes.
6. In [free sandbox](gravity/preset-5.png), add a body. Change mass, radius, all three coordinates and velocity components, then apply. Try a negative mass and a blank field. Remove bodies down to zero, add again and reset. At 16 bodies Add is disabled.
7. Focus the viewport. Try arrows, + and −, Home, Space and period. Use Tab to reach native controls. Confirm motion requires Play and enabling reduced motion pauses playback.
8. Compare [390 px phone](gravity/mobile.png) and [320 px narrow layout](gravity/narrow.png). Try dragging, pinching, tapping zoom and editing. With WebGL disabled, check the static X–Z projection, manual Step, telemetry and editor.

## Reading the instruments

L, M and T stand for model length, mass and time. G = 1 L³/(M T²). At 1× one real second advances one T under normal load. The HUD rounds time to four decimals. The editor accepts 0.001–100 M, 0.025–1 L radius, coordinates within ±100 L and velocity components within ±20 L/T. These are input bounds. Physics may take a body outside them. Bring values back into range to apply a new edit.

Total energy adds kinetic energy and softened pair potential. Momentum is the system sum of mass times velocity, shown in X, Y, Z order. Speed is the selected velocity vector's length. Distance is measured from the fixed origin, even when tracking. The readout refreshes roughly ten times per second during playback. Editing, adding or removing bodies changes the system, so compare conservation only across uninterrupted runs.

## How it works

- Each pair pulls in opposite directions. With displacement d from A to B, acceleration of A is G mB d / (|d|² + ε²)^(3/2). Using ε = 0.04 L keeps the denominator positive at overlap and weakens close encounters. Pair potential is −G mA mB / √(|d|² + ε²).
- Velocity Verlet gives each velocity half a step of gravity, moves all positions for a full step, then applies the other half using the new positions. The accumulator saves fractional time between frames. Every step is 1/512 T. To avoid a long catch-up after a stall, at most 0.5 T is admitted per frame. Very slow rendering can therefore slow apparent playback. Hidden tabs pause.
- The binary starts with two masses of 4 M at ±1 L and opposite speeds (1 + ε²/4)^(−3/4) L/T. The binary test in `src/gravity/model.test.ts` measures the maximum of `|E(t)/E(0) − 1|`, where E is total kinetic plus softened gravitational potential energy. It samples after the first step and every 128 steps thereafter over 65,536 steps (128 T, over 20 orbits). It requires radius error below 0.00005 L, relative energy error below 10⁻⁷ and zero net momentum. These tolerances apply to this fixture. A Node 24 sample found peak radius error 1.91 × 10⁻⁶ L and relative energy error 3.63 × 10⁻¹² or less.
- At each drift endpoint overlapping spheres combine at their mass-weighted center with mass-weighted velocity and summed volume. This preserves mass and linear momentum. Relative kinetic energy is lost and pair potential disappears. Total mechanical energy can jump. No fragments, spin, bounce or continuous impact detection. Fast bodies can tunnel through one another. Multiple contacts resolve in list order.
- Real astronomical distance-to-radius ratios are compressed by choosing compact fictional systems with large visible radii. One scene unit equals one L for both position and contact radius. Glow and selection rings are decorative. Perspective changes apparent size. The static projection can hide depth or off-screen bodies.
- Trails show up to 512 positions sampled every 16 ticks, about 16 T. Presets start with a backward integration without impacts to illustrate the incoming paths. These are reconstructed histories, not predictions. Edited and merged bodies start new trails. A duplicated circular buffer lets the renderer draw across its wrap point without shifting the history.
- This is an educational Newtonian model. Close passages, long chaotic runs and extreme input combinations can accumulate substantial errors. No real ephemerides, relativistic effects or research accuracy are implied.

## Validation · December 27, 2026

ESLint, strict TypeScript, 36/36 unit tests and production build passed. Full Chrome regression with one worker took 2.4 minutes. 43 passed, 8 opt-in skipped, 0 failed. All three gravity tests passed including axe scans for desktop, mobile and WebGL fallback. A subsequent focused phone test also verified drag and pinch. Binary relative energy drift stayed below 10⁻⁷. The first binary radius test caught an initial speed that ignored softening. Correcting that speed passed the original tolerance.

Cold local Chrome at 390 × 844 and 1440 × 900 measured 75,693 B initial JavaScript (73.92 / 100 KiB) and 147,601 B homepage transfer (144.14 / 150 KiB). Simulate transferred 394,365 B at both widths with one canvas. These are sampled transfer checks. No GPU matrix was repeated. The deferred 929.73 kB renderer still triggers a Vite warning. Physical phones and broader GPU qualification remain Phase 13 work.

Manual screen-reader testing and physical phones remain unverified. Keep Phase 03 performance policy and evidence. Phase 14 retains intermittent keyboard focus, screenshot equality and GitHub Actions Node.js 20 follow-ups. On focus failure capture the active element, navigation timing and focus sequence.
