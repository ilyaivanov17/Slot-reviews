# Slot Reviews — Live Project Status

**Last verified checkpoint:** 2026-11-19 — PR #78 source correction Preview failed; Production release remains blocked  
**Repository:** `ilyaivanov17/Slot-reviews`  
**Production:** https://slot-reviews.com  
**Base branch:** `main`  
**Purpose:** operational handoff ledger. Recheck live GitHub/Cloudflare/public state before relying on any dated status below.

> Update this file in the same PR as any material project change. “DONE” means verified, not merely implemented.

## Current implementation and release checkpoint — 19 November 2026

**Current main commit:** `3cbb06e3bb917bedfb5e83d596d8b0ee00d581c0`  
**Merged PR:** [#76 — evidence-led bilingual slot database](https://github.com/ilyaivanov17/Slot-reviews/pull/76)  
**Current diagnostic PRs:** [#77 — test Wrangler 4.162 against current slot database](https://github.com/ilyaivanov17/Slot-reviews/pull/77) and [#78 — keep directory data inside Astro frontmatter](https://github.com/ilyaivanov17/Slot-reviews/pull/78) (both Draft; not merged).

### Product implementation now on main

- EN/DE homepages, navigation, metadata and featured content are slot-first; previous casino/operator research, regulatory notes and roulette demo remain available as supporting sections.
- The catalogue contains 22 source-led game profiles across seven studios, seven bilingual provider profiles and 23 bilingual mechanic guides.
- Dedicated EN/DE slot-review methodology distinguishes provider-published facts, operator-specific game configurations and hands-on testing.
- RTP variants, maximum payouts, observed wins, feature-specific multipliers and max exposure are kept separate; missing RTP values are not inferred.
- Search/provider/mechanic filters, bilingual routes, canonical/hreflang and structured data are included. `npm run test:slots` is part of `npm test`.
- Casino review scores remain withheld until hands-on testing evidence is sufficient.

### Production release state

- PR #76 was squash-merged on 19 November 2026 as commit `3cbb06e3bb917bedfb5e83d596d8b0ee00d581c0`; the GitHub `main` branch points to this exact commit.
- Cloudflare Production Build [#7be6d333](https://dash.cloudflare.com/1fccc5f742c1e4bb43b2f592c6a2c55e/workers/services/view/slot-reviews/production/builds/7be6d333-54d8-4f88-b08b-aed8805d587c) completed as **failure**. It is not a successful release.
- The owner-provided log excerpt confirms Node.js 22.23.4 was installed, `npm clean-install` installed 298 packages, npm reported zero vulnerabilities, and `npm run build` entered Astro's “Building static entrypoints” stage. The excerpt ends before the failure message and exit code. The exact failing command/stage remains unconfirmed; do not infer an Astro compiler error from the truncated excerpt.
- GitHub Actions push run [44509297182](https://github.com/ilyaivanov17/Slot-reviews/actions/runs/44509297182), job `135509021052`, failed before any workflow step with `runner_id=0`, no runner name and `steps=[]`. No checkout, npm command, Astro build or Playwright test ran.
- A live fetch of `https://slot-reviews.com/` on 19 November still returned the previous casino-first homepage/navigation. The web fetcher could not verify the new deep routes; this is not recorded as a 404. Production is therefore **not confirmed updated**.
- Do not mark the slot-first Production launch complete until a successful Cloudflare Production build/deployment and live EN/DE route verification are recorded.

### Build and test constraints

- The owner reports no current access to GitHub Codespaces. This assistant session has no attached Node.js/terminal environment. Therefore `npm ci`, Astro Check, `npm run build`, sitemap generation, SEO/editorial/CSS/slot audits and Playwright have not been executed on current `main` by this session.
- GitHub Actions runner allocation remains blocked under [Issue #52](https://github.com/ilyaivanov17/Slot-reviews/issues/52). The issue records repeated `runner_id=0` / empty-step failures; its investigation was parked rather than resolved. Do not treat these red jobs as application test failures or as passing tests.
- Dependabot PR #72 (Astro 7.4.12) also produced a failed Cloudflare build `4607af49-a000-4133-a015-862305c89de7`; this does not establish that Astro 7.4.7 caused the failure.
- Dependabot PR #70 (Wrangler 4.162.0) had a successful Cloudflare Preview build `76b69085-b165-45c3-816e-a24a96808cba`, but it was based on pre-PR #76 code. It is not evidence that the new slot-first code builds with Wrangler 4.162.0.
- Draft PR #77 updates only Wrangler from 4.158.0 to 4.162.0 and applies the matching Dependabot lockfile resolution. Its current-head Cloudflare Preview build `89e0d2b7-4ef7-4eec-bbda-46087ffdd704` failed, so that version change did not resolve the current build blocker. No local npm tests have been run for it.
- Static source inspection then found a concrete Astro scope defect in all six slot/provider/mechanic directory pages: `canonicalUrl` (and provider/mechanic list variables) were declared after the closing frontmatter marker while being used in render/JSON-LD expressions. Draft PR #78 moves the existing declarations into frontmatter in the EN/DE route pairs. This is a plausible cause of static prerender failure, but the truncated Cloudflare log has not supplied the exact exception yet.

## 1. Current snapshot

| Area | Status | Verified state / caveat |
| --- | --- | --- |
| Production baseline | DONE | PR #74 merged as `a11aefa4842033dffd81c7e69f2471482664f46c`; all four EN/DE guide URLs now return the new calculators. PR #75 merged the evidence matrix docs as `7888fa20769ce03f1c34881f8a1b37df3b92bde9`. |
| Stage 1 host / sitemap integrity | MONITOR | Redirects, path preservation, robots, 45-URL sitemap and EN/DE canonical metadata confirmed by owner-run checks. Await post-release GSC download and URL Inspection. |
| Stage 2 regulator evidence | DONE — gaps preserved | PR #66 shipped bilingual corrections; Issue #64 closed after explicitly preserving unresolved entity/domain/regulator boundaries. |
| GitHub Actions CI | BLOCKED — infrastructure | Repeated `Site checks` runs fail before any step: `runner_id=0`, no runner name, `steps=[]`, no logs; see #52. Owner-run Codespaces validation passed on the calculator feature tree. |
| Sitemap / Search Console | MONITOR | Last known GSC download predates the 18 Nov release; live build generated 45 indexable URLs. Await next Google download and URL Inspection; do not resubmit without reason. |
| Responsive visual QA | FOLLOW-UP | Automated viewport tests passed. Live EN/DE page content fetched; separate screenshot inspection at 1440/390/360 px is not recorded. |
| Slot-first catalogue foundation | MERGED TO MAIN — PRODUCTION BLOCKED | 22 provider-sourced game profiles across seven studios, seven bilingual provider pages, 23 mechanic guides and dedicated EN/DE slot methodology are on main via PR #76. Cloudflare Production Build failed; deployment and new routes are not verified. Current diagnostic Preview experiment is Draft PR #77. |

## 2. Production baseline — verified

### Latest calculator release — PR #74

- PR #67 (German bonus-wagering calculator) merged to `main` as `58b9ff61dc272152f1314b28cd8bf539a80eaeb2`.
- PR #74 (EN/DE game-contribution and RTP / theoretical-margin calculators) merged to `main` as `a11aefa4842033dffd81c7e69f2471482664f46c`.
- PR #75 (first-seven casino evidence matrix documentation) merged as `7888fa20769ce03f1c34881f8a1b37df3b92bde9`; documentation-only, no application behaviour changed.
- Live Production HTML fetched after release and confirmed these four routes contain the expected calculators, localized labels/defaults and caution copy:
  - https://slot-reviews.com/guides/bonus-terms/
  - https://slot-reviews.com/de/guides/bonus-terms/
  - https://slot-reviews.com/guides/rtp-house-edge-volatility/
  - https://slot-reviews.com/de/guides/rtp-house-edge-volatility/
- Owner-run validation on the identical combined calculator feature tree (original PR #73 head `608d0f1`): `npm run build` passed (64 pages / 45 sitemap URLs); focused calculator tests 6/6; full `npm test` 174/174 Playwright; Astro Check 0 errors / 0 warnings / 5 hints; SEO, editorial/internal-link and CSS audits passed; `git diff --check` clean.
- Cloudflare Preview Build and Deployment reported Success for the same feature tree. Live Production HTML now contains those changes. This session did not independently record a Worker Version ID for the calculator release or screenshot-based viewport inspection.
- GitHub Actions `Site checks` remains blocked before its first step (`runner_id=0`, `steps=[]`, no logs); see #52. This is separate from the successful owner-run Codespaces suite.

Previous Production baseline PR #66 remains the verified regulator-evidence release (Build `7247bf5b-5134-4820-9205-546c9dde6cc5`, Worker Version `2609b7d2-5a27-4da9-8f98-1e2def9f1981`). Do not present that older Worker Version as the calculator release.

## 3. Latest completed release — bilingual educational calculators

### PR #67 — German bonus-wagering parity
- **Status:** MERGED to `main` as `58b9ff61dc272152f1314b28cd8bf539a80eaeb2`.
- Adds the German equivalent of the English bonus-wagering calculator with localized labels, number formatting, validation and disclaimers.

### PR #74 — game contribution and RTP calculators
- **Status:** MERGED to `main` as `a11aefa4842033dffd81c7e69f2471482664f46c`.
- Adds game-contribution and RTP / theoretical game-margin tools to EN/DE guides.
- Clean seven-file PR based directly on main; replaces the old stacked PR #73.
- The feature tree was validated by the owner: focused calculator tests 6/6, full suite 174/174, build 64 pages / sitemap 45, Astro Check 0 errors / 0 warnings / 5 hints, SEO/editorial/CSS audits and `git diff --check` all passed.

### PR #75 — first-seven casino evidence matrix
- **Status:** MERGED to `main` as `7888fa20769ce03f1c34881f8a1b37df3b92bde9`.
- Documentation only. Preserves all seven profiles as desk research / not rated and records per-profile source coverage, unresolved regulator/entity issues and the protocol for future hands-on reviews.
- Clarifies the 888 Eire / Gibraltar RGL 112 attribution as operator-published pending independent entity-level reconciliation.

### Superseded PRs
- PR #73 (stacked calculator branch) closed after feature changes were cleanly re-based and merged through #74.
- PR #69 (evidence matrix on old base) closed after documentation was cleanly re-based and merged through #75.
- PR #56 remains completed and shipped.

### Remaining visual and operational follow-up
- Live production HTML for all four EN/DE calculator-guide URLs was fetched and verified.
- Manual screenshot review at 1440 / 390 / 360 px is not recorded; automated responsive Playwright checks passed.
- GitHub Actions runner-allocation issue remains tracked in #52; workflow configuration was deliberately left unchanged.
## 4. Open issue tracker

### #52 — Investigate GitHub Actions runner allocation failures

**Status: BLOCKED / MONITOR**

Evidence:
- The PR #66 source-head run `44275458916` failed on both attempts before steps.
- The post-merge run `44280767852` on `main` commit `ac8593a` also failed in about two seconds.
- In all inspected jobs: `runner_id=0`, empty `runner_name`, and `steps=[]`. No repository command ran.
- Owner-run Codespaces `npm test` on the PR source head passed 168/168 Playwright tests.
- This signature confirms runner allocation failure before workflow code starts; the precise account/billing cause is still unknown.

Do not change Node, Playwright, package dependencies or workflow YAML to address a job that never starts. Do not repeatedly rerun identical jobs without a recovery signal. No workflow changes were made.

References:
- PR check run: https://github.com/ilyaivanov17/Slot-reviews/actions/runs/44275458916
- Post-merge check run: https://github.com/ilyaivanov17/Slot-reviews/actions/runs/44280767852
- GitHub Actions billing: https://docs.github.com/en/billing/concepts/product-billing/github-actions
- GitHub budgets: https://docs.github.com/en/billing/how-tos/set-up-budgets
- GitHub Status: https://www.githubstatus.com/

### #53 — Verify Google Search Console sitemap refresh

**Status: MONITOR — wait for a post-release Google download and URL Inspection**

Latest exact-row connector read (18 November 2026):
- Property: `sc-domain:slot-reviews.com`.
- Sitemap: `https://slot-reviews.com/sitemap.xml`.
- Submitted URLs: **40** (the earlier 80 observation did not recur in the exact targeted row).
- Errors: **0**; warnings: **0**.
- Last submitted: `2026-11-10T14:33:48.914Z`.
- Last downloaded by Google: `2026-11-16T07:04:48.828Z`.
- Owner-provided live XML enumeration: **45 distinct apex HTTPS URLs**, matching the current 45 indexable URLs from the build.
- Five routes were added after Google's last download: `/regulatory-watch/`, `/de/regulatory-watch/`, `/review-checklist/`, `/faq/`, `/de/faq/`.
- The last download predates the 18 November PR #66 Production release; wait for a new download before expecting the submitted count to catch up.
- The domain property also contains separate sitemaps for `beef.slot-reviews.com` and `instant.slot-reviews.com`. Filter Search Analytics to exact hostname `slot-reviews.com`; do not attribute their URLs or clicks to this publication.
- Exact-host 28-day Search Analytics targeted read returned 5 clicks / 221 impressions for `slot-reviews.com`. The volume is too small to infer stable query demand or conversion performance.
- Windsor's connector is read-only and cannot perform URL Inspection or submit sitemaps.

No sitemap resubmission or sitemap-code change is indicated. Do not infer an indexing failure from the stale pre-release download time.

**Next:** after Google's next download, re-read this exact sitemap row; use Search Console URL Inspection for representative indexable EN/DE URLs; record user-provided inspection outcomes.

### #63 — Stage 1 host, canonical and indexing integrity

**Status: MONITOR — core technical checks passed; URL Inspection / post-release re-crawl pending**

Owner-run Codespaces evidence recorded in [PR #65](https://github.com/ilyaivanov17/Slot-reviews/pull/65):
- Apex HTTPS, www HTTPS, apex HTTP and www HTTP converge to apex HTTPS; non-apex/protocol variants use one 301 hop.
- Representative www paths `/faq/`, `/de/`, `/casinos/pokerstars/` were preserved.
- Downloaded sitemap enumeration found 45 unique apex HTTPS URLs, matching the 45 indexable build count.
- Live robots.txt allows crawling and declares the apex sitemap.
- `/authors/` redirects to `/editorial-standards/`.
- EN/DE homepage self-canonical, matching `og:url`, and reciprocal `hreflang` were checked. Casino-profile pages intentionally carry noindex and are excluded from the sitemap/hreflang set.
- Current source on `main` still sets `astro.config.mjs` site origin and shared canonical/OG URLs to `https://slot-reviews.com`; sitemap generation filters noindex pages and rejects non-apex canonical origins.
- Public fetches in this checkpoint again resolved www and HTTP homepage variants to apex HTTPS, with matching content for HTTP paths `/faq/`, `/de/` and `/casinos/unibet/`.

No DNS, Cloudflare routing, redirect, canonical or sitemap change is indicated.

**Still open:** Google URL Inspection outcomes for representative indexable EN/DE routes and a Search Console sitemap download later than the 18 November Production release.

### #64 — Stage 2 regulator-evidence follow-up

**Status: DONE — Issue closed 18 November 2026 after evidence boundaries were preserved**

- PR #66 shipped English/German updates for 888 Eire, Unibet and Grosvenor, including six bilingual Playwright evidence-attribution assertions.
- 888 Eire's operator-published Gibraltar RGL 112 Casino/Poker assertion remains distinct from Gibraltar's regulator-listed Virtual Global Digital Services Limited entry; exact entity relationship unresolved.
- Unibet GRAI evidence is Remote Betting only; the stale Revenue number in operator disclosures is labelled, and no Irish casino licence or .ie Gibraltar domain scope is inferred.
- Grosvenor Ireland remains explicitly operator-stated only. Gibraltar's approved-brand record lists the brand and RGL 133/134 but not the website; no independent Irish authorisation or legal conclusion is claimed.
- A 15 November independent republication of GRAI register data showed betting categories but no Remote Gaming category; the direct GRAI public register page could not be fetched in this review. Treat that copy as context, not as a primary-source legal determination.
- PR #66 merge and Cloudflare Production evidence are recorded above. Issue #64 is closed because the remaining gaps are now visibly preserved in EN/DE rather than falsely presented as resolved facts.

### #54 — Complete responsive visual QA for bilingual Editorial Updates release

**Status: BLOCKED**

Source-level review recorded:
- Responsive breakpoints at 1000px, 760px, and 560px.
- At 760px: hero single-column, decorative artwork hidden, stats two columns, nav one column.
- At 560px: tighter entry/correction spacing and stacked date metadata.
- Reduced-motion handling disables timeline navigation/related-link transitions.
- `min-width: 0` on feed/entries; `overflow-wrap: anywhere` for inline code; visible `:focus-visible` styling.

Limitations:
- This is source inspection only.
- No real viewport overflow measurement, screenshots, or keyboard walkthrough completed.
- Browser automation was previously blocked by TinyFish browser wallet balance `-$0.344` at 2026-11-16T16:46:37Z. Recheck availability before scheduling browser QA.
- Do not describe this as visual QA complete.

**Next:** when a working browser session is available, capture EN and DE Editorial Updates at mobile (320/375/390), tablet, and desktop widths; check horizontal overflow, readable content, nav, timeline, focus order, keyboard use, reduced motion, and console errors. Attach evidence and close only after actual QA.

## 5. Recently completed technical SEO checks

**Status: DONE for the stated checkpoint; recheck after relevant routing/SEO changes.**

- HTTP homepage resolves to HTTPS.
- `/authors/` and `/de/authors/` redirect to their editorial-standards destinations.
- Redirect rules cover slash and no-slash variants in `public/_redirects`.
- Legacy authors paths absent from production sitemap.
- Editorial standards destinations return self-referencing canonical URLs.
- Live sitemap has 45 URLs, all HTTPS on `slot-reviews.com`.
- `robots.txt` allows crawl and points to the sitemap.
- EN/DE homepage, FAQ, editorial standards canonical/OG and locale metadata were checked.
- No code change was indicated for the observed HTTP/authors Search Console rows.

## 6. Project documentation rollout

**Status: DONE — merged and confirmed on main.**

- PR: https://github.com/ilyaivanov17/Slot-reviews/pull/57
- Branch: `docs/project-playbook`
- Squash merge commit: `45bd371aea2f0331ead43135a6a216496d83e6b5`.
- Files confirmed on `main` by fetching each path:
  - `AGENTS.md` — blob `45a2222c513edd61d27e42820e950e8b5296ad18`.
  - `docs/PROJECT_PLAYBOOK.md` — blob `2245f5bbc1c937a9867661db3586843ce0a53466`.
  - `docs/PROJECT_STATUS.md` — blob `b5362e38b7f9a6cd2df0139439cf5a2afe7dbab5` (status snapshot at the PR #57 merge; this file is being refreshed in PR #58).
- The documentation is reviewed; no application code changed. GitHub Actions attempts failed before steps and no tests ran; this is tracked in #52. The docs changes were manually fetched back and inspected.
- This assistant session has no Codespaces terminal integration. Documentation was committed through GitHub repository operations as a disclosed fallback; no local build/tests were run. Codespaces remains the prescribed primary environment for future code development.

Acceptance:
- [x] PR opened against main.
- [x] Markdown reviewed for accuracy and internal consistency; all three files fetched back and diff inspected.
- [x] PR merged after documenting the CI runner-allocation blocker.
- [x] Files confirmed on main.
- [x] This session followed the mandatory read/update protocol.

## 7. Prioritised next actions

1. **Cloudflare failure diagnosis:** obtain the full build output/exit code for failed PR #78 Preview build `27f15847-be4e-4535-a4f8-6bd5d2e27934`. The check-run contains no compiler text, and the owner-provided Production excerpt is truncated; exact root cause remains unknown.
2. **Inspect additional Astro routes:** continue a source-level pass for declarations or render-time variables outside frontmatter, and inspect the build/sitemap pipeline. Do not infer that the six-page fix resolved the build.
3. **Independent project validation:** when a local Node 22.23.4 environment is available, run `npm ci`, `npm run check`, `npm run build`, `npm test` and `git diff --check` on the exact PR head and retain complete outputs. Codespaces is currently unavailable to the owner; do not claim these checks passed.
4. **Preview/live verification:** after a successful Cloudflare Preview, verify EN/DE homepage, catalogue, provider, mechanic and methodology routes, canonical/hreflang, sitemap and responsive presentation. Only then consider a separate Production release.
5. **PR #77 — Wrangler experiment:** keep it separate and Draft; Wrangler 4.162 did not change the failing Preview result.
6. **#52 — runner allocation:** leave CI workflow unchanged; investigation remains parked unless the owner has a usable GitHub support/billing route or a naturally triggered job receives a non-zero runner ID.
7. Resume #63/#53 Search Console checks and the remaining evidence-led Stage 3 work only after the Production release blocker is resolved.

## 8. Session update template

Append or update a dated checkpoint using this structure:

```md
### YYYY-MM-DD — Session checkpoint
- Completed:
- Evidence (PR/commit/check/URL):
- Tests run and exact outcomes:
- Not run / limitations:
- Preview:
- Production:
- Blockers:
- Next actions:
```

Keep older material facts when useful, but remove stale claims when new evidence supersedes them. Never store credentials or secrets in this file.


## 9. Casino regulatory evidence implementation — 17 November 2026

**Status: Cloudflare Preview build SUCCESS and key EN/DE pages checked; draft implementation PR #60 open. Local command validation remains blocked.**

- Implementation branch: `fix/casino-regulatory-evidence-implementation`; final source head `9ac937a6a725eaa85246deb574c8cef6e9d5fecd` is based directly on main `b2f11b97f9d79ab4592c821a49db933136bf1612` plus the implementation commits. The branch diff against main contains the five implementation source files and this status ledger only; the audit report from PR #59 is not copied into this implementation PR.
- PR #60: [Fix casino regulatory evidence and market data consistency](https://github.com/ilyaivanov17/Slot-reviews/pull/60) — draft, open, not merged. Audit PR #59 remains separate, open and unmerged. Main has not been updated.
- Changed source files: `src/data/casinos.ts`, `src/data/great-britain-market.ts`, `src/i18n/german-casinos.ts`, `src/pages/de/casinos/[slug].astro`, and `src/components/MarketExplorer.astro`. The existing TypeScript model was sufficient; no broad model/schema refactor was required.
- PokerStars: UKGC account 39108 retains five Active remote licence activities, while the separate domain record lists `www.pokerstars.uk` as Inactive (checked 17 November 2026). The English and German profile and Great Britain Market Explorer state this separately. TSG Interactive Plc remains the operator-terms real-money contracting party; Stars Mobile Limited remains the play-money contracting party; neither replaces the UKGC licensee Stars Interactive Limited.
- Stake: the German licence ledger explicitly shows the CGA certificate as Active and the 5 November 2026 register as Assessment in progress, with a 9 June 2026 expiry date. This regulator conflict is retained without resolution. The 5 November register PDF was not re-extracted in this pass; its value is retained from the dated audit evidence.
- Betway Ireland: the GRAI issue date (30 June 2026, retained from the dated audit record) and Betway Ireland's operator-published date (1 July 2026, confirmed on the current operator site) remain side by side. The scope is Remote Betting / sports betting, not casino. The GRAI detail page could not be re-extracted in the current fetch, so the 30 June value is not described as a newly re-read field.
- 888 Eire: the RGL 112 Casino/Poker assertion is represented as a separate operator-published record. The German template displays its authority label as `Betreiberangabe (Gibraltar)` and the evidence badge says it was published by the operator, not independently confirmed. The Gibraltar regulator record independently identifies Virtual Global Digital Services Limited with RGL 112 (Gaming Operator), RGL 113 (Bookmaker) and the 888 Casino brand. The regulator record is not attributed to 888 Eire Limited.
- Unibet / Ireland: GRAI index entry a-0890 identifies Platinum Gaming Limited, but the accessible detail page did not expose an Irish licence number or activity; current Irish terms show `[xxx]`. Both remain UNVERIFIED. Gibraltar's regulator PDF separately records Platinum Gaming Limited under RGL 91/92, Unibet and `www.unibet.co.uk`; Irish terms state RGL 091/092 apply to customers outside the Republic of Ireland. No Irish GRAI permission is inferred. Company registration number 114100 is attributed to Unibet's operator terms, not independently verified against a corporate registry in this pass.
- Great Britain Market Explorer: the UKGC index says it was last updated 17 November 2026. Six exact domain records were rechecked on 17 November: `888casino.com` Active (apex; the profile's www host is not a separate row), `betway.com` Active, `leovegas.co.uk` Active (the www host is not a separate row), `www.unibet.co.uk` Active, `grosvenorcasinos.com` Active (the www host is not a separate row), and `www.pokerstars.uk` Inactive. The exact-domain query for `stake.com` did not return a reliable rendered result during this pass. Therefore the seven-profile snapshot `checkedOn` remains 16 November 2026; only the source-index date is 17 November. EN/DE refresh notes explain the limitation.
- Primary sources reviewed include the UKGC domain records for accounts 39028, 39372, 39198, 45322, 57924 and 39108; the UKGC business-register index; Betway Ireland's official homepage; Unibet Ireland terms; the Gibraltar Gambling Division register and the RGL/approved-brand PDFs for 888 and Platinum Gaming; the CGA live certificate; and the GRAI record a-0524. Current primary-source access limits and unresolved conflicts are recorded above and in the code-level source labels.
- Cloudflare Workers Build: **Success**, build ID `6da8a99b-2c77-4cbf-9c16-856c8517afc4`, for final source commit `9ac937a6a725eaa85246deb574c8cef6e9d5fecd`. Preview URL: https://fix-casino-regulatory-evidence-implementation-slot-reviews.trubnikovegor207.workers.dev. The subsequent status-ledger-only heads `ede1e535329be17b89a705ce3793799e7e7a058a` and `fd8f383912bb3c8f770c5b8c8bbc23963ab91ffb` also completed Cloudflare Workers Preview Builds successfully (build IDs `e151e274-7c05-487e-bbd7-512783e6eda7` and `df3e3970-a622-4623-a305-03c1a7d4420b`, respectively). The latest commit changes documentation only; no new route-level HTML check was performed after it. The earlier EN/DE route checks remain tied to the final source commit.
- Preview checks after the final source commit: rendered EN and DE routes for 888casino, Stake, Betway, Unibet and PokerStars; both Great Britain Market Explorer routes. Verified the operator/regulator distinction for 888, the German 888 label `Betreiberangabe (Gibraltar)`, Stake's two statuses, Betway's two dates, Unibet's German unverified fields and Gibraltar attribution, and PokerStars' separate licence/domain statuses. Canonical and Open Graph URLs on the checked routes point to the corresponding Production canonical routes. This was source/content/metadata validation, not screenshot-based visual QA.
- GitHub Actions runs `44110905969` / job `134135906090` and `44110926719` / job `134135975780` failed before job steps were created. The latest retry is run `44111486229` (attempt 2, run number 868), job `134262684850`, completed 17 November 2026 at 18:18:36 UTC: runner label `ubuntu-24.04`, `runner_id: 0`, empty `runner_name`, and `steps: []`; no runner logs were produced. No application tests ran. This remains consistent with the runner-allocation blocker tracked in issue #52. Two further `Site checks` runs triggered by the docs-only head `fd8f383912bb3c8f770c5b8c8bbc23963ab91ffb` also failed within seconds: run `44147472272` / job `134266418230` and run `44147485497` / job `134266464333`; both returned `steps: null` and `logs_url: null`, so no application commands executed. At the time of this checkpoint GitHub Status reported Actions Operational and no incident for 17 November; its history records a separate Actions / Pull Requests degradation on 16 November from 11:59 to 16:26 UTC, marked resolved. Neither fact establishes this repository's root cause; account billing remains unverified.
- Local execution results: `npm ci` — NOT RUN; `npm run check` — NOT RUN; `npm run build` — NOT RUN; `npm run test:seo` — NOT RUN; `npm run test:editorial` — NOT RUN; `npm run test:css` — NOT RUN; `npm run test:site` — NOT RUN; `git diff --check` — NOT RUN. No exit codes exist for commands that were not executed. A successful Cloudflare Workers Build is not reported as a substitute for these commands.
- Execution boundary: this chat does not have a Codespaces terminal attachment. The repository branch/commit state was checked through GitHub; `pwd`, local `git status`, `git branch -vv`, `git fetch origin main`, and local npm commands were not run in Codespaces. The source commits were pushed through the GitHub repository API as a disclosed fallback.
- Production: no Production deploy was run; `npm run deploy` was not run. Do not merge PR #60 or PR #59 from this session.
- Next step: open the implementation branch in the owner’s Codespace, run the requested npm commands individually, record each exit code and output, run `git diff --check`, fix any actual errors, and update PR #60. Keep both PRs open until those checks and human review are complete.


### 2026-11-18 — Post-PR #66 and Stage 1 checkpoint (10:20 UTC)

- Completed: PR #66 merged; Production Worker build succeeded; Stage 2 issue #64 closed with uncertainties explicitly preserved.
- Evidence: main commit `ac8593a69da7aa8b31d4f576e37d70b33c54a7ac`; Cloudflare Build `7247bf5b-5134-4820-9205-546c9dde6cc5`; Worker Version `2609b7d2-5a27-4da9-8f98-1e2def9f1981`.
- Tests: owner-run Codespaces `npm test` on source head `6294791`: 168/168 Playwright passed; focused tests 2/2; Astro 0 errors/0 warnings/5 hints; build 64 pages, sitemap 45; SEO/editorial/CSS audits passed; diff check clean.
- Preview: Cloudflare Preview for source head succeeded; owner visually approved all six EN/DE casino profile pages.
- Production: Cloudflare Workers Production check for merge commit succeeded. The owner reports the live site works.
- Search Console: exact apex sitemap row = 40 submitted, 0 errors/warnings, last downloaded 16 Nov (pre-release); live sitemap and build = 45 URLs. URL Inspection is still outstanding.
- Blockers: GitHub Actions still has pre-step runner allocation failures (`runner_id=0`, `steps=[]`); issue #52. URL Inspection requires the owner to use Search Console because the connected connector is read-only.
- Not run by this chat: no Codespaces terminal or local npm commands; no independent API URL Inspection; no screenshot inspection of the PR #62 image set.
- Next: collect EN/DE URL Inspection results, monitor GSC post-release sitemap download, begin Stage 3 guide-cluster review only after indexing evidence is recorded.


### 2026-11-18 — Guide-cluster parity audit and PR #67 update (10:30 UTC)

- Completed: reviewed all six existing English/German guide pairs and both guide hubs at source level.
- Finding: the English bonus-terms guide contained an interactive wagering calculator (bonus, deposit, multiplier and basis), while the German guide contained only static examples. This is a concrete feature-parity gap in existing content.
- Change proposed in PR #67: added a German-localized equivalent with matching arithmetic, disabled-deposit behaviour for bonus-only calculations, locale-specific number formatting, accessible live result region, localized validation text and the same non-promotional disclaimer.
- Tests added: two Playwright tests for EN and DE cover initial output, changed multiplier, combined basis, deposit control state and negative input handling.
- Tests not run by this chat. Owner-run focused and full Codespaces validation is pending on the current PR head; current-head Cloudflare Preview is also pending.
- No new pages, locales, markets, tracking, DNS, redirects, sitemap changes or Production actions.
- Stage 1 still awaits Google URL Inspection and a post-18-November sitemap download. The calculator parity fix does not depend on GSC demand and does not broaden publication scope.


### 2026-11-18 — PR #67 latest-head Preview build checkpoint (10:36 UTC)

- PR source/docs head: `aacfde23f959b37ee0c1f5fefa7aa1a7b2138508`.
- Cloudflare Workers Preview build: **Success**; Build ID `1abc3b08-53bf-4bb2-9d11-7d3a116d2765`.
- [Preview build details](https://dash.cloudflare.com/1fccc5f742c1e4bb43b2f592c6a2c55e/workers/services/view/slot-reviews/production/previews/docs-status-checkpoint-2026-11-18/builds/1abc3b08-53bf-4bb2-9d11-7d3a116d2765).
- This proves the branch built in the Preview environment, not that the UI has been manually inspected or Production deployed. The Worker hostname could not be fetched by this session.
- GitHub Actions run `44286335103` failed before the first step with `runner_id=0`, empty runner name and `steps=[]`; see #52.
- Owner Codespaces focused/full Playwright run and visual review of the DE bonus calculator remain pending.


### 2026-11-18 — Owner Codespaces first validation and Playwright correction (10:45 UTC)

- User ran the two focused bonus calculator tests before running `npm test`.
- Focused run findings:
  - EN test had an ambiguous `getByLabel('Bonus amount')` match because the selected option text “Bonus amount only” also contributes to the select's accessible name. Test assertions now use unique, stable input/select IDs.
  - DE calculator was absent from the pre-build `dist`. `playwright.config.mjs` starts `wrangler dev --local` against the static build output; because the focused test ran before `npm run build`, it served stale output from the earlier main build. This does not establish a missing component in the branch source; the German Astro source contains the widget.
- Fix committed in branch head `fa3c6c17e26a3e33f9099c25ccf118738e705830`.
- The subsequent `npm test` run successfully completed Astro check (0 errors, 0 warnings, 5 hints), production build (64 pages, 45 indexable sitemap URLs), SEO audit, editorial/internal-link audit and CSS audit. Vite emitted the existing >500 kB chunk-size warning.
- Playwright then started 170 tests; the user-provided excerpt did not include the final pass/fail summary. Do not mark the full suite as passed until that summary is supplied.
- Next validation order: `npm run build`, then focused calculator Playwright tests, then `npm test`, then `git diff --check`. The latest branch commit must be pulled before rerunning.


### 2026-11-19 — Post-merge Cloudflare diagnosis and Wrangler experiment

- Completed: verified PR #76 merge and that `main` points to `3cbb06e3bb917bedfb5e83d596d8b0ee00d581c0`; reviewed current check-runs and the public homepage.
- Evidence: PR #76 merge at 10:50:02 UTC; Production Build #7be6d333 failure; GitHub Actions push run #44509297182 / job #135509021052 failed before steps; live homepage still showed casino-first content at time of fetch.
- Owner-provided Cloudflare excerpt: initialization, clone, Node 22.23.4, dependency install (298 packages, 0 npm vulnerabilities) succeeded; `npm run build` entered “Building static entrypoints”. The excerpt stops there, so no exact error or exit code is known.
- Change in progress: PR #77 / branch `fix/wrangler-4-162-cloudflare-preview` updates Wrangler 4.158.0 to 4.162.0 and the matching lockfile as a narrow Preview experiment. This re-tests an update that had a successful Preview on an older code base against the current slot-first main.
- Tests: no `npm ci`, Astro Check, `npm run build`, `npm test`, audits, Playwright or screenshot QA run by this session. Codespaces access is currently unavailable to the owner; no terminal is attached to this assistant session.
- Preview: PR #77 awaits current-head Cloudflare result; the previous Astro 7.4.12 PR #72 Preview failed. Neither outcome is represented as a successful code validation.
- Production: no successful deployment is recorded. Stop further Production changes until the Cloudflare failure is understood and a successful current-head build/deployment is verified.
- Next: inspect PR #77 Cloudflare check; obtain full failing build output if it remains red; arrange a local Node 22.23.4 validation environment when possible; run full checks before any further release.


### 2026-11-19 — Astro directory frontmatter correction / PR #78

- Completed: reviewed the six bilingual slot/provider/mechanic directory page sources after the current-head Cloudflare Preview also failed with Wrangler 4.162.0.
- Finding: the six directory pages closed Astro frontmatter immediately after imports, then declared `canonicalUrl` in page markup even though JSON-LD render expressions referenced it. The provider pages also declared `providerList` there; mechanic pages declared `activeMechanics` there. Those identifiers were not in the Astro component's frontmatter scope.
- Change: PR #78 moves the existing declarations into frontmatter in `src/pages/slots/index.astro`, `src/pages/de/slots/index.astro`, `src/pages/providers/index.astro`, `src/pages/de/providers/index.astro`, `src/pages/mechanics/index.astro`, and `src/pages/de/mechanics/index.astro`. No facts, routes, JSON-LD values, or catalogue records are changed.
- Source verification: all six files were fetched back from the branch; declarations are now above the closing `---` marker. Compare against main reports one marker relocation in each file. This is source-level evidence only.
- PR: [#78 — keep directory page data inside Astro frontmatter](https://github.com/ilyaivanov17/Slot-reviews/pull/78), Draft, one commit, six Astro files plus this status ledger update.
- Tests: no Node terminal/Codespaces available; `npm ci`, Astro Check, `npm run build`, sitemap, audits, Playwright and screenshots have not run. A Cloudflare Preview result is pending at this checkpoint.
- Production: unchanged and still not confirmed updated. Do not merge or deploy until the exact Preview result and route verification are reviewed; arrange independent full tests when a local runtime is available.
- Next: inspect PR #78 Cloudflare check; if it fails, collect full exception and inspect the next actual failure rather than guessing; if it succeeds, verify EN/DE directory pages and JSON-LD, then run full npm checks in a local Node environment.


### 2026-11-19 — PR #78 Cloudflare Preview failure update

- New evidence: Cloudflare Workers Preview build `27f15847-be4e-4535-a4f8-6bd5d2e27934` for PR #78 head `4f3e66ce64016aa61aa9bfc96d946937dff2d0e4` completed as **failure** at 14:01 UTC. The GitHub check summary contains no compiler output/annotations and no Preview URL.
- Conclusion: moving the six directory-page declarations into Astro frontmatter corrects a real source-scope defect, but does **not** yet establish the cause of or fix the Cloudflare build failure.
- GitHub Actions jobs `135612233573` and `135612190291` also failed before steps (`steps=[]`, logs `BlobNotFound`); no test commands ran.
- Keep PR #78 Draft and unmerged. No Production deployment.
- Next: inspect the full Cloudflare log for build `27f15847-be4e-4535-a4f8-6bd5d2e27934`, continue source inspection only for concrete defects, then use a local Node 22 environment for Astro/build/test validation when available.
