# Slot Reviews — Live Project Status

**Last verified checkpoint:** 2026-11-18 — superseded by the current analysis checkpoint below  
**Repository:** `ilyaivanov17/Slot-reviews`  
**Production:** https://slot-reviews.com  
**Base branch:** `main`  
**Purpose:** operational handoff ledger. Recheck live GitHub/Cloudflare/public state before relying on any dated status below.

> Update this file in the same PR as any material project change. “DONE” means verified, not merely implemented.

## 1. Current snapshot

| Area | Status | Verified state / caveat |
| --- | --- | --- |
| Production baseline | DONE | Cloudflare Production Build 565d7991; main commit 43552c2; deploy successful; Worker Version ac2b7d97-dcc1-4d88-96c2-5c3d0a1f4a7a. |
| Casino regulatory implementation | DONE | PR #60 merged as 3631fd82; highest-priority corrections shipped. Remaining evidence follow-ups are tracked separately. |
| Responsive tablet correction | DONE | PR #62 merged as 43552c2; owner-run Codespaces npm test 162/162; Cloudflare Production deployment confirmed. |
| Responsive screenshot visual review | IN PROGRESS / OPTIONAL | Eight EN/DE screenshots generated at 1440/768/390/360; automated viewport, overflow, keyboard and reduced-motion tests passed; screenshot images not visually reviewed here. Issue #54 remains open. |
| Google Search Console / sitemap | MONITOR | Exact apex hostname, 28-day snapshot (21 Oct–15 Nov): 10 clicks / 152 impressions. Sitemap connector returned 80 submitted vs earlier tracker 40 vs 45 generated; errors/warnings 0; last download 16 Nov. Issue #53 remains open for reconciliation. |
| GitHub Actions CI | PARKED / MANUAL FALLBACK | Runner allocation fails before steps; no budget for paid runner diagnostics. Keep workflow unchanged; owner-run Codespaces validation is the accepted path. Issue #52 remains open. |
| Project analysis and roadmap | IN PROGRESS | New phased plan in docs/PROJECT_ROADMAP.md; Stage 1 hostname, indexing and sitemap integrity is next. |
## 2. Production baseline — verified

### Latest known release

- PR #56: **Clarify German access to the review evidence checklist** — merged.
- Merge commit: `e03d846189ab686f2c208a3ed9b550e458e46275`.
- Cloudflare Production build: **Success** at 2026-11-16 18:03:36 UTC.
- Build ID: `8f1a8242-9a6d-4eac-9be4-f6b8f08ea1a1`.
- Worker Version ID: `e13c89be-a561-4f44-9dee-b8c3014d7664`.
- Production routes fetched after build success:
  - `https://slot-reviews.com/de/faq/`
  - `https://slot-reviews.com/de/methodology/`
- The DE FAQ now labels the checklist “Interaktive Prüf-Checkliste öffnen (auf Englisch)” and states “Das Werkzeug ist derzeit nur auf Englisch verfügbar.” The DE methodology callout labels its checklist link as English-only. Both pages have self-canonical Production URLs and matching Open Graph URLs, with `de_DE` locale metadata.

Previous baseline PR #55 also remains verified: its EN/DE Editorial Updates pages and build ID `5af86683-2d40-454d-968f-92f0726aa1f0` were checked on 2026-11-16.

Do not treat this baseline as proof that later PRs have shipped.

## 3. Active work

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
- Multiple runs across earlier PRs and PR #56 failed before the first step.
- Runner ID absent/zero, empty runner name, no steps, no logs; some log endpoints returned 404/BlobNotFound.
- The workflow itself uses `ubuntu-24.04`, Node 22.23.4, `npm ci`, Playwright Chromium install, and `npm test`.
- These failures indicate runner startup/allocation, not a failing project test. They also do not mean tests passed.
- Do not change Node/Playwright/project dependencies to address a failure that occurs before runner startup.
- Do not repeatedly rerun identical jobs without evidence of GitHub recovery.

**Next:** check GitHub Actions status and a new naturally triggered run or a meaningful recovery signal. If a job reaches steps, inspect logs and then address actual test/build errors if any.

Additional diagnosis checkpoint (2026-11-16):
- GitHub Status showed Actions **Operational** and no incident reported on Nov 16. This does not rule out account-level billing restrictions or intermittent runner dispatch faults.
- Public GitHub Community posts from other private repositories report the same `runner_id=0`, no steps and missing logs signature. These are reports, not authoritative diagnoses for this repository.
- Official GitHub billing documentation says standard hosted runners in private repositories draw from monthly included compute; budgets with “Stop usage when budget limit is reached” can block hosted-runner usage. This is a diagnostic lead only, not a confirmed cause here.
- The exact failure annotation is not exposed by the available repository tool responses, and account billing usage/budget cannot be inspected from this session. Do not assume billing exhaustion or change the workflow without evidence.
- References: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [GitHub budgets](https://docs.github.com/en/billing/how-tos/set-up-budgets), [GitHub Status](https://www.githubstatus.com/).

### #53 — Verify Google Search Console sitemap refresh

**Status: MONITOR**

Last connector snapshot (2026-11-16 17:50:22 UTC):
- Property: `sc-domain:slot-reviews.com`.
- Sitemap: `https://slot-reviews.com/sitemap.xml`.
- GSC submitted URLs: 40.
- Last submitted: 2026-11-10 14:33:48 UTC.
- Last downloaded by Google: 2026-11-16 07:04:48 UTC.
- Errors: 0; warnings: 0.
- Current live sitemap: 45 URLs, all HTTPS on `slot-reviews.com`.
- Difference: 5 URLs, now explained by pages added to Production after Google's last download: PR #39 added `/regulatory-watch/` and `/de/regulatory-watch/`; PR #44 added `/review-checklist/`; PR #46 added `/faq/` and `/de/faq/`. These five routes are present in the live sitemap and were checked in Production. Keep monitoring until a later Google download reports 45 submitted URLs.
- Domain property contains other subdomains; do not mix them into the main host sitemap.
- A prior aggregate GSC query returned figures inconsistent with the page-level breakdown; treat performance figures as directional only until reconciled.
- Old `/authors/` routes redirect 301 to `/editorial-standards/`; HTTP homepage redirects to HTTPS. Those historical Search Console rows are not by themselves evidence of broken redirects.
- Production robots.txt points to sitemap; live sitemap excludes old authors paths and includes the editorial standards pages.
- EN/DE homepage, FAQ, and editorial standards canonical/OG/locale metadata were checked.

**Next:** re-read exact sitemap row after Google’s next download; compare the current live sitemap URL set with GSC submitted count and inspect any reported errors/warnings. Do not resubmit or alter sitemap without evidence.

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

1. **Stage 1 — hostname and indexation integrity:** verify apex/www and HTTP/HTTPS redirects, current live routes, canonical/hreflang, robots and sitemap.
2. **GSC #53:** reconcile the connector's 80 submitted count with the earlier 40 observation and the current 45-URL production sitemap; do not resubmit without evidence.
3. **Stage 2 — residual regulator evidence:** resolve or retain scoped caveats for 888 Eire/Gibraltar, Unibet Ireland/GRAI, Unibet/Gibraltar and Grosvenor/Ireland.
4. **#54:** optional human inspection of the eight responsive screenshots; automated tests already passed.
5. **#52:** remain parked; continue owner-run Codespaces tests and do not alter the workflow blindly.
6. **Stage 3 onwards:** improve the existing guide cluster after Stage 1; plan measurement only after privacy review; keep Spanish/French and new markets gated. See docs/PROJECT_ROADMAP.md.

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


## 10. Current analysis checkpoint — 18 November 2026

**This section supersedes any older status statements above that describe a pre-PR #60, pre-PR #62 or pre-Production state.** Sections retained from previous checkpoints are historical evidence unless explicitly updated here.

### Latest release and validation
- PR #60 regulatory implementation is merged in commit `3631fd82c91e2b44265b9cbc6d6201ed7277bccb`.
- PR #62 responsive tablet/header correction is merged in commit `43552c264a63c601681351aff04b8d26f34971f7`.
- Owner-run Codespaces `npm test` for PR #62: **162 passed / 0 failed**; Astro check 0 errors / 0 warnings (5 hints); build 64 pages / 45 indexable URLs; SEO, editorial, CSS audits passed; `git diff --check` clean.
- Cloudflare Production build `565d7991` from main `43552c2` completed successfully; `npx wrangler deploy` completed; Worker Version `ac2b7d97-dcc1-4d88-96c2-5c3d0a1f4a7a`. This deployment was confirmed by the owner-provided Cloudflare dashboard.
- Eight responsive screenshots exist for EN/DE at 1440, 768, 390 and 360px. Automated test assertions passed; manual visual inspection remains outstanding. Issue #54 stays open only for that optional inspection.

### Search Console checkpoint
- Connected property: `sc-domain:slot-reviews.com` (domain property; includes subdomains).
- Search Analytics was filtered to exact hostname `slot-reviews.com`, 28-day preset, dates 21 Oct–15 Nov 2026: 10 clicks, 152 impressions, derived CTR 6.58%. Query sample is too small for strategy conclusions. Other hostnames returned by the unfiltered domain property must not be attributed to the canonical publication.
- Exact sitemap row `https://slot-reviews.com/sitemap.xml` returned 80 submitted, 0 errors, 0 warnings; last downloaded 16 Nov 2026 07:04:48 UTC; last submitted 10 Nov 2026 14:33:48 UTC. Previous project/GSC observation was 40 submitted. Latest Production build generates 45 indexable URLs. **40 / 80 / 45 remains an unresolved discrepancy; do not choose one number or resubmit the sitemap until reconciled.**
- Windsor Search Console connection is read-only. It cannot submit sitemap or perform URL Inspection. No GA4 or Clarity connector was present in the connected-source inventory; no conversion/behaviour claims are made.
- A web search cache returned a six-month-old legacy-looking page on `www.slot-reviews.com`. That is stale search evidence only; no current live response was confirmed. Stage 1 must test all hostname/protocol variants before treating it as an active defect.

### Current operational decisions
- #52: PARKED because there is no budget for runner troubleshooting/paid CI. Keep workflow unchanged; manual Codespaces `npm test` is the agreed validation path.
- #53: MONITOR; update with the 80-vs-40-vs-45 discrepancy and keep open.
- #54: IN PROGRESS / OPTIONAL visual review only; do not claim screenshot inspection complete.
- PR #59: historical report-only audit created before PR #60. Do not merge unchanged; its primary findings were partly implemented by #60 and the remainder require a fresh follow-up record.
- PR #61: stale status-only update from before PR #62 and current Cloudflare deployment. Do not merge unchanged.
- New roadmap: `docs/PROJECT_ROADMAP.md`. Stage 1 (hostname, canonical, indexing and sitemap integrity) is next; Stage 2 closes remaining regulator evidence gaps; Stage 3 improves the existing guide cluster; Stage 4 evaluates privacy-conscious measurement; Stage 5 is controlled language/market expansion.
- This chat has no Codespaces terminal. No npm command, browser screenshot review, local git command or live HTTP redirect verification was executed by this session. The Codespaces test and Cloudflare release results above are owner-provided evidence.

### Stage 1 initial verification — 18 November 2026
- Source configuration on main `43552c2` reviewed: `robots.txt` allows crawling and points to the apex sitemap; `BaseLayout.astro` generates apex HTTPS canonical and matching `og:url`; hreflang is limited to published EN/DE editions; sitemap generator rejects non-apex canonical URLs and excludes noindex pages.
- Fresh search index snapshot (crawled 6 days ago) shows the current apex homepage and current `/guides/` hub. Older results for `www.slot-reviews.com/en` still show the previous slot catalogue, but are 4–6 months old and do not establish today's www response.
- Exact-host Search Console page rows (28-day snapshot): HTTP homepage 2 clicks / 53 impressions; HTTPS homepage 1 click / 71 impressions; legacy `/authors/` 2 clicks / 45 impressions. These are search URL rows, not live HTTP status results. Prioritise live redirect and URL Inspection checks.
- Direct response headers/redirect chains for the four host/protocol variants, live robots/sitemap fetch, and sitemap XML URL count remain NOT VERIFIED in this session. Browser automation wallet is USD -0.344; no paid tools were purchased. No DNS, Cloudflare or site source changes were made.
- Disposition: source-level SEO configuration appears consistent; make no redirect/DNS/canonical changes until the owner-run read-only checks in issue #63 establish a live defect.

### Next actions
1. Verify current Production behaviour for apex/www and HTTP/HTTPS variants, preserving paths and consolidating to apex HTTPS.
2. Reconcile the Search Console sitemap observations and inspect representative EN/DE URLs via Search Console URL Inspection.
3. Open and execute the focused Stage 1 issue; keep all code changes in a dedicated branch/PR with Preview and Codespaces checks.
4. Start the residual regulator-evidence follow-up only after the Stage 1 investigation has a clear scope.
5. Retain the manual Codespaces release gate; no Production merge/deploy without the owner's explicit approval.

See [docs/PROJECT_ROADMAP.md](PROJECT_ROADMAP.md) for the staged plan and acceptance criteria.


## 11. Stage 1 live redirect checkpoint — 18 November 2026

Owner-run Codespaces curl output confirms all requested host/protocol variants converge to the canonical apex HTTPS host:

- `https://slot-reviews.com/` → `200`.
- `https://www.slot-reviews.com/` → `301` to `https://slot-reviews.com/` → `200`.
- `http://slot-reviews.com/` → `301` to `https://slot-reviews.com/` → `200`.
- `http://www.slot-reviews.com/` → `301` to `https://slot-reviews.com/` → `200`.
- Path preservation is confirmed for www `/faq/`, `/de/` and `/casinos/pokerstars/`: each returns one 301 to the same path on apex HTTPS, then 200.
- No redirect loop or extra hop observed. Response server: Cloudflare.

**Stage 1 sub-result: hostname/protocol redirects PASS.** No redirect, DNS, Cloudflare or application-source change is justified by this evidence. The older www search result remains stale search-index evidence, not a live-host defect.

The sitemap file download itself succeeded. Its local XML count did not run because `python` is unavailable in the Codespaces shell; the count and uniqueness are still NOT VERIFIED. Retry with `python3`. Live `robots.txt`, representative canonical/hreflang and legacy `/authors/` responses, and Search Console URL Inspection also remain open. The 40 / 80 / 45 sitemap observations are still unreconciled.

Evidence was supplied by the repository owner from Codespaces in the 18 November 2026 conversation. This chat did not execute the curl commands. No Production code or infrastructure was changed.


## 12. Stage 1 follow-up — robots and locale metadata — 18 November 2026

Owner-provided Production output confirms:
- `robots.txt` permits crawling and points to the apex HTTPS sitemap.
- Legacy `/authors/` redirects once (301) to `/editorial-standards/`, which returns 200.
- EN and DE homepages have self-canonical plus reciprocal `hreflang=en`, `de` and `x-default`.
- EN and DE casino profile routes have apex HTTPS canonical and no hreflang. Source review confirms both profile templates deliberately pass `noindex={true}`; `BaseLayout` omits alternates for noindex pages. This is consistent with the current indexation policy and is not recorded as a defect.

Live sitemap XML parsing is still outstanding. The Python attempt failed with `ModuleNotFoundError: No module named 'xml'`; no sitemap count has been inferred. Search Console URL Inspection also remains unavailable through the connected read-only connector. No Production changes made.


## 13. Stage 1 live sitemap and metadata checkpoint — 18 November 2026

Owner-provided output from the downloaded Production sitemap enumerates 45 distinct URL entries (indexes 0–44), all on `https://slot-reviews.com`. No duplicates or alternate hosts are visible in the supplied list. This matches the latest Cloudflare Production build count of 45 indexable canonical URLs.

The live EN/DE homepage checks confirm self-canonical, matching `og:url`, and reciprocal `hreflang=en`, `de`, `x-default`. Casino profile URLs have apex HTTPS canonical and matching `og:url`, and explicitly emit `noindex,nofollow`; their lack of hreflang is intentional under the current BaseLayout rule for noindex pages. `robots.txt` and the legacy `/authors/` → `/editorial-standards/` redirect also passed.

The older project tracker count of 40 is superseded by the current 45-entry live sitemap/build evidence. Search Console still reports 80 submitted in the last connected snapshot (last downloaded 16 Nov 2026); the connector cannot explain the 80-vs-45 difference and cannot run URL Inspection. Do not resubmit the sitemap or alter it just to change that metric.

**Stage 1 status:** core host, redirect, robots, sitemap and representative metadata checks PASS. Keep the stage open pending explanation of the Search Console 80-vs-45 discrepancy and owner-run URL Inspection for representative priority routes. No Production source, DNS or Cloudflare change is indicated.
