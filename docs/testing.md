# Verification

Use Node 24 with npm ci. Run npm run check in order. Each failure stops the chain.

- npm run lint checks JS, TS and TSX with zero warnings allowed.
- npm run typecheck checks strict TypeScript including tests and configuration.
- npm test runs Vitest against src. Static rendering verifies the semantic shell without WebGL.
- npm run build produces dist. Run npm run test:e2e after building with port 4173 free. Playwright starts and stops Vite preview and checks the heading, phase, absent canvas, page errors and horizontal overflow at 360 and 1280 pixels.

For installed Chrome in PowerShell use `$env:BROWSER_CHANNEL='chrome'` before browser tests. Otherwise install the matching browser with `npx playwright install chromium` after approval.

GitHub Actions repeats the clean install, checks and Chromium smoke tests on push, pull request or manual dispatch. No deployment. Confirm free runner allowance before enabling hosted runs. Inspect the failing step locally before retrying.

As features arrive, test seeded math and orbit error bounds in Vitest, worker cancellation and IndexedDB migrations in integration tests, and keyboard, touch, reduced motion, GPU failure and export in browser tests. Compare deterministic scene screenshots on a fixed browser and GPU. Review real-device performance separately.

## Phase 01

npm run check also checks route isolation and frame statistics. The default browser run includes the original two foundation checks, the unavailable-WebGL path and live mode switching. Use a WebGL 2 capable browser for the live path.

For the optional evidence run, build first and stop preview. In Git Bash run `BROWSER_CHANNEL=chrome STUDY=full npm run test:e2e -- profile --reporter=list`. It writes six matched images in docs/screens and prints one JSON record per trial. STUDY=quick shortens the run for troubleshooting and also rewrites the images. Leave STUDY unset during ordinary test runs. No network service is required after installing packages and a browser.

Use `BROWSER_CHANNEL=chrome CAPTURE_TARGETS=1 npm run test:e2e -- --workers=1` to include five entry cycles and regenerate Saturn and Mars captures. The long profile is separate.

## Phase 02

Use npm run check and then BROWSER_CHANNEL=chrome npm run test:e2e -- --workers=1 in Git Bash. The shell suite includes route, keyboard, contrast preference, blocked storage, local asset, viewport and axe checks. Use SHELL_EVIDENCE=1 to refresh only the Phase 02 screenshots under docs/shell. Run BROWSER_CHANNEL=chrome CAPTURE_TARGETS=1 npm run test:e2e -- --grep 'five round trips' to repeat the optional cycle test without refreshing Phase 01 images. Leave STUDY unset. See [results and limitations](design-system.md).
