# Slot Reviews — legal and market-compliance audit

**Audit date:** 11 November 2026  
**Scope:** Published English/German editorial website, public source code on `main`, current German-market position of the six casino profiles.  
**Status:** Technical and public-source audit only. This is not a legal opinion and does not certify the publisher or any operator as compliant.

## Executive result

The German edition can be improved without inventing publisher identity or contractual facts. The German casino directory now includes an explicit GGL whitelist snapshot and the German operator profiles no longer link directly to the international operator homepage as a call to action. The pages distinguish an international research subject from a German-authorised offer.

**The website is not yet ready to be described as fully legally compliant.** Two material publisher-side requirements remain open because they depend on facts unavailable in the repository: the identity and contact details of the publisher for the legal notice, and the actual data-processing / cookie / hosting configuration for the final privacy notice.

## 1. Publisher identity / Impressum — blocking

No `/imprint/` or `/de/impressum/` route was present in the repository at the time of this audit. The footer linked to the preliminary privacy page, methodology, standards and updates, but not to an Impressum.

For a business digital service within the scope of German DDG §5, the provider information must be easily recognisable, directly reachable and continuously available. Depending on the provider's legal form and actual circumstances, this includes:
- provider's legal name and establishment address;
- for a legal entity, legal form and authorised representative;
- an email address and information enabling rapid electronic communication;
- competent supervisory authority where the service is subject to authorisation;
- commercial register and registration number where applicable;
- VAT ID / Wirtschafts-Identifikationsnummer where one exists;
- regulated-profession particulars where applicable.

The non-personal/family service information obligation in MStV §18(1) also requires name and address. Whether MStV §18(2) requires a separate editorially responsible person for this exact publication should be assessed against the publisher's actual editorial model and current legal interpretation. Do not use the byline "Mark Aveli" as that person without verifying the person's legal identity, eligibility, name and address.

**Publisher facts confirmed on 11 November 2026:** Mark Aveli states that this is the publisher's real full name and that the website is operated from Germany. The public contact email is `info@slot-reviews.com`. The publisher has also confirmed that there are currently no casino-operator affiliate agreements and no commission payments. **Still missing:** a full postal address suitable for official service, confirmation of the publisher's legal/organisational form (natural person acting privately or as a business, or a legal entity), and—if MStV §18(2) applies—a qualifying editorially responsible person's name and address. No register number, VAT ID or Wirtschafts-ID has been supplied; do not invent or imply that one exists.

Official texts:
- DDG §5: https://www.gesetze-im-internet.de/ddg/__5.html
- MStV §18: https://www.gesetze-bayern.de/Content/Document/MStV-18

## 2. Privacy / GDPR — draft remains noindex

Both English and German privacy notices are intentionally marked `noindex,nofollow` and clearly labelled preliminary. That remains appropriate until the controller and processing facts are confirmed.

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

1. The publisher has confirmed the real name `Mark Aveli` and public contact email `info@slot-reviews.com`. Obtain the full postal address and confirm the publisher's legal/organisational form before completing the Impressum. Do not invent these or infer them from GitHub or account data.
2. Complete the Impressum / publisher information page and assess whether a separate MStV editorial-responsibility entry applies.
3. **Complete a live production browser audit** of cookies, local/session storage, third-party requests, Cloudflare security/logging and any consent state.
4. Confirm Cloudflare's contractual role, data-processing terms, log fields, storage region, retention, subprocessors and transfer safeguards.
5. The publisher reports no current casino-operator affiliate agreements or commission payments. Before entering any future affiliate, lead-generation, sponsorship or other consideration arrangement, review it against GlüStV and UWG before the relevant content/link is published.
6. Have German gambling advertising and privacy wording reviewed by qualified counsel familiar with the publisher's actual place of establishment, commercial model and target markets.
7. Keep privacy notices `noindex,nofollow` until controller and processing details are complete and verified.

**Conclusion:** code-level and GGL market-scope safeguards have been improved. The legal notice and final privacy notice cannot be completed responsibly without the publisher's factual identity and production-processing information. This audit does not certify legal compliance.
