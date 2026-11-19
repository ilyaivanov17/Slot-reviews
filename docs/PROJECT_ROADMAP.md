# Slot Reviews — Project Analysis & Execution Roadmap

**Checkpoint:** 19 November 2026 — 22 game / 23 mechanic source review  
**Repository:** `ilyaivanov17/Slot-reviews`  
**Base branch / baseline commit:** `main` / `d28c20a08604a50b5d672ba731b0b3732ce87da0`  
**Production:** https://slot-reviews.com  
**Primary objective:** build an evidence-led slot database and game-review publication covering real game titles, provider-published RTP, mechanics, features and clearly sourced mathematics; retain casino operators, licensing and market research as a supporting layer — not a generic affiliate ranking directory.

> This roadmap is a planning and prioritisation document. A status of DONE requires verifiable evidence. Historical audit findings, search snippets and connector snapshots are not treated as live proof where their scope or freshness is limited.

## Current product direction — 18 November 2026

The domain and product promise have been realigned toward **slots first, casino operators second**. The existing operator/legal research remains useful and should not be removed, but it is no longer the primary homepage proposition or top-level navigation.

The implementation now introduces 22 source-led game profiles across seven providers: Pragmatic Play, NetEnt, Play'n GO, Relax Gaming, ELK Studios, Push Gaming and Thunderkick, with EN/DE catalogue, game detail, provider and mechanic routes. These are provider-source profiles, not hands-on gameplay reviews. RTP values appear only where the provider page reviewed publishes a number. Where a provider also publishes hit frequency, paylines, bet range, feature-spin count or maximum exposure, the profile records it separately as provider data. Jammin’ Jars explicitly lists 96.83% and 94.25% and says RTP may vary by casino; Starburst, Gonzo's Quest and Pink Elephants have provider-published reference values. None of these values confirms the selected configuration of a named casino until that game build is checked. Do not invent missing RTP, volatility, features, ratings, availability or outcomes.

### Implementation status — bilingual catalogue and topic clusters

The current draft PR #76 extends the catalogue beyond cards and filter controls. It adds 22 source-led game profiles, seven bilingual studio detail pages, 23 bilingual mechanic guides and a separate bilingual slot-review methodology. Studio pages define the current catalogue scope and link official studio sites; mechanic guides explain the rules, identify what to verify in the paytable or game information and cross-link documented example games. The site now has a coherent route and content cluster for each game, provider and mechanic in EN and DE.

The catalogue intentionally distinguishes three kinds of number: provider-published RTP references, provider-published game-maths facts (such as hit frequency or paylines), and maximum-win / highest-observed-win / max-exposure metrics. They are separate fields with separate labels. None proves the RTP variant or game build selected by a named casino.

The German local-market cluster is a register snapshot checked 19 November 2026 of selected GGL whitelist domains in the virtual-slot category, with the state-specific Schleswig-Holstein online-casino-games entry for drueckglueck.de/casino kept distinct. It is designed for discovery and legal-scope explanation, not for ranking or endorsing operators.

### Validation tooling

The standard `npm test` sequence now includes `test:slots`, a post-build integrity audit for the source catalogue and generated EN/DE pages. It verifies game/provider/mechanic counts from source data, unique slugs, evidence fields, linked mechanic examples, page existence, canonical/hreflang, structured data, provider/game card parity and static filter initialization. It complements the Playwright suite; it does not replace visual review or an operator-specific game test.

### Release acceptance criteria

1. Owner-run `npm ci && npm test` passes on the latest PR head, including the new Playwright route, filter, canonical/hreflang and source-status coverage.
2. Astro build, sitemap generation and project SEO/editorial/CSS audits complete without new errors.
3. A real Cloudflare Preview/build for the latest PR head succeeds and all EN/DE new routes return the expected pages.
4. Desktop and narrow mobile layouts are visually inspected for the homepage, catalogue, game detail, provider detail, mechanic guide and GGL market note.
5. Only after those gates are met should the PR be converted from draft and considered for merge. Production release remains a separate explicit approval.

**Growth sequence:**
1. Complete owner-run validation and Preview/visual QA for the current 22-game / 7-provider / 23-mechanic bilingual cluster.
2. Expand the catalogue with further games only when official game pages or rule sheets substantiate the mechanics, math, RTP, volatility and payout facts.
3. Add genuine hands-on review data for selected operators and specific casino-hosted game builds before any rating or casino-specific RTP claim.
4. Keep legal/operator research as a distinct supporting layer, preserving separate entity, licence, domain and product scopes.
5. Use fresh exact-host Search Console query/page data to prioritise new topics; do not claim “pogo-sticking” is a confirmed ranking signal.

This is a controlled product repositioning, not a blanket indexation or Production-release approval. All new routes require successful owner-run tests and a real Cloudflare Preview before merge.

### Local market discovery — German virtual slot domains

To address the high competition around the largest international casino brands, the project now has a first evidence-led German long-tail target: a bilingual register note that identifies selected domains and legal entities in the GGL whitelist's **Virtuelle Automatenspiele** category. It distinguishes recent jollie.de (Aurora Alea A/S, 28 Sep 2026) and spinmodo.de (Modo Operations Limited, 30 Sep 2026) entries from established domain groups under Rootz Limited and Skill On Net Limited. The separate Skill On Net drueckglueck.de/casino online-casino-games entry for Schleswig-Holstein is included as a separate state-specific product category.

The page is not a “best casinos” ranking, an operator review, or proof of availability for every user. Keep legal product categories separate: a virtual-slot entry is not an online-casino/table-games permission. Expand this approach to other local markets only after confirming the relevant regulator's current primary register and the precise licensed product/domain scope.


## 1. Executive decision

The technical foundation is now stable enough to move from release fixes into controlled quality and discovery work. The next project stage is **domain, indexing and Search Console integrity**, not expansion into more casinos, countries or languages.

The recommended sequence is:

1. Confirm that every public hostname and URL variant resolves to one canonical production site, and reconcile the sitemap/Search Console discrepancy.
2. Complete the remaining regulator-evidence follow-ups without weakening the distinction between operator claims and regulator-verified facts.
3. Improve the existing editorial clusters and internal links using reliable first-party search data.
4. Add privacy-conscious measurement before running conversion or affiliate experiments.
5. Expand markets/languages only when editorial capacity, primary-source coverage and maintenance cadence are demonstrably sufficient.

This order reduces the risk of growing traffic to the wrong host, scaling pages whose indexation is uncertain, or publishing unsupported legal/product claims.

## 2. Current verified baseline

### Product and content

- Astro static publication deployed to Cloudflare Workers Static Assets.
- Published editions: English at root URLs and German under `/de/`. Spanish and French remain planned, not published.
- Seven initial casino profiles: 888casino, Stake, Betway, LeoVegas, Unibet, Grosvenor Casinos and PokerStars. These are public-source research profiles, not completed hands-on reviews or scored recommendations.
- Market Explorers: Germany (GGL) and Great Britain (UKGC).
- Six guide topics are present in the editorial cluster: how to read a review, check a licence, withdrawal terms, bonus terms, RTP/house edge/volatility, and player-protection tools.
- Regulatory Watch represented 18 licence records across five authorities in the November 17 audit snapshot. Treat this as a count of records represented in this publication, not a count of all licences held by the brands.
- Core editorial rule: separate brand, exact domain, contracting operator, licence holder, regulator, jurisdiction, operator statements, official evidence, hands-on tests and editorial interpretation. Do not award scores before the documented testing threshold is met.

### Latest production release — bilingual calculators (18 November 2026)

- PR #67: German bonus-wagering calculator parity merged as `58b9ff61dc272152f1314b28cd8bf539a80eaeb2`.
- PR #74: EN/DE contribution-rate and RTP / theoretical game-margin calculators merged as `a11aefa4842033dffd81c7e69f2471482664f46c`.
- PR #75: documentation-only first-seven casino evidence matrix merged as `7888fa20769ce03f1c34881f8a1b37df3b92bde9`.
- Latest main documentation update: `aee4f164bfc25d22a08af8d12b6c3dea8ddc7c74` (status ledger refresh; no application source change).
- Owner-run validation on the identical combined calculator feature tree (original PR #73 head `608d0f1`): build 64 pages / 45 sitemap URLs; focused calculator tests 6/6; full `npm test` 174/174 Playwright; Astro Check 0 errors / 0 warnings / 5 hints; SEO, editorial/internal-link and CSS audits passed; `git diff --check` clean.
- Live Production HTML fetched after release for all four guide routes. EN/DE bonus pages show wagering + contribution calculators; EN/DE RTP pages show theoretical return + margin calculators and the non-prediction disclaimer.
- Cloudflare Preview build and deployment both reported Success for the same calculator feature tree. The live Production HTML confirms the new content is published. No Worker Version ID was independently retrieved for this release.
- GitHub Actions `Site checks` remains blocked before the first step (`runner_id=0`, empty `steps[]`, no job logs); see #52. This is separate from owner-run Codespaces test results.
- Manual screenshot-based desktop/mobile review was not recorded; automated responsive Playwright coverage passed.

### Open operational work

- #52 GitHub Actions runner allocation failure: retries remain pre-step failures with `runner_id=0`, empty `steps[]` and no logs. Keep workflow configuration unchanged; escalate to GitHub Support with run/job IDs already recorded in the issue.
- #53 / #63 sitemap and Search Console: await Google sitemap download newer than 18 November and inspect representative EN/DE URLs for user-declared and Google-selected canonical.
- #54 responsive screenshot QA: Playwright viewport checks passed; manual review of desktop/mobile screenshots remains a follow-up and must not be claimed as completed.
- #68 Stage 3–5: three calculators released and evidence matrix merged. Seven casino profiles remain desk research / not rated / noindex until evidence supports an editorial change.
- ES/FR remain planned; no hreflang for unpublished languages.
- PR #73 and PR #69 are closed as superseded by clean, merged PRs #74 and #75.

## 3. Search and indexing evidence — what the data does and does not say

The connected Search Console account is the domain property `sc-domain:slot-reviews.com`, which includes subdomains. For site-level conclusions, always filter Search Analytics to exact hostname `slot-reviews.com`; unfiltered rows also include other hosts and must not be attributed to this publication.

### Search Analytics snapshot

Historical exact-host snapshot (21 October–15 November 2026) returned 10 clicks / 152 impressions. A fresh 28-day targeted exact-host read on 18 November 2026 returned **5 clicks / 221 impressions** across the available page rows for `hostname = slot-reviews.com`. The new read is a small sample and page rows may omit anonymised/low-volume data; it should not be treated as a complete query or conversion baseline.

The connector's page-level output for the current 28-day preset included the HTTP homepage, HTTPS homepage, `/authors/` and `/faq/`. The old `/authors/` route is configured to redirect to editorial standards, so its Search Analytics row does not prove it remains a current landing page. Search Console data lags and the connector cannot perform URL Inspection.

The highest returned page rows included the homepage (both HTTP and HTTPS variants), FAQ, and the legacy `/authors/` route. The authors route is configured to redirect to editorial standards and should not be counted as a current landing page without confirming the redirect and canonical treatment. Dimension rows are not expected to sum to totals because low-volume/anonymised data may be omitted.

### Sitemap / Search Console checkpoint — 18 November 2026

A fresh targeted read of the exact sitemap row for `https://slot-reviews.com/sitemap.xml` in domain property `sc-domain:slot-reviews.com` returns:
- Submitted: **40**
- Errors: **0**
- Warnings: **0**
- Last submitted: `2026-11-10T14:33:48.914Z`
- Last downloaded: `2026-11-16T07:04:48.828Z`

The owner-provided Production XML enumeration is **45 distinct apex HTTPS URLs**, matching the 45 indexable URLs in the current build. Five routes were added after Google's 16 November download: `/regulatory-watch/`, `/de/regulatory-watch/`, `/review-checklist/`, `/faq/` and `/de/faq/`. The Search Console row still predates the 18 November PR #66 Production release, so a post-release Google download is still pending.

A prior connector observation of 80 submitted did not recur in this exact targeted read; keep that older observation in the audit history, but use 40 as the current exact-row connector value. Do not resubmit or modify the sitemap merely to force the number to 45.

The domain property also contains distinct sitemap rows for `beef.slot-reviews.com` and `instant.slot-reviews.com`; exact-host Search Analytics must filter `hostname = slot-reviews.com` to avoid attributing their pages/clicks to this publication. The latest exact-host 28-day query returned 5 clicks and 221 impressions, a low-volume baseline.

The Windsor Search Console connector is read-only and cannot run URL Inspection or submit sitemaps.

### Hostname/search-result risk — requires live verification

The canonical-generation code uses `https://slot-reviews.com`; the sitemap generator includes only indexable canonical URLs on that origin; `robots.txt` and redirects should be checked against the current Production deployment.

A web search/open snapshot for `www.slot-reviews.com` returned an older slot-catalogue publication and was explicitly marked as crawled six months ago. This is **stale search evidence, not proof of the current live response**. It is nevertheless important enough to verify that `www.slot-reviews.com`, HTTP variants and the apex hostname all converge to the intended site, and that no duplicate or legacy site is currently served.

### Stage 1 initial evidence checkpoint — 18 November 2026

**Source configuration checked on main (commit 43552c2):**
- `public/robots.txt` permits crawling and points to `https://slot-reviews.com/sitemap.xml`.
- `src/layouts/BaseLayout.astro` constructs self-canonical and `og:url` values on the apex HTTPS origin; it emits hreflang only for editions whose status is `published` (EN/DE).
- `src/i18n/locales.ts` lists EN/DE as published and ES/FR as planned.
- `scripts/generate-sitemap.mjs` filters noindex pages and rejects canonical URLs outside the apex HTTPS origin.
- The last owner-provided Production build reports 45 indexable canonical URLs.

**Search-index observations:**
- A fresh web search result for `https://slot-reviews.com/` is crawled 6 days ago and shows the current “Behind the bright lights. Facts first.” publication, not the older slot catalogue.
- A fresh web search result for `https://slot-reviews.com/guides/` is also crawled 6 days ago and shows the current editorial guide hub.
- Searches for `www.slot-reviews.com` still surface the older slot-catalogue publication at `/en`, with crawl dates four to six months ago. Direct page opens in the web research cache also resolve to this stale snapshot. This is a residual search-index observation, not proof that the www host serves the old content today.
- Search Console exact-host page data (28-day snapshot) includes `http://slot-reviews.com/` with 2 clicks / 53 impressions and `https://slot-reviews.com/` with 1 click / 71 impressions. It also includes the legacy `/authors/` route (2 clicks / 45 impressions). These are search-result URL rows, not proof of the current HTTP response or that users are landing on those routes now. URL Inspection and direct redirect checks are still required.
- Direct HTTP status/Location headers for www, HTTP variants, `robots.txt`, and the live sitemap XML have **not** been verified in this session. The browser automation wallet remains negative (USD -0.344), and no paid tool was purchased. No DNS/Cloudflare/source changes were made.

**Disposition:** source-level SEO configuration looks consistent. Do not alter DNS, redirects or canonical logic until the owner-run read-only curl checks in issue #63 confirm an actual live defect. The next required evidence is the response chain for all four host/protocol variants, path preservation, live sitemap unique-URL count, and Search Console URL Inspection for the HTTP homepage and legacy authors URL.

### Measurement limitation

The connected Windsor account exposes Search Console but no connected GA4 or Microsoft Clarity account was returned in the connector inventory. We therefore do not have a reliable funnel, session, engagement or affiliate-click conversion baseline in this audit. Do not infer these metrics from Search Console.

## 4. Regulatory evidence follow-up

PR #60 already addressed the highest-priority implementation defects from the 17 November audit, including the PokerStars Great Britain domain/account distinction and the German Stake conflict display. The old PR #59 report must therefore remain historical and should not be merged unchanged.

The remaining research follow-ups are narrower:

1. **888 Eire / Gibraltar:** keep the RGL 112 Casino/Poker assertion explicitly attributed to the operator until the regulator record or another primary source reconciles the exact legal entity, activity and brand.
2. **Unibet / Ireland:** the GRAI index identifies Platinum Gaming Limited, but the available detail/terms did not confirm the exact Irish licence number, activity and dates. Do not present those fields as independently verified.
3. **Unibet / Gibraltar:** preserve the operator-terms attribution for RGL 91/92 unless the regulator's approved-brand record can be retrieved and checked directly.
4. **Grosvenor / Ireland:** operator terms name Ireland as a permitted jurisdiction; this alone is not an independent regulator confirmation for the specific online activity.
5. Keep the Betway Ireland issue-date difference and Stake Curaçao regulator-source conflict visible in the audit trail; do not silently collapse competing source statements.

These are evidence-quality follow-ups, not grounds to make broader legal conclusions. Any change must be reflected in both EN and DE, with exact source URLs, dates and entity/domain scope.

## 5. Phased delivery plan

### Stage 0 — Release baseline and responsive regression fix

**Status: DONE**

- Merge the regulator-data correction and the bilingual responsive tablet/header fix.
- Record the owner-run Codespaces test evidence and Cloudflare Production deployment.
- Keep #54 open only for optional visual inspection of the generated screenshots.

**Exit criteria:** merged commits recorded, full owner-run test output captured, Production build/deploy success evidenced. Met for PRs #60 and #62.

### Stage 1 — Production hostname, canonical and indexing integrity

**Status: MONITOR — hostname/protocol, sitemap contents, robots and sampled metadata PASS; post-release GSC download and URL Inspection remain open**

Scope:

- Verify `https://slot-reviews.com`, `https://www.slot-reviews.com`, `http://slot-reviews.com` and `http://www.slot-reviews.com`.
- Confirm the apex canonical is the only indexable host; other variants should redirect in one hop, preserve the requested path and avoid redirect loops.
- Verify current Production responses for homepage, EN/DE directories, casino profiles, market pages, guides, methodology, FAQ, editorial standards and the legacy authors redirect.
- Confirm `robots.txt`, sitemap contents, canonical tags, `hreflang`, Open Graph URLs and redirect destinations are mutually consistent.
- Reconcile the 40 / 80 / 45 sitemap observations. Distinguish a connector/reporting issue from actual sitemap contents or Google indexing status.
- Use Search Console URL-level inspection for a representative set of important EN and DE URLs; the available connector does not provide this operation.

**Exit criteria:**

- Apex homepage and intended routes serve the expected content with successful status codes.
- All non-canonical host/protocol variants redirect directly to the apex HTTPS equivalent, preserving paths.
- No duplicate legacy publication is served on a hostname that should resolve to the current site.
- Every intended indexable route has one self-canonical URL; EN/DE hreflang pairs are reciprocal and point only to existing indexable routes.
- Live sitemap contains exactly the current indexable canonical routes (currently 45 after the latest confirmed build), with no preview URLs, redirects, noindex URLs or duplicate hosts.
- GSC sitemap submission/download counts and any reported errors are reconciled or the remaining connector discrepancy is documented with evidence.
- Representative priority routes have recorded URL Inspection outcomes.

**Guardrail:** no sitemap resubmission, canonical rewrite, redirect change or broad indexing change without a confirmed defect and Preview validation.

### Stage 2 — Close the remaining regulator-evidence gaps

**Status: DONE — PR #66 merged and residual uncertainty preserved rather than overstated**

- PR #66 corrected and tested the English and German casino evidence for 888 Eire, Unibet and Grosvenor.
- 888 Eire's operator-published Gibraltar RGL 112 claim is kept separate from Gibraltar's register entry for Virtual Global Digital Services Limited; the exact company relationship remains unresolved.
- Unibet Ireland's GRAI evidence is betting-only; the operator's legacy Revenue disclosure is labelled stale. No Irish casino licence or Gibraltar `.ie` domain scope is inferred.
- Grosvenor Ireland remains operator-stated only. The Gibraltar record lists the Grosvenor brand and RGL 133/134, but not `grosvenorcasinos.com`; no Irish authorisation or legal conclusion is inferred.
- Issue #64 was closed on 18 November 2026 because the project objective was to close or transparently preserve the gaps, and EN/DE content now does so. The closure does not mean every underlying regulator/contracting-entity question has been resolved.

### Stage 3 — Content usefulness and organic search foundations

**Status: IN PROGRESS — narrow EN/DE feature-parity correction; broad content/SEO expansion remains gated by Stage 1 URL Inspection**

- Improve the existing guide cluster before adding pages. The first source-level audit found the EN bonus-terms guide had an interactive wagering calculator while the DE counterpart had static examples only; PR #67 adds the localized DE equivalent with the same arithmetic and guardrails.
- Map each guide to a distinct reader task and remove overlap/cannibalisation.
- Add useful links between guides, casino profiles, regulator explainers and market snapshots where they answer the reader's next question.
- Improve page titles/descriptions and visible page introductions only where the underlying page offers distinct, evidence-backed value.
- Use exact-host Search Console query/page data once it reaches a meaningful sample; current volume is low and not a basis for publishing at scale.
- Add no thin templated pages, synthetic ratings, untested payout claims or generic “best casino” rankings.

**Exit criteria:** each existing guide has a defined intent, original substance, authoritative sources, a clear next-step internal link and a reviewed EN/DE counterpart where published; any interactive feature or next-step CTA is semantically and functionally aligned across editions; Search Console measurement uses the exact apex host and records the reporting window.

### Stage 4 — Measurement and commercial integrity

**Status: TODO; depends on privacy and product decisions**

- Decide whether analytics are necessary and which minimum measurement questions need answers.
- If adding GA4 or an alternative, review consent requirements, privacy disclosures, retention, data minimisation and regional configuration before enabling it.
- Define events only for useful product questions (for example, outbound affiliate link click, comparison interaction, guide navigation); do not collect unnecessary personal data.
- Test affiliate disclosures, destination URLs and language/jurisdiction clarity.
- Evaluate commercial experiments only after a trustworthy baseline exists; never make editorial rankings depend on commission.

**Exit criteria:** a documented measurement plan, reviewed privacy/disclosure copy, verified event behaviour and a small set of decision-useful KPIs. No new tracking is enabled before its privacy review.

### Stage 5 — Controlled expansion

**Status: LATER**

- Keep English and German as the only published editions until the existing pair is maintained well.
- Spanish/French remain unpublished until each page is professionally translated/reviewed, semantically aligned, internally linked, tested, canonicalised and included in reciprocal hreflang only when both routes exist.
- Add another regulated market only when primary-source access, exact-domain/operator coverage, update frequency and editorial ownership are sustainable.
- Expand the casino directory only when a new profile has a clear reader purpose and meets the evidence threshold.

**Exit criteria:** a documented editorial capacity and regulator-source maintenance process; complete localised content and QA; no planned-language URL leaks into navigation, sitemap or hreflang.

## 6. Operating cadence and release gates

For each stage:

1. Open or update one issue with scope, exact acceptance criteria and source evidence.
2. Create one focused branch from current `main`; keep one coherent task per PR.
3. Inspect both EN and DE whenever shared data, components, metadata or policies change.
4. Run the relevant owner-side Codespaces commands and record actual output. CI runner allocation failures are not test results.
5. Obtain the Cloudflare Preview result and test changed routes before merge.
6. Do not merge or deploy production until the existing release gate is met and the owner has explicitly authorised release.
7. After deployment, record merge SHA, Cloudflare build/version and route-level evidence.

Budget constraints are respected: no paid runner, browser or analytics purchases are assumed. Use the already available Codespaces workflow; use manual browser inspection where a free/local browser is available.

## 7. Prioritised next 5 actions

1. **Finish Stage 1 evidence:** use Google Search Console URL Inspection for representative indexable EN/DE routes (homepages, FAQ, guide hub and one core guide); record indexed status, user-declared canonical and Google-selected canonical.
2. **Monitor exact sitemap row:** after Google downloads the sitemap later than 18 November, compare submitted count with the 45 live canonical URLs and check errors/warnings. Do not resubmit without a concrete reason.
3. **Start the seven review dossiers:** resolve source/entity/licence scope first, then collect dated public product evidence and owner-observed usability/support evidence where lawful. Do not infer product scores from regulatory records.
4. **Complete post-release visual QA:** review the four live EN/DE guide routes at 1440 / 390 / 360 px and record screenshots, clipping, keyboard focus and input/result behaviour.
5. **Defer expansion and measurement:** keep ES/FR unpublished and do not add analytics/affiliate event tracking without a privacy review and evidence of editorial capacity.

## 8. Known limitations and non-goals

- This roadmap is not legal advice or a certification that any gambling service is lawful or available to a particular reader.
- Search Console data is a low-volume snapshot, not proof of conversion or sustainable organic demand.
- The old www search result is stale evidence and has not been confirmed against a current live HTTP response.
- The 40 / 80 / 45 sitemap counts are unresolved observations with different provenance.
- No GA4/Clarity behaviour dataset is currently available through the connected Windsor connector inventory.
- No paid CI/browser tooling, bulk country launch, mass AI-generated content or synthetic ratings are part of the next stage.
- Do not store credentials, personal data or secrets in project docs/issues.


### Stage 1 live redirect checkpoint — 18 November 2026

Owner-run Codespaces `curl -sS -D - -o /dev/null -L` results now verify the Production hostname/protocol behaviour:

| Requested URL | Observed response chain |
| --- | --- |
| `https://slot-reviews.com/` | `200` |
| `https://www.slot-reviews.com/` | `301 → https://slot-reviews.com/` → `200` |
| `http://slot-reviews.com/` | `301 → https://slot-reviews.com/` → `200` |
| `http://www.slot-reviews.com/` | `301 → https://slot-reviews.com/` → `200` |

Path preservation was also confirmed for `/faq/`, `/de/` and `/casinos/pokerstars/` on the www host: each redirected to the identical path on apex HTTPS and returned `200`. No loop or multi-hop redirect was observed. Responses came from Cloudflare.

**Disposition:** the public hostname/protocol redirect acceptance criterion is met. The stale www search result is not evidence of a live duplicate publication. No DNS, Cloudflare rule, redirect or application-source change is indicated by these results.

**Still open:** the sitemap XML download succeeded (`curl -fsSL`), but the local count/list step did not run because the Codespaces shell has no `python` executable. The URL count and uniqueness are therefore still unverified; retry with `python3` or a Node-based parser. Also still required: live `robots.txt` content, canonical/hreflang checks on representative EN/DE routes, legacy `/authors/` response, and Search Console URL Inspection. The 40 / 80 / 45 sitemap discrepancy remains unresolved until the live XML count is known.


### Stage 1 follow-up — robots, legacy authors route and locale metadata — 18 November 2026

Owner-run Production output verifies:

- `https://slot-reviews.com/robots.txt` returns the expected policy: `User-agent: *`, `Allow: /`, and the apex HTTPS sitemap location.
- `https://slot-reviews.com/authors/` returns `301` to `/editorial-standards/`; the destination returns `200`.
- Homepage and German homepage each expose their own apex HTTPS self-canonical and reciprocal `hreflang` links for `en`, `de` and `x-default`.
- Casino profile pages `/casinos/pokerstars/` and `/de/casinos/pokerstars/` expose apex HTTPS self-canonicals but no `hreflang` in the live HTML.

**Source-level explanation for the last point:** both casino profile route templates pass `noindex={true}` to `BaseLayout`; the layout intentionally emits locale alternates only when `!noindex`. Therefore the missing casino-profile `hreflang` is consistent with current implementation, not a discovered defect. The profiles are deliberately excluded from indexability until separately reviewed; do not add hreflang or include them in the sitemap while that noindex policy remains.

**Still open:** parse the downloaded live sitemap XML and record total/unique URL counts and host distribution. The initial Python attempt failed at import (`ModuleNotFoundError: No module named 'xml'`), so no count is inferred. Also verify representative live `og:url`/robots meta output where useful, and obtain Search Console URL Inspection for priority indexable routes.


### Stage 1 live sitemap and final metadata checkpoint — 18 November 2026

Owner-provided output from the downloaded Production sitemap enumerates **45 distinct URL entries** (index 0–44). All listed URLs use the canonical origin `https://slot-reviews.com`; no duplicate URL or alternate hostname is visible in the supplied list. This matches the latest owner-confirmed Cloudflare Production build count of **45 indexable canonical URLs**.

The current evidence therefore supports:
- Live sitemap URL set: 45 listed entries.
- Production build indexable URL count: 45.
- Sitemap entries use apex HTTPS only.
- Casino profile pages are intentionally omitted because their templates emit `noindex,nofollow`; their canonical and `og:url` still point to their own apex HTTPS URL.
- Homepage and `/de/` each have correct self-canonical, `og:url`, and reciprocal `hreflang=en`, `de`, `x-default`.
- The English-only `/review-checklist/` appears in the sitemap; no German counterpart was in the supplied set. This is not considered a defect unless the editorial plan expects a German edition.

**Remaining discrepancy:** Search Console's latest connected sitemap row still reports **80 submitted**, whereas the live sitemap listing and Production build both show 45. The older tracker value of 40 is superseded by the current 45-entry evidence. The 80-vs-45 difference is not explained by the available read-only connector snapshot; its last download timestamp is 16 November 2026. Do not resubmit the sitemap or change the file solely to force the Search Console number to match.

**Stage 1 disposition:** production host/protocol redirects, robots.txt, legacy authors redirect, EN/DE homepage metadata, and the current 45-entry sitemap are verified and internally consistent. Keep Stage 1 open only for the Search Console 80-vs-45 discrepancy and URL Inspection outcomes for representative priority routes; the connected connector cannot perform URL Inspection.


### Post-release checkpoint — 18 November 2026

- Current `main` / Production source: `ac8593a69da7aa8b31d4f576e37d70b33c54a7ac`.
- Cloudflare Workers Production check succeeded for this exact merge commit (Build `7247bf5b-5134-4820-9205-546c9dde6cc5`; Worker Version `2609b7d2-5a27-4da9-8f98-1e2def9f1981`).
- Owner-run Codespaces suite on source head `6294791` passed 168/168 Playwright; all build/SEO/editorial/CSS audits and diff check passed. GitHub Actions itself still did not obtain a runner; see #52.
- Owner confirmed the live Production site works and visually approved all six EN/DE Preview profile routes.
- Stage 1 core checks are complete based on owner-run response and sitemap output; only Google URL Inspection and a post-release sitemap download remain.
- Stage 2 is closed as an evidence-provenance stage, with unresolved legal/entity relationships explicitly retained.


### Stage 3 source audit — 18 November 2026

A source-level comparison of the six current EN/DE guide pairs found broadly aligned editorial themes, but one clear user-facing feature gap: `/guides/bonus-terms/` has an interactive wagering calculator for bonus amount, deposit amount, multiplier and calculation basis, while `/de/guides/bonus-terms/` previously provided static examples only. PR #67 adds the same calculation and state behaviour in German. This is a narrow parity correction to an existing guide, not a new landing page or demand-led expansion.

PR #67 adds bilingual Playwright coverage for initial values, multiplier changes, bonus-only vs combined calculation, deposit-field enabled/disabled state, and invalid negative input. Owner-run tests and Preview inspection remain pending; this chat has no Codespaces terminal and does not claim these tests passed.


### PR #67 current-head Preview checkpoint — 18 November 2026

The German bonus calculator parity change is on PR #67 head `aacfde23f959b37ee0c1f5fefa7aa1a7b2138508`. Cloudflare Workers Preview build completed successfully (Build ID `1abc3b08-53bf-4bb2-9d11-7d3a116d2765`). [Build details](https://dash.cloudflare.com/1fccc5f742c1e4bb43b2f592c6a2c55e/workers/services/view/slot-reviews/production/previews/docs-status-checkpoint-2026-11-18/builds/1abc3b08-53bf-4bb2-9d11-7d3a116d2765). Owner-run focused and full Codespaces tests have not yet been supplied, and route-level visual review of this current head remains pending. GitHub Actions run `44286335103` failed before steps with `runner_id=0`; this is tracked separately in #52. No Production deployment has occurred.


### Stage 3 test-feedback checkpoint — 18 November 2026

Owner-provided Codespaces output for PR #67 established:
- Astro check succeeded: 0 errors, 0 warnings, 5 hints.
- Build succeeded: 64 pages, sitemap 45 indexable URLs.
- SEO, editorial/internal-link and CSS audits passed.
- The initial targeted Playwright run was executed before `npm run build`, while Playwright uses Wrangler against built static assets. Thus the DE test hit an older `dist` without the new calculator. The EN test exposed an ambiguous accessible-name selector because the selected option text is included in the select's accessible name.
- The latest test-only correction uses stable IDs for the fields. Full Playwright ran 170 tests during `npm test`, but the supplied output was truncated before the final summary; final outcome remains unverified.

Run `npm run build` before the focused Playwright command, then rerun the full suite on the latest branch head.


### 2026-11-18 — Bilingual calculator Production release

- PR #67 merged as `58b9ff61dc272152f1314b28cd8bf539a80eaeb2`; PR #74 merged as `a11aefa4842033dffd81c7e69f2471482664f46c`.
- PR #75 evidence matrix merged as `7888fa20769ce03f1c34881f8a1b37df3b92bde9`; main status ledger subsequently refreshed as `aee4f164bfc25d22a08af8d12b6c3dea8ddc7c74`.
- Live Production fetches confirm the contribution calculator on EN/DE bonus guides and the RTP / theoretical-margin calculator on EN/DE RTP guides.
- The combined feature tree had owner-run full test coverage (174/174 Playwright) and passing Astro / SEO / editorial / CSS / diff checks before merge.
- Manual screenshot QA at desktop/mobile widths remains unrecorded. GitHub Actions runner-allocation issue remains open in #52.

### Draft implementation

Implementation is tracked in [PR #76](https://github.com/ilyaivanov17/Slot-reviews/pull/76), branch `feat/slot-database-core-2026-11-18`. It remains a draft pending Codespaces `npm ci && npm test`, successful Cloudflare Preview/build diagnostics and bilingual responsive review. No merge or Production deployment has occurred.