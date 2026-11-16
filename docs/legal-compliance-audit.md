# Slot Reviews — legal and market-compliance audit

**Audit date:** 11 November 2026  
**Scope:** Published English/German editorial website, public source code on `main`, current German-market position of the six casino profiles.  
**Status:** Technical and public-source audit only. This is not a legal opinion and does not certify the publisher or any operator as compliant.

## Executive result

The German edition can be improved without inventing publisher identity or contractual facts. The German casino directory now includes an explicit GGL whitelist snapshot and the German operator profiles no longer link directly to the international operator homepage as a call to action. The pages distinguish an international research subject from a German-authorised offer.

**The website is not yet ready to be described as fully legally compliant.** The publisher identity and contact channel have been supplied, but the relationship between the provider named in the Impressum and a reported Handelsregister entry still needs to be resolved. The actual production data-processing / cookie / hosting configuration also requires an account-level and live-browser review.

## 1. Publisher identity / Impressum — blocking

A bilingual provider-information page has now been added at `/imprint/` and `/de/imprint/`, with a footer link in both published language editions.

For a business digital service within the scope of German DDG §5, provider information must be easily recognisable, directly reachable and continuously available. Depending on the provider's actual status, §5(1) requires:
- the provider's name and establishment address;
- an email address and details enabling rapid electronic contact and direct communication;
- the competent supervisory authority where the service itself requires regulatory authorisation;
- the relevant register and registration number, if the provider is registered;
- a VAT identification number under §27a UStG or a Wirtschafts-Identifikationsnummer under §139c AO, if the provider holds one;
- professional-chamber and professional-regulation particulars only where the service is offered as a regulated profession.

MStV §18(1) separately requires the name and address of a non-personal/family telemedia provider. The current §18(2) text in Saxony is narrower than a general rule for every site with editorial articles: it applies to journalistically/editorially designed telemedia offers in which, in particular, content from periodical print publications is reproduced wholly or partly. The current reviewed Slot Reviews pages are original research and guides; no reproduction of periodical print publication content was identified. No separate §18(2) responsible-person line has therefore been added on the current facts. Reassess this if such content is later reproduced or the publication model changes.

**Publisher facts confirmed by the publisher on 11 November 2026:** Mark Aveli is the publisher's real full name; Slot Reviews is operated from Germany as an `Einzelunternehmen`; the business designation is Slot Reviews; the public email is `info@slot-reviews.com`; the address is Stübelallee 9B, Büro 52, 01307 Dresden, Germany; and the publisher confirms that official correspondence is accepted at that office. The publisher also confirms there are currently no casino-operator affiliate agreements and no commission/referral payments. The bilingual public Impressum pages display the publisher name, business designation, address and contact email.

**Owner update (13 November 2026):** the publisher says a Handelsregister entry exists but does not want register details displayed publicly at this stage. The exact registered legal entity and its relationship to the provider identified above have not been verified. No register number or tax identifier has been added to the public Impressum. DDG §5(1) no. 4 requires the register name and number if the provider itself is entered in a register; this remains an owner/counsel sign-off item. Do not add a number belonging to another entity, infer the provider's legal form from an unverified register match, or describe the legal notice as complete until this is resolved. Under §5(1) no. 6, the applicable USt-IdNr. or W-IdNr. must also be stated if held. Never substitute a private `Steuer-ID` or `Steuernummer`.

Official texts:
- DDG §5: https://www.gesetze-im-internet.de/ddg/__5.html
- MStV §18, current Saxony text: https://revosax.sachsen.de/vorschrift/18790.6
- BZSt FAQ on W-IdNr. (updated 13 August 2026): https://bzst.de/DE/Unternehmen/Identifikationsnummern/Wirtschafts-Identifikationsnummer/FAQ/faq_widnr.html

## 2. Privacy / GDPR — public-facing notice remains noindex pending final review

Both English and German privacy notices are intentionally marked `noindex,nofollow`; they are now written as visitor-facing policies rather than internal drafts. The pages describe the inspected static-site functionality, Cloudflare Workers delivery/observability, Google Fonts, Pexels, email correspondence, rights and published transfer documentation. The live Production browser/storage/network state, account-specific Cloudflare configuration and email provider still require owner-side verification. The policy update is not a legal compliance certification.

Source-code inventory found:
- static Astro pages served as Cloudflare Workers assets;
- Google Fonts requests from `fonts.googleapis.com` / `fonts.gstatic.com`;
- image requests from Pexels image hosting;
- no explicit cookie, localStorage or sessionStorage access in the reviewed shared browser scripts;
- no explicit analytics / advertising SDK or browser-side tracking call in the reviewed scripts / package manifest;
- no registration, contact-submission, newsletter or payment form in the reviewed public page templates;
- roulette uses virtual credits only, with no reviewed real-money deposit, withdrawal or account flow.

This is not a live network/storage capture. A browser audit of production cookies, local storage, session storage, request initiators, Cloudflare logs and third-party behaviour has **not** been completed. The browser audit attempt was blocked by the available browser-service wallet balance; do not treat the source review as a substitute.

GDPR Article 13 information may require, among other items, controller and DPO details where applicable, purposes and legal bases, legitimate interests where relied upon, recipients/processors, third-country transfers and safeguards, retention or criteria, data-subject rights, withdrawal of consent where relevant, complaint rights and information about data sources / automated decisions where applicable.

TDDDG §25 concerns storing information on, or accessing information in, a user's terminal equipment; consent is generally required unless an applicable exception (including strictly necessary functionality) applies. Do not add a consent banner solely as decoration. First determine from a live audit whether any non-essential storage/access or similar technology is actually used. Third-party asset requests still need a GDPR assessment and accurate disclosure even where no cookie banner is required.

Official texts:
- GDPR Regulation (EU) 2016/679, Article 13: https://eur-lex.europa.eu/eli/reg/2016/679
- TDDDG §25: https://www.gesetze-im-internet.de/ttdsg/__25.html

## 3. German gambling-market scope — GGL whitelist snapshot

The official GGL whitelist page showed **Stand 02.11.2026** when reviewed on 10.11.2026. It says the whitelist is updated as needed and at least monthly. The following is a snapshot, not a permanent or individual legal ruling.

| Brand / research profile | Exact German domain(s) and category found in the GGL snapshot | Limitation |
|---|---|---|
| 888 | 888.de / 888poker.de — Online-Poker; 888.de / 888slots.de — Virtuelle Automatenspiele; 888sport.de — Sportwetten | These exact entries do not establish authorisation for 888casino.com or for Online-Casinospiele. |
| Betway | betway.de — Sportwetten and Virtuelle Automatenspiele | The virtual-slots entry shows first authorisation date 02.10.2026. It does not establish permission for betway.com or Online-Casinospiele. |
| LeoVegas | leovegas.de — Sportwetten and Virtuelle Automatenspiele | Does not establish permission for leovegas.co.uk, leovegas.com or Online-Casinospiele. |
| Stake | No matching German domain / stake.com entry located in the snapshot | The profile's Curaçao evidence is not a German permit. |
| Unibet | No matching German Unibet domain / unibet.co.uk entry located in the snapshot | UK, Ireland or Gibraltar records in the profile are not German permits. |
| Grosvenor | No matching German Grosvenor domain / grosvenorcasinos.com entry located in the snapshot | UK or Gibraltar records in the profile are not German permits. |

The GGL page lists `Virtuelle Automatenspiele` and `Online-Casinospiele` as separate categories. A listing for virtual slots must not be described as permission for roulette, baccarat or other online-casino games. The current English profiles' international domain/territory records also do not establish German authorisation.

The public German directory was updated to link this conclusion to the official list and to state that the profiles are research entries, not recommendations or proof of German availability. German profile pages now present the international domain as a research reference rather than a direct operator CTA, and point readers to the official whitelist.

Official sources:
- GGL whitelist: https://gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist
- GGL FAQ on gambling advertising: https://gluecksspiel-behoerde.de/de/fuer-spielende/informationen-fuer-spielende-faqs/faq-gluecksspielwerbung
- GlüStV 2021 §5: https://www.gesetze-bayern.de/Content/Document/StVGlueStV2021-5

## 4. Advertising / affiliate links — publisher-confirmed current position

The current reviewed German profile template previously linked directly to each operator's international homepage. That link has been changed to a plain-text reference domain plus a German-market notice. Research sources remain linked as citations.

No affiliate tracking URL pattern or `rel="sponsored"` link was identified in the reviewed page templates. On 11 November 2026, publisher Mark Aveli confirmed that Slot Reviews currently has no affiliate agreements with casino operators and receives no commissions or referral payments from operator links. This is a publisher statement, not an independent audit of private contracts. The public English and German editorial-standards pages now state this current position and explain that any future affiliate relationship will be disclosed near the affected content. This confirmation is limited to affiliate agreements and commission/referral payments; it should not be expanded into a claim that no other conceivable commercial relationship exists.

German-market gambling advertising requires particular care:
- GlüStV 2021 §5(2) prohibits advertising that is misleading, excessive, directed at minors / vulnerable groups, or gives the impression of editorial content;
- §5(3) contains an internet/radio time restriction from 06:00 to 21:00 for advertising for virtual slot games, online poker and online-casino games;
- §5(6) prohibits variable, particularly turnover-, deposit- or stake-dependent compensation for affiliate advertising of gambling that blocked players under §8(2) may not participate in;
- §5(7) prohibits advertising for unauthorised gambling.
The GGL expressly says affiliate collaborations and other digital marketing can be treated as gambling advertising depending on circumstances.

No affiliate/commission-bearing link is currently declared by the publisher. If any such link or relationship is introduced later, do not publish it in the German edition until the exact German domain and game category, legality of the advertising placement, time restrictions, compensation model and wording/placement of the advertising label have been checked. A generic affiliate statement elsewhere on the site is not a substitute for labelling an individual commercial link. The absence of a commission does not, by itself, settle whether a particular operator mention or link is gambling advertising under GlüStV; the content, purpose, presentation and circumstances still matter.

Other applicable transparency source:
- UWG §5a(4): https://www.gesetze-im-internet.de/uwg_2004/__5a.html

## 5. Player protection and editorial presentation

The German casino directory now includes:
- a visible statement that international profiles are not recommendations or evidence of German authorisation;
- an exact-domain / exact-game-type GGL snapshot;
- a warning that virtual slots and online-casino games are separate categories;
- a responsible-gambling warning and link to the GGL help directory / BIÖG hotline.

The existing profiles continue to identify desk research separately from hands-on testing and withhold ratings where testing has not been completed.

## 6. Release checklist — what remains before final legal sign-off

1. The bilingual Impressum pages contain the publisher name, stated Einzelunternehmer status, business designation, Dresden office address and public email. The publisher reports that a Handelsregister entry exists but has not approved publication of its details; verify the exact registered entity/provider relationship and the legal requirements with qualified counsel before making any public change. Also determine whether a USt-IdNr. or W-IdNr. is held and is required under DDG §5(1) no. 6. Do not add an unverified or unrelated number.
2. Review the limited scope of MStV §18(2) against the site's actual publication model; reassess if material from periodical print publications is reproduced.
3. **Complete a live production browser audit** of cookies, local/session storage, third-party requests, Cloudflare security/logging and any consent state.
4. Confirm Cloudflare's contractual role, data-processing terms, log fields, storage region, retention, subprocessors and transfer safeguards.
5. The publisher reports no current casino-operator affiliate agreements or commission payments. Before entering any future affiliate, lead-generation, sponsorship or other consideration arrangement, review it against GlüStV and UWG before the relevant content/link is published.
6. Have German gambling advertising and privacy wording reviewed by qualified counsel familiar with the publisher's actual place of establishment, commercial model and target markets.
7. Keep privacy notices `noindex,nofollow` until controller and processing details are complete and verified.

**Conclusion:** code-level and GGL market-scope safeguards have been improved. The legal notice and final privacy notice cannot be completed responsibly without the publisher's factual identity and production-processing information. This audit does not certify legal compliance.


## 8. Germany Market Explorer — dated register comparison

A bilingual Germany Market Explorer has been added at `/markets/germany/` and `/de/markets/germany/`. It compares the six casino websites in the current directory against the official GGL Whitelist. The source page states that its snapshot was last updated on 2 November 2026; Slot Reviews checked that published snapshot on 11 November 2026.

The comparison records exact domains and product categories separately. The GGL page lists 888 Germany Limited for 888.de / 888poker.de (online poker), 888sport.de (sports betting), and 888.de / 888slots.de (virtual slots); it does not list 888casino.com in those entries. It lists betway.de for sports betting and virtual slots under Betway Limited, and leovegas.de for those categories under LVSports Limited. The reviewed profile domains betway.com and leovegas.co.uk are not interchangeable with those German domains. No matching entry for the exact reviewed domains stake.com, unibet.co.uk or grosvenorcasinos.com was found in the snapshot.

These are bounded, dated register-search observations for six profile subjects, not an exhaustive German market directory, a legal opinion, or a judicial finding about a domain. “No matching entry found” must not be rewritten as a definitive illegality finding. A related German domain's entry must not be transferred to a different international domain, operator or product. The page explicitly separates sports betting, virtual slots, online poker and online-casino games and explains that a filter with no results is limited to these six tracked profiles.

The GGL Whitelist page displays its own last-updated date. Slot Reviews sets an internal monthly recheck target. The page is static and is not connected live to the regulator. Its data must be rechecked against the official source at least monthly and whenever an official change is detected. Do not imply automated monitoring or real-time synchronisation.

Official source: https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist


## 9. Great Britain Market Explorer — UKGC business and domain register

A bilingual Great Britain Market Explorer has been added at `/markets/great-britain/` and `/de/markets/great-britain/`. It uses the UK Gambling Commission's Public Register of gambling businesses and the remote-licence activity guidance. The register page displayed a last-updated date of 10 November 2026; Slot Reviews checked the selected account and domain records on 11 November 2026. The next internal review target is 11 December 2026.

**Territorial scope:** the page is expressly scoped to Great Britain (England, Scotland and Wales), not the entire United Kingdom. The Commission states that gambling regulation under the Gambling Act 2005 in Northern Ireland is devolved and outside its ordinary gambling remit, with the National Lottery as a separate exception.

**Current records in the checked snapshot:**
- 888 UK Limited (account 39028): active remote casino and other activities; `888casino.com` listed active. The profile host is `www.888casino.com`, which is not separately shown in the domain list.
- Betway Limited (account 39372): active Casino Remote and remote betting activities; `betway.com` listed active.
- LeoVegas Gaming PLC (account 39198): active Casino Remote and remote betting activities; `leovegas.co.uk` listed active. The profile uses the www host, which is not a separate row.
- Platinum Gaming Limited (account 45322): `www.unibet.co.uk` listed active. The Commission's 22 September 2025 decision imposed a £10 million penalty, a warning and additional licence conditions following AML/customer-interaction findings.
- Rank Interactive (Gibraltar) Limited (account 57924): active Casino Remote and other remote activities; `grosvenorcasinos.com` listed active. The profile uses the www host, which is not a separate row.
- Stake: no matching `stake.com` domain entry was identified in the checked register search. A separate UKGC notice stated the Stake.uk.com white-label site operated by TGP Europe Limited would close by 11 March 2025. This historical domain is not conflated with stake.com.

The UKGC says domain and trading-name details are supplied by gambling businesses and are not guaranteed by the Commission. The page therefore distinguishes legal-entity account/licence status, domain status and exact profile host. Account-level activities are not inferred to be available on every domain. An active register entry is not an endorsement, a quality rating or a guarantee of availability to a particular user.

Official sources:
- https://www.gamblingcommission.gov.uk/public-register/businesses
- https://www.gamblingcommission.gov.uk/licensees-and-businesses/sectors/sector/remote
- https://www.gamblingcommission.gov.uk/about-us/guide/page/our-role-and-remit-in-northern-ireland
- https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/291
- https://www.gamblingcommission.gov.uk/news/article/consumer-information-notice-stake-leaving-gb-market

The shared schema is in `src/data/market-schema.ts`; Germany and Great Britain snapshots are in `src/data/germany-market.ts` and `src/data/great-britain-market.ts`; both language versions use `src/components/MarketExplorer.astro`. The top-level market directory is available at `/markets/` and `/de/markets/`.


## Follow-up: Market Explorer refresh — 16 November 2026

This follow-up updates the dated public-source market records after PokerStars became the seventh casino profile in the Slot Reviews directory. It does not replace the 11 November audit above and does not certify legal compliance.

### Germany — GGL Whitelist

The GGL Whitelist showed a snapshot date of 15 November 2026 and was checked by Slot Reviews on 16 November 2026. It lists Reel Germany Limited for:
- Online-Poker — `pokerstars.de` (first permission date 22 March 2023).
- Virtuelle Automatenspiele — `pokerstars.de/vegas` (first permission date 22 March 2023).
- A separate entry names Cyan Blue International Limited for Sportwetten at `pokerstars.de/sports` (first permission date 17 June 2024). This is a distinct legal entity and is not attributed to Reel Germany Limited.

The Slot Reviews PokerStars profile is limited to the Great Britain host `www.pokerstars.uk`. The German online-poker and virtual-slots domain entries belong to Reel Germany Limited; the sports domain entry belongs to Cyan Blue International Limited. These entities and their domains are not applied to the UK host or to the separate UKGC licensee record.

### Great Britain — UK Gambling Commission

The UKGC Public Register showed a last-updated date of 15 November 2026; the relevant records were checked on 16 November 2026. Stars Interactive Limited (account 39108) is recorded with five active remote activities, and the associated domain register lists `www.pokerstars.uk` as Active. The UKGC sanctions register states that no regulatory actions have been recorded for this account at the time of the check.

The UKGC licensee remains Stars Interactive Limited. The operator's UK terms identify TSG Interactive Plc as the real-money contracting party and Stars Mobile Limited as the play-money contracting party; these roles remain distinct.

Official sources:
- GGL Whitelist: https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist
- UKGC account 39108: https://www.gamblingcommission.gov.uk/public-register/business/detail/39108
- UKGC domain names for account 39108: https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108
- UKGC sanctions for account 39108: https://www.gamblingcommission.gov.uk/public-register/business/detail/sanctions/39108

The market data is a dated editorial snapshot, not a real-time feed, regulator certification, legal advice, operator endorsement or hands-on product review. The next planned editorial recheck is 15 December 2026.
