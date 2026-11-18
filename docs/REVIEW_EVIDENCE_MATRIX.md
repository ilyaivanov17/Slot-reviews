# First Seven Casino Profiles — Evidence Readiness Matrix

**Checkpoint:** 18 November 2026 — release sequence after PR #67 and #74 merges  
**Repository baseline:** `main` at `a11aefa4842033dffd81c7e69f2471482664f46c`  
**Tracking issue:** [#68 — evidence-led reviews, calculators and local SEO](https://github.com/ilyaivanov17/Slot-reviews/issues/68)

> This is an editorial readiness audit, not a casino ranking. It records what the repository currently contains and what would be required before publishing a hands-on score. A public-source record is not a product test.

## Executive summary

- **7 profiles exist:** 888casino, Stake, Betway, LeoVegas, Unibet, Grosvenor Casinos and PokerStars.
- **0/7 have a completed hands-on review or a product score.** All seven data records are `desk-research`; the catalogue says `DESK RESEARCH · NOT YET RATED`.
- Casino profile pages currently use `noindex,nofollow`. Keep that guard until the evidence and editorial review are complete, then make a separate indexability decision.
- The repository already has a weighted product-review framework (100% total). It explicitly withholds a score when a material category is untested. Legal eligibility and market scope are a separate gate.
- The profile data includes useful primary-source references, entities, licences and market notes. It does **not** contain owner-run evidence for account creation, cashier/payment flows, withdrawals, game testing or support response quality.

The source-URL counts below are the number of distinct URLs referenced anywhere inside each profile object in `src/data/casinos.ts`; this includes nested regulatory and enforcement records. They are a measure of citation coverage, not proof that every product feature was tested.

## Profile-by-profile matrix

| Profile | Unique source URLs | Entities | Licence records | Market notes | Profile-level check date | Main unresolved evidence work |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| 888casino | 18 | 4 | 5 | 3 | 10 Nov 2026 | The operator’s current disclosure (18 Nov) says Irish Casino/Poker is operated by 888 Eire Limited under Gibraltar RGL 112; the Irish terms identify 888 Eire as contracting entity. However, Gibraltar’s current S.14 B2C register lists Virtual Global Digital Services Limited, and its approved-brands sheet (content as at 7 Aug 2026) assigns RGL 112/113 to that entity and lists 888 Casino, without naming 888 Eire. The repository also records GRAI entry a-1090 for 888 EIRE LTD; the operator and Irish Sportsbook agreement assign GRAI-1090-RB-26-0001 to Sportsbook only, not Casino/Poker. Keep the Irish Casino/Poker RGL 112 attribution labelled operator-published until the entity-to-licence relationship is independently reconciled. Product, cashier, account, withdrawal and support testing absent. |
| Stake | 7 | 1 | 1 | 1 | 10 Nov 2026 | Curaçao Gaming Authority evidence conflicts: certificate says Active, while the register says Assessment in progress and displays an expiry date of 9 June 2026. Resolve with a current primary-source record before describing status as settled. The operator terms prohibit access from multiple jurisdictions; do not test from a restricted location or bypass controls. |
| Betway | 12 | 1 | 3 | 3 | 10 Nov 2026 | Irish Remote Betting issue date differs between GRAI register (30 June 2026) and Betway Ireland disclosure (1 July 2026). Scope remains market-specific. Local operator/product variants, bonuses, current cashier and support quality are not hands-on tested. |
| LeoVegas | 8 | 1 | 1 | 2 | 10 Nov 2026 | This is a Great Britain-scoped profile. The UKGC record lists leovegas.co.uk as Active and leovegas.com as Inactive under account 39198. It cannot support conclusions about other markets. No account, game, cashier, withdrawal or support test evidence. |
| Unibet | 12 | 1 | 3 | 4 | 10 Nov 2026 | UK profile is scoped to unibet.co.uk. Irish GRAI record is Remote Betting, not casino, while the current Irish footer/terms still cite legacy Revenue 1013174. Gibraltar approved-brand record names www.unibet.co.uk, not unibet.ie. Keep the £10m UKGC action attributed to Platinum Gaming Limited, not every Unibet entity. No product testing. |
| Grosvenor Casinos | 13 | 4 | 4 | 4 | 10 Nov 2026 | Keep Rank Interactive (Gibraltar) Limited separate from land-based Grosvenor/Rank licensees. The £5m+ settlement concerns other group companies and must not be assigned to the online operator. Ireland is operator-stated as permitted, but the exact Irish online regulatory scope is not independently confirmed. No product testing. |
| PokerStars | 5 | 3 | 1 | 3 | 16 Nov 2026 | Great Britain-scoped public-source profile. Separate TSG Interactive Plc (real-money contracting party), Stars Interactive Limited (UKGC licensee) and Stars Mobile Limited (play-money contracting party). UKGC domain-status evidence needs to remain distinct from the current terms/domain context. No hands-on product testing. |

### What the counts mean

A profile can contain several legal entities, licence records or regulatory sources without having a tested customer journey. For example, a licence record may establish that a named entity holds a specified authorisation; it does not establish the current cashier options, customer-support quality, mobile usability or withdrawal performance.

Some profile-level `lastChecked` dates are older than individual nested source checks. For any new publication or score, refresh the actual source used for the claim and its own `checkedOn` date. Do not simply change the profile date to make the page look current.

## Shared testing gaps — all seven profiles

| Review category in current methodology | Weight | Evidence needed before scoring | Current state |
| --- | ---: | --- | --- |
| Payments and withdrawals | 20% | Relevant regional payment methods, displayed fees/limits/timing, withdrawal conditions and reproducible transaction evidence where legitimately tested | Public operator policies only; no completed cashier/withdrawal test |
| Bonus terms and transparency | 15% | Dated regional offer, opt-in/eligibility, expiry, game contribution, maximum stake/cashout and balance/withdrawal rules | General public-source descriptions; no complete offer-by-offer product test |
| Games and software providers | 15% | Exact regional lobby, tested game titles/versions, provider identification and game information where available | No systematic hands-on lobby/game verification |
| Website, mobile and usability | 15% | Documented desktop/mobile journeys, responsive observations, accessibility/keyboard checks and errors on the exact regional domain | No per-operator usability test log |
| Responsible-play tools | 15% | Published policy plus verified availability and working behaviour of limits, time-outs, self-exclusion and account controls in scope | Public information only; operation not tested |
| Registration and account controls | 10% | Registration requirements, identity checks, account settings, restrictions and closure/control journey | No account test evidence |
| Customer support | 10% | Channel availability, date/time, question asked, response time, answer quality and transcript/notes with personal data removed | Mostly operator claims; no measured response evidence |

The category weights total 100%. Do not convert an untested category to zero, infer it from a licence, or publish an overall score while a material category remains untested. Keep the legal/location eligibility decision separate from the product score.

## Evidence protocol for each future review

Every hands-on test entry should record:

1. **Scope:** exact hostname, country/market context, product and contracting entity being assessed. Do not infer one market from another.
2. **When and how:** date/time with timezone, device/browser and version, language, journey or feature tested, and any test limitations.
3. **Observation:** what the page or product actually displayed or did, with a reproducible result.
4. **Evidence:** screenshot or redacted notes where appropriate; source URL for public terms/register statements; no personal information, credentials, payment data or account identifiers in public repository evidence.
5. **Classification:** owner-run observation, regulator-register evidence, operator-published statement or other primary-source research. Never collapse these into one label.
6. **Outcome:** pass, fail, unavailable, not applicable or not tested — with a short reason.

A score should be assigned only to the category supported by the recorded evidence. Real-money deposits, wagering or withdrawals are not prerequisites for every public-source finding; where a financial transaction would be necessary to verify a claim, mark it untested unless the owner has a lawful, controlled and independently documented test. Never bypass geolocation or operator restrictions, and do not encourage gambling as part of a review.

## Readiness sequence

### Gate 1 — Close the existing bonus-calculator parity PR

PR #67 was merged to `main` as `58b9ff61dc272152f1314b28cd8bf539a80eaeb2`, adding the DE counterpart to the existing EN bonus-wagering calculator. The owner confirmed build success and focused EN/DE tests (2/2) on #67 head `b2997a0`. A full owner-run validation of the combined feature tree on #73 head `608d0f1` then passed: build, all 174 Playwright tests, SEO/editorial/CSS audits, Astro Check (0 errors / 0 warnings / 5 hints) and `git diff --check`. The two follow-on calculators have since been merged through clean PR #74 as `a11aefa4842033dffd81c7e69f2471482664f46c`. Manual desktop/mobile screenshot inspection was not independently recorded.

### Gate 2 — Complete evidence dossiers one profile at a time

Prioritise unresolved entity/licence conflicts first, then public product documentation, followed by reproducible owner-run usability and account/support tests where lawful and available. Keep all seven as desk research until their evidence supports a different status.

### Gate 3 — Add the remaining educational calculators

All three distinct educational calculators are now implemented in EN/DE and merged to `main`: bonus-wagering parity (PR #67) plus game-contribution and RTP / theoretical house-margin calculators (PR #74). On the equivalent feature tree at PR #73 head `608d0f1`, the owner-run build, six focused bilingual calculator tests and full suite (174/174) passed, alongside the SEO/editorial/CSS audits and clean diff check. Cloudflare Preview build/deployment for that feature tree succeeded. Manual visual inspection was not independently recorded. Keep calculations educational: no suggested stake sizes, no winning strategy, no prediction of an individual session and no implication that theoretical RTP guarantees a return.

### Gate 4 — Expand local SEO only with complete local editions

EN and DE are currently published. ES and FR remain planned. The current layout/audit already supports self-canonical, reciprocal EN/DE hreflang and x-default for published indexable pairs. Do not emit ES/FR hreflang until the matching pages, translations, market-specific evidence, navigation and metadata are genuinely published and pass parity checks.

## Acceptance criteria before a profile becomes a scored, indexable review

- [ ] Exact market/domain/entity scope is explicit and supported.
- [ ] Material legal/regulatory claims have current source-specific evidence and check dates.
- [ ] All seven weighted product categories have comparable evidence, or the score is withheld.
- [ ] Every claimed hands-on test has a dated reproducible log.
- [ ] Operator statements and regulator evidence remain separately labelled.
- [ ] Contradictory evidence remains visible until resolved.
- [ ] EN/DE copy and internal links have factual parity.
- [ ] The editorial review separately approves the score and any move from noindex to indexable.
- [ ] Build, SEO/editorial/CSS audits and Playwright checks pass; Preview is reviewed before any Production release.
