# AETHER · Production verification

[AETHER v1.0.0](https://github.com/pauljohnsuela64-prog/AETHER/releases/tag/v1.0.0) was published on December 28, 2026. All 16 phases (00–15) are complete. Total expenditure was PHP 0.

[PR #16](https://github.com/pauljohnsuela64-prog/AETHER/pull/16) merged at [a6e98e56516400b9a77e16c427c1c37f9fe2f8f0](https://github.com/pauljohnsuela64-prog/AETHER/commit/a6e98e56516400b9a77e16c427c1c37f9fe2f8f0). [Main CI 52227228871](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52227228871) and [tag CI 52245460764](https://github.com/pauljohnsuela64-prog/AETHER/actions/runs/52245460764) passed. The annotated tag v1.0.0 resolves to that commit. The public release is neither a draft nor a prerelease.

[Production](https://aether-three-flame.vercel.app/) runs dpl_ETZWEiAw8tP6dbDd6v3Ev93WboyK on Vercel Hobby. All 109 deployment input hashes matched the published build inputs. The 23 public URLs returned HTTP 200 with matching canonical tags and indexing enabled. [robots.txt](https://aether-three-flame.vercel.app/robots.txt) allows crawling and names the [sitemap](https://aether-three-flame.vercel.app/sitemap.xml). Preview protection remains in place.

## Final production evidence

All seven experiences passed at desktop and emulated mobile widths. All 23 canonical routes passed direct loads and refreshes. Missing pages and scripts returned 404. HTTPS, HSTS, security headers, MIME types, cache policies, social artwork and license notices passed. Four indexing tests passed. The protected alternate host returned noindex. No separate preview was deployed.

| Delivery | Initial JS | Homepage |
| --- | ---: | ---: |
| Cold Chrome Brotli at 390 and 1440 px | 77,168 B | 150,918 B |
| Gzip-only responses | 76,055 B | 149,296 B calculated |

The gzip estimate includes observed Chrome overhead. Both encodings decoded to identity. Sampled JavaScript omitted Vary. Both mandatory budgets passed with 2,682 B minimum homepage margin. The preferred 135 KiB target was missed. Keep the [performance and hardware limits](release-notes.md).

Keyboard skip navigation passed on seven desktop routes. Nine axe scans reported zero violations. A renamed world and saved observation persisted. WebGL2 capture exported a credited 1080 × 1920 Orion PNG (1,801,152 B). Gallery save, rename and deletion survived reloads. Normal browsing showed no console or network errors. Forced WebGL denial produced two expected renderer errors and a working static Neptune view.

## Release rollback

The previous controlled deployment dpl_D8DN3De3VfBnPEhV6bLQ39mRJZeW is the immediate rollback target. Confirm eligibility and obtain authorization before reverting. Restoring it also restores noindex. Recheck routing, persistence, transfer and the restored crawler policy. Preserve the alias and browser data. See [maintenance instructions](deployment.md#rollback-and-ongoing-maintenance).

## Historical controlled candidate

The remaining evidence describes the first deployment. Its measurements, indexing policy and original recovery constraints apply to that deployment only.

The owner approved all eight candidate and hosting checks on December 28, 2026, including personal non-commercial use and asset rights. Vercel requires production for the first deployment. The owner separately authorized that initial deployment with indexing disabled. The owner accepted the controlled candidate at [aether-three-flame.vercel.app](https://aether-three-flame.vercel.app). Deployment dpl_D8DN3De3VfBnPEhV6bLQ39mRJZeW is READY on Hobby. Cost PHP 0. No official release, Git publication or tag.

Direct loads, refreshes, Workshop, gallery, observations, WebGL and static fallback passed. The original candidate blocked indexing. First-deployment recovery requires pausing the project or deploying an approved correction.

On December 28, 2026 the owner accepted the hosted candidate (16/16 checks), authorized final production indexing and accepted the documented limitations and narrow transfer margins. Publication followed this decision.

All seven experiences and 23/23 canonical routes passed. Nine hosted accessibility scans reported zero violations. PNG export measured 1080 × 1920. All 109 recorded source input hashes matched the verified candidate based on ae6647d plus working-tree changes. The manifest predates the indexing edits. Hosted initial JS and homepage sizes were 75.36 and 147.39 KiB with Brotli, and 74.27 and 145.80 KiB with gzip (homepage calculated). Mandatory budgets passed with just 2,677 B of homepage headroom under Brotli. PHP 0 spent. Zero new dependencies.

A read-only recheck confirmed that all 23 unique live sitemap URLs used the production origin and matched their respective canonical and og:url tags. The candidate still returned X-Robots-Tag noindex and robots.txt blocked crawling. At this stage the new policy had only been tested locally.

## Deployment provenance

- [Canonical HTTPS alias](https://aether-three-flame.vercel.app/) · [Deployment URL](https://aether-g2wu74j89-pauljohnsuela64-prog.vercel.app/) · [Vercel inspection](https://vercel.com/pauljohnsuela64-prog/aether/D8DN3De3VfBnPEhV6bLQ39mRJZeW). Use the alias for testing and persistent data. The deployment-specific address may require Vercel authentication.
- The CLI returned first_deployment_production for the requested preview. No separate preview exists. [Vercel's first deployment rule](https://vercel.com/docs/deployments/environments) prompted explicit owner approval for this exception. Personal Hobby scope pauljohnsuela64-prog, project aether, free vercel.app subdomain, basic build machine. Publicly accessible. Index controls cannot provide confidentiality.
- Direct CLI upload from a 109-file staging copy of the uncommitted feat/aether-phase-15 tree based on ae6647db29d35abb514edee3572f9b48b8dfa18a. Included src, public, scripts, package manifests, entry HTML, TypeScript, Vite, release and Vercel configuration and .vercelignore. Excluded .git, local dist, docs, logs, dependencies and test outputs. No Git SHA alone identifies this build. SHA-256 of the packaged rc15-manifest.txt is ACEB6EE39F2011AC75BE1CD647CE0A5134F6E6257DF2A3E114A0A339636A5C6B. Each line contains an uppercase SHA-256, two spaces and a relative path, sorted by path on Windows with UTF-8 CRLF.
- Candidate-only changes added X-Robots-Tag, noindex metadata and crawler disallow rules and updated the related tests and verifier. No application code, saved data format or dependencies changed. The local production-shaped rehearsal confirmed noindex on 29 HTML entries. Two targeted tests, ESLint and strict TypeScript passed. The earlier local regression was not repeated.

## Hosted verification · December 28, 2026

| Evidence | Observed result |
| --- | --- |
| HTTPS and routing | Trusted HTTPS, HSTS, HTTP 200 on 23 direct visits and 23 refreshes. Unknown path and missing JS both returned 404. Five supporting pages served noindex. |
| SEO | All public paths matched the alias in canonical and og:url tags. [Sitemap](https://aether-three-flame.vercel.app/sitemap.xml) has 23 unique locations. [Robots](https://aether-three-flame.vercel.app/robots.txt) disallows crawling. X-Robots-Tag noindex, nofollow and HTML noindex confirmed. [Social JPEG](https://aether-three-flame.vercel.app/social.jpg) matched the 1200 × 630 local file. External social crawler rendering untested. |
| Security | Hosted policy matched the candidate version of vercel.json for CSP, nosniff, referrer, permissions, framing and indexing. |
| Delivery | HTML, XML, text, font, JPEG, WebP, SVG, CSS, JS and Markdown samples had appropriate MIME types. Hashed CSS and JS were public immutable for one year. HTML and unversioned samples required revalidation. Vercel cache hits observed. |
| Notices | Verified [credits](https://aether-three-flame.vercel.app/CREDITS.txt), [MIT notices](https://aether-three-flame.vercel.app/THIRD-PARTY-LICENSES.md), [Fiber notice](https://aether-three-flame.vercel.app/FIBER-LICENSE.txt) and three OFL files. |
| Chrome 159.0.8154.113 | Seven experiences at 1440 × 900 and 390 × 844 with reduced motion and no document overflow. First Tab reached Skip to content and Enter focused main. Seven desktop axe samples plus two mobile canvas views reported zero WCAG A/AA rule violations. |
| Storage and rendering | Saved and renamed a planet and loaded its seed after reload. Saved and removed a Jupiter observation across reloads. Touch-emulated Orion gallery save, rename and delete persisted. Downloaded PNG signature and 1080 × 1920 dimensions verified, 2,010,861 B. Orion WebGL2 active. Blocking WebGL produced an operable static diagram with Neptune data. |
| Diagnostics | No console errors or failed requests in the full route sweep. Interaction sample logged one canceled sky.svg request (ERR_ABORTED). Direct check returned HTTP 200 and matched the local bytes. Two expected renderer console errors occurred under forced WebGL denial. No confirmed hosting defect. |

## Transfer budgets

| Hosted measurement | Initial JS, limit 102,400 B | Homepage, limit 153,600 B |
| --- | ---: | ---: |
| Chrome Brotli, cold 390 and 1440 px | 77,168 B | 150,923 B |
| Gzip-only requests | 76,055 B | 149,303 B calculated |

The CDN delivered identity (240,336 B), br and gzip for the same hashed entry. All three decoded to the local SHA-256. The sampled responses omitted Vary. Explicit negotiation worked in all three cases. Recheck if adding an intermediary. Gzip total sums actual encoded responses plus the browser's observed transfer overhead. It is not a second browser load. The narrowest page margin is **2,677 B**. The preferred 135 KiB page target was missed. Avoid adding initial assets without measuring. These lab samples do not measure field Core Web Vitals.

## Original owner decision and first-deployment recovery

1. The owner accepted the hosted results and limitations. The prior WebKit keyboard caveat, physical phone and actual Safari gaps, manual assistive technology limits, historical mobile export uncertainty and GPU trade-offs remain.
2. If emergency withdrawal is authorized, use the [Vercel project dashboard](https://vercel.com/pauljohnsuela64-prog/aether) → Settings → General → Pause Project and confirm. Check the public alias stops serving the app. [Pause and resume instructions](https://vercel.com/docs/projects/managing-projects). At first deployment there was no prior version for Instant Rollback. Preserve the project and domain. Resume only after authorization. For a later deployment, check eligibility of the preceding good production deployment for [Hobby rollback](https://vercel.com/docs/instant-rollback), then verify the alias again.
3. After an authorized final deployment, [verify indexing](deployment.md#exact-production-verification-after-deployment) on the same alias. Changing origin changes browser storage. Keep support and error pages excluded. Do not submit the sitemap yet.
4. Candidate Git publication, CI for the published source, subsequent deployments, tag and GitHub release are separate decisions. No authorization to proceed is implied by these checks.
