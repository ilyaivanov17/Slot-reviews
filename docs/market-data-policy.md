# Germany market data policy

## Purpose and scope

The Germany Market Explorer is a dated editorial comparison of the six casino website profiles currently published in the Slot Reviews directory. It is not a complete directory of German gambling licensees, an operator recommendation, a legal opinion, or a live connection to a regulator.

The source of regulatory-domain claims in the first release is the official Whitelist of the Gemeinsame Glücksspielbehörde der Länder (GGL):

- Official source: https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist
- Snapshot shown by the source: 2 November 2026
- Slot Reviews checked the published source: 11 November 2026
- Planned editorial recheck: no later than 11 December 2026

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

- **888casino profile:** the GGL lists 888 Germany Limited for 888.de and 888poker.de under online poker, 888sport.de under sports betting, and 888.de and 888slots.de under virtual slot games. The international profile domain 888casino.com is not one of these German domain entries.
- **Betway profile:** no entry for the reviewed domain betway.com was found. The GGL instead lists betway.de under Betway Limited for sports betting and virtual slot games.
- **LeoVegas profile:** no entry for the reviewed domain leovegas.co.uk was found. The GGL instead lists leovegas.de under LVSports Limited for sports betting and virtual slot games.
- **Stake profile:** no matching entry for stake.com was found in the checked snapshot.
- **Unibet profile:** no matching entry for unibet.co.uk was found in the checked snapshot.
- **Grosvenor profile:** no matching entry for grosvenorcasinos.com was found in the checked snapshot.

The operator/domain/category mapping is stored in `src/data/germany-market.ts`. The visible page is rendered from that data via `src/components/GermanyMarketExplorer.astro`; do not duplicate the table manually in directory pages.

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
- The filter is limited to the six Slot Reviews profiles. Zero results in a category do not mean that the entire German market has zero licensees in that category.
