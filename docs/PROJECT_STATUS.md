# Slot Reviews — Live Project Status

**Last verified checkpoint:** 2026-11-18 06:14 UTC  
**Repository:** `ilyaivanov17/Slot-reviews`  
**Production:** https://slot-reviews.com  
**Base branch:** `main`  
**Purpose:** operational handoff ledger. Recheck live GitHub/Cloudflare/public state before relying on any dated status below.

> Update this file in the same PR as any material project change. “DONE” means verified, not merely implemented.

## 1. Current snapshot

| Area | Status | Verified state / caveat |
| --- | --- | --- |
| Production baseline | DONE | PR #55 merged; Production build reported successful; EN/DE Editorial Updates pages fetched and checked. |
| German checklist language clarity | DONE | PR #56 merged; Cloudflare Production build succeeded; live DE FAQ/methodology content and canonical/OG verified. |
| GitHub Actions CI | PARKED / MANUAL FALLBACK | No budget allocated to diagnose hosted-runner failures. Run the full suite manually in Codespaces and record the output before each merge. |
| Sitemap / Search Console | MONITOR | 18 Nov connector check: 40 submitted vs 45 current indexable URLs; last downloaded 16 Nov; 0 errors/warnings. |
| Responsive visual QA | BLOCKED | Source-level review only; real screenshot/viewport/keyboard QA not completed. |
| Project operating documentation | DONE | PR #57 merged as `45bd371`; AGENTS.md and both docs files fetched and confirmed on main. |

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

**Decision (18 Nov 2026): PARKED — no budget for paid diagnostics or hosted-runner troubleshooting at this stage.** Leave `.github/workflows/ci.yml` unchanged. Use the Codespaces manual validation procedure below; revisit hosted CI only when budget/time is allocated or GitHub provides a clear recovery signal.

Additional diagnosis checkpoint (2026-11-16):
- GitHub Status showed Actions **Operational** and no incident reported on Nov 16. This does not rule out account-level billing restrictions or intermittent runner dispatch faults.
- Public GitHub Community posts from other private repositories report the same `runner_id=0`, no steps and missing logs signature. These are reports, not authoritative diagnoses for this repository.
- Official GitHub billing documentation says standard hosted runners in private repositories draw from monthly included compute; budgets with “Stop usage when budget limit is reached” can block hosted-runner usage. This is a diagnostic lead only, not a confirmed cause here.
- The exact failure annotation is not exposed by the available repository tool responses, and account billing usage/budget cannot be inspected from this session. Do not assume billing exhaustion or change the workflow without evidence.
- References: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [GitHub budgets](https://docs.github.com/en/billing/how-tos/set-up-budgets), [GitHub Status](https://www.githubstatus.com/).

### #53 — Verify Google Search Console sitemap refresh

**Status: MONITOR**

Latest connector recheck (2026-11-18):
- Property: `sc-domain:slot-reviews.com`.
- Sitemap: `https://slot-reviews.com/sitemap.xml`.
- GSC submitted URLs: 40 (unchanged).
- Last submitted: 2026-11-10 14:33:48 UTC.
- Last downloaded by Google: 2026-11-16 07:04:48 UTC (no later fetch recorded as of 18 November).
- Errors: 0; warnings: 0.
- Current live sitemap: 45 URLs, all HTTPS on `slot-reviews.com`.
- Difference: 5 URLs, explained by pages added to Production after Google's last download: PR #39 added `/regulatory-watch/` and `/de/regulatory-watch/`; PR #44 added `/review-checklist/`; PR #46 added `/faq/` and `/de/faq/`. These five routes are present in the live sitemap and were checked in Production. Keep monitoring until a later Google download reports 45 submitted URLs.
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
- Browser automation remains blocked: the 18 Nov visual QA attempt did not start because the TinyFish wallet balance was `-$0.344`. No screenshots or live viewport/keyboard results were produced. Do not top up or purchase on the user's behalf.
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

1. **CI #52:** diagnose the pre-runner failure using the exact GitHub check annotation and repository-owner billing usage/budget when available; do not change workflow config blindly.
2. **Visual QA #54:** arrange real browser screenshots and keyboard checks once browser automation is available; source review is not enough.
3. **GSC #53:** recheck after the next sitemap download and reconcile 40 submitted vs 45 live URLs.
4. Continue the next highest-impact trust/SEO/UX audit and add the selected task to this ledger before implementation.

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

**Status: MERGED into `main` on 18 November 2026; owner-run `npm test` passed (150/150 Playwright); Cloudflare Workers Build for the merge commit succeeded.**

- Implementation branch before merge: `fix/casino-regulatory-evidence-implementation`; tested source head `c6e646673d06ea24e34b6e0f4dc95d7f8717fd0f`, based on main `b2f11b97f9d79ab4592c821a49db933136bf1612`. The audit report from PR #59 was kept separate.
- PR #60: [Fix casino regulatory evidence and market data consistency](https://github.com/ilyaivanov17/Slot-reviews/pull/60) — merged by squash on 18 November 2026 as `3631fd82c91e2b44265b9cbc6d6201ed7277bccb`. Audit PR #59 remains separate, open and unmerged.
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
- Local execution results (owner-run in Codespaces, 18 November 2026): `npm test` passed end-to-end. Astro check: 0 errors / 5 hints; build: 64 pages / 45 indexable sitemap URLs; SEO, editorial, CSS audits passed; Playwright: 150 passed / 0 failed. This is owner-provided terminal output, not execution from this chat.
- Execution boundary: this chat does not have a Codespaces terminal attachment. GitHub repository operations were performed through the GitHub integration; the owner ran `npm test` in Codespaces and supplied the complete output.
- Cloudflare Workers Build on the merge commit completed Success: build ID `7ba08255-f39a-4e3b-9ddc-3950cadd359c`, Worker Version ID `8d11e3e1-db01-4c6d-8f7b-19713d0cacc6`. The Cloudflare integration reports automatic deployment on merge; no manual `npm run deploy` command was run. PR #59 was not merged.
- Next step: address CI runner allocation blocker #52, complete the real screenshot/keyboard responsive QA #54 when a browser session is available, and continue monitoring Search Console #53. PR #60 is complete; PR #59 remains open and separate.


## 10. Post-merge checkpoint — 18 November 2026

- **Implementation merge:** PR #60 was squash-merged into `main`; merge commit `3631fd82c91e2b44265b9cbc6d6201ed7277bccb`. Main now points to this commit. PR #59 (the audit-only PR) remains open and unmerged.
- **Owner-run test evidence:** on exact source head `c6e646673d06ea24e34b6e0f4dc95d7f8717fd0f`, the owner ran `git pull --ff-only && npm test` in Codespaces. All steps passed; Playwright was 150/150. The five Astro hints and >500 kB Vite advisory were non-fatal.
- **Cloudflare after merge:** Workers Build on `main` succeeded (Build ID `7ba08255-f39a-4e3b-9ddc-3950cadd359c`; Worker Version ID `8d11e3e1-db01-4c6d-8f7b-19713d0cacc6`). Cloudflare's GitHub integration states it automatically deploys on merge. This session did not invoke `npm run deploy`; a separate route-by-route visual recheck after this build was not completed.
- **GitHub Actions #52:** push run [44249794775](https://github.com/ilyaivanov17/Slot-reviews/actions/runs/44249794775), initial job `134617384324`, failed before steps; retry attempt 2 / job `134617812796` did the same (`steps: null`, no logs). No cause is confirmed. **Decision: park this investigation until budget is available; do not spend on runner diagnostics or third-party browser automation.** Use manual Codespaces testing instead.
- **Search Console #53:** for `sc-domain:slot-reviews.com`, the root sitemap row still reports 40 submitted URLs, 0 errors, 0 warnings; last submitted 10 November 2026 and last downloaded 16 November 2026 07:04:48 UTC. The built sitemap contains 45 indexable URLs. No resubmission or Search Console setting change was made.
- **Responsive QA #54:** the 18 November browser automation attempt could not start because TinyFish reported a negative wallet balance of USD -0.344. No screenshots, viewport measurements or keyboard walkthrough were completed; keep the issue open.
- **CI, GSC and visual QA remain open:** do not mark them complete based on the successful local test suite or Cloudflare build alone.



## 11. Manual validation policy while hosted CI is parked

Effective 18 November 2026: no budget is allocated to investigate or repair hosted GitHub Actions runner allocation. Issue #52 remains open but parked; do not change workflow configuration or spend on external runner/browser services solely to make its status green.

For code changes, use the repository owner's Codespaces as the validation environment:
1. Start from the latest intended base and confirm the working tree is clean before switching or pulling.
2. Work on a dedicated topic branch; do not develop directly on `main`.
3. After pulling the latest branch changes, run `git pull --ff-only && npm test` (or the project's full `npm test` suite after the implementation changes) and retain the complete terminal output. The full suite includes Astro check, static build, SEO, editorial-link, CSS and Playwright tests.
4. Run `git diff --check` and inspect the final diff before opening/updating the PR.
5. Report manual Codespaces results separately from GitHub Actions status. A red Actions runner-startup job is not a project test result; a successful Cloudflare build is not a substitute for `npm test`.
6. Merge only after the manual suite passes and the PR diff/evidence have been reviewed. Keep CI issue #52 parked/open until a genuine runner recovery is demonstrated.

The owner-provided 18 November 2026 run for PR #60 is the initial example: `npm test` passed with 150/150 Playwright tests, Astro check 0 errors / 5 hints, build 64 pages / 45 sitemap URLs, and SEO/editorial/CSS audits all passed.
