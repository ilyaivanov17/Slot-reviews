# Slot Reviews — Live Project Status

**Last verified checkpoint:** 2026-11-16 (UTC)  
**Repository:** `ilyaivanov17/Slot-reviews`  
**Production:** https://slot-reviews.com  
**Base branch:** `main`  
**Purpose:** operational handoff ledger. Recheck live GitHub/Cloudflare/public state before relying on any dated status below.

> Update this file in the same PR as any material project change. “DONE” means verified, not merely implemented.

## 1. Current snapshot

| Area | Status | Verified state / caveat |
| --- | --- | --- |
| Production baseline | DONE | PR #55 merged; Production build reported successful; EN/DE Editorial Updates pages fetched and checked. |
| German checklist language clarity | IN PROGRESS | PR #56 open; source change prepared; no successful Preview or test run recorded. |
| GitHub Actions CI | BLOCKED | Repeated jobs failed before runner allocation/first step; no npm/Astro/Playwright tests ran in those attempts. |
| Sitemap / Search Console | MONITOR | The 5-URL gap is explained by five pages added after Google's last download; wait for a later download to confirm 45 submitted, 0 errors/warnings. |
| Responsive visual QA | BLOCKED | Source-level review only; real screenshot/viewport/keyboard QA not completed. |
| Project operating documentation | IN PROGRESS | This playbook/ledger/AGENTS instructions are being introduced in a docs PR; update to DONE only after PR merged and files confirmed on main. |

## 2. Production baseline — verified

### Latest known release

- PR #55: **Fix German editorial update parity** — merged.
- Merge commit: `6cd5a70bde62109f2516c2acdd38f06008f5c9fe`.
- Cloudflare Production build: **Success**.
- Build ID: `5af86683-2d40-454d-968f-92f0726aa1f0`.
- Build time: approximately 2026-11-16 16:45:04 UTC.
- Production routes fetched:
  - `https://slot-reviews.com/editorial-updates/`
  - `https://slot-reviews.com/de/editorial-updates/`
- The corrected policy/correction text appears in EN and DE; the DE methodology link was added. Canonical and OG URLs were checked against production URLs.

Do not treat this baseline as proof that later PRs have shipped.

## 3. Active work

### PR #56 — German review checklist language clarity

- **Status:** IN PROGRESS / awaiting validation.
- **PR:** https://github.com/ilyaivanov17/Slot-reviews/pull/56
- **Branch:** `fix/de-checklist-language-clarity`
- **Head SHA at last check:** `0f2f1888385dab8a84a1421e58de57b9faed9995`
- **Base SHA at last check:** `6cd5a70bde62109f2516c2acdd38f06008f5c9fe`
- **Changed files:**
  - `src/pages/de/faq.astro`
  - `src/pages/de/methodology.astro`
- **Change:** German FAQ now labels the interactive evidence checklist as English-language; German methodology page gains a corresponding callout and language caveat.
- **Why:** `/review-checklist/` exists in English; `/de/review-checklist/` returned 404. The German UI must not imply that the tool is translated.
- **Validation to date:** source inspection and route existence check. PR metadata showed open and mergeable at last check.
- **CI:** runs `43922874460` and `43922911016`; jobs `133494499154` and `133494622677` failed before steps/runner allocation. No tests ran. No successful Cloudflare Preview URL/result was surfaced in the inspected checks. Rechecked 2026-11-16: latest known run still shows `steps: null`, `logs_url: null`.
- **Production:** unchanged; PR not merged.
- **Next:** recheck PR/checks/deployments; if a real successful Preview is available, fetch `/de/faq/` and `/de/methodology/`, check the language caveat and canonical/OG, then verify EN parity. If no Preview appears, leave PR open and record blocker. Do not merge/deploy on the basis of mergeability alone.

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
- Head SHA at last check: `2963a8f515c8631ba02157965ba0e26bf33aa090`
- Added files were fetched back from the branch and confirmed present.
- PR metadata: open and mergeable at last check; 3 files, 534 additions.
- CI runs `43923974990` / job `133498390373` and the latest run `43924336056` (job to be rechecked) failed before steps; no project tests executed. This is consistent with issue #52, not evidence of a Markdown or application test failure.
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

1. **PR #56:** recheck status, CI, Cloudflare deployment checks and Preview availability. If Preview exists, validate both changed German routes and EN parity. Keep open if no Preview.
2. **PR #57:** complete documentation review and decide merge only after the runner-allocation failure is explicitly accounted for; the PR is documentation-only and all three files were fetched back from its branch.
3. **CI #52:** monitor for a run that reaches runner steps; do not repeat identical pre-runner failures.
4. **Project docs:** after PR #57 is merged, confirm files on main and treat them as the operating source of truth.
5. **Visual QA #54:** arrange real browser screenshots and keyboard checks once browser automation is available; source review is not enough.
6. **GSC #53:** recheck after the next sitemap download and reconcile 40 submitted vs 45 live URLs.
7. After release blockers are under control, audit the next highest-impact trust/SEO/UX issue and add it to this ledger before implementation.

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
