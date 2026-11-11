# Slot Reviews — public exposure and security review

**Review date:** 11 November 2026  
**Scope:** Public production routes and one reported Cloudflare request; GitHub repository metadata and selected source/config files on `main`; no authenticated Cloudflare dashboard access.  
**Status:** Limited defensive review. Not a penetration test, source-code audit by an independent security firm, or guarantee that no compromise has occurred.

## Executive summary

No evidence of an exposed credential or access to private repository data was found in the scope reviewed. The GitHub repository is configured as **Private**. Common environment, source-control, source-file and configuration URLs tested against production returned 404. The reviewed client-side source files and one public JavaScript bundle contained no matches for common API-key, token, private-key or password patterns.

The reported Cloudflare event was one GET request for a normal public JavaScript asset. Cloudflare showed a cache hit, no suspicious activity, no verified bot category and no mitigation. This event alone does not establish that a human manually inspected the code, that data was copied, or that the site was compromised.

## 1. Repository and source review

GitHub repository metadata returned visibility `private`. The recursive Git tree contained 84 paths; no tracked path matching common secret/config filenames such as `.env`, `.env.*`, `.dev.vars`, `.npmrc`, `id_rsa`, `id_ed25519`, `credentials` or `secrets` was found in the reviewed tree.

The root `.gitignore` excludes `.env` and `.env.*`. The checked-in `wrangler.jsonc` configures static assets in `dist` and does not contain an API token or secret binding.

Heuristic checks were run against 16 selected source/config files, including:
- `src/scripts/site-motion.ts`
- `src/scripts/roulette-game.ts`
- `src/components/RouletteGame.astro`
- `src/components/RoulettePreview.astro`
- `src/layouts/BaseLayout.astro`
- casino data and language-edition data
- `wrangler.jsonc`, `astro.config.mjs`, `package.json` and the GitHub Actions workflow

No match was found for common AWS access keys, GitHub tokens, Cloudflare API-token assignments, Stripe secret keys, bearer credentials, private-key headers or hard-coded password/API-key assignments in those checked files. The reviewed client-side scripts contained no explicit `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `localStorage`, `sessionStorage` or `document.cookie` references.

These are targeted pattern checks, not a full secret-scanning engine or proof that every file and external account is clean.

## 2. Production exposure checks

The following production paths were tested. All returned 404 in the check:

- `/.env`, `/.env.local`, `/.env.production`, `/.dev.vars`
- `/.git/config`, `/.git/HEAD`
- `/.wrangler/state/v3/`
- `/wrangler.jsonc`, `/package.json`, `/astro.config.mjs`, `/tsconfig.json`, `/.npmrc`
- `/README.md`, `/docs/legal-compliance-audit.md`, `/src/layouts/BaseLayout.astro`, `/src/data/casinos.ts`
- the tested JavaScript source-map URL ending in `.js.map`

The public `robots.txt` and `sitemap.xml` are intentionally accessible. A public browser bundle under `/_astro/` is also expected for a static website. The inspected bundle was approximately 110,690 extracted characters, primarily compiled GSAP / interface code. No common credential patterns or source-map reference were found; requesting its `.js.map` path returned 404.

## 3. Reported Cloudflare event

The owner supplied one Cloudflare event for a GET request to:

`/_astro/BaseLayout.astro_astro_type_script_index_0_lang.xP9qwr7i.js`

Cloudflare's displayed analysis for that request:
- cache status: `HIT`;
- suspicious activity: `None`;
- verified bot category: `None`;
- mitigation: `Not mitigated`;
- method: `GET`;
- request time: 11 November 2026, 09:26:52 GMT+3.

A cache hit means the requested asset was served from cache. The request itself is consistent with an ordinary browser loading a public page. A single event does not identify the visitor, prove manual source inspection or indicate a breach. The visitor IP is intentionally not copied into this repository report.

## 4. What is public by design

A visitor must receive rendered HTML, public CSS, JavaScript, images and other static assets to use the site. Text, images, public casino research data and compiled interface code can therefore be copied or scraped. A private GitHub repository prevents anonymous access to the source repository; it does not make the rendered website's content secret.

Do not put API tokens, passwords, tax account credentials, private keys, unreleased documents or other confidential data into browser-delivered code or public pages. Treat all client-side variables and static assets as public.

## 5. Defensive changes proposed in this PR

- Add Cloudflare Workers static-asset security headers via `public/_headers`: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and HSTS.
- Add `X-Robots-Tag: noindex` for `workers.dev` Preview URLs so preview hosts are not intended for search indexing.
- Add a minimal `/.well-known/security.txt` to provide a responsible vulnerability-reporting contact.

Cloudflare documents `public/_headers` as the supported way to configure response headers for Workers static assets. Header values still need to be confirmed in the deployed Preview response before this change is treated as verified.

A strict Content Security Policy has deliberately not been added in this PR. It should be introduced only after the complete set of scripts, styles, image hosts, fonts and browser connections is inventoried, preferably beginning with a report-only policy to avoid breaking the site.

## 6. Limitations and next checks

Not verified in this review:
- full Cloudflare Security Events history for 7 or 30 days, all request details, WAF configuration or rate-limiting rules (authenticated account access was not available);
- Cloudflare API tokens, dashboard access list, account 2FA, Git integration/build token state or secrets stored in account settings;
- response security headers as observed over the network after the new `_headers` file is deployed;
- every public JavaScript/CSS bundle across all routes;
- production browser storage and all third-party request behaviour in a live browser session;
- external scanning, vulnerability exploitation or data exfiltration tests.

Recommended owner actions:
1. Keep GitHub repository visibility Private and enable GitHub secret scanning/push protection where available.
2. Use a dedicated, least-privilege Cloudflare API token for build integration; rotate it if it was ever exposed outside the private dashboard or shared with an untrusted party.
3. Enable two-factor authentication on GitHub and Cloudflare.
4. Review Cloudflare Security Events for repeated requests from the same source and paths; block or rate-limit only when there is a pattern of abusive behaviour.
5. Treat the public site's published text and images as copyable; keep confidential data out of the site.
6. Re-run the header and asset checks after the Preview deployment; only then consider Production rollout.

**Conclusion:** No exposed secret or private-source leak was identified in the checked scope. The reported request is not, by itself, evidence of theft or compromise. More complete account-side log and configuration review remains necessary for a higher-confidence assessment.


## 7. Follow-up browser-code review and hardening — 11 November 2026

A second targeted pass reviewed the two browser scripts, shared layout, roulette components, homepage templates, casino research data and the main style sheets on the PR branch. The reviewed set includes the external asset hosts `fonts.googleapis.com`, `fonts.gstatic.com` and `images.pexels.com`. Many other external URLs in casino data are ordinary visitor-clicked source links; they are not themselves evidence of browser-side script execution or automatic third-party requests.

The roulette script had one use of `innerHTML` to recreate a decorative status indicator and append a state label. The label values at the call sites are fixed English/German interface strings, not visitor input, so the reviewed use did not show a user-controlled injection path. It has nevertheless been replaced with `document.createElement`, `replaceChildren` and a text node so untrusted strings cannot be interpreted as markup at this point.

In the selected source set reviewed during this pass, no `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `localStorage`, `sessionStorage` or `document.cookie` use was found. The pages use inline style attributes / component styles, Google Fonts and Pexels images. No iframe or visitor-submission form was found in the selected templates. This is a bounded source review, not proof about every route, browser extension, Cloudflare-level processing or third-party server log.

The static-asset header configuration has been extended with `Cross-Origin-Opener-Policy: same-origin` and `X-Permitted-Cross-Domain-Policies: none`. Fingerprinted Astro assets under `/_astro/*` now receive a one-year immutable browser cache policy. Existing frame, MIME-sniffing, referrer, permissions, HSTS and workers.dev noindex headers are retained.

A Content Security Policy has deliberately not been enforced yet. The site uses bundled module scripts, component styles / inline style attributes, Google Fonts and externally hosted Pexels images. A correct policy needs a rendered-page resource inventory and runtime verification; adding a guessed restrictive policy could disable site features. Do not treat CSP as configured. The next step is to use a live browser/network capture, then introduce a tested policy (preferably report-only first if a reporting endpoint is available).

**Verification status:** the change is committed to the PR branch. Cloudflare Preview and actual response-header verification must be repeated for the new commit. GitHub Actions is still not a reliable code check while GitHub blocks runner startup for the account's payment/spending-limit issue.


A small privacy/performance cleanup removed the duplicate Google Fonts CSS `@import` from the global stylesheet. The shared document layout continues to load the same font family through its existing stylesheet link, so the site's current typography is retained while avoiding the duplicate declaration. This does not make font delivery self-hosted: requests to Google Fonts and its font CDN remain part of the current third-party asset inventory and must be disclosed/assessed in the final privacy notice.


## 8. Dependency-maintenance controls — 11 November 2026

The CI workflow's two external GitHub Actions (`actions/checkout` and `actions/setup-node`) are now pinned to the commit SHAs currently referenced by their official `v4` release tags, rather than mutable major-version tags. This reduces the risk that a tag movement silently changes the third-party action code used by CI. The workflow still cannot validate changes while GitHub prevents runner startup for the account's billing/spending-limit restriction.

A weekly npm Dependabot version-update configuration has been added at `.github/dependabot.yml`. It will start monitoring direct dependencies after this configuration reaches the repository's default branch. Dependabot security alerts and automated security update PRs are separate repository settings; verify that the dependency graph, Dependabot alerts and Dependabot security updates are enabled under repository Settings → Security & quality.

**Dependency reproducibility remains open:** no `package-lock.json`, `npm-shrinkwrap.json`, `bun.lock` or other package-manager lockfile exists in the reviewed tree. The hosting build currently resolves packages during each build, and the GitHub workflow uses `npm install`. A committed lockfile and a single consistent package manager / frozen install command should be added once a clean build can be generated and verified; this review did not fabricate a lockfile or claim that dependency versions are fully reproducible.


## 9. Mobile navigation accessibility — 11 November 2026

A source review found that the CSS-collapsed mobile navigation panel remained focusable by keyboard while visually closed. The mobile menu now starts with the HTML `inert` attribute and removes it only while expanded, preventing hidden links from receiving keyboard focus or appearing in the accessibility tree. The toggle button is associated with the panel via `aria-controls`; the mobile language links expose the current language using `aria-current="page"`; pressing Escape closes an open menu and returns focus to the toggle button. The visual open/close animation remains unchanged.

The code change is pending the latest Cloudflare Preview build. Browser-based keyboard and screen-reader testing should still be performed on mobile widths after Preview deployment; source markup alone is not a substitute for assistive-technology testing.


## 10. Motion-library loading optimisation — 11 November 2026

The shared site-motion module previously statically imported GSAP and ScrollTrigger at module scope. Although the animation code was skipped when `prefers-reduced-motion: reduce` or the browser's Save-Data signal was active, the static imports could still cause the animation library to be included in the common client bundle. The imports are now dynamic and occur only inside the existing motion/data-saving guard. This allows users who request reduced motion or data saving to avoid downloading GSAP and ScrollTrigger altogether. The animation behaviour for users who allow motion is otherwise unchanged.

This is a source-level optimisation; final chunk output and transfer sizes must be confirmed from the latest successful Cloudflare Preview/build. No numeric performance improvement is claimed before measuring the emitted assets.
