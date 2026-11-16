# Market Explorer data and evidence policy

## Purpose and scope

The Market Explorer is a set of dated editorial comparisons of the seven casino website profiles currently published in the Slot Reviews directory. It is not a complete directory of licensees in any jurisdiction, an operator recommendation, a legal opinion, or a live connection to a regulator. Both markets use the shared types in `src/data/market-schema.ts` and the shared rendering component `src/components/MarketExplorer.astro`; their source data is kept separately by regulator in `src/data/germany-market.ts` and `src/data/great-britain-market.ts`.

## Germany — GGL Whitelist

The source of German regulatory-domain claims is the official Whitelist of the Gemeinsame Glücksspielbehörde der Länder (GGL):

- Official source: https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist
- Snapshot shown by the source: 15 November 2026
- Slot Reviews checked the published source: 16 November 2026
- Planned editorial recheck: no later than 15 December 2026

The GGL Whitelist page displays its own last-updated date. Slot Reviews applies an internal monthly editorial recheck cycle; this is our review policy, not a claim about the regulator's update cadence. The static page is not real-time or automatically synchronised.

## Evidence rules

1. Match exact domains, not just brand names. Record the domain exactly as displayed by the regulator.
2. Keep the legal operator named by the register separate from the brand and from any other operating company in a group.
3. Record product categories independently. Sports betting, virtual slot games, online poker and online-casino games are not interchangeable.
4. A permit for a related German domain does not establish permission for a different `.com`, `.co.uk` or other domain.
5. Do not infer German permission from an overseas licence, group relationship, operator marketing claim, search result or the existence of a similar brand.
6. “No matching entry found” is a bounded search result for the exact reviewed domain in the dated snapshot. It is not a court finding and must not be rewritten as a definitive illegality statement.
7. Every entry must show the Whitelist snapshot date and the Slot Reviews check date. Refresh them only after actually checking the regulator's current source.
8. Where the register wording or legal operator is ambiguous, omit the conclusion and describe the uncertainty. Do not fill gaps with inference.

## First release — six directory profiles

The published snapshot showed:

- **888casino profile:** the GGL lists 888 Germany Limited for 888.de and 888poker.de under online poker, 888sport.de under sports betting, and 888.de, 888slots.de and mrgreen.de under virtual slot games. Mr Green is a separate brand/domain under the same named legal entity; it is not treated as the 888casino brand. The international profile domain 888casino.com is not one of these German domain entries.
- **Betway profile:** no entry for the reviewed domain betway.com was found. The GGL instead lists betway.de under Betway Limited for sports betting and virtual slot games.
- **LeoVegas profile:** no entry for the reviewed domain leovegas.co.uk was found. The GGL instead lists leovegas.de under LVSports Limited for sports betting and virtual slot games.
- **Stake profile:** no matching entry for stake.com was found in the checked snapshot.
- **Unibet profile:** no matching entry for unibet.co.uk was found in the checked snapshot.
- **Grosvenor profile:** no matching entry for grosvenorcasinos.com was found in the checked snapshot.

The operator/domain/category mapping is stored in `src/data/germany-market.ts` and normalised to the shared `MarketSnapshot` structure. The visible page is rendered via `src/components/MarketExplorer.astro`; do not duplicate the table manually in directory pages.

## Change and review procedure

For each review cycle:

1. Open the official GGL Whitelist source and note its own last-updated date.
2. Search each exact reviewed domain and the current German domains attributed to its named operator.
3. Compare legal operator, exact domain, product category and any geographic scope shown in the record.
4. Check for additions, removals, changes of operator, changed categories or changed territorial scope.
5. Update `src/data/germany-market.ts` only from the current primary source. Keep an explicit note for any changed or unresolved mapping.
6. Update this document and the legal/market audit with the actual check date and a concise change log.
7. Build and verify both language routes in Cloudflare Preview. Check the category filters, search, empty state, language switcher, source links and mobile layout.
8. Do not merge or deploy to Production without explicit approval.

## Product and wording safeguards

- Do not use “legal casino”, “safe casino”, “approved brand”, “best site” or similar broad conclusions based on a Whitelist entry.
- Prefer “listed domain for [specific category] in the GGL Whitelist snapshot dated [date]”.
- Distinguish a related German domain from the international website reviewed in the profile.
- Do not offer or link to an unlisted international domain as an alternative way to access gambling.
- Include the GGL primary-source link and a plain-language note that the check is informational, bounded and dated.
- Keep player-protection information visible and avoid promotional copy or inducements in the Market Explorer.
- The filter is limited to the seven Slot Reviews profiles in the current directory. Zero results in a category do not mean that the entire German market has zero licensees in that category. Zero results in a category do not mean that the entire German market has zero licensees in that category.


## Great Britain — Gambling Commission Public Register

The second Market Explorer is scoped to **Great Britain (England, Scotland and Wales)**, not the entire United Kingdom. The Gambling Commission states that its Gambling Act 2005 remit covers Great Britain; gambling regulation in Northern Ireland is devolved, with the National Lottery as a separate exception.

Primary sources:

- Business register: https://www.gamblingcommission.gov.uk/public-register/businesses
- Remote licence activities: https://www.gamblingcommission.gov.uk/licensees-and-businesses/sectors/sector/remote
- Gambling Commission remit in Northern Ireland: https://www.gamblingcommission.gov.uk/about-us/guide/page/our-role-and-remit-in-northern-ireland
- Register last-updated date shown: 10 November 2026
- Slot Reviews check date: 11 November 2026
- Planned internal editorial recheck: 11 December 2026

The register states that domain and trading-name details are supplied by the gambling business and are not guaranteed by the Commission. Therefore:
1. Record the named licensee and its account number separately from the brand.
2. Record the licence activities as activities of that legal entity. Do not infer that each activity is offered on every domain listed under the account.
3. Keep the domain status separately from the legal entity's licence status.
4. Preserve host-level differences. If the profile homepage uses a `www.` host while the register lists only the apex domain, mark the entry as a related-host record—not an exact host match.
5. Do not treat an active account or domain record as an endorsement, product-quality assessment or guarantee of availability to a particular person.
6. A search with no exact domain result is a bounded search result, not a court finding or a universal statement about every business using the brand.
7. Do not treat a historical white-label arrangement or a discontinued domain as evidence of a current licence for a different domain.

### First Great Britain snapshot — six directory profiles

The UKGC business register page displayed a last-updated date of 10 November 2026. Slot Reviews checked the relevant account and domain records on 11 November 2026.

- **888casino:** 888 UK Limited, account 39028. The register records active remote activities including Casino Remote and lists `888casino.com` as an active domain. The profile homepage uses `www.888casino.com`; the register's domain list does not show that www host as a separate row. The shared Explorer labels this as a related-host record, not an exact host match.
- **Betway:** Betway Limited, account 39372. The register records active Casino Remote and remote betting activities and lists `betway.com` as active. This is an exact host match for the reviewed homepage.
- **LeoVegas:** LeoVegas Gaming PLC, account 39198. The register records active Casino Remote and remote betting activities and lists `leovegas.co.uk` as active. The reviewed homepage uses `www.leovegas.co.uk`; the register does not show that www host as a separate row.
- **Unibet:** Platinum Gaming Limited, account 45322. The register lists `www.unibet.co.uk` as active and records active remote activities. On 22 September 2025, the Commission imposed a £10 million financial penalty, a warning and additional licence conditions following findings concerning anti-money-laundering controls and customer interaction. The decision is linked from the profile card.
- **Grosvenor Casinos:** Rank Interactive (Gibraltar) Limited, account 57924. The register records active Casino Remote and other remote activities and lists `grosvenorcasinos.com` as active. The reviewed homepage uses the www host, which is not shown separately in the domain list.
- **Stake:** no matching `stake.com` domain entry was identified in the register search checked on 11 November 2026. Separately, a UKGC consumer notice dated 12 February 2025 said TGP Europe Limited would close the Stake.uk.com white-label Great Britain site by 11 March 2025. `stake.com` and `Stake.uk.com` are different domains and arrangements; the historical notice is not evidence of a current licence for `stake.com`.

### Great Britain interpretation rules

- The account-level licence activities belong to the named legal entity, not automatically to every related group company.
- The UKGC defines Remote Casino as covering casino games including poker, roulette, blackjack and online slots. It remains a regulator licence activity, not a statement that every title or feature has been tested on the profile domain.
- The register's own domain-name caveat must be visible on the page and retained in this policy.
- The Market Explorer currently covers seven Slot Reviews profiles. It is not the complete UKGC register and a zero-result filter does not mean the regulator has no licensees in that category.
- For Stake, keep the historic Stake.uk.com notice clearly separate from the current profile domain stake.com.
- Do not write “UKGC-approved casino”, “safe”, “best”, or “available throughout the UK” based only on these records. Use precise language such as “the UKGC register records the named licensee's account as active and lists the domain as active in the register snapshot checked on [date]”.

Official source links:

- UKGC register: https://www.gamblingcommission.gov.uk/public-register/businesses
- 888 UK Limited — account 39028: https://www.gamblingcommission.gov.uk/public-register/business/detail/39028
- Betway Limited — account 39372: https://www.gamblingcommission.gov.uk/public-register/business/detail/39372
- LeoVegas Gaming PLC — account 39198: https://www.gamblingcommission.gov.uk/public-register/business/detail/39198
- Platinum Gaming Limited — account 45322: https://www.gamblingcommission.gov.uk/public-register/business/detail/45322
- Rank Interactive (Gibraltar) Limited — account 57924: https://www.gamblingcommission.gov.uk/public-register/business/detail/57924
- UKGC consumer notice — Stake leaving Great Britain: https://www.gamblingcommission.gov.uk/news/article/consumer-information-notice-stake-leaving-gb-market
- UKGC sanction decision — Platinum Gaming Limited, 22 September 2025: https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/291

## Shared review procedure for every market

For each market review cycle:
1. Identify the regulator's register and its own displayed last-updated date.
2. Record the regulator's territorial remit before naming the market.
3. Search each exact profile host and the legal entity/account; keep apex and `www.` hosts distinct.
4. Compare the named legal entity, entity licence status, licence activities, domain status and any geographic restrictions as separate fields.
5. Preserve regulator caveats about data supplied by licensees.
6. Update the market's data file only from current primary sources and update this policy/audit with the actual check date.
7. Test both language routes, search, activity filters, zero-result reset, source links, mobile layout and sitemap in Preview.
8. Do not merge or deploy to Production without explicit approval.


## Current seven-profile refresh — 16 November 2026

The PokerStars profile was added to both market snapshots after a fresh check of the primary registers. This updates the current seven-profile directory scope; the sections above labelled “First release” remain historical records of the initial six-profile snapshots.

### Germany — GGL Whitelist

- The GGL page displayed **15 November 2026** as its latest snapshot date; Slot Reviews checked it on **16 November 2026**.
- **Reel Germany Limited** is listed for **Online-Poker** at `pokerstars.de` and **Virtuelle Automatenspiele** at `pokerstars.de/vegas`. Both rows show 22 March 2023 as the first permission date.
- **Cyan Blue International Limited** is separately listed for **Sportwetten** at `pokerstars.de/sports`, with 17 June 2024 as the first permission date. This company is not merged into the Reel Germany Limited entry; the operator is recorded at the individual domain row.
- The researched PokerStars profile in this directory is the Great Britain host `www.pokerstars.uk`. The German records above do not cover that UK host. Reel Germany Limited and Cyan Blue International Limited are kept separate from each other and from the UK companies and UKGC account in the Great Britain entry.
- The snapshot is static and should be rechecked no later than **15 December 2026**, or sooner if the regulator publishes a relevant change.

Official source: https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist

### Great Britain — UK Gambling Commission

- The Public Register displayed **15 November 2026** as its latest update; Slot Reviews checked the relevant licence, domain and sanctions records on **16 November 2026**.
- **Stars Interactive Limited**, account **39108**, is recorded with five active remote activities: Casino Remote, Gambling Software Remote, General Betting Standard — Real Event Remote, General Betting Standard — Virtual Event Remote and Pool Betting Remote.
- The associated domain register lists **`www.pokerstars.uk` as Active**. The account-level licence and domain records are linked separately.
- The operator's UK terms distinguish TSG Interactive Plc (Real Money Games contracting party) and Stars Mobile Limited (Play Money Games contracting party) from Stars Interactive Limited, the entity named by the UKGC as licensee.
- This is a Great Britain record only. It does not extend a UK authorisation to the German domains, nor does a GGL listing establish UK permission. Recheck no later than **15 December 2026**.

Official sources:
- https://www.gamblingcommission.gov.uk/public-register/business/detail/39108
- https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108
- https://www.gamblingcommission.gov.uk/public-register/business/detail/sanctions/39108
- https://www.gamblingcommission.gov.uk/public-register/businesses

The seven-profile scope describes the current directory and the current Market Explorer datasets. It does not turn either explorer into a complete market register, a live feed, a legal opinion or a product recommendation.
