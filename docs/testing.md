# Verification

Use Node 24 with npm ci. Run npm run check in order. Each failure stops the chain.

- npm run lint checks JS, TS and TSX with zero warnings allowed.
- npm run typecheck checks strict TypeScript including tests and configuration.
- npm test runs Vitest against src. Static rendering verifies the semantic shell without WebGL.
- npm run build produces dist. Run npm run test:e2e after building with port 4173 free. Playwright starts and stops Vite preview and checks the heading, phase, absent canvas, page errors and horizontal overflow at 360 and 1280 pixels.

For installed Chrome in PowerShell use `$env:BROWSER_CHANNEL='chrome'` before browser tests. Otherwise install the matching browser with `npx playwright install chromium` after approval.

GitHub Actions repeats the clean install, checks and Chromium smoke tests on push, pull request or manual dispatch. No deployment. Confirm free runner allowance before enabling hosted runs. Inspect the failing step locally before retrying.

As features arrive, test seeded math and orbit error bounds in Vitest, worker cancellation and IndexedDB migrations in integration tests, and keyboard, touch, reduced motion, GPU failure and export in browser tests. Compare deterministic scene screenshots on a fixed browser and GPU. Review real-device performance separately.
