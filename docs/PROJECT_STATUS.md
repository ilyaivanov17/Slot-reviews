# Slot Reviews — Live Project Status

**Last verified checkpoint:** 2026-11-16 18:04 UTC  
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
| GitHub Actions CI | BLOCKED | Repeated jobs failed before runner allocation/first step; no npm/Astro/Playwright tests ran in those attempts. |
| Sitemap / Search Console | MONITOR | The 5-URL gap is explained by five pages added after Google's last download; wait for a later download to confirm 45 submitted, 0 errors/warnings. |
| Responsive visual QA | BLOCKED | Source-level review only; real screenshot/viewport/keyboard QA not completed. |
| Project operating documentation | IN PROGRESS | This playbook/ledger/AGENTS instructions are being introduced in a docs PR; update to DONE only after PR merged and files confirmed on main. |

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

**Status: IN PROGRESS — PR #57 is open; not merged.**

- PR: https://github.com/ilyaivanov17/Slot-reviews/pull/57
- Branch: `docs/project-playbook`
- Current branch head: see the PR metadata; the ledger is updated with `[skip ci]` commits to avoid creating another runner-failure loop.
- Added files were fetched back from the branch and confirmed present.
- PR metadata: open and mergeable at last check; 3 files, 534 additions.
- CI runs `43923974990` / job `133498390373` and the latest run `43924336056` / job `133499667485` failed before steps; no project tests executed. This is consistent with issue #52, not evidence of a Markdown or application test failure.
- This assistant session has no Codespaces terminal integration. Documentation was committed through GitHub repository operations as a disclosed fallback; no local build/tests were run. Codespaces remains the prescribed primary environment for future code development.

Planned files:
- `AGENTS.md` — mandatory instructions to read playbook and status before work.
- `docs/PROJECT_PLAYBOOK.md` — product, architecture, Codespaces workflow, validation, SEO, editorial, release and handoff rules.
- `docs/PROJECT_STATUS.md` — this living task/status ledger.

Acceptance:
- [x] PR opened against main.
- [x] Markdown reviewed for accuracy and internal consistency; all three files fetched back and diff inspected.
- [ ] PR merged after appropriate review/checks (CI runner allocation remains blocked; no application tests ran).
- [ ] Files confirmed on main.
- [ ] Future sessions follow the mandatory read/update protocol.

## 7. Prioritised next actions

1. **PR #57:** complete documentation rollout by merging the reviewed docs-only PR; CI runner failure is documented and no app code is included.
2. **CI #52:** diagnose the pre-runner failure using the exact GitHub check annotation and repository-owner billing usage/budget when available; do not change workflow config blindly.
3. **Project docs:** after PR #57 is merged, confirm files on main and treat them as the operating source of truth.
4. **Visual QA #54:** arrange real browser screenshots and keyboard checks once browser automation is available; source review is not enough.
5. **GSC #53:** recheck after the next sitemap download and reconcile 40 submitted vs 45 live URLs.
6. After release blockers are under control, audit the next highest-impact trust/SEO/UX issue and add it to this ledger before implementation.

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
