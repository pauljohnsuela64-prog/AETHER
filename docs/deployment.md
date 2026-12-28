# AETHER v1.0.0 · Hosting, verification and maintenance

**[v1.0.0](https://github.com/pauljohnsuela64-prog/AETHER/releases/tag/v1.0.0) is live.** [Production evidence and candidate history](hosted.md). Do not connect Git or deploy again without approval. The instructions below describe future rebuilds.

## Eligibility and permissions

- [Vercel pricing](https://vercel.com/pricing) and [Hobby terms](https://vercel.com/legal/terms) support a personal, non-commercial project. AETHER has no transactions, paid features, advertising, accounts or paid APIs. Confirm the owner is presenting a personal learning project, has authority over the repository and assets, and is eligible on a personal Hobby account. No client use, business promotion or monetization assumed. If the use is commercial or unclear, stop for an eligibility decision. No upgrade, trial, paid domain or add-ons.
- Confirm repository access and available free transfer, request and build allowances in the actual account. A local 4.83 MB output does not establish monthly capacity. Monitor usage and pause if limits approach. Do not enable billed extras.
- Keep the [asset register](assets.md), [production credits](../public/CREDITS.txt), OFL and MIT notices with distributions. Source repository visibility does not confer a license to reuse original code. Owner confirms the right to publish original material. Do not add an open-source grant without permission.

## Local rehearsal

In PowerShell from C:\AETHER with Node 24, npm and local Chrome, use the approved origin for generated metadata. The following produces local files only. On a fresh checkout install the lockfile with `npm ci` first.

```powershell
$env:BROWSER_CHANNEL = 'chrome'
$env:SITE_ORIGIN = 'https://aether-three-flame.vercel.app'
try {
  npm run build
  if ($LASTEXITCODE) { throw 'Build failed' }
  node scripts/verify-release.ts --local
  if ($LASTEXITCODE) { throw 'Local checks failed' }
} finally {
  Remove-Item Env:SITE_ORIGIN -ErrorAction SilentlyContinue
}
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open http://127.0.0.1:4173/ and reload /explore/earth and /discover/orion. Inspect page source for canonical links. Stop preview with Ctrl+C. Never upload the rehearsal dist. A normal build without a site origin is deliberately noindex. Local Vite preview cannot certify the platform's routing or headers.

## After explicit hosting and publication authorization

1. Review the exact source revision, green CI, release checklist and public content. Confirm the intended Git production branch and owner-controlled HTTPS hostname. Keep production gated until the revision is approved. Do not publish this feature branch as main.
2. On the personal Hobby account choose the approved repository, repository root, Vite framework and Node 24.x. Use the checked-in vercel.json settings, npm ci, npm run build and output dist. No functions, accounts, analytics or external storage are needed. Keep preview deployments private where supported. Do not inject scripts.
3. Enable [system build variables](https://vercel.com/docs/environment-variables/system-environment-variables). For production only, optionally set SITE_ORIGIN to the approved lower-case HTTPS origin without path, query or trailing slash. Otherwise the production build uses VERCEL_PROJECT_PRODUCTION_URL. Confirm the chosen domain points at this project before indexing. Only https://aether-three-flame.vercel.app is accepted. The original candidate blocked indexing. The final build emits index, follow for public HTML and allows crawling with a sitemap link. Tools and errors retain noindex. The Vercel header rule sends noindex, nofollow on other hosts and leaves the canonical host unrestricted. Keep the host in vercel.json and release.config.ts aligned. No secrets or VITE_ variables are needed. A missing production origin fails the build. Vercel preview builds ignore the override and emit noindex, disallow crawling and omit sitemap and canonical tags. Rebuild for production rather than aliasing a noindex preview.
4. Confirm hosting approval again if scope, cost or origin changed. Only after authorization deploy the reviewed source and record deployment ID, source SHA, URL and build logs. Keep release publishing separately gated.

## Delivery contract

The [clean URLs setting](https://vercel.com/docs/project-configuration/vercel-json#cleanurls) maps /explore/earth to its generated HTML entry. All 23 public pages and five supporting routes boot the same React app. The sitemap includes only public paths. Query parameters and saved content stay out. An explicit 404.html provides the app shell on unknown paths. No catch-all rewrite can turn missing chunks into successful HTML responses. Confirm the platform actually returns 404. New routes must be added to release.config.ts and its coverage.

Use [Vercel's default revalidation](https://vercel.com/docs/caching/cache-control-headers) for HTML, credits, crawler files, fonts and unversioned art. Only hashed /assets/ files receive a one-year immutable policy. The [CDN negotiates compression](https://vercel.com/docs/how-vercel-cdn-works/compression) independently of Vite preview sidecars. Never rewrite JS requests directly to .br files. Keep scripts same-origin, object embeds and framing disabled, MIME sniffing blocked and camera, microphone and geolocation denied. Capture renders scenes locally. Inline styles support existing React and WebGL layouts. Data and blob URLs support imagery and exports. Review [CSP semantics](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy) before relaxing any rule.

## Exact production verification after deployment

The verifier expects final production indexing and will reject the original blocked candidate. Check a preview separately for X-Robots-Tag noindex, HTML noindex, Disallow: / and no sitemap or canonical links. Use a fresh PowerShell in C:\AETHER. Enter only the approved public origin, including https:// and no trailing slash. No credentials are required. These are read-only requests. Stop on any failure.

```powershell
$site = Read-Host 'Approved HTTPS production origin'
$env:BROWSER_CHANNEL = 'chrome'
node scripts/verify-release.ts $site
if ($LASTEXITCODE) { throw 'Production verification failed' }
curl.exe -fsSI "$site/"
curl.exe -fsSI "$site/explore/earth"
curl.exe -fsSI "$site/discover/orion"
curl.exe -fsS "$site/robots.txt"
curl.exe -fsS "$site/sitemap.xml"
curl.exe -sSI "$site/missing-release-check"
curl.exe -sSI "$site/assets/missing-release-check.js"
curl.exe -fsS "$site/CREDITS.txt"
```

The verifier checks same-origin canonical and social metadata, hidden routes, notices, configured security headers, immutable JS, real 404s, decoded identity/Brotli/gzip equality, two cold widths, estimated gzip-only transfer and a browser smoke sample across the seven experiences. Inspect Vary, MIME types and cache headers in addition to the script. Confirm correct redirects, actual social card fetch, no unexpected third-party calls and no CSP violations. Verify focus, static fallback, reduced motion, Workshop save, gallery export/rename and saved observations across reload in a separate browser profile. Saved data belongs to its exact origin and browser. Preview data will not migrate automatically. Do not clear owner storage.

## Rollback and ongoing maintenance

The previous controlled deployment dpl_D8DN3De3VfBnPEhV6bLQ39mRJZeW is the immediate rollback target. Confirm eligibility and obtain authorization before reverting. Restoring it also restores noindex. Recheck routing, persistence, transfer and the restored crawler policy. Preserve the alias and browser data.

Record the last known-good production deployment before replacing it. [Hobby Instant Rollback](https://vercel.com/docs/instant-rollback) covers the immediately previous production deployment. If routing, notices, security, persistence or budgets fail, stop publication and request rollback authorization. Use the dashboard rollback control, verify the original origin and rerun the hosted checks against the restored policy. Restoring the first candidate also restores its indexing block. For a first deployment there is no prior version. With owner authorization withdraw public access and repair offline. Never delete saved data as a rollback step.

Review usage and failed requests after launch and monthly. Recheck free terms, licenses, audit, Node/Actions support and browser coverage before upgrades. Preserve the lockfile and data formats, test migrations on copies, run npm run check and one bounded browser suite per candidate, then recheck the rebuilt site. Refresh social art and credits together. Keep verified URLs, CI IDs and rollback records in the AETHER handoff. Do not log credentials or personal gallery contents.
