# AETHER v1.0.0 · Release report

[AETHER v1.0.0](https://github.com/pauljohnsuela64-prog/AETHER/releases/tag/v1.0.0) was published on December 28, 2026. All 16 phases (00–15) are complete. Total expenditure was PHP 0.

[PR #16](https://github.com/pauljohnsuela64-prog/AETHER/pull/16) merged at [a6e98e56516400b9a77e16c427c1c37f9fe2f8f0](https://github.com/pauljohnsuela64-prog/AETHER/commit/a6e98e56516400b9a77e16c427c1c37f9fe2f8f0). [Main CI 52227228871](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52227228871) and [tag CI 52245460764](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52245460764) passed. The annotated tag v1.0.0 resolves to that commit. The public release is neither a draft nor a prerelease.

[Production](https://aether-three-flame.vercel.app/) runs dpl_ETZWEiAw8tP6dbDd6v3Ev93WboyK on Vercel Hobby. All 109 deployment input hashes matched the published build inputs. The 23 public URLs returned HTTP 200 with matching canonical tags and indexing enabled. [robots.txt](https://aether-three-flame.vercel.app/robots.txt) allows crawling and names the [sitemap](https://aether-three-flame.vercel.app/sitemap.xml). Preview protection remains in place.

[Release notes and accepted limitations](release-notes.md) · [Production checks and recovery](hosted.md)

## Candidate history

**Approved 8/8 on December 28, 2026.** [Hosted candidate evidence and recovery](hosted.md). On December 28, 2026 the owner accepted the hosted candidate (16/16 checks), authorized final production indexing and accepted the documented limitations and narrow transfer margins. Prepared December 28, 2026 on feat/aether-phase-15 from ae6647db29d35abb514edee3572f9b48b8dfa18a. Phase 14 closed through PR #15. Main CI 52217336417 passed with the Node.js 20 Actions warning resolved in the reported run. That evidence covers the baseline only.

The first production deployment was a controlled release candidate with indexing blocked. It preceded Git publication, tagging and release. Zero new dependencies and PHP 0 expenditure. Package metadata targets 1.0.0 and remains private.

## Final indexing rehearsal

Local final configuration passed npm run check (lint, strict types, 50/50 tests and build), 4/4 targeted SEO tests and a production build for https://aether-three-flame.vercel.app/. All 23 public pages matched the sitemap, canonical and social URLs. The default build kept 29 pages noindex and omitted the sitemap. Chrome at 390 and 1440 px measured 64,778 B initial JS and 137,953 B total with Brotli. Gzip measured 75,337 B JS and 148,512 B calculated total. Both mandatory budgets passed. The deferred renderer still triggers the chunk-size advisory.

## Local evidence before hosting

| Check | Local result |
| --- | --- |
| ESLint, strict TypeScript, Vite production build | Passed on Node 24.17.0 |
| Unit tests | 48/48 including production origins and route metadata |
| One full Chromium run | Chrome, one worker, 62 passed in 3.4 minutes, 8 optional skips, zero failures and retries |
| npm audit | 196 dependencies, zero known vulnerabilities |
| Build inspection | 109 files, 4,834,276 bytes including sidecars. All 109 SHA-256 hashes unchanged after adding explicit TypeScript import extensions to address a Vite configuration warning. |
| Local routing and metadata | 23 distinct sitemap URLs, five noindex support routes, social image, license resources and deep-link smoke passed |
| Header rehearsal | Local preview applied the configured security headers. Seven sampled experiences opened without browser console errors. See hosted.md for subsequent CDN checks. |

The production-shaped build used the reserved origin https://aether.example.org for rehearsal only. The final rehearsal above used the approved domain. The application bundle and data model are unchanged. A 733.39 kB minified deferred renderer still triggers Vite's large-chunk advisory.

| Delivery | Initial JS (limit 102,400 B) | Homepage (limit 153,600 B) |
| --- | ---: | ---: |
| Cold local Chrome, Brotli entry at 390 and 1440 px | 64,778 B | 137,926 B |
| Local gzip-only resource requests | 75,337 B | 148,485 B calculated |

Both profiles fit. The gzip estimate leaves **5,115 B**. Chrome continued to choose Brotli when asked to override encoding. The verifier therefore requests the same resource URLs with gzip directly and adds the observed browser transfer overhead. This is a calculated page total, not a second gzip browser measurement. Brotli and gzip decoded to identical entry bytes as identity. Hosted CDN results are recorded separately. Field Core Web Vitals remain unknown.

## Audit and decision

- [Hosting review, exact commands and rollback](deployment.md). Owner confirmed personal, non-commercial use and asset rights. The initial deployment used the personal Hobby account. No paid fallback authorized.
- Production output contains the three font OFL notices, ten runtime entries with nine embedded MIT texts plus the separate Fiber notice, and CREDITS.txt. [Map licenses and social attribution](assets.md) require credit and disclosure of changes. Keep these files available at the site root and font paths.
- Checked tracked credential filenames, common provider token patterns and private-key headers, build inputs and emitted files. No matching exposed credentials, environment files, source maps, logs or private keys found in dist. No runtime env reads in src. Only build-time public origin settings are needed. This bounded check excludes Git history and cannot prove absence of all secrets. Verify dashboard variables separately.
- No confirmed release-blocking application defect locally. Preserve the [QA limitations](qa.md) and [performance trade-offs](phase13.md). WebKit skipped links on first Tab. Actual Safari, manual screen-reader speech, full WCAG conformance, physical smartphones and field metrics remain unverified. Historical early mobile export failure remains unexplained. GPU-dependent export limits, browser-local storage, unsaved edits on handoff, hardware pixel variance and the isolated software screenshot test still apply. No new hardware qualification.
- Current web terms and license evidence are linked in the deployment guide and asset register. The owner retains the publication decision.

## Owner checklist

- [x] Review the [release notes](release-notes.md), [portfolio kit](portfolio.md), application links, social image and credits.
- [x] Confirm personal non-commercial eligibility, asset redistribution rights and Hobby hosting.
- [x] Accept documented limits, local budget margin and first-deployment rollback constraints.
- [x] Accept the hosted candidate, its limitations and margins, and authorize final production indexing (16/16).
- [x] Verify Git publication, approved commit and successful main CI.
- [x] Verify the original candidate under its blocked indexing policy and [record hosted results](hosted.md).
- [x] Obtain approval for final production deployment, record the new ID and revision, then repeat [hosted checks](deployment.md#exact-production-verification-after-deployment) including indexing and budgets.
- [x] Confirm owner authorization, remote annotated tag, tag CI, public stable release and live indexing. Close Phase 15.
