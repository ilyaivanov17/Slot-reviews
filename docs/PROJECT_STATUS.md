# Slot Reviews — Live Project Status

**Last verified checkpoint:** 2026-11-18 10:20 UTC  
**Repository:** `ilyaivanov17/Slot-reviews`  
**Production:** https://slot-reviews.com  
**Base branch:** `main`  
**Purpose:** operational handoff ledger. Recheck live GitHub/Cloudflare/public state before relying on any dated status below.

> Update this file in the same PR as any material project change. “DONE” means verified, not merely implemented.

## 1. Current snapshot

| Area | Status | Verified state / caveat |
| --- | --- | --- |
| Production baseline | DONE | PR #66 merged as `ac8593a69da7aa8b31d4f576e37d70b33c54a7ac`; Cloudflare Workers Production check succeeded (Build `7247bf5b-5134-4820-9205-546c9dde6cc5`, Worker Version `2609b7d2-5a27-4da9-8f98-1e2def9f1981`). |
| Stage 1 host / sitemap integrity | MONITOR | Redirects, path preservation, robots, 45-URL sitemap, and EN/DE canonical metadata confirmed by owner-run checks. Waiting for post-release GSC download and URL Inspection. |
| Stage 2 regulator evidence | DONE — gaps preserved | PR #66 shipped bilingual corrections; Issue #64 closed after explicitly preserving unresolved entity/domain/regulator boundaries. |
| GitHub Actions CI | BLOCKED | Repeated `Site checks` runs fail before any step: `runner_id=0`, empty runner name, `steps=[]`; see #52. |
| Sitemap / Search Console | MONITOR | Exact sitemap row returns 40 submitted, 0 errors/warnings; last Google download 16 Nov, before 18 Nov release. Live sitemap/build each show 45; wait for recrawl. |
| Responsive visual QA | OPTIONAL / BLOCKED | Automated viewport tests passed on PR #62 and six EN/DE casino Preview routes were manually approved for PR #66. The eight PR #62 screenshot images have not been independently inspected here. |
| Stage 3 guide parity | IN PROGRESS | PR #67 adds the EN/DE bonus-calculator parity fix; Cloudflare Preview build succeeded for head `2958365`; owner Codespaces tests and route-level visual review pending. |

## 2. Production baseline — verified

### Latest known release — PR #66

- PR #66: [Clarify Irish and Gibraltar casino licence evidence](https://github.com/ilyaivanov17/Slot-reviews/pull/66) — merged 18 November 2026.
- Source head: `6294791561f74c763a8b0754f48a7ed345fa0d31`.
- Merge commit / current `main`: `ac8593a69da7aa8b31d4f576e37d70b33c54a7ac`.
- Cloudflare Workers Production check: **Success** at 2026-11-18 09:58:26 UTC.
- Build ID: `7247bf5b-5134-4820-9205-546c9dde6cc5`.
- Worker Version ID: `2609b7d2-5a27-4da9-8f98-1e2def9f1981`.
- Build record: https://dash.cloudflare.com/1fccc5f742c1e4bb43b2f592c6a2c55e/workers/services/view/slot-reviews/production/builds/7247bf5b-5134-4820-9205-546c9dde6cc5
- Owner-run Codespaces validation on source head `6294791`: full `npm test` **168/168 Playwright passed**; focused Regulatory Watch tests 2/2; Astro check 0 errors / 0 warnings / 5 hints; build 64 pages; sitemap 45 indexable URLs; SEO, editorial/internal-link and CSS audits passed; `git diff --check` clean.
- The owner visually approved all six EN/DE casino-profile Preview routes. This was human visual review of PR #66 Preview; it does not complete the separate optional screenshot review for PR #62.
- GitHub Actions `Site checks` still fails before executing steps, even on the merge commit. This is tracked in #52 and is not a project-test result.

Previous production baseline PR #62 remains relevant for the responsive header/tablet change; PR #56's German checklist wording remains shipped. Do not treat older build IDs as the latest release.

## 3. Active work

### PR #67 — German bonus wagering calculator parity (in progress)

- **Status:** OPEN — source and bilingual Playwright coverage added; Cloudflare Preview build succeeded for current head; owner-run test and route-level visual acceptance pending.
- **PR:** https://github.com/ilyaivanov17/Slot-reviews/pull/67
- **Branch:** `docs/status-checkpoint-2026-11-18` (also carries the current roadmap/status refresh).
- **Current head at this checkpoint:** `fa3c6c17e26a3e33f9099c25ccf118738e705830` (latest test selector fix).
- **Change:** the English bonus-terms guide already provides an interactive calculator for bonus amount, deposit amount, wagering multiplier and calculation basis. The German guide previously supplied static examples only. A German-localized equivalent now uses the same calculation logic and safeguards, with localized field labels, number formatting, error messages and disclaimers.
- **Tests added:** two Playwright cases exercise both locale routes, initial calculation, multiplier change, combined deposit+bonus basis, disabled/enabled deposit field and negative-value validation.
- **Files:** `src/pages/de/guides/bonus-terms.astro`, `tests/site.spec.mjs`, `docs/PROJECT_STATUS.md`, `docs/PROJECT_ROADMAP.md`.
- **Owner-run first validation (user-supplied output, earlier head before selector fix):** `astro check` 0 errors / 0 warnings / 5 hints; build 64 pages and generated 45 sitemap URLs; SEO, editorial-link and CSS audits passed; full `npm test` then started 170 Playwright tests, but the supplied terminal excerpt ended before the final test summary. The initial focused run was executed before a fresh build, so Wrangler served the previous `dist` and the DE calculator markup was absent in that stale output. The English test also had an ambiguous accessible-name locator (the select's selected option contains the field label text). Both findings are addressed in the latest test commit: the focused tests now use stable field IDs. This chat did not run these commands.
- **Cloudflare Preview build:** **Success** for application source commit `aacfde23f959b37ee0c1f5fefa7aa1a7b2138508`; Build ID `1abc3b08-53bf-4bb2-9d11-7d3a116d2765` (Preview environment). The subsequent commit `fa3c6c1` changes only Playwright locator assertions, not application source. [Build details](https://dash.cloudflare.com/1fccc5f742c1e4bb43b2f592c6a2c55e/workers/services/view/slot-reviews/production/previews/docs-status-checkpoint-2026-11-18/builds/1abc3b08-53bf-4bb2-9d11-7d3a116d2765). Current route-level visual review is still pending; this chat's web fetch could not open the Worker Preview hostname.
- **GitHub Actions:** run `44287276570` failed before steps; `runner_id=0`, empty runner name, `steps=[]`. Tracked in #52.
- **Production:** no Production deploy or merge.

### PR #56 — German review checklist language clarity (completed)

- **Status:** DONE — merged and verified in Production.
- **PR:** https://github.com/ilyaivanov17/Slot-reviews/pull/56
- **Branch:** `fix/de-checklist-language-clarity`
- **Head SHA:** `0f2f1888385dab8a84a1421e58de57b9faed9995`
- **Merge commit:** `e03d846189ab686f2c208a3ed9b550e458e46275`
- **Changed files:** `src/pages/de/faq.astro`, `src/pages/de/methodology.astro`.
- **Change:** German FAQ clearly labels the interactive evidence checklist as English-language and explains that the tool is currently English-only; German methodology now has a corresponding callout.
- **Preview:** Cloudflare build and deployment succeeded. Preview URL: https://fix-de-checklist-language-clarity-slot-reviews.trubnikovegor207.workers.dev. Build ID `56d49d9c-4e25-4263-8eb5-200e5e4e1ae1`. Deployment ID: `e580294e-8782-4618-af3d-9ad8e29b9253`.
- **Preview validation:** rendered HTML fetched for DE FAQ and methodology; FAQ label includes “(auf Englisch)” and the explicit note “Das Werkzeug ist derzeit nur auf Englisch verfügbar.” Methodology callout also labels the destination as English. The English checklist destination is reachable. EN FAQ/methodology fetched as parity controls. EN/DE canonical and OG URLs point to Production canonical routes; locale metadata is `en_GB` / `de_DE`.
- **GitHub Actions:** run `43924703591` / job `133500954913` failed before steps; `steps: null`, `logs_url: null`; no tests ran. Tracked under #52.
- **Production:** Cloudflare Production build succeeded (build ID `8f1a8242-9a6d-4eac-9be4-f6b8f08ea1a1`, Version ID `e13c89be-a561-4f44-9dee-b8c3014d7664`). A fetch immediately after merge returned the old FAQ label while deployment was still running; a second fetch after Success confirmed the new copy on both routes.
- **Final verification:** Production DE FAQ and methodology both fetched after build Success; FAQ note/label and methodology callout present; canonical/OG self-canonical and `de_DE` confirmed. No screenshot-based visual QA was performed.
- **Next:** none for PR #56; keep general responsive QA #54 tracked separately.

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

1. **#63 / #53 — URL Inspection and recrawl:** inspect representative indexable URLs in Google Search Console (EN homepage, DE homepage, FAQ EN/DE, guide hub and one important guide); record user-declared canonical, Google-selected canonical and indexing status. Re-read the exact sitemap row after `last_downloaded` advances beyond 18 November 2026.
2. **#52 — runner allocation:** leave CI config unchanged; investigate account runner/budget/support only when the owner has a usable GitHub billing/support path or a naturally triggered job obtains a non-zero runner ID.
3. **PR #67 — localized calculator validation:** run the two focused EN/DE calculator tests and full `npm test` in Codespaces; inspect the current-head Preview for desktop/mobile layout and German labels. This is a narrow parity correction, not new content or SEO scaling.
4. **Stage 3 discovery — guide-cluster review:** after URL Inspection is recorded, audit the six existing guide topics for distinct intent, first-party evidence, EN/DE parity, source dates and genuinely useful next-step links. Do not publish thin pages or scale based on the current low-volume GSC sample.
5. **#54 — optional visual QA:** inspect the PR #62 EN/DE screenshot set when a free/local browser workflow is available; keep screenshot-level verification separate from automated Playwright results.
6. **Measurement readiness:** do not add analytics or affiliate event tracking until a privacy-conscious measurement plan and disclosure review are approved.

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
