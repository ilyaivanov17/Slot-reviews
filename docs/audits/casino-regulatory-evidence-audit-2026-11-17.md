# Casino regulatory evidence audit — 17 November 2026

**Repository:** `ilyaivanov17/Slot-reviews`  
**Base commit:** `b2f11b97f9d79ab4592c821a49db933136bf1612`  
**Audit branch:** `audit/casino-regulatory-evidence-2026-11-17`  
**Audit scope:** seven casino profiles, market snapshots, Regulatory Watch, and EN/DE rendering.  
**Method:** public-source desk research and source-code inspection. This is not legal advice, a compliance certification, or hands-on product testing.

> **Important limitation:** The repository and Codespace were confirmed by the owner, but this chat session has no attached Codespaces terminal. Repository files and primary web sources were inspected through GitHub/public-source access. No local shell command, npm install, build, test, browser walkthrough, or visual viewport test was executed. No casino data or page copy was changed in this audit branch.

## 1. Executive result

All seven profiles were reviewed at source-code level: 888casino, Stake, Betway, LeoVegas, Unibet, Grosvenor Casinos, and PokerStars. The current public sources were compared with the claims in `src/data/casinos.ts`, `src/i18n/german-casinos.ts`, the EN/DE profile templates, the Germany and Great Britain Market Explorer snapshots, and `src/components/RegulatoryWatch.astro`.

The audit contains **51 material findings**. The status describes the evidence for each finding, not the overall legal status or quality of a gambling service.

| Status | Findings |
| --- | ---: |
| VERIFIED | 38 |
| CONFLICT | 3 |
| OUTDATED | 1 |
| UNVERIFIED | 6 |
| INCORRECT | 3 |
| **Total** | **51** |

### Highest-priority issues

1. **PokerStars / Great Britain — incorrect domain status.** UKGC account 39108 remains active for Stars Interactive Limited, but the current UKGC domain register shows `www.pokerstars.uk` as **Inactive**. Both the PokerStars profile and Great Britain Market Explorer currently say Active. The licence status and domain status must remain separate. The UKGC register index says it was updated on 17 November 2026 and cautions that domain/trading-name information is supplied by licensees and is not guaranteed by the Commission.
2. **Stake / Curaçao — unresolved official-source conflict.** The live CGA certificate displays Active for Medium Rare N.V., licence `OGL/2024/1451/0918`, and names `stake.com`. The CGA register edition dated 5 November 2026 lists the same licence as Assessment in progress and gives 9 June 2026 as the expiry date. Neither source should be silently preferred; do not state that the licence is definitively current or revoked.
3. **888 Eire / Gibraltar — entity attribution needs follow-up.** The operator says 888 Eire Limited uses Gibraltar RGL 112 for Casino and Poker. The current Gibraltar approved-brands record examined here lists RGL 112 and the 888 Casino brand under Virtual Global Digital Services Limited. The record does not prove that 888 Eire has no separate permission, but the operator claim is not independently reconciled to the current regulator record.
4. **Betway / Ireland — one-day issue-date discrepancy.** The GRAI register gives 30 June 2026 for Remote Betting licence `GRAI-0524-RB-26-0001`; the Slot Reviews record says 1 July 2026 based on the operator source. The register date should not be overwritten without retaining the discrepancy in the audit trail.
5. **EN/DE mismatch on Stake status card.** The German status helper matches “Assessment in progress” first and returns only “Prüfung läuft”, hiding that the same source record also says the CGA certificate displays Active. The German top-level summary preserves the conflict, but the licence-card status does not.
6. **Great Britain Market Explorer freshness.** Its source metadata still says the UKGC register was last updated on 15 November 2026; the UKGC index now displays 17 November 2026. The underlying snapshot must be rechecked before the next publication.

## 2. Profile evidence ledger

The “current value” column describes what the repository currently says. The “checked evidence” column is deliberately narrow: it states what the cited source actually supports. “VERIFIED” does not imply an independent legal opinion or a guarantee of customer availability.

| # | Profile / field | Current value in repository | Checked evidence / primary-source reference | Status | Recommendation |
| ---: | --- | --- | --- | --- | --- |
| 1 | 888casino — operator roles | Different 888 companies are assigned to different territories and services. | The operator licensing page separates 888 UK Limited, Virtual Digital Services Limited, Virtual Global Digital Services Limited and 888 Eire Limited, and describes their territorial/product roles. [Operator licensing disclosure](https://www.888casino.com/security-and-privacy/licensing/). | VERIFIED | Retain the separation; do not collapse the entities into a single licensee. |
| 2 | 888casino — company identifiers | The four entity objects in `casinos.ts` omit `companyNumber`. | The operator discloses Gibraltar company numbers 114612 for Virtual Global Digital Services Limited and 126470 for 888 Eire Limited; the MGA certificate identifies Virtual Digital Services Limited with Malta company number C90997. No 888 UK Limited number was confirmed in this review. [888 disclosure](https://www.888casino.com/security-and-privacy/licensing/), [MGA certificate](https://authorisation.mga.org.mt/verification.aspx?company=adca1b14-42f8-435b-acc0-a58a6665d1d6&details=1). | VERIFIED | Consider adding the operator-published numbers with their provenance; leave 888 UK Limited blank until a primary source confirms it. |
| 3 | 888casino — UKGC account/domain | Account 39028 and the 888casino domain are described as active. | UKGC account 39028 lists active remote casino activity; its domain record lists `888casino.com` as Active. The profile homepage uses `www.888casino.com`, which is not a separate row in the register. [UKGC account 39028](https://www.gamblingcommission.gov.uk/public-register/business/detail/39028), [domain record](https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39028). | VERIFIED | Preserve the apex/www distinction; do not describe the www host as an exact separate register row. |
| 4 | 888casino — Malta MGA | VDS is Licensed under MGA/CRP/121/2006-09; 888casino.com is on the certificate. | The current MGA authorisation record identifies Virtual Digital Services Limited (C90997), Licensed status, gaming service types and website URLs including `888casino.com`. [MGA authorisation record](https://authorisation.mga.org.mt/verification.aspx?company=adca1b14-42f8-435b-acc0-a58a6665d1d6&details=1). | VERIFIED | Retain the exact company, certificate, product categories and domain. Do not infer universal country access. |
| 5 | 888casino — Gibraltar VGDS | Virtual Global Digital Services Limited is listed with RGL 112/113 and 888 Casino brand. | Gibraltar’s current B2C register lists Virtual Global Digital Services Limited; the regulator’s approved-brands PDF identifies RGL 112 (Remote Gaming), RGL 113 (Remote Bookmaker) and the 888 Casino brand. [Gibraltar B2C register](https://gamblingdivision.gov.gi/licence-holders), [888 approved-brands PDF](https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/888.pdf). | VERIFIED | Retain but attribute both numbers and the brand to Virtual Global Digital Services Limited. |
| 6 | 888casino — 888 Eire Gibraltar RGL 112 | Operator disclosure says 888 Eire Limited uses RGL 112 for Casino/Poker. | The operator page makes this claim, while the current Gibraltar B2C/approved-brands materials reviewed identify RGL 112 and 888 Casino under Virtual Global Digital Services Limited. The sources do not reconcile the separate 888 Eire claim. [Operator disclosure](https://www.888casino.com/security-and-privacy/licensing/), [Gibraltar approved-brands PDF](https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/888.pdf). | CONFLICT | Keep it explicitly operator-published and unresolved. Ask the regulator/operator for the precise 888 Eire licence record; do not infer that the absence from the PDF proves no licence exists. |
| 7 | 888casino — Irish GRAI betting | 888 EIRE LTD is listed under GRAI record a-1090; operator publishes GRAI-1090-RB-26-0001. | The live GRAI detail page identifies 888 EIRE LTD, licence GRAI-1090-RB-26-0001, B2C Remote Betting, issue date 30 July 2026 and expiry 29 July 2029. [GRAI record a-1090](https://www.grai.ie/register/licence-register/a-1090). | VERIFIED | Retain the exact betting activity and dates. Do not describe it as a casino licence. |
| 8 | 888casino — Germany | International `888casino.com` is not treated as covered by related .de entries. | GGL snapshot dated 15 November lists 888 Germany Limited for specific domains/categories: 888.de and 888poker.de (online poker), 888sport.de (sports betting), and 888.de/888slots.de/mrgreen.de (virtual slots). It does not list `888casino.com`. [GGL Whitelist](https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist). | VERIFIED | Retain exact-domain and product-category limitations. Keep Mr Green as a separate brand. |
| 9 | 888casino — UKGC enforcement | Three UKGC financial penalties are attributed to 888 UK Limited. | The UKGC action record identifies three actions against 888 UK Limited/account 39028: £23,000 (19 Aug 2024), £33,075 (7 Aug 2025) and £86,843 (18 Nov 2025). [UKGC actions](https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39028), [decision 229](https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/229), [decision 272](https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/272), [decision 299](https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/299). | VERIFIED | Retain the legal-entity attribution and individual dates/amounts; do not generalise these findings to every 888 company. |
| 10 | Stake — operator and payment counterparties | Medium Rare N.V. is identified as operator; payments may involve separate group companies. | Current Stake terms identify Medium Rare N.V. as the operator and state that payment processing may involve Medium Rare Limited (Cyprus HE410775) and MRS Tech Ltd (Cyprus HE477481). [Stake terms](https://stake.com/policies/terms). | VERIFIED | Keep payment processors separate from the gambling operator and licence holder. Consider modelling the processor role separately if it becomes material to the profile. |
| 11 | Stake — CGA certificate | Certificate displays Active for Medium Rare N.V., licence OGL/2024/1451/0918 and stake.com. | The live CGA certificate identifies Medium Rare N.V. (145353), licence OGL/2024/1451/0918, and `stake.com`; it displays License status: Active. [CGA certificate](https://cert.cga.cw/token?id=918). | VERIFIED | State only what the certificate currently displays, alongside the unresolved register conflict below. |
| 12 | Stake — CGA online register | The profile records Assessment in progress and expiry 9 June 2026. | The CGA online-gaming register edition dated 5 November 2026 lists Medium Rare N.V., the same licence, B2C, Assessment in progress and 9 June 2026 expiry. The CGA index warns that the register overview does not guarantee current validity. [CGA register PDF](https://gamingcontrol.spin-cdn.com/media/license_registry/20261105_20261105_ogl_registry.pdf), [CGA register index/disclaimer](https://www.cga.cw/en/133i348441001). | CONFLICT | Preserve both regulator records verbatim and the disclaimer. Do not call the licence definitively current, expired or revoked without a new unambiguous regulator confirmation. |
| 13 | Stake — prohibited jurisdictions | Terms list Germany, UK, Ireland and other locations as prohibited and forbid bypassing location controls. | The current terms contain a Prohibited Jurisdictions list and a separate clause prohibiting circumvention of geo-blocking. This is an operator statement, not a complete legal opinion for every country. [Stake terms](https://stake.com/policies/terms). | VERIFIED | Keep it explicitly attributed to Stake’s terms; never offer circumvention advice or imply access is permitted. |
| 14 | Stake — German/GB domain scope | The Market Explorer does not infer permission from a Curaçao licence. | No matching `stake.com` entry was identified in the checked GGL Whitelist snapshot; no matching `stake.com` domain was identified in the checked UKGC register search. This is a bounded search result only. [GGL Whitelist](https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist), [UKGC business-register search](https://www.gamblingcommission.gov.uk/public-register/businesses/results?business-search=stake.com). | VERIFIED | Retain the bounded wording “no matching entry found”; do not rewrite as a court finding or a definitive legality conclusion. |
| 15 | Stake — German licence-card status | German helper currently reduces the conflict label to “Prüfung läuft — so im Aufsichtsregister angegeben”. | `localizedRecordStatus()` checks “assessment in progress” before identifying a conflict and returns one side of the evidence, although the underlying label also states that the certificate shows Active. English displays the complete conflict label. [German template](https://github.com/ilyaivanov17/Slot-reviews/blob/main/src/pages/de/casinos/%5Bslug%5D.astro), [shared data](https://github.com/ilyaivanov17/Slot-reviews/blob/main/src/data/casinos.ts). | INCORRECT | Change the German mapping in a later implementation PR so conflict is detected first and both official status values remain visible. No wording was changed in this audit. |
| 16 | Stake — independent company-register corroboration | The profile models Medium Rare N.V.; current terms disclose two Cyprus payment processors. | The terms provide company names and numbers, but an independent Cyprus corporate-register extract for Medium Rare Limited and MRS Tech Ltd was not obtained in this audit. [Stake terms](https://stake.com/policies/terms). | UNVERIFIED | Preserve the operator attribution and numbers as operator-published; do not present the payment-company registrations as independently registry-verified. |
| 17 | Betway — operator and UKGC | Betway Limited, Malta company C39710, UKGC account 39372; betway.com active. | Operator terms identify Betway Limited (C39710); UKGC account 39372 lists the active licence activities and its domain record lists `betway.com` Active. [Betway terms](https://betway.com/terms-and-conditions/en), [UKGC account](https://www.gamblingcommission.gov.uk/public-register/business/detail/39372), [domain record](https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39372). | VERIFIED | Retain the exact operator/company number and separate account/domain fields. |
| 18 | Betway — MGA | MGA/CRP/130/2006 is Licensed for Type 1/Type 2 and lists betway.com / betway.ie. | The MGA authorisation record identifies Betway Limited as Licensed and lists Type 1 Casino and Type 2 Fixed Odd Betting; website URLs include `www.betway.com` and `www.betway.ie`. [MGA record](https://authorisation.mga.org.mt/verification.aspx?company=a78672d4-f566-4daf-adb8-24d0fcc30e7c&details=1). | VERIFIED | Retain the exact categories/domains and avoid implying universal permission in every territory. |
| 19 | Betway — Ireland GRAI | GRAI-0524-RB-26-0001 is identified as Remote Betting. | The live GRAI record identifies Betway Limited, licence GRAI-0524-RB-26-0001, B2C Remote Betting, issue date 30 June 2026 and expiry 29 June 2029. [GRAI record a-0524](https://www.grai.ie/register/licence-register/a-0524). | VERIFIED | Retain the exact betting scope; do not describe the GRAI permission as an online-casino licence. |
| 20 | Betway — Ireland issue date | Repository/operator wording says 1 July 2026. | Current GRAI detail page gives 30 June 2026. The one-day mismatch is between the operator-derived date in the repository and the regulator’s current detail. [GRAI record a-0524](https://www.grai.ie/register/licence-register/a-0524). | CONFLICT | Use the regulator’s date only after recording the discrepancy and updating the source note in a separate change. |
| 21 | Betway — Germany | betway.de is listed for sports betting and virtual slots, not online-casino games. | GGL snapshot dated 15 November names Betway Limited for `betway.de` in Sportswetten and Virtuelle Automatenspiele categories. It does not list the reviewed `betway.com` domain as a German permission. [GGL Whitelist](https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist). | VERIFIED | Keep .de and .com domains and the product categories separate. |
| 22 | Betway — enforcement | £11.6m historical UKGC action; current account action list has no current entry. | The UKGC historical notice records a £11.6m settlement (12 Mar 2020) for failings linked to VIP customers; current account 39372 action page shows no action recorded there now. The current list is not a complete lifetime history. [Historical UKGC notice](https://www.gamblingcommission.gov.uk/news/article/betway-to-pay-gbp11-6m-for-failings-linked-to-vip-customers), [current actions](https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39372). | VERIFIED | Keep historical and current-register statements distinct. |
| 23 | LeoVegas — entity and licence | LeoVegas Gaming PLC (C59314), UKGC account 39198, active UK remote activities. | UK terms identify LeoVegas Gaming PLC; the UKGC account 39198 record lists active Remote Casino, Bingo and betting categories. [LeoVegas UK terms](https://www.leovegas.co.uk/terms), [UKGC account](https://www.gamblingcommission.gov.uk/public-register/business/detail/39198). | VERIFIED | Retain the UK-scoped entity and activity attribution. |
| 24 | LeoVegas — domain records | leovegas.co.uk Active; leovegas.com and www.leovegas.com Inactive. | UKGC domain record for account 39198 displays those separate statuses; `www.leovegas.co.uk` is not a separate exact row. [UKGC domain record](https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198). | VERIFIED | Retain exact-host caveat; do not treat the .com status as a finding about other licences/jurisdictions. |
| 25 | LeoVegas — Germany | leovegas.de is listed under LVSports Limited for sports betting and virtual slots. | GGL’s dated Whitelist lists `leovegas.de` and the named German operator LVSports Limited; the Slot Reviews UK profile entity LeoVegas Gaming PLC is a different legal entity. [GGL Whitelist](https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist). | VERIFIED | Retain the distinct German operator and categories; do not replace it with the UK profile entity. |
| 26 | LeoVegas — enforcement | Historical UKGC penalties of £1.32m (2022) and £600,000 (2018); no current action listed for account 39198. | UKGC historical notices describe the two historical actions; current account action page contains no present action entry. [2022 action](https://www.gamblingcommission.gov.uk/news/article/online-operator-leovegas-fined-gbp1-2-million), [2018 action](https://www.gamblingcommission.gov.uk/news/article/leovegas-penalised-for-advertising-and-marketing-failings), [current actions](https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39198). | VERIFIED | Preserve decision dates, amounts and historical framing. |
| 27 | Unibet — Great Britain | Platinum Gaming Limited, UKGC account 45322; `www.unibet.co.uk` Active. | UKGC account 45322 lists active Remote Casino/Bingo and betting activities; the domain record lists `www.unibet.co.uk` Active. [UKGC account](https://www.gamblingcommission.gov.uk/public-register/business/detail/45322), [domain record](https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322). | VERIFIED | Retain the exact UK entity and domain record. Do not extend the UK licence to other Unibet domains. |
| 28 | Unibet — enforcement | £10m penalty, warning and additional licence condition dated 22 September 2025. | UKGC decision 291 identifies Platinum Gaming Limited/account 45322 and findings concerning AML and customer interaction during Jan 2023–May 2024. [UKGC decision 291](https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/291). | VERIFIED | Keep the finding attributed to Platinum Gaming Limited, not all Unibet-branded entities. |
| 29 | Unibet — Ireland GRAI | Data records GRAI-0890-RB-26-0001 as Remote Betting. | Current GRAI register index includes Platinum Gaming Limited, but the direct detail page fetched for record a-0890 exposed only the company name, not the licence number/activity/dates. Current Unibet Ireland terms identify Platinum Gaming Limited and show `[xxx]` instead of an Irish licence number. [GRAI record a-0890](https://www.grai.ie/register/licence-register/a-0890), [Unibet Ireland terms](https://www.unibet.ie/general-info/terms). | UNVERIFIED | Do not present the specific number or activity as freshly confirmed until the GRAI detail is accessible or another official source supplies it. Preserve that the current terms identify Platinum Gaming Limited. |
| 30 | Unibet — Gibraltar RGL 91/92 | Profile states Platinum Gaming Limited has RGL 91/92 and includes Unibet as an approved brand. | Current Gibraltar B2C register lists Platinum Gaming Limited, but the detailed approved-brands PDF for Platinum could not be retrieved during this audit. Current Unibet Ireland terms state RGL 091/RGL 092 for customers outside Ireland, which is operator-published evidence, not the missing regulator PDF. [Gibraltar B2C register](https://gamblingdivision.gov.gi/licence-holders), [Unibet Ireland terms](https://www.unibet.ie/general-info/terms). | UNVERIFIED | Label the detailed RGL and brand association as operator-published pending a direct regulator record; do not claim the PDF was rechecked. |
| 31 | Unibet — Germany | No matching entry for reviewed UK domain unibet.co.uk. | GGL dated snapshot reviewed includes no matching `unibet.co.uk` domain. This is a bounded search result only. [GGL Whitelist](https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist). | VERIFIED | Keep the bounded “not found in this snapshot” wording. |
| 32 | Grosvenor — operator and permitted territories | Online operator is Rank Interactive (Gibraltar) Limited, company 120385; permitted territories listed in terms. | Current terms identify company number 120385, UKGC account 57924, Gibraltar RGL 133/134, and permitted jurisdictions: UK, Republic of Ireland, Channel Islands, Isle of Man and Gibraltar. These are operator terms, not a legal opinion for every customer. [Grosvenor terms](https://www.grosvenorcasinos.com/terms-and-conditions). | VERIFIED | Keep the permitted-territories wording explicitly attributed to the operator. |
| 33 | Grosvenor — Great Britain | UKGC account 57924 is active; `grosvenorcasinos.com` is Active. | UKGC account record lists active remote activities for Rank Interactive (Gibraltar) Limited; its domain record lists the apex domain `grosvenorcasinos.com` Active, not the www host as a separate row. [UKGC account](https://www.gamblingcommission.gov.uk/public-register/business/detail/57924), [domain record](https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924). | VERIFIED | Retain exact apex/www distinction and keep the licensee separate from land-based companies. |
| 34 | Grosvenor — Gibraltar approved brands | RGL 133/134 for Rank Interactive (Gibraltar) Limited; Grosvenor Casinos listed. | The Gibraltar B2C register and approved-brands PDF identify Rank Interactive (Gibraltar) Limited, RGL 133 (Remote Bookmaker), RGL 134 (Remote Gaming) and Grosvenor Casinos as an approved brand. [Gibraltar register](https://gamblingdivision.gov.gi/licence-holders), [Rank approved-brands PDF](https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Rank.pdf). | VERIFIED | Retain exact licence categories and brand/entity attribution. |
| 35 | Grosvenor — Germany | No matching `grosvenorcasinos.com` entry in the checked GGL snapshot. | The GGL snapshot does not contain that exact profile domain. UK/Gibraltar records are not German permissions. [GGL Whitelist](https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist). | VERIFIED | Retain the bounded search result and no foreign-licence inference. |
| 36 | Grosvenor — £5.012m settlement attribution | £5,012,261 action applies to separate Grosvenor Casinos Limited/account 614, not online Rank Interactive account 57924. | UKGC decision 347 and announcement of 7 October 2026 identify the land-based Rank Group entities; current UKGC account 57924 action page has no such settlement. [Decision 347](https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/347), [UKGC announcement](https://www.gamblingcommission.gov.uk/news/article/land-based-casino-operators-to-pay-gbp5m-for-regulatory-failures), [Rank Interactive actions](https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/57924). | VERIFIED | Retain the entity boundary and do not attribute land-based settlement findings to the online operator. |
| 37 | Grosvenor — Ireland permission | Operator terms include Republic of Ireland among permitted jurisdictions. | The current terms state Ireland is a Permitted Jurisdiction, but this audit did not independently retrieve a current Irish regulator record for the specific Grosvenor online activity. [Grosvenor terms](https://www.grosvenorcasinos.com/terms-and-conditions). | UNVERIFIED | Present only as the operator’s contractual statement; do not turn it into independent confirmation of Irish authorisation. |
| 38 | PokerStars — contracting parties and licence holder | TSG Interactive Plc (real-money contracting party), Stars Mobile Limited (play-money contracting party), Stars Interactive Limited (UKGC licensee). | PokerStars UK terms version 1.4 (in force from 24 September 2026) distinguish those companies and state that real-money services use UKGC licence 39108; UKGC account 39108 names Stars Interactive Limited. The latest direct fetch from a German request context redirected to FanDuel, so the 16 November terms snapshot is retained as the current primary-source check for this audit. [PokerStars UK terms](https://www.pokerstars.uk/tos/), [UKGC account 39108](https://www.gamblingcommission.gov.uk/public-register/business/detail/39108). | VERIFIED | Preserve separate legal roles and the date/version of the operator terms; do not substitute TSG as the named UKGC licensee. |
| 39 | PokerStars — Great Britain domain | Profile and GB Market Explorer say `www.pokerstars.uk` is Active. | Current UKGC domain record for account 39108 displays `www.pokerstars.uk` as **Inactive**. The Stars Interactive Limited account itself still lists active licence activities. [UKGC domain record](https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108), [UKGC account](https://www.gamblingcommission.gov.uk/public-register/business/detail/39108). | INCORRECT | In a later code PR, change the domain status to Inactive and add a dated note. Keep the active account-level licence activities separate from the domain status. |
| 40 | PokerStars — Germany | Three separate German domains/categories and two legal entities are represented. | GGL lists Reel Germany Limited for `pokerstars.de` (online poker) and `pokerstars.de/vegas` (virtual slots), and Cyan Blue International Limited for `pokerstars.de/sports` (sports betting). These do not cover the UK profile host. [GGL Whitelist](https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist). | VERIFIED | Retain all three rows and the separation of the two German operators from UK entities. |
| 41 | PokerStars — enforcement | No current UKGC action recorded for Stars Interactive Limited/account 39108. | The UKGC sanctions/actions entry for account 39108 currently reports no action recorded. This is scoped to that licensee/account, not all PokerStars/Flutter entities. [UKGC actions](https://www.gamblingcommission.gov.uk/public-register/business/detail/sanctions/39108). | VERIFIED | Retain the narrow account-level wording. |
| 42 | Regulatory Watch — total records/authorities | 18 records and 5 regulator authorities. | Source inspection of `casinos.ts` and `RegulatoryWatch.astro`: 18 licence records across seven profiles; unique authority labels = 5 (UKGC, MGA, Gibraltar Gambling Division, GRAI, CGA). | VERIFIED | Counts are correct for the current source data; label them as records represented in Slot Reviews, not as a count of licences issued globally. |
| 43 | Regulatory Watch — follow-up records | 5 entries require editorial follow-up. | The component derives follow-up from non-register review states: 888 Eire operator-published Gibraltar claim; 888 Irish mixed evidence; Stake CGA conflict; Betway Irish mixed evidence; Unibet Irish mixed evidence. | VERIFIED | Keep the five records visible and avoid treating a 30-day editorial reminder as a regulatory deadline. |
| 44 | Regulatory Watch — review interval | A 30-day recheck interval is applied to source-check dates. | Component logic derives a next-review date by adding its internal 30-day cycle to each record’s `checkedOn`. This is an editorial workflow value, not the regulator’s licence expiry or a regulator-mandated deadline. | VERIFIED | Keep the explanatory copy explicit; do not present it as an external legal deadline. |
| 45 | EN/DE — shared facts and profile scope | Both editions use the same shared profile, entity, licence and market data; German explanatory copy is separately authored. | Template/source review confirms both EN and DE profile sets are generated from the shared seven records, with required German copy for all seven slugs and separate translated market notes. Core company names, licence numbers, jurisdictions, source URLs and data statuses are shared. | VERIFIED | Retain the shared source of truth; any future data change must be checked in both language renderings. |
| 46 | EN/DE — Stake conflict label | German status card hides one side of the CGA conflict. | `src/pages/de/casinos/[slug].astro` returns the “Assessment in progress” translation before checking whether the label represents conflicting records. English displays the full combined status. | INCORRECT | Fix the German status precedence in a separate implementation PR; include a rendered EN/DE parity check after the change. |
| 47 | Great Britain Market Explorer — source freshness | Dataset says UKGC register last updated 15 November 2026. | The UKGC Public Register index now displays “Last updated: 17 November 2026”. The static source metadata is therefore behind the current register header. [UKGC public register](https://www.gamblingcommission.gov.uk/public-register/businesses). | OUTDATED | Re-check all seven exact domains/accounts and update snapshot metadata only after completing that comparison. |
| 48 | Germany Market Explorer — source freshness | GGL snapshot 15 November 2026; Slot Reviews checked 16 November. | Current GGL source page still displays the 15 November 2026 snapshot as of this audit; no newer Whitelist date was observed. [GGL Whitelist](https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist). | VERIFIED | Keep 15 November as the source’s own date and retain the actual Slot Reviews check date; do not move it forward merely because the audit date changed. |
| 49 | GRAI index — current licensee list | 888 EIRE LTD, Betway Limited and Platinum Gaming Limited appear as licensees in the current B2C register. | Current GRAI register index reports 41 B2C results; its paginated list includes Betway Limited, Platinum Gaming Limited and 888 EIRE LTD. Detail fields are separately present for a-1090 and a-0524. [GRAI register](https://www.grai.ie/register/licence-register). | VERIFIED | Use the current index for legal-entity presence and individual detail pages for exact activity/number/date claims. |
| 50 | GRAI — Unibet detail record | Repository cites a-0890 and a specific licence number/activity. | The current a-0890 detail page retrieved during this audit exposed the Platinum Gaming Limited heading but not the number, activity or dates; the current terms show `[xxx]` for the Irish licence number. [GRAI record a-0890](https://www.grai.ie/register/licence-register/a-0890), [Unibet Ireland terms](https://www.unibet.ie/general-info/terms). | UNVERIFIED | Do not claim the exact GRAI number/activity is freshly validated; keep the item for follow-up with GRAI. |
| 51 | PokerStars — company-record completeness / current terms fetch | Entity data has TSG and Stars Mobile numbers, but no Stars Interactive company number. | The operator terms previously checked (version 1.4, effective 24 September 2026) supplied numbers for TSG and Stars Mobile; the direct fetch on 17 November redirected from a German request context to FanDuel, and no independent Isle of Man company-register extract for Stars Interactive was obtained. | UNVERIFIED | Do not invent Stars Interactive’s company number. Recheck the UK-specific terms from an appropriate GB context and an official company register before adding identifiers. |

## 3. Regulatory Watch review

Current component/data calculation:

- **18** licence records are rendered across the seven profiles.
- **5** distinct authority labels are represented: UK Gambling Commission, Malta Gaming Authority, Gibraltar Gambling Division, Gambling Regulatory Authority of Ireland, and Curaçao Gaming Authority.
- **5** records enter the editorial follow-up section:
  1. 888 Eire Limited / Gibraltar RGL 112 — operator-published claim requiring regulator-level reconciliation.
  2. 888 EIRE LTD / GRAI Remote Betting — mixed register/operator evidence.
  3. Medium Rare N.V. / Curaçao CGA — conflicting certificate and register statuses.
  4. Betway Limited / GRAI Remote Betting — mixed register/operator evidence and a one-day issue-date mismatch.
  5. Platinum Gaming Limited / GRAI Ireland — company is listed, but the current detail page and terms do not expose the claimed licence number/activity.
- The 30-day recheck calculation is generated by project code from each record’s `checkedOn` date. It is a Slot Reviews editorial target, not a legal expiry date.
- Because the EN and DE pages consume the same licence records, the numerical counts match. The German rendering still has the Stake conflict-label defect noted above.

No profile data, source date, status or text was altered during this audit.

## 4. Critical and material issues

### Critical

- **PokerStars UKGC domain status is incorrect in two places.** The current UKGC account-level licence status remains Active, while `www.pokerstars.uk` is Inactive in the domain list. The profile record and Great Britain Market Explorer should not continue to say Active for that domain.
- **Stake licence status remains unresolved.** Two current official CGA outputs conflict. Keep both and do not write a single unqualified active/expired/revoked conclusion.

### Major

- The 888 Eire Gibraltar RGL 112 claim is not reconciled to the regulator’s approved-brands record assigning RGL 112/113 to Virtual Global Digital Services Limited.
- Betway’s Irish licence issue date differs by one day between the current GRAI record and the operator-derived date in the repository.
- The German Stake status card hides the Active certificate state, creating a less complete presentation than English.
- The Great Britain Market Explorer’s UKGC snapshot date is behind the current register index date.
- Unibet’s GRAI number/activity and Gibraltar approved-brand association need a directly readable regulator record before they are labelled independently verified.

### Minor / completeness

- The 888 entity records omit company identifiers that are already present in the operator disclosure and MGA certificate; 888 UK Limited’s identifier remains unconfirmed here.
- Unibet’s current Irish terms disclose Platinum Gaming Limited company number 114100; this is not currently populated in the shared entity record. The same terms show `[xxx]` for the Irish GRAI licence number and state that the Republic of Ireland is the permitted territory for that Irish site. Company number can be added only with clear operator-source attribution.
- Stake’s terms disclose Medium Rare Limited and MRS Tech Ltd as payment-processing companies. They should not be confused with the gambling operator or licensee; independent corporate-register corroboration was not completed.
- Current Unibet Ireland terms name Platinum Gaming Limited and state RGL 091/092 for customers outside Ireland. This remains operator-published evidence until the Gibraltar approved-brands record is directly checked.
- PokerStars terms were previously checked as version 1.4 in force from 24 September 2026. The direct fetch on 17 November redirected in this request context; no newer version was confirmed. Do not update the profile’s checked date based on the redirect.

## 5. What may remain, what should be softened, and what needs removal or follow-up

### May remain, with existing scope caveats

- The separation of brand, operator/contracting party, UKGC/MGA/Gibraltar/GRAI/CGA record, website host and product category.
- The 888 UK/Malta/Gibraltar/Irish record distinctions and the specific UKGC enforcement history against 888 UK Limited.
- Stake’s Medium Rare N.V. operator attribution, payment-processor distinction, prohibited-jurisdiction terms and unresolved CGA status.
- Betway’s UKGC and MGA evidence plus the precise GRAI Remote Betting record, once the date discrepancy is logged.
- LeoVegas UK domain statuses and the distinct German operator LVSports Limited.
- Unibet’s UKGC account/domain and £10m action against Platinum Gaming Limited; Irish/Gibraltar evidence must remain explicitly scoped and qualified.
- Grosvenor’s distinction between online Rank Interactive (Gibraltar) Limited and separate land-based Rank Group entities.
- PokerStars’ distinction between TSG Interactive Plc, Stars Mobile Limited and Stars Interactive Limited, but not the current claim that `www.pokerstars.uk` is Active.
- GGL exact-domain/category records and explicit “no matching entry found in this dated snapshot” phrasing.

### Remove or soften in a later change PR

- Remove the **Active** label for `www.pokerstars.uk` from the profile and Great Britain Market Explorer; replace it with the current Inactive domain-register status and preserve the still-active account-level licence record.
- Do not show a single “Assessment in progress” German Stake label without the certificate’s Active value. Display the conflict in both editions.
- Soften the 888 Eire Gibraltar RGL 112 wording so that the claim is clearly operator-published and not independently confirmed against the current Gibraltar brand record.
- Correct or annotate the Betway GRAI issue date (30 June 2026 per the GRAI record versus 1 July 2026 in the current repository/operator-source wording).
- Do not present the specific Unibet GRAI number/activity or the Gibraltar brand association as freshly verified until the current regulator details are readable.
- Do not infer market legality or product availability from any foreign licence, related brand, group entity or domain.

## 6. Primary sources checked

### Regulators

- UK Gambling Commission public register index (header last updated 17 November 2026; caveat that domain and trading-name details are supplied by operators and not guaranteed): https://www.gamblingcommission.gov.uk/public-register/businesses
- UKGC account records:  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/39028  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/39372  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/39198  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/45322  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/57924  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/39108
- UKGC domain records:  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39028  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39372  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108
- UKGC sanctions/actions:  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39028  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39372  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39198  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/45322  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/57924  
  https://www.gamblingcommission.gov.uk/public-register/business/detail/sanctions/39108
- Curaçao Gaming Authority certificate: https://cert.cga.cw/token?id=918
- Curaçao CGA Online Gaming Register, 5 November 2026: https://gamingcontrol.spin-cdn.com/media/license_registry/20261105_20261105_ogl_registry.pdf
- Curaçao CGA register caveat: https://www.cga.cw/en/133i348441001
- GGL Whitelist: https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist
- Malta Gaming Authority records:  
  https://authorisation.mga.org.mt/verification.aspx?company=adca1b14-42f8-435b-acc0-a58a6665d1d6&details=1  
  https://authorisation.mga.org.mt/verification.aspx?company=a78672d4-f566-4daf-adb8-24d0fcc30e7c&details=1
- Gibraltar B2C register and approved-brand records:  
  https://gamblingdivision.gov.gi/licence-holders  
  https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/888.pdf  
  https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Rank.pdf
- GRAI register/index and accessible current details:  
  https://www.grai.ie/register/licence-register  
  https://www.grai.ie/register/licence-register/a-1090  
  https://www.grai.ie/register/licence-register/a-0524  
  https://www.grai.ie/register/licence-register/a-0890

### Operator / contractual primary sources

- 888 operator licensing disclosure: https://www.888casino.com/security-and-privacy/licensing/
- Stake terms: https://stake.com/policies/terms
- Betway terms: https://betway.com/terms-and-conditions/en
- LeoVegas UK terms: https://www.leovegas.co.uk/terms
- Unibet Ireland terms: https://www.unibet.ie/general-info/terms
- Grosvenor online terms: https://www.grosvenorcasinos.com/terms-and-conditions
- PokerStars UK terms: https://www.pokerstars.uk/tos/

## 7. Technical validation and execution record

No local execution took place because the Codespaces terminal is not attached to this chat session. The fact that the owner has an open and correctly configured Codespace does not give this session shell access.

| Requested check | Result | Evidence / limitation |
| --- | --- | --- |
| `node --version` / `npm --version` | NOT RUN | No terminal channel available. Repository requires Node >=22.23.4. |
| `npm ci` | NOT RUN | No terminal channel available; no local dependency installation claimed. |
| `npm run check` | NOT RUN | No Astro type/content check executed. |
| `npm run build` | NOT RUN | No local Astro build executed. |
| `npm run test:seo` | NOT RUN | No SEO script executed. |
| `npm run test:editorial` | NOT RUN | No editorial link script executed. |
| `npm run test:css` | NOT RUN | No CSS audit script executed. |
| `npm run test:site` | NOT RUN | No Playwright/site test or browser walk executed. |
| `git diff --check` | NOT RUN locally | GitHub API file content was reviewed; this is not equivalent to the local Git whitespace check. |
| `git diff --stat` / full local diff | NOT RUN locally | A GitHub PR diff will be available for review after the documentation commits. |
| Production deployment | NOT RUN | No deployment command or Production change was made. |

The pre-existing GitHub Actions runner-allocation issue #52 remains separate. Earlier jobs failed before steps were allocated, so they did not run these tests and are not evidence of test success or failure.

## 8. Recommended next actions

1. **First, correct the evidence model in a separate implementation PR:** PokerStars UK domain status, German Stake conflict label, Betway GRAI date discrepancy, 888 Eire Gibraltar scope note, and Great Britain snapshot date. Keep the evidence correction PR separate from any product-review prose changes.
2. **Resolve the remaining source gaps:** direct current GRAI detail for Unibet; Gibraltar approved-brands record for Platinum Gaming; clarify the 888 Eire RGL 112 claim; seek confirmation from CGA on the Medium Rare N.V. conflict.
3. **Complete entity identifiers:** obtain primary corporate-register evidence for missing company numbers only where they materially clarify who contracts, who holds the licence and who processes payments.
4. **Run local validation in Codespaces:** Node/npm version, `npm ci`, check/build/SEO/editorial/CSS/site tests, `git diff --check`, and inspect generated output. Record exact exit codes and logs.
5. **After implementation:** verify EN and DE rendered profile status cards and both Market Explorer pages in Preview; inspect responsive layout and keyboard accessibility with real browser evidence.
6. Keep GitHub issues #52, #53 and #54 open until each is actually resolved. Do not merge or deploy without the project’s normal approval/release gate.

## 9. Change boundary for this audit

- Casino profile records: **not changed**.
- German profile copy: **not changed**.
- Market Explorer data: **not changed**.
- Regulatory Watch logic: **not changed**.
- Audit report: added by this branch.
- Project status ledger: updated by this branch.
- Pull Request: prepared for review only; not merged.
- Production: untouched.
