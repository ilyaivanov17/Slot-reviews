# Slot Reviews — Project Playbook

**Purpose:** the canonical operating manual for anyone (including future AI sessions) continuing this project. Read this document and `docs/PROJECT_STATUS.md` before every task. Keep both current.

**Repository:** `ilyaivanov17/Slot-reviews`  
**Production:** https://slot-reviews.com  
**Cloudflare Worker:** `slot-reviews`  
**Worker URL:** https://slot-reviews.trubnikovegor207.workers.dev  
**Primary branch:** `main`  
**Current published languages:** English (`/`) and German (`/de/`)  
**Planned languages:** Spanish and French; not published.

---

## 1. Mission and product principles

Slot Reviews is an evidence-led editorial publication about online casino brands, their operating companies, terms, market status, and player-facing features. The product should help readers distinguish documented facts from marketing claims and from hands-on test results.

The project is not a generic casino affiliate directory. Editorial independence, source transparency, accurate market context, clear commercial disclosure, and responsible-play information are core product requirements.

### Non-negotiable editorial rules

- Never describe one licence as worldwide permission or imply that a brand is available everywhere.
- Keep brand, website/domain, legal operator, licence holder, regulator, and market availability distinct. Do not collapse them into one entity.
- Distinguish at all times between:
  1. a statement made by an operator,
  2. a fact independently verified against a regulator or primary source,
  3. a result from hands-on testing,
  4. an editorial interpretation.
- Do not invent or infer licences, legal availability, ownership, payout speeds, bonus terms, RTP, player protection features, ratings, user reviews, testimonials, or test outcomes.
- Do not imply that desk research is a live product test. State the evidence type and date.
- A product score/rating must be withheld until the defined evidence and testing requirements are met. Legal eligibility is a separate gate, not a score.
- Date time-sensitive claims and retain source links. Prefer primary sources: regulator registers, operator terms, corporate filings, and official product documentation.
- Disclose affiliate/commercial relationships clearly and near relevant commercial links. Commercial relationships must not determine editorial conclusions.
- Avoid giving legal advice. Describe what a regulator or primary source says, with jurisdiction and date, and flag uncertainty.
- Safer gambling/player protection content must be factual, responsible, and non-promotional.

## 2. Languages and localisation

- English is the default edition at root paths.
- German is published under `/de/`.
- Spanish (`/es/`) and French (`/fr/`) are planned only. Do not expose them in navigation, sitemap, hreflang, or published-locale metadata until translated, reviewed, and tested.
- `src/i18n/locales.ts` is the source of truth for published locales and routes.
- A translated route must exist in both editions before it is listed as a translated route or linked by a language switcher.
- Every translated page must have the correct self-canonical URL, matching Open Graph URL, correct locale metadata, and reciprocal hreflang alternates where appropriate.
- Never create a German-looking link to an English-only page without explicitly labelling the destination language. Do not assume a URL exists: verify it.
- EN/DE content must be semantically aligned: facts, dates, disclaimers, methodology, correction notices, source links, CTA intent, and commercial disclosures. Natural language may differ; meaning must not.
- Market facts are jurisdiction-specific. Translating a page must not imply local authorisation or local availability.

### Translation QA checklist

For every bilingual content change:
- Check both EN and DE source files and live/preview routes.
- Compare claims, numbers, dates, citations, disclaimers, and calls to action.
- Check links point to a route that actually exists in that locale; disclose English-only destinations.
- Check canonical, Open Graph URL, locale metadata, hreflang, and sitemap inclusion.
- If a route is intentionally English-only, keep it out of the translated route map and label it accordingly in DE navigation/content.

## 3. Technology and repository map

### Stack (verified from repository configuration)

- Astro: 7.4.7
- TypeScript: 5.9.3
- GSAP: 3.15.1
- Three.js: 0.187.0
- Wrangler: 4.158.0
- Playwright: 1.65.0
- Node.js: >=22.23.4 (CI pins 22.23.4)
- Cloudflare Workers Static Assets
- Package manager: npm; use the committed `package-lock.json`.

### Important files

| Path | Responsibility |
| --- | --- |
| `src/i18n/locales.ts` | Published/planned locales, translated route map, locale path helpers |
| `src/layouts/BaseLayout.astro` | Shared page shell and SEO metadata; inspect before changing canonical/hreflang/OG |
| `src/styles/global.css` | Shared design system and global responsive/accessibility styles |
| `src/pages/` | Astro routes; `src/pages/de/` contains German pages |
| `public/` | Static assets, robots, redirects, and public files |
| `public/_redirects` | Redirect rules; verify destination and status codes |
| `scripts/generate-sitemap.mjs` | Sitemap generation |
| `scripts/audit-seo.mjs` | SEO source/build audit |
| `scripts/audit-editorial-links.mjs` | Editorial link audit |
| `scripts/audit-css.mjs` | CSS audit |
| `playwright.config.ts` and Playwright tests | Browser/site tests |
| `wrangler.jsonc` | Cloudflare Worker and static asset configuration |
| `.github/workflows/ci.yml` | GitHub Actions checks |
| `package.json` | Commands and pinned dependencies |

Do not assume this map is exhaustive. Inspect the current tree and the relevant source before editing.

### Routes and language configuration

The current `translatedRoutes` list is defined in `src/i18n/locales.ts`. It includes the homepage, casino/company/regulator directories, market pages, methodology, editorial standards/updates, FAQ, guides, selected casino profiles, roulette, privacy, and imprint. The review evidence checklist `/review-checklist/` is English-only at the time this document was written; `/de/review-checklist/` is not a valid route. Recheck before relying on this status.

## 4. Development environment: GitHub Codespaces first

The intended working environment is GitHub Codespaces, so development, command execution, tests, and Git operations should happen in the Codespace terminal whenever a session is available.

### Standard Codespaces workflow

1. Open the repository on GitHub and start/reopen a Codespace from the current `main` branch (or resume the active project Codespace).
2. In the terminal, confirm repository and branch:
   ```sh
   pwd
   git status --short --branch
   git branch --show-current
   git fetch origin
   git status -sb
   ```
3. Update the base branch and create a task branch:
   ```sh
   git switch main
   git pull --ff-only origin main
   git switch -c feat/short-task-name
   ```
   Use `fix/`, `docs/`, or `content/` when those prefixes better describe the task. Never work directly on `main`.
4. Install dependencies reproducibly:
   ```sh
   node --version
   npm --version
   npm ci
   ```
   Node must satisfy the engine requirement (>=22.23.4).
5. Make the smallest coherent change. Inspect related EN/DE routes, shared components, CSS, tests, and SEO metadata before editing.
6. Run relevant checks (see Section 7), inspect the diff, and record the results.
7. Commit and push the task branch:
   ```sh
   git diff --check
   git diff --stat
   git diff
   git add <specific-files>
   git commit -m "type: concise description"
   git push -u origin HEAD
   ```
8. Open a PR to `main`. Include summary, rationale, changed files, tests actually run and their results, Preview URL/status, known limitations, and rollback considerations.
9. Do not merge until the release gate in Section 8 is satisfied.

### If Codespaces is unavailable

Some assistant sessions may not expose a Codespaces terminal. In that case:
- Say so plainly; do not claim commands were executed in Codespaces.
- Use GitHub repository APIs only for safe, narrow documentation/source edits on a dedicated branch, or wait for a usable development environment when execution is necessary.
- Treat source inspection as source inspection, not a build or test.
- Do not use a GitHub file-edit API as evidence that dependencies installed, code compiled, or browser tests passed.
- Do not ask the user to access Cloudflare Dashboard. Project work should use repository state, build/deployment checks, and public Preview/Production URLs where accessible.

## 5. Branching, PR and change management

- `main` is protected operationally: no direct project changes.
- One task or tightly related set of tasks per branch and PR.
- Keep PRs small and reviewable; do not bundle unrelated refactors with content changes.
- Before creating a branch, check whether a relevant branch/PR already exists. Continue it when appropriate instead of duplicating work.
- Before editing, inspect the latest base SHA and PR status. Avoid overwriting newer changes.
- PR descriptions must accurately separate completed work from pending validation.
- Do not merge a PR simply because it is mergeable. Mergeability is not a test result.
- Do not close or mark an issue complete until its acceptance criteria have been verified.
- After merge, confirm the merge SHA and production build/deployment status, then verify the public production page(s).

## 6. Task prioritisation

Use this order unless fresh evidence justifies changing it:

1. **Production integrity / critical defects:** broken routes, wrong legal/regulatory claims, security/privacy issues, serious indexing problems, broken navigation.
2. **Release blockers:** Preview failures, CI runner failures, missing test evidence, broken build/deploy pipeline.
3. **Editorial trust:** source quality, correction/update process, methodology, bilingual consistency, affiliate disclosures, review evidence.
4. **Technical SEO:** indexability, sitemap/robots, canonical/hreflang, redirects, metadata, structured data, internal links.
5. **Core product UX:** navigation, review structure, comparisons, accessibility, mobile responsiveness, performance.
6. **Content depth and market coverage:** evidence-led guides, casino/operator profiles, regulator/market explainers.
7. **Growth experiments:** search content, conversion improvements, analytics, only after trust and technical foundations are sound.

Do not optimise for traffic or affiliate conversion at the expense of accuracy, user protection, or disclosure.

## 7. Validation and evidence standards

### Available npm scripts

From `package.json`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local Astro development server |
| `npm run check` | Astro/TypeScript diagnostics |
| `npm run build` | Production build plus sitemap generation |
| `npm run test:seo` | SEO audit |
| `npm run test:editorial` | Editorial link audit |
| `npm run test:css` | CSS audit |
| `npm run test:site` | Playwright browser tests |
| `npm test` | Runs check, build, SEO, editorial, CSS, and Playwright tests |
| `npm run preview` | Preview the built Astro site locally |
| `npm run deploy` | Build and deploy with Wrangler; **do not use casually** |

Suggested full validation:
```sh
npm ci
npm test
```

For browser tests, install the required Playwright browser/dependencies if needed:
```sh
npx playwright install --with-deps chromium
```

Never say tests passed unless the command actually completed successfully and the exit status/output was checked. Report partial results precisely (e.g. “Astro check passed; full suite not run”).

### GitHub Actions known issue

The workflow `.github/workflows/ci.yml` runs on `ubuntu-24.04`, sets Node 22.23.4, installs dependencies, installs Chromium, and runs `npm test`.

There have been repeated GitHub Actions jobs that failed before the first step/runner allocation: runner ID absent/zero, no steps, and no logs. This is an infrastructure/startup failure, not evidence that the code or tests failed. It is also not evidence that tests passed. Track this separately and avoid repeatedly retrying identical jobs without a meaningful recovery signal.

### Preview and public URL checks

For each user-facing or SEO-sensitive change:
- Obtain the actual Preview URL from a successful deployment/check. Never guess a Cloudflare preview hostname.
- Fetch the relevant Preview routes and verify final URL/status, title, description, canonical, OG URL, locale, visible changed copy, internal links, and language parity.
- Check both editions when the change touches shared components, navigation, metadata, methodology, policy, or editorial content.
- Check Production after merge/deploy, not instead of Preview.
- A text fetch does not equal screenshot-based visual QA. State the method used.
- Source review does not equal a live page test. Keep these evidence types separate.

## 8. Release gate — mandatory

Production release is a controlled action.

### Before merge

- [ ] Task scope and acceptance criteria are clear.
- [ ] Dedicated branch and PR exist; diff reviewed.
- [ ] Relevant local checks passed, or any infrastructure blocker is explicitly recorded.
- [ ] Cloudflare Preview deployment/build succeeded and the actual Preview URL is known.
- [ ] Changed routes verified on Preview; EN/DE parity checked where relevant.
- [ ] SEO metadata, canonical, hreflang, redirects, and sitemap impact reviewed.
- [ ] No unresolved critical review comment or data-quality issue.
- [ ] User has explicitly authorised the release when approval is required.

If Preview cannot be produced, keep the PR open and do not claim release readiness. If CI is blocked before steps, record the distinction and use other independent validation only when available; do not waive all checks silently.

### After merge

- Confirm PR is merged and record merge SHA.
- Confirm Cloudflare Production build/deploy success and build identifier/time if available.
- Fetch the real Production URL(s), check page content and metadata.
- Verify sitemap/robots/redirect effects if affected.
- Update the status ledger and issue/PR notes.
- If Production verification fails, stop further releases and investigate/rollback through the approved deployment process.

Never use `npm run deploy` or trigger a Production deployment as an exploratory test.

## 9. SEO and site quality checklist

For new or modified pages:
- One clear primary purpose and useful original editorial value.
- Unique, accurate title and meta description.
- Self-referencing canonical on indexable pages.
- Open Graph URL consistent with canonical.
- Correct language metadata and valid hreflang alternates only for existing translations.
- Correct index/follow policy; do not accidentally noindex important pages.
- Internal links use valid trailing-slash routes and correct locale.
- Sitemap contains canonical, indexable production URLs only; no preview URLs, redirects, 404s, or planned-language routes.
- `robots.txt` allows intended crawling and points to the production sitemap.
- Structured data, if present, must match visible content and be factually supportable.
- Redirects should be intentional, permanent only when appropriate, and lead directly to the correct canonical destination.
- Check mobile layout, keyboard focus, reduced motion, semantic headings, alt text, and link purpose.

### Search Console data caution

Search Console snapshots can lag behind deployments and can be inconsistent across connector queries. Record the exact property, query filters, date range, retrieval time, and dimensions. Do not infer a technical defect from historical redirected URLs alone. Reconcile sitemap submitted counts against the live sitemap and Google’s last-download timestamp before declaring a sitemap problem.

## 10. Market data and regulatory research

- Market Explorer pages use a shared schema and bilingual rendering; see `docs/market-data-policy.md` (if present; verify current path before relying on it).
- Use the regulator’s own public register and official operator terms as primary sources.
- Record exact domain, legal entity, licence/permission type, regulator, jurisdiction, source URL, checked date, and status wording.
- Distinguish a regulator-listed entity from an authorised brand/domain or a product available to a particular user.
- Never extrapolate from one country to another.
- Preserve provenance when data is normalised or transformed.
- If source data conflicts, record the conflict and do not silently choose the more convenient value.
- Do not scrape or republish data contrary to source terms or access restrictions.
- Legal status changes; show “checked on” dates and schedule rechecks.

## 11. Accessibility, responsive design and performance

- Test narrow mobile, tablet, and desktop widths, not only a desktop browser.
- Ensure no horizontal overflow, clipped interactive controls, or unreadable dense tables.
- All interactive controls must be keyboard reachable and have visible focus.
- Respect `prefers-reduced-motion`; animation must not carry essential information.
- Use semantic HTML, meaningful labels, useful alt text, and sufficient contrast.
- Avoid unnecessary client-side JavaScript and heavy assets.
- Optimise images (dimensions, modern formats where appropriate, lazy loading below the fold) without damaging quality.
- Real screenshot/keyboard QA must be marked incomplete until actually performed.

## 12. Analytics, monetisation and privacy

- Use only analytics and tracking that are disclosed and necessary.
- Do not add tracking pixels, affiliate scripts, or consent-sensitive storage without reviewing privacy implications and the site's privacy disclosures.
- Test commercial links and identify affiliate destinations clearly.
- Do not let affiliate status determine rankings or editorial claims.
- Never expose secrets, API keys, tokens, private customer data, or account identifiers in source, commits, issues, or logs.
- Use environment secrets and least-privilege access; never ask the user to paste credentials into chat.

## 13. Documentation and session handoff protocol

At the start of every session:
1. Read `AGENTS.md`, `docs/PROJECT_PLAYBOOK.md`, and `docs/PROJECT_STATUS.md`.
2. Check live repository state and the relevant open issues/PRs/checks/deployments.
3. Compare live state with the ledger and correct stale entries.
4. Select the highest-priority actionable item; explain any changed priority.

At the end of every session, update `docs/PROJECT_STATUS.md` with:
- Date/time (UTC) of the checkpoint.
- Completed items and evidence/links.
- In-progress items and current branch/PR.
- Blockers, owner/dependency, and what would unblock them.
- Tests run with exact outcome; tests not run and why.
- Preview/Production status, clearly distinguished.
- Next 3–7 concrete actions in priority order.
- Any changed assumptions or known risks.

Use these status labels consistently:
- `DONE` — acceptance criteria verified with evidence.
- `IN PROGRESS` — active work exists.
- `BLOCKED` — cannot proceed until a dependency is resolved.
- `TODO` — not started.
- `MONITOR` — wait for an external event or scheduled recheck.
- `WONT DO` — deliberately rejected, with rationale.

Do not mark something DONE merely because code was written, a PR was opened, or a check was requested. Keep the ledger concise enough to scan, but detailed enough that another agent can resume without relying on chat history.

## 14. Current operational constraints to remember

These are known constraints from the latest documented checkpoint and must be rechecked:
- GitHub Actions has repeatedly failed before runner allocation; no test steps ran in those attempts.
- A real Cloudflare Preview URL must be surfaced by deployment tooling; never fabricate one.
- Browser automation/screenshot QA has previously been blocked by the TinyFish browser wallet being negative. Check current capability before planning browser work; source inspection/fetching is not screenshot QA.
- Do not ask the user to use Cloudflare Dashboard; work from GitHub checks, deployment metadata, and public URLs.
- The project owner expects autonomous prioritisation and truthful reporting. Do not ask for routine project-management decisions when the playbook gives a safe default; ask only when an approval or essential product decision is genuinely required.
