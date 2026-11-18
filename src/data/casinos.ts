export interface CasinoSource {
  label: string;
  url: string;
  /** Date this exact source was checked; never infer it from a profile-level date. */
  checkedOn: string;
}

export interface RegulatoryCheck {
  authority: string;
  statusLabel: string;
  summary: string;
  scopeNote: string;
  checkedOn: string;
  sources: CasinoSource[];
  enforcementSummary?: string;
  enforcementSources?: CasinoSource[];
}

export interface OperatingEntityRecord {
  id: string;
  name: string;
  jurisdiction: string;
  role: string;
  companyNumber?: string;
  sources: CasinoSource[];
}

export interface LicenceDomainRecord {
  domain: string;
  statusLabel: string;
  note?: string;
}

export interface LicenceRecord {
  id: string;
  entityId: string;
  authority: string;
  jurisdiction: string;
  licenceNumber: string;
  productScope: string;
  statusLabel: string;
  evidenceLevel: 'regulator-register' | 'operator-published' | 'mixed-regulator-and-operator';
  checkedOn: string;
  summary: string;
  domains: LicenceDomainRecord[];
  sources: CasinoSource[];
}

export interface MarketNote {
  market: string;
  statusLabel: string;
  summary: string;
  sources: CasinoSource[];
}

export interface CasinoProfile {
  slug: string;
  name: string;
  homepage: string;
  shortDescription: string;
  scopeLabel?: string;
  operator: string;
  licenceSummary: string;
  availabilitySummary: string;
  productSummary: string;
  gamesSummary: string;
  paymentsSummary: string;
  bonusSummary: string;
  supportSummary: string;
  saferPlaySummary: string;
  languagesSummary: string;
  lastChecked: string;
  sources: CasinoSource[];
  regulatoryCheck: RegulatoryCheck;
  entities: OperatingEntityRecord[];
  licenceRecords: LicenceRecord[];
  marketNotes: MarketNote[];
  editorialStatus: 'desk-research';
  caveat: string;
}

export const casinos: CasinoProfile[] = [
  {
    slug: '888casino',
    name: '888casino',
    homepage: 'https://www.888casino.com/',
    shortDescription: 'An established casino brand with separate operating entities and regulatory arrangements for different customer regions.',
    operator: 'The operating entity depends on the customer’s location. The operator identifies 888 UK Limited, Virtual Digital Services Limited, Virtual Global Digital Services Limited and 888 Eire Limited for different services and territories. The GRAI public B2C register also lists 888 EIRE LTD under register record a-1090.',
    licenceSummary: 'The verified records are entity- and market-specific. 888 UK Limited is listed under Great Britain Gambling Commission account 39028. The Malta Gaming Authority lists Virtual Digital Services Limited as Licensed under MGA/CRP/121/2006-09 and includes 888casino.com among the certificate website URLs. Gibraltar’s current B2C remote register lists Virtual Global Digital Services Limited; its approved-brands record identifies RGL 112 (Gaming Operator), RGL 113 (Bookmaker) and 888 Casino. For Ireland, the GRAI public B2C register lists 888 EIRE LTD under record a-1090. 888’s current licensing disclosure identifies 888 Eire Limited (company 126470) as the Irish operator for Sportsbook and Casino/Poker: it assigns GRAI-1090-RB-26-0001 to Sportsbook and states that Gibraltar RGL 112 covers Casino/Poker. The Irish Sportsbook user agreement independently repeats the GRAI licence number and activity. The public Gibraltar approved-brands sheet reviewed here also lists Virtual Global Digital Services Limited under RGL 112/113 and the 888 Casino brand; it does not name 888 Eire Limited. This difference in the available entity-level records is preserved rather than used to reject or transfer either disclosure. These permissions remain entity-, product- and territory-specific.',
    availabilitySummary: 'The brand uses different operating entities and local arrangements. The operator’s licensing page assigns services by customer region. The applicable website, company and authorisation must be checked for the visitor’s location.',
    productSummary: 'The wider 888 brand group presents casino and poker products. The products, contracting company and site experience differ by territory.',
    gamesSummary: 'The public site presents an online casino lobby. The actual game titles, providers, live-casino selection and game availability have not been checked across regional versions.',
    paymentsSummary: '888 publishes a withdrawal guide and states that timing depends on the selected payment method. Its guide says additional authorisation or documents may sometimes be requested. The current cashier options and limits must be checked on the relevant regional site.',
    bonusSummary: 'The help centre advertises promotions on some versions, but offer amounts, eligibility and terms are not universal. We do not treat a regional promotion as a global offer.',
    supportSummary: 'The brand About page claims 24/7 customer support and live chat. This is an operator statement; response times and service quality have not been independently tested.',
    saferPlaySummary: 'The brand publishes responsible-gambling and player-support information. The availability and operation of specific account limits and exclusion tools have not been tested.',
    languagesSummary: 'The brand states that its service is available in 18 languages. This is an operator-published claim, not an independent usability test.',
    lastChecked: '10 November 2026',
    sources: [
      { label: 'Official licensing and regional operating-entity details — 888 Eire company number and Irish product allocation', url: 'https://www.888casino.com/security-and-privacy/licensing/', checkedOn: '18 November 2026' },
      { label: 'Official brand information and language claim', url: 'https://www.888casino.com/about/', checkedOn: '10 November 2026' },
      { label: 'Official help: country availability', url: 'https://help.888.com/hc/en-gb/articles/20773940467741-Can-I-play-on-your-site-from-my-country-of-residence', checkedOn: '10 November 2026' },
      { label: 'Official withdrawal guide', url: 'https://www.888casino.com/banking/withdrawal/how-to-withdraw/', checkedOn: '10 November 2026' },
      { label: 'Official help centre', url: 'https://www.888casino.com/help/', checkedOn: '10 November 2026' },
      { label: 'Gibraltar Gambling Division — current B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '18 November 2026' },
      { label: 'Gibraltar Gambling Division — approved brands for Virtual Global Digital Services Limited; RGL 112/113 and 888 Casino (content as at 7 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/888.pdf', checkedOn: '18 November 2026' },
      { label: 'GRAI public licence register', url: 'https://www.grai.ie/register/licence-register', checkedOn: '10 November 2026' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — 888 UK Limited / Great Britain',
      summary: 'The UK Gambling Commission register lists 888 UK Limited (account 39028) with an active Remote Casino licence. This verifies the recorded UK licence status for that legal entity; it does not verify every 888-branded website or the licences used in other territories.',
      scopeNote: 'The UK record relates to 888 UK Limited and Great Britain. The 888 brand uses other companies and regulators in other markets. A licence entry is not a product-quality rating or permission to offer gambling in every country.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC register — 888 UK Limited, account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39028', checkedOn: '10 November 2026' },
        { label: 'UKGC register — domain names associated with account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39028', checkedOn: '10 November 2026' }
      ],
      enforcementSummary: 'The UKGC register records three financial penalties for 888 UK Limited: £23,000 on 19 August 2024 concerning credit-card rules; £33,075 on 7 August 2025 concerning customer-identification controls across group accounts; and £86,843 on 18 November 2025 concerning a remote self-exclusion reporting/control requirement. The Commission noted self-reporting and remedial action in the published decisions. These are findings against the UK licensee, not a score for every 888 entity or market.',
      enforcementSources: [
        { label: 'UKGC current regulatory-actions register — 888 UK Limited, account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39028', checkedOn: '10 November 2026' },
        { label: 'UKGC decision — £23,000 credit-card rules penalty, 19 August 2024', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/229', checkedOn: '10 November 2026' },
        { label: 'UKGC decision — £33,075 customer-identification penalty, 7 August 2025', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/272', checkedOn: '10 November 2026' },
        { label: 'UKGC decision — £86,843 self-exclusion penalty, 18 November 2025', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/299', checkedOn: '10 November 2026' }
      ]
    },
    entities: [
      { id: '888-uk', name: '888 UK Limited', jurisdiction: 'Great Britain', role: 'UK contracting and licensed entity for the scope recorded under UKGC account 39028.', sources: [{ label: 'UKGC business register — account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39028', checkedOn: '10 November 2026' }] },
      { id: '888-vds', name: 'Virtual Digital Services Limited', jurisdiction: 'Malta', role: 'Malta-licensed B2C operator identified by the MGA register; the operator assigns this entity to specified European Single Market territories, subject to local-licence exceptions.', sources: [{ label: 'MGA authorisation certificate — Virtual Digital Services Limited', url: 'https://authorisation.mga.org.mt/verification.aspx?company=adca1b14-42f8-435b-acc0-a58a6665d1d6&details=1', checkedOn: '10 November 2026' }, { label: 'Operator licensing and regional entity disclosure', url: 'https://www.888casino.com/security-and-privacy/licensing/', checkedOn: '10 November 2026' }] },
      { id: '888-vgds', name: 'Virtual Global Digital Services Limited', jurisdiction: 'Gibraltar', role: 'Listed by Gibraltar as a B2C remote gambling operator. Its approved-brands record identifies RGL 112 for Gaming Operator and RGL 113 for Bookmaker, and lists 888 Casino among its brands.', sources: [{ label: 'Gibraltar Gambling Division — register of B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '10 November 2026' }, { label: 'Gibraltar Gambling Division — approved brands for Virtual Global Digital Services Limited; RGL 112/113 and 888 Casino (content as at 7 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/888.pdf', checkedOn: '18 November 2026' }] },
      { id: '888-eire', name: '888 Eire Limited', jurisdiction: 'Gibraltar / Ireland', role: 'Gibraltar-incorporated company (company number 126470). The operator’s current licensing disclosure identifies it as the Irish entity for Sportsbook and Casino/Poker: GRAI-1090-RB-26-0001 for Sportsbook and Gibraltar RGL 112 for Casino/Poker. The Irish Sportsbook user agreement repeats the company number and GRAI licence/activity. The separate Gibraltar approved-brands sheet reviewed here lists Virtual Global Digital Services Limited for RGL 112/113 and 888 Casino; it does not name 888 Eire Limited, so the regulator-document relationship between these company records remains an entity-level evidence caveat.', companyNumber: '126470', sources: [{ label: 'GRAI public register — 888 EIRE LTD, record a-1090', url: 'https://www.grai.ie/register/licence-register/a-1090', checkedOn: '18 November 2026' }, { label: '888 current licensing disclosure — company number, Irish Sportsbook and Casino/Poker product scopes', url: 'https://www.888casino.com/security-and-privacy/licensing/', checkedOn: '18 November 2026' }, { label: '888 Sport Irish User Agreement — company number 126470 and GRAI-1090-RB-26-0001 for Sportsbook', url: 'https://www.888sport.com/security-and-privacy/user-agreement-irl/', checkedOn: '18 November 2026' }] }
    ],
    licenceRecords: [
      { id: '888-ukgc-39028', entityId: '888-uk', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 39028', productScope: 'Remote Casino', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The register lists an active Remote Casino licence for 888 UK Limited. This record applies to the named legal entity and Great Britain scope only.', domains: [], sources: [{ label: 'UKGC register — 888 UK Limited', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39028', checkedOn: '10 November 2026' }] },
      { id: '888-mga-vds', entityId: '888-vds', authority: 'Malta Gaming Authority', jurisdiction: 'Malta', licenceNumber: 'MGA/CRP/121/2006-09', productScope: 'B2C Gaming Service: Type 1 (Casino and Lotteries), Type 2 (Fixed Odd Betting, including Live Betting), and Type 3 (Peer-to-Peer Bingo or Games and Poker), as listed on the MGA certificate', statusLabel: 'Licensed — MGA register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The MGA authorisation certificate identifies Virtual Digital Services Limited as Licensed under MGA/CRP/121/2006-09. The certificate lists 888casino.com among the website URLs and specifies the approved gaming-service types. This verifies the certificate entry and listed domain, not permission in every country; local licensing exceptions still apply.', domains: [{ domain: '888casino.com', statusLabel: 'Listed on MGA certificate', note: 'The MGA certificate lists this domain under the licence. Country-specific access must still be checked separately.' }], sources: [{ label: 'MGA authorisation certificate — Virtual Digital Services Limited', url: 'https://authorisation.mga.org.mt/verification.aspx?company=adca1b14-42f8-435b-acc0-a58a6665d1d6&details=1', checkedOn: '10 November 2026' }, { label: 'Operator licensing and regional entity disclosure', url: 'https://www.888casino.com/security-and-privacy/licensing/', checkedOn: '10 November 2026' }] },
      { id: '888-gi-vgds', entityId: '888-vgds', authority: 'Gibraltar Gambling Division', jurisdiction: 'Gibraltar', licenceNumber: 'RGL 112 and RGL 113', productScope: 'B2C Remote Gaming Operator (RGL 112) and B2C Remote Bookmaker (RGL 113)', statusLabel: 'Listed — Gibraltar B2C remote licence register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The Gibraltar Gambling Division’s current register lists Virtual Global Digital Services Limited as a B2C Remote Gambling Operator with Gaming Operator and Bookmaker permissions. Its approved-brands record, marked as current from 7 August 2026, assigns RGL 112 to Gaming Operator and RGL 113 to Remote Bookmaker and lists 888 Casino as an approved brand. The approved-brand record does not establish a universal permission for every territory or prove a separate licence in the name of 888 Eire Limited.', domains: [], sources: [{ label: 'Gibraltar Gambling Division — current B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '10 November 2026' }, { label: 'Gibraltar Gambling Division — approved brands, RGL 112/113 and 888 Casino (content as at 7 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/888.pdf', checkedOn: '10 November 2026' }] },
      { id: '888-gi-eire', entityId: '888-eire', authority: 'Gibraltar Licensing Authority / Gambling Commissioner (operator disclosure)', jurisdiction: 'Gibraltar', licenceNumber: 'Remote Gaming Licence 112', productScope: 'Casino and Poker, as stated in the operator’s current licensing disclosure', statusLabel: 'Operator-published — entity-specific regulator corroboration not established by the approved-brands sheet reviewed', evidenceLevel: 'operator-published', checkedOn: '18 November 2026', summary: 'The operator’s current licensing disclosure explicitly states that 888 Eire Limited is licensed by the Gibraltar Licensing Authority and regulated by the Gibraltar Gambling Commissioner for Casino and Poker under Remote Gaming Licence 112. The Gibraltar approved-brands sheet separately identifies Virtual Global Digital Services Limited under RGL 112/113 and lists 888 Casino. That approved-brands sheet does not identify 888 Eire Limited; it does not, by itself, refute the operator’s separate entity/product disclosure. The relationship between the two company records remains not independently reconciled from the accessible Gibraltar publication.', domains: [], sources: [{ label: '888 current licensing disclosure — 888 Eire Limited Casino/Poker under RGL 112', url: 'https://www.888casino.com/security-and-privacy/licensing/', checkedOn: '18 November 2026' }, { label: 'Gibraltar Gambling Division — current B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '18 November 2026' }, { label: 'Gibraltar Gambling Division — approved brands for Virtual Global Digital Services Limited; RGL 112/113 and 888 Casino (content as at 7 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/888.pdf', checkedOn: '18 November 2026' }] },
      { id: '888-irish-betting', entityId: '888-eire', authority: 'Gambling Regulatory Authority of Ireland', jurisdiction: 'Ireland', licenceNumber: 'GRAI-1090-RB-26-0001', productScope: 'Remote Betting / Sportsbook', statusLabel: 'GRAI record a-1090 identifies the licensee; operator’s current licensing disclosure and Irish Sportsbook agreement confirm number and activity', evidenceLevel: 'mixed-regulator-and-operator', checkedOn: '18 November 2026', summary: 'The GRAI public B2C register lists 888 EIRE LTD under record a-1090. The operator’s current licensing page identifies Remote Betting Licence GRAI-1090-RB-26-0001 for 888 Eire Limited’s Irish Sportsbook, and the Irish Sportsbook user agreement repeats the company number 126470 and the same GRAI licence number/activity. An independent transcription of the published GRAI register also records the licence number for 888 EIRE LTD. This is a betting licence, not a casino licence; no Irish Casino/Poker scope is inferred from this GRAI record.', domains: [], sources: [{ label: 'GRAI public B2C licence register — 888 EIRE LTD, record a-1090', url: 'https://www.grai.ie/register/licence-register/a-1090', checkedOn: '18 November 2026' }, { label: '888 current licensing disclosure — GRAI-1090-RB-26-0001 for Irish Sportsbook', url: 'https://www.888casino.com/security-and-privacy/licensing/', checkedOn: '18 November 2026' }, { label: '888 Sport Irish User Agreement — company number 126470 and GRAI-1090-RB-26-0001', url: 'https://www.888sport.com/security-and-privacy/user-agreement-irl/', checkedOn: '18 November 2026' }, { label: 'Independent transcription of GRAI register data for 888 EIRE LTD', url: 'https://rivoatlas.com/who-owns-which-bookmaker/', checkedOn: '18 November 2026' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Specific UK entity and licence recorded', summary: 'The UKGC entry checked here is for 888 UK Limited and Remote Casino. It must not be transferred to other 888 entities or markets.', sources: [{ label: 'UKGC business register — account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39028', checkedOn: '10 November 2026' }] },
      { market: 'Republic of Ireland', statusLabel: 'GRAI Remote Betting licence confirmed in operator documents; Casino/Poker RGL 112 remains operator-disclosed', summary: 'The GRAI register lists 888 EIRE LTD under record a-1090. The operator’s current licensing page and Irish Sportsbook user agreement identify 888 Eire Limited (company 126470) and Remote Betting Licence GRAI-1090-RB-26-0001 for Sportsbook. For Casino and Poker, the operator identifies the same Irish company under Gibraltar RGL 112. The current Gibraltar approved-brands sheet also lists Virtual Global Digital Services Limited under RGL 112/113 and 888 Casino, but does not name 888 Eire Limited. The Casino/Poker attribution is therefore labelled as operator-published; the relationship between the two Gibraltar company records is not reconciled by the accessible regulator publication.', sources: [{ label: 'GRAI public register — 888 EIRE LTD, record a-1090', url: 'https://www.grai.ie/register/licence-register/a-1090', checkedOn: '18 November 2026' }, { label: '888 current licensing disclosure — Irish entity and product allocation', url: 'https://www.888casino.com/security-and-privacy/licensing/', checkedOn: '18 November 2026' }, { label: '888 Sport Irish User Agreement — GRAI-1090-RB-26-0001', url: 'https://www.888sport.com/security-and-privacy/user-agreement-irl/', checkedOn: '18 November 2026' }, { label: 'Gibraltar Gambling Division — current B2C remote licence holders and approved-brand record', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '18 November 2026' }] },
      { market: 'Other territories', statusLabel: 'Entity and product scope vary', summary: 'The operator publishes different entities and licences for different territories. This profile does not treat those operator disclosures as independently verified market access.', sources: [{ label: 'Operator licensing and regional entity disclosure', url: 'https://www.888casino.com/security-and-privacy/licensing/', checkedOn: '10 November 2026' }] }
    ],
    editorialStatus: 'desk-research',
    caveat: 'The legal entity, licence and available products depend on the visitor’s location. We have not completed account, cashier, withdrawal or customer-support testing.'
  },
  {
    slug: 'stake',
    name: 'Stake',
    homepage: 'https://stake.com/',
    shortDescription: 'An international casino and sportsbook brand whose own terms contain a substantial list of prohibited jurisdictions.',
    operator: 'Medium Rare N.V., according to the current Stake.com terms of service. The operator identifies company number 145353 and a Curaçao registered address. Payment processing may involve separate group companies.',
    licenceSummary: 'The live Curaçao Gaming Authority certificate identifies Medium Rare N.V. (company number 145353) under licence OGL/2024/1451/0918 and names stake.com as an approved domain, displaying the licence status as Active. The Authority’s 5 November 2026 online-gaming register lists the same licence as Assessment in progress, with an expiry date of 9 June 2026. The regulator’s register index cautions that listed records do not guarantee current validity. These official records do not establish that the licence is unambiguously current or revoked. Neither record establishes permission to serve customers in every country.',
    availabilitySummary: 'Stake’s current terms list the Netherlands, United Kingdom, Germany, France, Spain, Australia and the United States among its Prohibited Jurisdictions, along with other locations. The terms prohibit real-money play from people located in those jurisdictions and prohibit attempts to bypass location controls. The current full list must be checked in the operator’s terms.',
    productSummary: 'The website combines a casino product with a sportsbook. The actual offer, payment methods and access conditions require a separate location-aware review.',
    gamesSummary: 'The public navigation lists slots, live casino, roulette, blackjack and poker, as well as game publishers and promotional sections. The live catalogue and provider mix were not tested.',
    paymentsSummary: 'Stake’s own payment guide discusses cryptocurrency deposits and payment partners that may support cards, Apple Pay, Google Pay and bank-transfer rails. Available methods depend on location and payment partner; we have not tested a deposit or withdrawal.',
    bonusSummary: 'The site lists promotions and competitions, but no offer value is recorded here because eligibility, terms and access restrictions are location- and account-dependent.',
    supportSummary: 'The public site links to a Help Centre, live support, fairness information and gambling support resources. Availability and response quality have not been tested.',
    saferPlaySummary: 'The site links to responsible-gambling information and self-exclusion. The site also describes account controls such as limits and time-out options, but the controls and exclusion process have not been independently tested.',
    languagesSummary: 'Language availability and account functionality have not been independently tested for this profile.',
    lastChecked: '10 November 2026',
    sources: [
      { label: 'Official terms of service — operator and prohibited jurisdictions', url: 'https://stake.com/policies/terms', checkedOn: '10 November 2026' },
      { label: 'Official licensing information', url: 'https://stake.bet/licenses', checkedOn: '10 November 2026' },
      { label: 'Official casino and support navigation', url: 'https://stake.com/', checkedOn: '10 November 2026' },
      { label: 'Official deposit and withdrawal information', url: 'https://stake.com/blog/deposit-withdrawal-methods-online-betting', checkedOn: '10 November 2026' }
    ],
    regulatoryCheck: {
      authority: 'Curaçao Gaming Authority certificate and online-gaming register',
      statusLabel: 'Conflicting records — certificate Active; register says Assessment in progress, expiry 9 June 2026',
      summary: 'The live Curaçao Gaming Authority certificate page, checked 10 November 2026, displays Application status: Granted and License status: Active for Medium Rare N.V. (company number 145353), under OGL/2024/1451/0918, and names stake.com as an approved domain. The Authority’s 5 November 2026 online-gaming register lists the same licence as Assessment in progress, with an expiry date of 9 June 2026. The regulator’s register index cautions that listed records do not guarantee current validity. These official records do not establish that the licence is unambiguously current or revoked; the profile therefore flags the unresolved status rather than making either claim. The certificate does not establish permission to offer the service in every jurisdiction.',
      scopeNote: 'The certificate is specific to stake.com and Medium Rare N.V. The register lists the licence as Assessment in progress with a 9 June 2026 expiry date, while the live certificate displays Active; the CGA says its register overviews do not guarantee current validity. This profile therefore does not claim a resolved licence status. It does not make the service legal or available in every country. Stake’s terms list the Netherlands and several other territories as Prohibited Jurisdictions and prohibit circumvention of location controls.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'Curaçao Gaming Authority — current certificate for stake.com', url: 'https://cert.cga.cw/token?id=918', checkedOn: '10 November 2026' },
        { label: 'CGA online gaming licence register — 5 November 2026 edition; Medium Rare N.V. entry', url: 'https://gamingcontrol.spin-cdn.com/media/license_registry/20261105_20261105_ogl_registry.pdf', checkedOn: '10 November 2026' },
        { label: 'Curaçao Gaming Authority — official licence register index and validity disclaimer', url: 'https://www.cga.cw/en/133i348441001', checkedOn: '10 November 2026' },
        { label: 'Stake terms — prohibited jurisdictions and location controls', url: 'https://stake.com/policies/terms', checkedOn: '10 November 2026' }
      ]
    },
    entities: [
      { id: 'stake-medium-rare', name: 'Medium Rare N.V.', jurisdiction: 'Curaçao', role: 'Operator identified by the live Curaçao Gaming Authority certificate for stake.com; the certificate does not establish availability or permission in other jurisdictions.', companyNumber: '145353', sources: [{ label: 'Curaçao Gaming Authority certificate for stake.com', url: 'https://cert.cga.cw/token?id=918', checkedOn: '10 November 2026' }] }
    ],
    licenceRecords: [
      { id: 'stake-cga-1451', entityId: 'stake-medium-rare', authority: 'Curaçao Gaming Authority', jurisdiction: 'Curaçao', licenceNumber: 'OGL/2024/1451/0918', productScope: 'B2C', statusLabel: 'Conflicting regulator records — certificate Active; register Assessment in progress / expiry 9 June 2026', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The live CGA certificate checked on 10 November 2026 identifies Medium Rare N.V. as the operator of stake.com, names stake.com as an approved domain and displays the licence status as Active. The CGA register edition dated 5 November 2026 lists the same licence as Assessment in progress, with an expiry date of 9 June 2026. The CGA register index cautions that its overviews do not guarantee current validity. These records do not establish that the licence is unambiguously current or revoked. This does not override Stake’s prohibited-jurisdiction terms.', domains: [{ domain: 'stake.com', statusLabel: 'Named on certificate' }], sources: [{ label: 'CGA certificate of operation', url: 'https://cert.cga.cw/token?id=918', checkedOn: '10 November 2026' }, { label: 'CGA online gaming licence register — 5 November 2026 edition', url: 'https://gamingcontrol.spin-cdn.com/media/license_registry/20261105_20261105_ogl_registry.pdf', checkedOn: '10 November 2026' }, { label: 'CGA licence register index and validity disclaimer', url: 'https://www.cga.cw/en/133i348441001', checkedOn: '10 November 2026' }] }
    ],
    marketNotes: [
      { market: 'Netherlands, United Kingdom, Germany, France, Spain, Australia and United States', statusLabel: 'Listed as prohibited in operator terms', summary: 'Stake’s published terms list these and other territories as Prohibited Jurisdictions and prohibit bypassing location controls. This is an operator terms statement, not a complete legal opinion for every territory.', sources: [{ label: 'Stake terms — prohibited jurisdictions', url: 'https://stake.com/policies/terms', checkedOn: '10 November 2026' }] }
    ],
    editorialStatus: 'desk-research',
    caveat: 'Stake’s terms expressly exclude the Netherlands and numerous other jurisdictions. This profile is not a suggestion to access the service from a restricted location or to bypass its location controls.'
  },
  {
    slug: 'betway',
    name: 'Betway',
    homepage: 'https://betway.com/',
    shortDescription: 'A multi-market betting and gaming brand with country-specific versions and licensing arrangements.',
    operator: 'Betway Limited is identified in the published global terms as a Malta-registered company, registration C39710. Local products may be operated under separate arrangements.',
    licenceSummary: 'The UKGC register lists Betway Limited under Great Britain account 39372. For Ireland, the GRAI detail record a-0524 gives 30 June 2026 as the issue date for Remote Betting Licence GRAI-0524-RB-26-0001; Betway’s Irish website separately states 1 July 2026 for the same licence. This one-day discrepancy is retained with source attribution. It concerns Remote Betting / sports betting, not casino games. Separately, the MGA seal lists Betway Limited as Licensed under MGA/CRP/130/2006, including Type 1 Casino services and the betway.ie domain. These are distinct regulator permissions and product scopes; the Irish betting licence must not be described as a casino licence, and an MGA certificate must not be treated as universal country permission.',
    availabilitySummary: 'The official site directs visitors to different country versions, including Great Britain, Canada, Ireland and Germany. The applicable domain, operator and product permissions need to be checked for each visitor location.',
    productSummary: 'The brand presents sports betting and gaming. Casino product availability and scope vary by market-specific website.',
    gamesSummary: 'The British casino page presents slots and other casino games. Game providers, live-casino selection and catalogue size have not been independently tested, and should not be generalised to other versions.',
    paymentsSummary: 'The /gb/en/casino page content lists debit cards, e-wallets and open-banking services among deposit and withdrawal options. However, the page metadata returned US request context despite the GB path, so this check does not confirm GB-local page delivery or availability. Treat these as operator-published page statements, not a globally applicable payment list.',
    bonusSummary: 'Promotions are published with offer-specific terms. Eligibility, opt-in, qualifying deposits, expiry and wagering conditions need to be checked on the exact regional site before any offer is described.',
    supportSummary: 'The British casino FAQ describes browser and app access on mobile. Support channels and service quality have not been independently tested in this review.',
    saferPlaySummary: 'The British product page includes responsible-play tools and limits information. The functionality of account controls has not been tested.',
    languagesSummary: 'Language and product versions vary across the brand’s market-specific websites; not independently tested for this profile.',
    lastChecked: '10 November 2026',
    sources: [
      { label: 'Official terms and company information', url: 'https://betway.com/terms-and-conditions/en?promoid=1092365', checkedOn: '10 November 2026' },
      { label: 'Official Betway website and country versions', url: 'https://betway.com/', checkedOn: '10 November 2026' },
      { label: 'Betway /gb/en/casino page — fetched with US request context; not proof of GB-local delivery', url: 'https://betway.com/gb/en/casino', checkedOn: '10 November 2026' },
      { label: 'Betway Ireland official website — Irish GRAI betting disclosure and product scope', url: 'https://betway.ie/', checkedOn: '10 November 2026' },
      { label: 'GRAI public register — Betway Limited, record a-0524 (register issue date: 30 June 2026)', url: 'https://www.grai.ie/register/licence-register/a-0524', checkedOn: '17 November 2026' },
      { label: 'MGA authorisation certificate — Betway Limited, MGA/CRP/130/2006', url: 'https://authorisation.mga.org.mt/verification.aspx?company=a78672d4-f566-4daf-adb8-24d0fcc30e7c&details=1', checkedOn: '10 November 2026' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — Remote Casino / Great Britain',
      summary: 'The UK Gambling Commission register lists Betway Limited (account 39372) with an active Remote Casino licence. The register also lists betway.com among the domains associated with this account. This regulator record—not the page’s geolocation response—is the evidence for the Great Britain licence and domain association.',
      scopeNote: 'This is a record for Betway Limited and its Great Britain permissions. It does not establish that every Betway-branded product or country version is authorised in every location.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC register — Betway Limited, account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39372/', checkedOn: '10 November 2026' },
        { label: 'UKGC register — domains associated with account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39372', checkedOn: '10 November 2026' }
      ],
      enforcementSummary: 'The current UKGC regulatory-actions page for account 39372 shows no actions recorded. This is not a complete lifetime history: the Commission says sanctions and settlements remain on the public register for three years. A historical UKGC action dated 12 March 2020 required Betway to pay £11.6 million for social-responsibility and anti-money-laundering failings involving seven high-spending customers. The historic finding is not presented as a current sanction or as proof of present-day non-compliance.',
      enforcementSources: [
        { label: 'UKGC current regulatory-actions register — Betway Limited, account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39372', checkedOn: '10 November 2026' },
        { label: 'UKGC historical action — Betway to pay £11.6m, 12 March 2020', url: 'https://www.gamblingcommission.gov.uk/news/article/betway-to-pay-gbp11-6m-for-failings-linked-to-vip-customers', checkedOn: '10 November 2026' },
        { label: 'UKGC public-register retention policy — sanctions and settlements remain for three years', url: 'https://www.gamblingcommission.gov.uk/licensees-and-businesses/page/public-register', checkedOn: '10 November 2026' }
      ]
    },
    entities: [
      { id: 'betway-limited', name: 'Betway Limited', jurisdiction: 'Malta / Great Britain / Ireland licence scopes', role: 'Entity recorded by the UKGC for Great Britain; listed by GRAI for Ireland B2C activity; and listed by the MGA under MGA/CRP/130/2006 for gaming services.', companyNumber: 'C39710', sources: [{ label: 'UKGC business register — account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39372/', checkedOn: '10 November 2026' }, { label: 'Operator terms and company details', url: 'https://betway.com/terms-and-conditions/en?promoid=1092365', checkedOn: '10 November 2026' }, { label: 'GRAI public register — Betway Limited, record a-0524 (dated audit source: 30 June 2026 issue date)', url: 'https://www.grai.ie/register/licence-register/a-0524', checkedOn: '17 November 2026' }, { label: 'MGA authorisation certificate — Betway Limited', url: 'https://authorisation.mga.org.mt/verification.aspx?company=a78672d4-f566-4daf-adb8-24d0fcc30e7c&details=1', checkedOn: '10 November 2026' }] }
    ],
    licenceRecords: [
      { id: 'betway-ukgc-39372', entityId: 'betway-limited', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 39372', productScope: 'Remote Casino', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The UKGC register lists an active Remote Casino licence for Betway Limited.', domains: [{ domain: 'betway.com', statusLabel: 'Listed in UKGC domain record' }], sources: [{ label: 'UKGC register — Betway Limited', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39372/', checkedOn: '10 November 2026' }, { label: 'UKGC domain names — account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39372', checkedOn: '10 November 2026' }] },
      { id: 'betway-grai-0524', entityId: 'betway-limited', authority: 'Gambling Regulatory Authority of Ireland', jurisdiction: 'Ireland', licenceNumber: 'GRAI-0524-RB-26-0001', productScope: 'Remote Betting / Sports Betting', statusLabel: 'Conflicting issue dates — GRAI register: 30 June 2026; Betway Ireland: 1 July 2026', evidenceLevel: 'mixed-regulator-and-operator', checkedOn: '17 November 2026', summary: 'The GRAI detail record a-0524 identifies Betway Limited and gives 30 June 2026 as the issue date for Remote Betting Licence GRAI-0524-RB-26-0001. Betway’s Irish website separately gives 1 July 2026 for that licence. The one-day discrepancy is unresolved; the GRAI permission is Remote Betting / sports betting, not casino games.', domains: [], sources: [{ label: 'GRAI public register — Betway Limited, record a-0524 (dated audit source: 30 June 2026 issue date)', url: 'https://www.grai.ie/register/licence-register/a-0524', checkedOn: '17 November 2026' }, { label: 'GRAI public register index (last updated 20 October 2026)', url: 'https://www.grai.ie/register/licence-register', checkedOn: '10 November 2026' }, { label: 'Betway Ireland — licence number, product type and issue date', url: 'https://betway.ie/', checkedOn: '10 November 2026' }] },
      { id: 'betway-mga-130', entityId: 'betway-limited', authority: 'Malta Gaming Authority', jurisdiction: 'Malta', licenceNumber: 'MGA/CRP/130/2006', productScope: 'B2C Gaming Service — Type 1 Casino and Type 2 Fixed Odd Betting, including Live Betting', statusLabel: 'Licensed — MGA register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The MGA dynamic authorisation seal lists Betway Limited as Licensed under MGA/CRP/130/2006. It lists Type 1 Casino and Type 2 Fixed Odd Betting services and includes www.betway.ie and www.betway.com among the website URLs. The MGA record verifies the authorisation and listed domains; it does not establish permission in every customer jurisdiction.', domains: [{ domain: 'www.betway.ie', statusLabel: 'Listed on MGA authorisation record' }, { domain: 'www.betway.com', statusLabel: 'Listed on MGA authorisation record' }], sources: [{ label: 'MGA authorisation certificate — Betway Limited', url: 'https://authorisation.mga.org.mt/verification.aspx?company=a78672d4-f566-4daf-adb8-24d0fcc30e7c&details=1', checkedOn: '10 November 2026' }, { label: 'Betway Ireland — Irish sports betting and games-of-chance disclosure', url: 'https://betway.ie/', checkedOn: '10 November 2026' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Specific UK entity and licence recorded', summary: 'The checked UKGC record covers Betway Limited and Remote Casino in Great Britain. It is not a global authorisation.', sources: [{ label: 'UKGC register — account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39372/', checkedOn: '10 November 2026' }] },
      { market: 'Ireland', statusLabel: 'GRAI betting licence and MGA gaming certificate recorded separately', summary: 'The GRAI record for Betway Limited (a-0524) gives an issue date of 30 June 2026 for Remote Betting Licence GRAI-0524-RB-26-0001; Betway’s Irish site separately publishes 1 July 2026 for the same sports-betting licence. The one-day discrepancy is retained. The MGA separately lists the company’s Type 1 Casino authorisation and betway.ie website. The GRAI betting licence is not a casino licence; the MGA certificate alone is not a universal statement of Irish market permission.', sources: [{ label: 'GRAI register — Betway Limited (issue date shown as 30 June 2026)', url: 'https://www.grai.ie/register/licence-register/a-0524', checkedOn: '17 November 2026' }, { label: 'Betway Ireland — official licence statement', url: 'https://betway.ie/', checkedOn: '10 November 2026' }, { label: 'MGA authorisation certificate', url: 'https://authorisation.mga.org.mt/verification.aspx?company=a78672d4-f566-4daf-adb8-24d0fcc30e7c&details=1', checkedOn: '10 November 2026' }] },
      { market: 'Other territories', statusLabel: 'Not assessed in this profile', summary: 'Betway uses market-specific website versions. The local operating entity and permissions need separate checks before making a market availability statement.', sources: [{ label: 'Betway country versions', url: 'https://betway.com/', checkedOn: '10 November 2026' }] }
    ],
    editorialStatus: 'desk-research',
    caveat: 'Betway uses market-specific versions. We have not verified every local operator, licence, bonus, payment method or product variant.'
  },
  {
    slug: 'leovegas',
    name: 'LeoVegas',
    scopeLabel: 'UK-SCOPED CASINO PROFILE',
    homepage: 'https://www.leovegas.co.uk/',
    shortDescription: 'A UK-scoped LeoVegas website profile with a specific contracting company, active UK remote licences and an important distinction between its active .co.uk and inactive .com domain entries.',
    operator: 'The UK terms dated 24 September 2026 identify LeoVegas Gaming PLC (company number C59314) as the contracting entity for leovegas.co.uk and state that UK customers are covered by UK Gambling Commission account 39198. The terms also name other brands operated by the same entity; those brand relationships do not extend this profile’s scope beyond the named UK website.',
    licenceSummary: 'The UKGC register lists active remote Casino, Bingo and General Betting Standard licences for LeoVegas Gaming PLC under account 39198. The same register’s domain record lists leovegas.co.uk as Active, while leovegas.com and www.leovegas.com are shown as Inactive. We therefore do not use the global .com domain as proof of UK authorisation.',
    availabilitySummary: 'This profile covers the United Kingdom record only. The active domain entry is leovegas.co.uk. The UKGC’s record marks leovegas.com and www.leovegas.com as inactive under account 39198; no conclusion is drawn here about other markets or separate legal entities.',
    productSummary: 'The UK website presents casino and sports betting products. The operator’s terms also identify Bingo and a number of other brands supplied by LeoVegas Gaming PLC. The exact UK licence categories are listed separately below.',
    gamesSummary: 'The operator’s UK website describes slots, live casino and table games, including named providers. Game-by-game availability, version, RTP and provider catalogue have not been independently tested.',
    paymentsSummary: 'The operator’s UK site describes card and other payment methods. Current cashier availability, minimums, fees, withdrawal limits and processing times have not been tested.',
    bonusSummary: 'The operator publishes promotions with offer-specific conditions. No welcome amount is recorded here because the terms and eligibility can change and this profile does not claim to test a customer account.',
    supportSummary: 'The UK terms identify customer support and a complaints route. Response quality and handling time have not been independently tested.',
    saferPlaySummary: 'The UK terms describe self-exclusion, time-outs, reality checks and financial limits. Their live operation and account-level behaviour have not been independently tested.',
    languagesSummary: 'This profile concerns the UK English-language website. Language availability on other LeoVegas regional versions is outside this check.',
    lastChecked: '10 November 2026',
    sources: [
      { label: 'LeoVegas UK terms — company, account and website scope (version 6.2, 24 September 2026)', url: 'https://www.leovegas.co.uk/terms', checkedOn: '10 November 2026' },
      { label: 'LeoVegas Group history and regional operations', url: 'https://www.leovegasgroup.com/about-us/our-history/', checkedOn: '10 November 2026' },
      { label: 'UK Gambling Commission — LeoVegas Gaming PLC, account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39198', checkedOn: '10 November 2026' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — LeoVegas Gaming PLC / Great Britain',
      summary: 'The UKGC register lists active Remote Casino, Bingo Remote and General Betting Standard Remote licence categories for LeoVegas Gaming PLC (account 39198). The operator’s UK terms identify this company and account for leovegas.co.uk.',
      scopeNote: 'The active domain record includes leovegas.co.uk. The same domain record lists leovegas.com and www.leovegas.com as Inactive. This entry is specific to the named UK licensee and its recorded domains, not a universal permission for every LeoVegas website or country.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC licence summary — LeoVegas Gaming PLC, account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39198', checkedOn: '10 November 2026' },
        { label: 'UKGC domain names — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198', checkedOn: '10 November 2026' },
        { label: 'UKGC regulatory actions — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39198', checkedOn: '10 November 2026' }
      ],
      enforcementSummary: 'The current UKGC regulatory-actions page for account 39198 shows no actions recorded. This is not a complete lifetime history: the Commission says sanctions and settlements remain on the public register for three years. Historical UKGC actions include a £1.32 million penalty on 3 August 2022 for social-responsibility and anti-money-laundering failures, and a £600,000 penalty on 2 May 2018 for misleading advertising and failures involving self-excluded customers. These are historical outcomes, not current sanctions.',
      enforcementSources: [
        { label: 'UKGC current regulatory-actions register — LeoVegas Gaming PLC, account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39198', checkedOn: '10 November 2026' },
        { label: 'UKGC historical action — LeoVegas £1.32m penalty, 3 August 2022', url: 'https://www.gamblingcommission.gov.uk/news/article/online-operator-leovegas-fined-gbp1-2-million', checkedOn: '10 November 2026' },
        { label: 'UKGC historical action — LeoVegas £600,000 penalty, 2 May 2018', url: 'https://www.gamblingcommission.gov.uk/news/article/leovegas-penalised-for-advertising-and-marketing-failings', checkedOn: '10 November 2026' },
        { label: 'UKGC public-register retention policy — sanctions and settlements remain for three years', url: 'https://www.gamblingcommission.gov.uk/licensees-and-businesses/page/public-register', checkedOn: '10 November 2026' }
      ]
    },
    entities: [
      { id: 'leovegas-uk-plc', name: 'LeoVegas Gaming PLC', jurisdiction: 'Malta / Great Britain licensing scope', role: 'Contracting entity named in the UK terms for leovegas.co.uk; UKGC account 39198.', companyNumber: 'C59314', sources: [{ label: 'LeoVegas UK terms', url: 'https://www.leovegas.co.uk/terms', checkedOn: '10 November 2026' }, { label: 'UKGC business register — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39198', checkedOn: '10 November 2026' }] }
    ],
    licenceRecords: [
      { id: 'leovegas-ukgc-39198', entityId: 'leovegas-uk-plc', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 39198 / 039198-R-319450-029', productScope: 'Remote Casino, Bingo Remote, General Betting Standard — Real Event Remote and Virtual Event Remote', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The UKGC register lists these remote licence activities as Active for LeoVegas Gaming PLC.', domains: [{ domain: 'leovegas.co.uk', statusLabel: 'Active in UKGC domain record' }, { domain: 'leovegas.com', statusLabel: 'Inactive in UKGC domain record' }, { domain: 'www.leovegas.com', statusLabel: 'Inactive in UKGC domain record' }], sources: [{ label: 'UKGC licence summary', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39198', checkedOn: '10 November 2026' }, { label: 'UKGC domain names', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198', checkedOn: '10 November 2026' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Active UKGC record for leovegas.co.uk', summary: 'The UK terms and register identify LeoVegas Gaming PLC and account 39198 for customers located in the United Kingdom. The .co.uk domain is listed Active.', sources: [{ label: 'LeoVegas UK terms', url: 'https://www.leovegas.co.uk/terms', checkedOn: '10 November 2026' }, { label: 'UKGC domain names — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198', checkedOn: '10 November 2026' }] },
      { market: 'leovegas.com', statusLabel: 'Inactive in the checked UKGC domain record', summary: 'The UKGC domain record for account 39198 lists leovegas.com and www.leovegas.com as Inactive. This is a domain-register status, not a conclusion about the .com site’s authorisation in any other jurisdiction.', sources: [{ label: 'UKGC domain names — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198', checkedOn: '10 November 2026' }] }
    ],
    editorialStatus: 'desk-research',
    caveat: 'This is a UK-scoped desk-research profile. The UKGC record lists leovegas.co.uk as Active and leovegas.com as Inactive under account 39198. It does not establish access or legal status in any other country.'
  },
  {
    slug: 'unibet',
    name: 'Unibet',
    scopeLabel: 'UK-SCOPED CASINO PROFILE',
    homepage: 'https://www.unibet.co.uk/',
    shortDescription: 'A UK-scoped Unibet website profile that links the brand domain to its UK licensee and records the Gambling Commission’s enforcement findings.',
    operator: 'The UK Gambling Commission identifies Platinum Gaming Limited as the operator of unibet.co.uk. The company is recorded under UKGC account 45322. This profile covers the UK domain and regulator record only; it does not infer the operator or licence used by other Unibet regional websites.',
    licenceSummary: 'For Great Britain, the UKGC register lists active Remote Casino, Bingo Remote and remote betting activities for Platinum Gaming Limited under account 45322; www.unibet.co.uk is listed as Active. For Ireland, the GRAI public register record a-0890 identifies Platinum Gaming Limited. An independent transcription of the GRAI register CSV lists licence GRAI-0890-RB-26-0001 for Remote Betting, issued 11 September 2026 and expiring 10 September 2029; the date and activity fields are taken from that register-file transcription, not directly from the accessible detail-page text. The Unibet Ireland homepage footer and terms fetched on 18 November 2026 still cite legacy Irish Revenue licence 1013174 for sportsbook, while Revenue states that it no longer issues remote bookmaker licences from 5 February 2026 and the Government said GRAI remote-operator licences would take effect from 1 July 2026 as existing Revenue licences expired. This is an out-of-date operator disclosure and remains a source inconsistency to raise with the operator. The GRAI record is for Remote Betting only and does not establish an Irish casino licence. Separately, the Gibraltar Gambling Division’s approved-brands PDF for Platinum Gaming Limited (content as at 10 August 2026) lists RGL 91 (Remote Gaming), RGL 92 (Remote Bookmaker), Unibet as a brand and www.unibet.co.uk as a website; it does not list unibet.ie. The operator terms cite RGL 091/092 for other activity in Ireland, but this is an operator statement and the Gibraltar PDF does not independently confirm the .ie domain. The UK licensee also has a published £10 million financial penalty and warning, decided on 22 September 2025.',
    availabilitySummary: 'This profile covers the Great Britain record for www.unibet.co.uk only. The presence of an active UKGC record is not evidence of availability or legal permission in other countries. No conclusion is drawn about other regional Unibet domains.',
    productSummary: 'The UK homepage currently presents generic promotional and explanatory copy for casino and sportsbook products. Its extracted page content does not provide a clear operator or licence disclosure, so this profile relies on the UKGC register—not homepage marketing copy—for the legal entity, licence and domain match. The live catalogue and product features have not been independently tested.',
    gamesSummary: 'The public site presents slots, table games and live casino. Game titles, providers, catalogue size, RTP values and regional availability have not been independently checked.',
    paymentsSummary: 'The website publishes payment and withdrawal terms. Current cashier methods, limits, fees and real processing times have not been tested.',
    bonusSummary: 'The operator publishes promotional terms, but no offer amount is recorded here because offers and eligibility conditions can change and vary by account.',
    supportSummary: 'The UK website links to help and support material. Response quality, resolution times and complaint handling have not been independently tested.',
    saferPlaySummary: 'The website describes account limits, safer-gambling controls and self-exclusion. The functionality of these tools has not been independently tested in an account.',
    languagesSummary: 'This profile covers the UK English-language website only. Other regional Unibet editions are outside this check.',
    lastChecked: '10 November 2026',
    sources: [
      { label: 'Unibet UK homepage — public brand copy, not licence evidence', url: 'https://www.unibet.co.uk/', checkedOn: '10 November 2026' },
      { label: 'UK Gambling Commission — Platinum Gaming Limited, account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322', checkedOn: '10 November 2026' },
      { label: 'UKGC domain names — account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322', checkedOn: '10 November 2026' },
      { label: 'UKGC regulatory decision — Platinum Gaming Limited, 22 September 2025', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/45322', checkedOn: '10 November 2026' },
      { label: 'UKGC announcement naming unibet.co.uk as an operated domain', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/291', checkedOn: '10 November 2026' },
      { label: 'Unibet Ireland official terms — Platinum Gaming Limited, legacy Revenue licence 1013174 and Gibraltar RGL 091/092 statement', url: 'https://www.unibet.ie/general-info/terms', checkedOn: '18 November 2026' },
      { label: 'GRAI public register — Platinum Gaming Limited, record a-0890', url: 'https://www.grai.ie/register/licence-register/a-0890', checkedOn: '18 November 2026' },
      { label: 'Independent transcription of GRAI public register CSV — GRAI-0890-RB-26-0001 / Remote Betting (register snapshot read 4 October 2026)', url: 'https://rivoatlas.com/operators/unibet/', checkedOn: '18 November 2026' },
      { label: 'Irish Revenue — remote bookmaker licences no longer issued by Revenue; GRAI licensing authority from 5 February 2026', url: 'https://www.revenue.ie/en/companies-and-charities/excise-and-licences/excise-licensing/remote-bookmakers-licence/index.aspx', checkedOn: '18 November 2026' },
      { label: 'Irish Government — remote operator licensing under GRAI from 1 July 2026 as existing Revenue licences expire', url: 'https://www.gov.ie/en/department-of-justice-home-affairs-and-migration/press-releases/minister-jim-ocallaghan-signs-order-to-allow-the-gambling-regulatory-authority-of-ireland-to-begin-issuing-licences/', checkedOn: '18 November 2026' },
      { label: 'Gibraltar Gambling Division — approved brands and RGL 91/92 for Platinum Gaming Limited (content as at 10 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Platinum%20Gaming.pdf', checkedOn: '18 November 2026' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — Platinum Gaming Limited / Great Britain',
      summary: 'The UKGC register lists active Remote Casino, Bingo Remote and remote betting licence categories for Platinum Gaming Limited (account 45322). The UKGC identifies Platinum Gaming Limited as the operator of unibet.co.uk.',
      scopeNote: 'This record is for Platinum Gaming Limited and the Great Britain scope. It does not establish that other Unibet regional websites use the same company or permissions. The regulator’s domain record lists www.unibet.co.uk as Active.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC licence summary — Platinum Gaming Limited, account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322', checkedOn: '10 November 2026' },
        { label: 'UKGC domain names — account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322', checkedOn: '10 November 2026' }
      ],
      enforcementSummary: 'The UKGC imposed a £10,000,000 financial penalty, a warning and an additional licence condition on Platinum Gaming Limited by decision dated 22 September 2025. The findings concerned anti-money-laundering controls and customer-interaction / social-responsibility requirements during January 2023 to May 2024. The Commission also noted that the licensee cooperated. The finding is against Platinum Gaming Limited, not every Unibet-branded business or market.',
      enforcementSources: [
        { label: 'UKGC regulatory sanction — Platinum Gaming Limited, account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/45322', checkedOn: '10 November 2026' },
        { label: 'UKGC press notice — Platinum Gaming Limited / unibet.co.uk', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/291', checkedOn: '10 November 2026' }
      ]
    },
    entities: [
      { id: 'unibet-platinum', name: 'Platinum Gaming Limited', jurisdiction: 'Gibraltar / Great Britain / Ireland (GRAI Remote Betting record)', role: 'UKGC licensee for unibet.co.uk; GRAI register record a-0890 is transcribed as GRAI-0890-RB-26-0001 for Remote Betting (11 September 2026–10 September 2029); Unibet Ireland’s current homepage/terms still cite legacy Revenue licence 1013174 for sportsbook. Gibraltar’s regulator PDF lists the company under RGL 91 and RGL 92 and includes Unibet / www.unibet.co.uk, but not unibet.ie.', companyNumber: '114100', sources: [{ label: 'UKGC business register — account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322', checkedOn: '10 November 2026' }, { label: 'UKGC announcement identifying unibet.co.uk', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/291', checkedOn: '10 November 2026' }, { label: 'GRAI public register — Platinum Gaming Limited, record a-0890', url: 'https://www.grai.ie/register/licence-register/a-0890', checkedOn: '10 November 2026' }, { label: 'Unibet Ireland terms — company number 114100; legacy Revenue licence 1013174 for sportsbook and RGL 091/092 for other activity', url: 'https://www.unibet.ie/general-info/terms', checkedOn: '18 November 2026' }, { label: 'Independent transcription of GRAI public register CSV — Remote Betting licence GRAI-0890-RB-26-0001', url: 'https://rivoatlas.com/operators/unibet/', checkedOn: '18 November 2026' }, { label: 'Revenue — remote bookmaker licensing responsibility transferred to GRAI from 5 February 2026', url: 'https://www.revenue.ie/en/companies-and-charities/excise-and-licences/excise-licensing/remote-bookmakers-licence/index.aspx', checkedOn: '18 November 2026' }, { label: 'Gibraltar Gambling Division — approved brands, RGL 91/92 and Unibet brand (document dated 10 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Platinum%20Gaming.pdf', checkedOn: '18 November 2026' }] }
    ],
    licenceRecords: [
      { id: 'unibet-ukgc-45322', entityId: 'unibet-platinum', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 45322 / 045322-R-324275-020', productScope: 'Remote Casino, Bingo Remote, General Betting Standard — Real Event Remote and Virtual Event Remote, Pool Betting Remote', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The register lists the remote licence activities for Platinum Gaming Limited as Active. Regulatory action is recorded separately and is not erased by the current active status.', domains: [{ domain: 'www.unibet.co.uk', statusLabel: 'Active in UKGC domain record' }], sources: [{ label: 'UKGC licence summary', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322', checkedOn: '10 November 2026' }, { label: 'UKGC domain names', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322', checkedOn: '10 November 2026' }] },
      { id: 'unibet-grai-0890', entityId: 'unibet-platinum', authority: 'Gambling Regulatory Authority of Ireland', jurisdiction: 'Ireland', licenceNumber: 'GRAI-0890-RB-26-0001', productScope: 'Remote Betting (as recorded in the GRAI register CSV transcription); not a Remote Gaming / casino licence', statusLabel: 'Listed in GRAI register CSV transcription — Remote Betting; operator site still cites legacy Revenue 1013174', evidenceLevel: 'mixed-regulator-and-operator', checkedOn: '18 November 2026', summary: 'The GRAI public register identifies Platinum Gaming Limited under record a-0890. An independent transcription of the GRAI register CSV (snapshot read 4 October 2026) records licence GRAI-0890-RB-26-0001 for Remote Betting, issued 11 September 2026 and expiring 10 September 2029; the accessible GRAI detail page in this review did not expose those licence fields directly. The Unibet Ireland homepage footer and terms fetched on 18 November 2026 still name Irish Revenue licence 1013174 for sportsbook and cite Gibraltar RGL 091/092 for other activity. Revenue states that it no longer issues remote bookmaker licences from 5 February 2026, and the Government announced that GRAI remote-operator licensing would begin from 1 July 2026 as existing Revenue licences expired. The old Revenue reference on Unibet’s site and in its terms is therefore an out-of-date operator disclosure and is retained as an unresolved source inconsistency. The GRAI record is for Remote Betting only; it does not establish Irish casino / Remote Gaming authorisation.', domains: [], sources: [{ label: 'GRAI public register — Platinum Gaming Limited, record a-0890', url: 'https://www.grai.ie/register/licence-register/a-0890', checkedOn: '18 November 2026' }, { label: 'Independent transcription of GRAI public register CSV — licence number, activity and dates (snapshot read 4 October 2026)', url: 'https://rivoatlas.com/operators/unibet/', checkedOn: '18 November 2026' }, { label: 'Unibet Ireland homepage and terms — legacy Revenue licence 1013174 for sportsbook; RGL 091/092 for other activity', url: 'https://www.unibet.ie/general-info/terms', checkedOn: '18 November 2026' }, { label: 'Irish Revenue — remote bookmaker licences no longer issued by Revenue; GRAI licensing authority from 5 February 2026', url: 'https://www.revenue.ie/en/companies-and-charities/excise-and-licences/excise-licensing/remote-bookmakers-licence/index.aspx', checkedOn: '18 November 2026' }, { label: 'Irish Government — GRAI remote-operator licensing from 1 July 2026 as existing Revenue licences expire', url: 'https://www.gov.ie/en/department-of-justice-home-affairs-and-migration/press-releases/minister-jim-ocallaghan-signs-order-to-allow-the-gambling-regulatory-authority-of-ireland-to-begin-issuing-licences/', checkedOn: '18 November 2026' }] },
      { id: 'unibet-gibraltar-91-92', entityId: 'unibet-platinum', authority: 'Gibraltar Gambling Division', jurisdiction: 'Gibraltar', licenceNumber: 'RGL 91 and RGL 92', productScope: 'B2C Remote Gaming (RGL 91) and B2C Remote Bookmaker (RGL 92)', statusLabel: 'Listed — current Gibraltar approved-brands record (regulator source)', evidenceLevel: 'regulator-register', checkedOn: '18 November 2026', summary: 'The Gibraltar Gambling Division approved-brands PDF for Platinum Gaming Limited, whose content is dated 10 August 2026, lists B2C Remote Gaming Licence RGL 91 and B2C Remote Bookmaker Licence RGL 92, names Unibet as a brand and lists www.unibet.co.uk as a website. It does not list unibet.ie. The Unibet Ireland terms separately cite RGL 091/092 for all non-sportsbook activity, but that is an operator statement; the current Gibraltar PDF does not independently confirm the Irish .ie domain or the local product scope.', domains: [{ domain: 'www.unibet.co.uk', statusLabel: 'Listed on Gibraltar approved-brands record' }], sources: [{ label: 'Gibraltar Gambling Division — current B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '18 November 2026' }, { label: 'Gibraltar Gambling Division — approved brands and RGL 91/92 for Platinum Gaming Limited (content as at 10 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Platinum%20Gaming.pdf', checkedOn: '18 November 2026' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Active licence and domain record; enforcement action recorded', summary: 'The UKGC register lists active remote licence activities for Platinum Gaming Limited and the domain record lists www.unibet.co.uk as Active. The same licensee has a published £10 million sanction dated 22 September 2025.', sources: [{ label: 'UKGC licence summary', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322', checkedOn: '10 November 2026' }, { label: 'UKGC domain names', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322', checkedOn: '10 November 2026' }, { label: 'UKGC regulatory sanction', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/45322', checkedOn: '10 November 2026' }] },
      { market: 'Ireland', statusLabel: 'GRAI Remote Betting licence recorded; Unibet footer/terms still show legacy Revenue 1013174', summary: 'The GRAI register record a-0890 identifies Platinum Gaming Limited. An independent transcription of the GRAI register CSV lists GRAI-0890-RB-26-0001 for Remote Betting, issued 11 September 2026 and expiring 10 September 2029. However, the Unibet Ireland homepage footer and terms fetched on 18 November 2026 still identify Irish Revenue licence 1013174 for sportsbook, despite Revenue stating that it no longer issues remote bookmaker licences from 5 February 2026 and the Government announcing the GRAI remote-operator licensing phase from 1 July 2026 as existing Revenue licences expired. This operator disclosure conflict remains open. The GRAI entry is for Remote Betting only and does not establish a casino / Remote Gaming licence for Ireland.', sources: [{ label: 'GRAI public register — Platinum Gaming Limited, record a-0890', url: 'https://www.grai.ie/register/licence-register/a-0890', checkedOn: '18 November 2026' }, { label: 'Independent transcription of GRAI public register CSV — GRAI-0890-RB-26-0001 / Remote Betting / dates', url: 'https://rivoatlas.com/operators/unibet/', checkedOn: '18 November 2026' }, { label: 'Unibet Ireland homepage and terms — legacy Revenue licence 1013174 and Gibraltar RGL references', url: 'https://www.unibet.ie/general-info/terms', checkedOn: '18 November 2026' }, { label: 'Irish Revenue — remote bookmaker licences no longer issued by Revenue; GRAI licensing authority from 5 February 2026', url: 'https://www.revenue.ie/en/companies-and-charities/excise-and-licences/excise-licensing/remote-bookmakers-licence/index.aspx', checkedOn: '18 November 2026' }, { label: 'Irish Government — GRAI remote-operator licensing from 1 July 2026 as existing Revenue licences expire', url: 'https://www.gov.ie/en/department-of-justice-home-affairs-and-migration/press-releases/minister-jim-ocallaghan-signs-order-to-allow-the-gambling-regulatory-authority-of-ireland-to-begin-issuing-licences/', checkedOn: '18 November 2026' }] },
      { market: 'Gibraltar / other territories', statusLabel: 'Gibraltar RGL 91/92 and Unibet brand listed by regulator; Irish scope not inferred', summary: 'The Gibraltar Gambling Division approved-brands PDF for Platinum Gaming Limited lists RGL 91 (Remote Gaming), RGL 92 (Remote Bookmaker), the Unibet brand and www.unibet.co.uk. The PDF does not list unibet.ie. Unibet’s Irish terms state that RGL 091/092 apply to customers outside the Republic of Ireland; these records do not establish an Irish GRAI licence.', sources: [{ label: 'Gibraltar Gambling Division — approved brands and RGL 91/92', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Platinum%20Gaming.pdf', checkedOn: '17 November 2026' }, { label: 'Unibet Ireland terms — RGL 091/092 stated for customers outside Ireland', url: 'https://www.unibet.ie/general-info/terms', checkedOn: '17 November 2026' }] },
      { market: 'Other territories', statusLabel: 'Not assessed in this profile', summary: 'This profile does not infer the contracting company, licensing or availability of other Unibet regional websites from the UK record.', sources: [{ label: 'UKGC register — account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322', checkedOn: '10 November 2026' }] }
    ],
    editorialStatus: 'desk-research',
    caveat: 'The product review and UK enforcement analysis in this profile remain scoped to unibet.co.uk and Great Britain. A GRAI register CSV transcription identifies Platinum Gaming Limited under Remote Betting licence GRAI-0890-RB-26-0001 (11 September 2026–10 September 2029), while the Unibet Ireland footer/terms fetched on 18 November 2026 still cite legacy Revenue licence 1013174 for sportsbook; that disclosure conflict requires operator clarification. The Irish GRAI entry is not a casino licence. Gibraltar RGL 91/92 and Unibet are confirmed in the regulator approved-brands PDF for www.unibet.co.uk, not unibet.ie. The £10 million UKGC sanction applies to Platinum Gaming Limited and should not be attributed to every Unibet entity or market.'
  },
  {
    slug: 'grosvenor',
    name: 'Grosvenor Casinos',
    scopeLabel: 'UK ONLINE LICENCE / GIBRALTAR REGISTER',
    homepage: 'https://www.grosvenorcasinos.com/',
    shortDescription: 'A UK online-casino profile tied to Rank Interactive (Gibraltar) Limited, with separate UKGC and Gibraltar register records for the online operator.',
    operator: 'The Grosvenor Casinos online terms identify Rank Interactive (Gibraltar) Limited as the contracting company for grosvenorcasinos.com, registered in Gibraltar under company number 120385. The operator is part of The Rank Group Plc. This profile covers the online Grosvenor website and the named UK licence record, not every land-based Grosvenor company or other Rank Group brand.',
    licenceSummary: 'The UK Gambling Commission register lists active Bingo Remote, Casino Remote, Gambling Software Remote, General Betting Standard - Real Event Remote and General Betting Standard - Virtual Event Remote activities for Rank Interactive (Gibraltar) Limited under account 57924. The related domain record lists grosvenorcasinos.com as Active. Gibraltar’s official B2C remote licence-holder register lists Rank Interactive (Gibraltar) Limited, and its approved-brands PDF dated 11 August 2026 identifies RGL 133 as B2C Remote Bookmaker and RGL 134 as B2C Remote Gaming; Grosvenor Casinos is among the approved brands. The UK and Gibraltar records are separate and apply within their respective legal and territorial scopes.',
    availabilitySummary: 'The operator’s terms define permitted jurisdictions as the United Kingdom, Republic of Ireland, Channel Islands, Isle of Man and Gibraltar. The terms also state that customers must not use the services outside those jurisdictions or attempt to bypass location controls. This is an operator-published statement, not a legal opinion about every visitor’s circumstances.',
    productSummary: 'The operator describes the online website as offering casino, slots, arcade games and progressive jackpots. The product catalogue and account journey have not been independently tested.',
    gamesSummary: 'The terms direct customers to individual game rules and in-game information screens for pay tables and theoretical RTP. Game titles, providers, version availability and RTP values have not been independently checked.',
    paymentsSummary: 'The site publishes payment and withdrawal terms, but available cashier methods, limits, fees and actual processing times have not been tested for this profile.',
    bonusSummary: 'Promotions are governed by offer-specific terms. No current bonus amount is recorded because eligibility and conditions can change and have not been checked through an account.',
    supportSummary: 'The operator publishes customer-service and complaints routes. Response quality and resolution times have not been independently tested.',
    saferPlaySummary: 'The terms describe account controls, safer-gambling measures and GAMSTOP registration for Great Britain customers. The live behaviour of the tools and the exclusion journey have not been independently tested.',
    languagesSummary: 'The reviewed terms state that they are available in English. This profile does not assess other possible Rank Group or Grosvenor regional services.',
    lastChecked: '10 November 2026',
    sources: [
      { label: 'Grosvenor online terms — entity, Gibraltar/UK licence disclosure and permitted jurisdictions (last updated 16 December 2025)', url: 'https://www.grosvenorcasinos.com/terms-and-conditions', checkedOn: '18 November 2026' },
      { label: 'Grosvenor About Us — online operator and regulatory disclosure', url: 'https://www.grosvenorcasinos.com/about-us', checkedOn: '10 November 2026' },
      { label: 'UKGC register — Rank Interactive (Gibraltar) Limited, account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924', checkedOn: '10 November 2026' },
      { label: 'UKGC domain names — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924', checkedOn: '10 November 2026' },
      { label: 'Gibraltar Gambling Division — current B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '10 November 2026' },
      { label: 'Gibraltar Gambling Division — Rank Interactive approved brands and RGL 133/134 (content as at 11 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Rank.pdf', checkedOn: '10 November 2026' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — Rank Interactive (Gibraltar) Limited / Great Britain',
      summary: 'The UKGC public register lists Bingo Remote, Casino Remote, Gambling Software Remote, General Betting Standard - Real Event Remote and General Betting Standard - Virtual Event Remote activities as Active for Rank Interactive (Gibraltar) Limited (account 57924), from 11 March 2022. The operator’s terms identify account 57924 for Grosvenor online customers in Great Britain.',
      scopeNote: 'The register record is for Rank Interactive (Gibraltar) Limited and the stated UK licence activities. Its domain record lists grosvenorcasinos.com as Active. This online record must not be conflated with separate UKGC accounts held by other Rank Group legal entities. Those other accounts include both non-remote and remote licence activities, but they do not establish the contracting entity or domain association for grosvenorcasinos.com.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC licence summary — Rank Interactive (Gibraltar) Limited, account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924', checkedOn: '10 November 2026' },
        { label: 'UKGC domain names — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924', checkedOn: '10 November 2026' },
        { label: 'UKGC regulatory actions — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/57924', checkedOn: '10 November 2026' }
      ],
      enforcementSummary: 'The UKGC public register states that no regulatory actions have been recorded for Rank Interactive (Gibraltar) Limited (account 57924) at the time of this check. This statement applies only to the online licensee’s UKGC record. It does not cover other Rank Group companies or separate land-based casino licences.',
      enforcementSources: [
        { label: 'UKGC regulatory actions — Rank Interactive (Gibraltar) Limited', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/57924', checkedOn: '10 November 2026' }
      ]
    },
    entities: [
      { id: 'grosvenor-rank-interactive', name: 'Rank Interactive (Gibraltar) Limited', jurisdiction: 'Gibraltar / Great Britain licensing scope', role: 'Contracting entity identified in the Grosvenor online terms for grosvenorcasinos.com; listed by the UKGC under account 57924 for Great Britain and by Gibraltar as a B2C remote licensee under RGL 133 and RGL 134.', companyNumber: '120385', sources: [{ label: 'Grosvenor online terms — company number and registered office', url: 'https://www.grosvenorcasinos.com/terms-and-conditions', checkedOn: '10 November 2026' }, { label: 'UKGC business register — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924', checkedOn: '10 November 2026' }] },
      { id: 'grosvenor-landbased-limited', name: 'Grosvenor Casinos Limited', jurisdiction: 'Great Britain', role: 'Separate Rank Group entity associated with land-based casino operations and UKGC account 614. It is not the contracting entity for grosvenorcasinos.com; its 2026 regulatory settlement must not be attributed to the online licensee.', companyNumber: '00877080', sources: [{ label: 'UKGC business register — Grosvenor Casinos Limited, account 614', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/614', checkedOn: '10 November 2026' }, { label: 'UKGC regulatory settlement — decision dated 7 October 2026', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/347', checkedOn: '10 November 2026' }, { label: 'Companies House — Grosvenor Casinos Limited', url: 'https://find-and-update.company-information.service.gov.uk/company/00877080', checkedOn: '10 November 2026' }] },
      { id: 'grosvenor-gc-limited', name: 'Grosvenor Casinos (GC) Limited', jurisdiction: 'Great Britain', role: 'Separate Rank Group licensee identified by the operator as associated with land-based Grosvenor casinos. UKGC account 34161 includes active non-remote and remote licence activities; this entity is not identified as the contracting operator for grosvenorcasinos.com.', sources: [{ label: 'UKGC licence summary — Grosvenor Casinos (GC) Limited, account 34161', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/34161', checkedOn: '10 November 2026' }] },
      { id: 'grosvenor-gaming-group-limited', name: 'Gaming Group Limited', jurisdiction: 'Great Britain', role: 'Separate Rank Group licensee identified by the operator as associated with land-based Grosvenor casinos. UKGC account 33465 includes active non-remote and remote licence activities; this entity is not identified as the contracting operator for grosvenorcasinos.com.', sources: [{ label: 'UKGC licence summary — Gaming Group Limited, account 33465', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/33465', checkedOn: '10 November 2026' }] },
    ],
    licenceRecords: [
      { id: 'grosvenor-ukgc-57924', entityId: 'grosvenor-rank-interactive', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 57924 / 057924-R-334666-006', productScope: 'Bingo Remote; Casino Remote; Gambling Software Remote; General Betting Standard - Real Event Remote; General Betting Standard - Virtual Event Remote', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The public register lists the remote Bingo, Casino, Gambling Software and Real / Virtual Event Betting activities recorded under account 57924 as Active from 11 March 2022 for Rank Interactive (Gibraltar) Limited.', domains: [{ domain: 'grosvenorcasinos.com', statusLabel: 'Active in UKGC domain record' }], sources: [{ label: 'UKGC licence summary', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924', checkedOn: '10 November 2026' }, { label: 'UKGC domain names', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924', checkedOn: '10 November 2026' }] },
      { id: 'grosvenor-landbased-ukgc-614', entityId: 'grosvenor-landbased-limited', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 614 / 000614-N-103221-019; 000614-R-310112-013', productScope: 'Casino 1968 Act Non-Remote; Casino 2005 Act Non-Remote; General Betting Standard - No Gaming Machines Non-Remote; Casino Remote; General Betting Standard - Real Event Remote', statusLabel: 'Active — separate Rank Group entity; not the website operator', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'This is a separate Rank Group licensee. Its mixed non-remote and remote licence activities are not the licence record for Rank Interactive (Gibraltar) Limited or proof of the grosvenorcasinos.com domain status.', domains: [], sources: [{ label: 'UKGC licence summary — Grosvenor Casinos Limited, account 614', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/614', checkedOn: '10 November 2026' }, { label: 'UKGC domain names and licensee records are separate', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924', checkedOn: '10 November 2026' }] },
      { id: 'grosvenor-gibraltar-rgl-133', entityId: 'grosvenor-rank-interactive', authority: 'Gibraltar Gambling Division', jurisdiction: 'Gibraltar', licenceNumber: 'RGL 133', productScope: 'B2C Remote Bookmaker', statusLabel: 'Listed — Gibraltar B2C remote licence register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The Gibraltar Gambling Division’s approved-brands record for Rank Interactive (Gibraltar) Limited, content as at 11 August 2026, identifies RGL 133 as a B2C Remote Bookmaker licence and lists Grosvenor Casinos among the approved brands. This Gibraltar record does not replace the separate UKGC licence and domain check for Great Britain.', domains: [], sources: [{ label: 'Gibraltar Gambling Division — current B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '10 November 2026' }, { label: 'Gibraltar Gambling Division — Rank Interactive RGL 133 and approved brands (11 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Rank.pdf', checkedOn: '10 November 2026' }, { label: 'Grosvenor online terms — regional scope disclosure', url: 'https://www.grosvenorcasinos.com/terms-and-conditions', checkedOn: '10 November 2026' }] },
      { id: 'grosvenor-gibraltar-rgl-134', entityId: 'grosvenor-rank-interactive', authority: 'Gibraltar Gambling Division', jurisdiction: 'Gibraltar', licenceNumber: 'RGL 134', productScope: 'B2C Remote Gaming', statusLabel: 'Listed — Gibraltar B2C remote licence register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The Gibraltar Gambling Division’s approved-brands record for Rank Interactive (Gibraltar) Limited, content as at 11 August 2026, identifies RGL 134 as a B2C Remote Gaming licence and lists Grosvenor Casinos among the approved brands. This Gibraltar record does not replace the separate UKGC licence and domain check for Great Britain.', domains: [], sources: [{ label: 'Gibraltar Gambling Division — current B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '10 November 2026' }, { label: 'Gibraltar Gambling Division — Rank Interactive RGL 134 and approved brands (11 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Rank.pdf', checkedOn: '10 November 2026' }, { label: 'Grosvenor online terms — regional scope disclosure', url: 'https://www.grosvenorcasinos.com/terms-and-conditions', checkedOn: '10 November 2026' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Active UKGC record and active website domain', summary: 'The UKGC register lists active remote Bingo, Casino, Gambling Software and Real / Virtual Event Betting activities for Rank Interactive (Gibraltar) Limited. The related domain record lists grosvenorcasinos.com as Active. The UKGC actions page states that no regulatory actions have been recorded for this account at the time checked.', sources: [{ label: 'UKGC licence summary — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924', checkedOn: '10 November 2026' }, { label: 'UKGC domain names — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924', checkedOn: '10 November 2026' }, { label: 'UKGC actions — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/57924', checkedOn: '10 November 2026' }] },
      { market: 'Gibraltar', statusLabel: 'RGL 133/134 and Grosvenor Casinos brand listed by regulator', summary: 'The Gibraltar Gambling Division lists Rank Interactive (Gibraltar) Limited as a B2C Remote Gambling Operator. Its approved-brands record dated 11 August 2026 identifies RGL 133 as Remote Bookmaker and RGL 134 as Remote Gaming and lists Grosvenor Casinos among the approved brands. The PDF does not identify grosvenorcasinos.com as a website. The operator separately lists its permitted jurisdictions; this licence record is not a finding of availability in every country.', sources: [{ label: 'Gibraltar Gambling Division — B2C remote licence holders', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedOn: '18 November 2026' }, { label: 'Gibraltar Gambling Division — Rank approved brands and licence types (content as at 11 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Rank.pdf', checkedOn: '18 November 2026' }, { label: 'Grosvenor online terms — permitted jurisdictions', url: 'https://www.grosvenorcasinos.com/terms-and-conditions', checkedOn: '18 November 2026' }] },
      { market: 'Republic of Ireland', statusLabel: 'Operator-stated permitted jurisdiction; Irish regulatory scope not independently confirmed', summary: 'Rank Interactive (Gibraltar) Limited’s online terms include the Republic of Ireland in the operator-defined permitted jurisdictions and state that the company is licensed by Gibraltar for customers outside Great Britain. The current Gibraltar approved-brands PDF lists the Grosvenor Casinos brand and RGL 133/134 but does not identify grosvenorcasinos.com as a listed website. No separate Irish regulator evidence confirming the specific website and online activity was established in this source review. This is therefore recorded only as an operator statement, not as independent proof of Irish authorisation or a legal conclusion.', sources: [{ label: 'Grosvenor online terms — permitted jurisdictions and operator identity', url: 'https://www.grosvenorcasinos.com/terms-and-conditions', checkedOn: '18 November 2026' }, { label: 'Grosvenor About Us — operator and licensing disclosure', url: 'https://www.grosvenorcasinos.com/about-us', checkedOn: '18 November 2026' }, { label: 'Gibraltar Gambling Division — Rank Interactive approved brands and RGL 133/134 (content as at 11 August 2026)', url: 'https://gamblingdivision.gov.gi/uploads/Licence%20Holders%20Docs/Rank.pdf', checkedOn: '18 November 2026' }] },
      { market: 'Separate Rank Group land-based operators', statusLabel: '£5.012m group settlement — separate from the online licensee', summary: 'On 7 October 2026, the UKGC announced that Rank Group-owned Grosvenor Casinos Limited, Grosvenor Casinos (GC) Limited and Gaming Group Limited would pay a combined £5 million after anti-money-laundering and social-responsibility failures across 51 land-based casinos, with a third-party audit required. The individual UKGC settlement for Grosvenor Casinos Limited (account 614) records a £5,012,261 payment in lieu of a financial penalty and findings relating to AML and premises-based customer interaction. These are separate legal entities within the Rank Group. The UKGC records for accounts 614, 34161 and 33465 include a mix of non-remote and remote activities; none of those records establishes the contracting entity or domain association for grosvenorcasinos.com, which the operator identifies as Rank Interactive (Gibraltar) Limited, account 57924. The 7 October settlement concerns the group’s land-based casino operations, not a regulatory action against that online licensee.', sources: [{ label: 'UKGC announcement — three Rank Group operators / land-based casino settlement, 7 October 2026', url: 'https://www.gamblingcommission.gov.uk/news/article/land-based-casino-operators-to-pay-gbp5m-for-regulatory-failures', checkedOn: '10 November 2026' }, { label: 'UKGC settlement — Grosvenor Casinos Limited, account 614', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/347', checkedOn: '10 November 2026' }, { label: 'UKGC licence record — Grosvenor Casinos (GC) Limited, account 34161', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/34161', checkedOn: '10 November 2026' }, { label: 'UKGC licence record — Gaming Group Limited, account 33465', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/33465', checkedOn: '10 November 2026' }] }
    ],
    editorialStatus: 'desk-research',
    caveat: 'This profile covers the online brand website and Rank Interactive (Gibraltar) Limited. The separate £5m settlement concerns other Rank Group companies named in the land-based casino investigation and is not attributed to the online operator. UKGC account 57924 is scoped to Great Britain; Gibraltar RGL 133 and RGL 134 are separately confirmed by the Gibraltar Gambling Division record and its approved-brands PDF.'
  },
  {
    slug: 'pokerstars',
    name: 'PokerStars',
    homepage: 'https://www.pokerstars.uk/',
    shortDescription: 'A UK-scoped PokerStars profile that separates the real-money contracting company, the play-money contracting company and the legal entity recorded as the UKGC licence holder.',
    scopeLabel: 'UK-SCOPED POKER & CASINO PROFILE',
    operator: 'The PokerStars UK terms in force from 24 September 2026 identify TSG Interactive Plc (Malta company C53434) as the contracting party for Real Money Games and Stars Mobile Limited (Isle of Man company 008457V) as the contracting party for Play Money Games. The same terms say TSG makes Real Money Games available under UKGC remote gambling licence 39108, which the regulator records under the separate legal entity Stars Interactive Limited.',
    licenceSummary: 'The UK Gambling Commission public register lists Stars Interactive Limited under account 39108 with active Casino Remote, Gambling Software Remote, General Betting Standard - Real Event Remote, General Betting Standard - Virtual Event Remote and Pool Betting Remote activities. The related domain record lists www.pokerstars.uk as Inactive. The Stars Interactive Limited account and its five remote licence activities remain Active; domain status is a separate UKGC register field. The operator’s UK terms name TSG Interactive Plc as the real-money contracting party but identify Stars Interactive Limited as the UKGC licensee; those roles must not be collapsed into one company.',
    availabilitySummary: 'This profile covers the PokerStars UK website and the Great Britain register record for Stars Interactive Limited. The UK terms also identify prohibited jurisdictions, including the United States and locations subject to applicable sanctions. This is not a statement that the UK site or licence applies in other countries.',
    productSummary: 'The UK terms refer to Poker Services, Casino Game Rules and Sports Rules. This records the product categories described in the terms; the live catalogue, product availability and account journey have not been independently tested.',
    gamesSummary: 'The terms refer to poker game rules, tournament rules and casino game rules. Game titles, providers, versions, game-specific RTP figures and the availability of individual products have not been independently checked.',
    paymentsSummary: 'The terms describe deposits, balances, verification and withdrawal conditions. We have not created an account or tested cashier methods, fees, limits, payment-provider processing or actual withdrawal times.',
    bonusSummary: 'The terms refer to general promotional terms and offer-specific key terms. No current promotion amount is recorded because offer eligibility and conditions have not been checked through an account or independently verified for a specific campaign.',
    supportSummary: 'The UK website links to Help and Support. Response times, resolution quality and the operation of live support have not been independently tested.',
    saferPlaySummary: 'The UK website links to Responsible Gaming and Set Limits information, while the terms describe account restrictions and self-exclusion eligibility. The live behaviour of limits, time-outs and exclusion tools has not been independently tested.',
    languagesSummary: 'This profile reviews the English-language UK terms only. It does not make a claim about language availability or usability across other PokerStars websites.',
    lastChecked: '16 November 2026',
    sources: [
      { label: 'PokerStars UK general customer terms — version 1.4, in force 24 September 2026', url: 'https://www.pokerstars.uk/tos/', checkedOn: '16 November 2026' },
      { label: 'UKGC licence summary — Stars Interactive Limited, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108', checkedOn: '17 November 2026' },
      { label: 'UKGC domain record — www.pokerstars.uk listed Inactive, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108', checkedOn: '17 November 2026' },
      { label: 'UKGC trading names — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/trading-names/39108', checkedOn: '16 November 2026' },
      { label: 'UKGC regulatory actions — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/sanctions/39108', checkedOn: '16 November 2026' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — Stars Interactive Limited / Great Britain',
      summary: 'The UKGC register lists Stars Interactive Limited (account 39108) with active Casino Remote, Gambling Software Remote, General Betting Standard - Real Event Remote, General Betting Standard - Virtual Event Remote and Pool Betting Remote activities. The related domain record lists www.pokerstars.uk as Inactive. The five licence activities remain Active under Stars Interactive Limited; the account-level licence status does not override the separate domain status.',
      scopeNote: 'The licensee on UKGC account 39108 is Stars Interactive Limited. PokerStars UK terms in force from 24 September 2026 identify TSG Interactive Plc as the contracting party for Real Money Games and Stars Mobile Limited for Play Money Games; the terms say TSG makes Real Money Games available under the umbrella of licence 39108. These are distinct legal entities and roles. This profile does not relabel TSG or Stars Mobile as the UKGC licensee and does not infer permission outside Great Britain.',
      checkedOn: '17 November 2026',
      sources: [
        { label: 'UKGC licence summary — Stars Interactive Limited, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108', checkedOn: '17 November 2026' },
        { label: 'UKGC domain names — www.pokerstars.uk listed Inactive', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108', checkedOn: '17 November 2026' },
        { label: 'PokerStars UK terms — contracting parties and licence reference', url: 'https://www.pokerstars.uk/tos/', checkedOn: '16 November 2026' }
      ],
      enforcementSummary: 'The UKGC public register states that no regulatory actions have been recorded for Stars Interactive Limited (account 39108) at the time of this check. This statement applies only to that UKGC register entry; it is not a general certification of PokerStars, Flutter Group or their other legal entities and markets.',
      enforcementSources: [
        { label: 'UKGC regulatory actions — Stars Interactive Limited, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/sanctions/39108', checkedOn: '16 November 2026' }
      ]
    },
    entities: [
      {
        id: 'tsg-interactive-plc',
        name: 'TSG Interactive Plc',
        jurisdiction: 'Malta',
        role: 'Contracting party identified in the PokerStars UK terms for Real Money Games. The terms state that TSG makes those services available under UKGC licence 39108, which is recorded by the regulator under Stars Interactive Limited.',
        companyNumber: 'C53434',
        sources: [
          { label: 'PokerStars UK terms — contracting party for Real Money Games', url: 'https://www.pokerstars.uk/tos/', checkedOn: '16 November 2026' }
        ]
      },
      {
        id: 'stars-mobile-limited',
        name: 'Stars Mobile Limited',
        jurisdiction: 'Isle of Man',
        role: 'Contracting party identified in the PokerStars UK terms for Play Money Games. It is not the licensee named on UKGC account 39108.',
        companyNumber: '008457V',
        sources: [
          { label: 'PokerStars UK terms — contracting party for Play Money Games', url: 'https://www.pokerstars.uk/tos/', checkedOn: '16 November 2026' }
        ]
      },
      {
        id: 'stars-interactive-limited',
        name: 'Stars Interactive Limited',
        jurisdiction: 'Isle of Man',
        role: 'Legal entity named by the UK Gambling Commission as the licensee on account 39108. The operator terms refer to this company as the holder of the Great Britain remote gambling licence used for Real Money Games.',
        sources: [
          { label: 'UKGC business record — Stars Interactive Limited, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108', checkedOn: '17 November 2026' },
          { label: 'PokerStars UK terms — licence 39108 reference', url: 'https://www.pokerstars.uk/tos/', checkedOn: '16 November 2026' }
        ]
      }
    ],
    licenceRecords: [
      {
        id: 'ukgc-stars-interactive-39108',
        entityId: 'stars-interactive-limited',
        authority: 'UK Gambling Commission',
        jurisdiction: 'Great Britain',
        licenceNumber: '39108 / 039108-R-319334-026',
        productScope: 'Casino Remote; Gambling Software Remote; General Betting Standard - Real Event Remote; General Betting Standard - Virtual Event Remote; Pool Betting Remote',
        statusLabel: 'Active — regulator register',
        evidenceLevel: 'regulator-register',
        checkedOn: '17 November 2026',
        summary: 'The UKGC register lists all five remote activities recorded under account 39108 as Active. The PokerStars UK terms link the Real Money Games service to this account while naming TSG Interactive Plc as the contractual party. The licence remains recorded under Stars Interactive Limited.',
        domains: [
          { domain: 'www.pokerstars.uk', statusLabel: 'Inactive', note: 'The UKGC domain register checked on 17 November 2026 lists this host as Inactive; the five account-level remote licence activities remain Active.' },
          { domain: 'pokerstarssports.uk', statusLabel: 'Inactive' },
          { domain: 'www.betstars.uk', statusLabel: 'Inactive' },
          { domain: 'www.fulltilt.uk', statusLabel: 'Inactive' },
          { domain: 'www.pokerstarscasino.uk', statusLabel: 'Inactive' },
          { domain: 'www.uk.fulltilt.com', statusLabel: 'Inactive' }
        ],
        sources: [
          { label: 'UKGC licence summary — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108', checkedOn: '17 November 2026' },
          { label: 'UKGC domain status — www.pokerstars.uk listed Inactive, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108', checkedOn: '17 November 2026' }
        ]
      }
    ],
    marketNotes: [
      {
        market: 'Great Britain',
        statusLabel: 'Active UKGC licence; www.pokerstars.uk domain record Inactive',
        summary: 'The UKGC register records five Active remote licence activities for Stars Interactive Limited (account 39108), while its separate domain register lists www.pokerstars.uk as Inactive. The operator terms identify TSG Interactive Plc as the real-money contracting party and Stars Mobile Limited as the play-money contracting party. Account-level licence status and domain status are separate.',
        sources: [
          { label: 'UKGC licence summary — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108', checkedOn: '17 November 2026' },
          { label: 'UKGC domain record — www.pokerstars.uk listed Inactive, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108', checkedOn: '17 November 2026' },
          { label: 'PokerStars UK terms — version 1.4', url: 'https://www.pokerstars.uk/tos/', checkedOn: '16 November 2026' }
        ]
      },
      {
        market: 'United States and locations subject to applicable sanctions',
        statusLabel: 'Listed as prohibited in operator terms',
        summary: 'The PokerStars UK terms identify the United States and locations subject to applicable trade or economic sanctions as Prohibited Jurisdictions. This is an operator-published terms statement and does not replace local legal advice or establish the status of other countries.',
        sources: [
          { label: 'PokerStars UK terms — geographical restrictions, section 10', url: 'https://www.pokerstars.uk/tos/', checkedOn: '16 November 2026' }
        ]
      },
      {
        market: 'Other territories and regional websites',
        statusLabel: 'Not assessed in this UK profile',
        summary: 'The account 39108 check is specific to Great Britain and the pokerstars.uk domain record. No conclusion is drawn about pokerstars.com or other regional PokerStars websites, which may use different contracting entities, regulators, licences and terms.',
        sources: [
          { label: 'UKGC licence record — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108', checkedOn: '16 November 2026' },
          { label: 'PokerStars UK terms — website scope', url: 'https://www.pokerstars.uk/tos/', checkedOn: '16 November 2026' }
        ]
      }
    ],
    editorialStatus: 'desk-research',
    caveat: 'This is a UK-scoped public-source profile, not a completed hands-on review. Stars Interactive Limited is the legal entity recorded as the UKGC licensee; TSG Interactive Plc is identified in the operator terms as the real-money contracting party, and Stars Mobile Limited as the play-money contracting party. The licence and domain checks do not establish authorisation in other markets or the quality of the product.'
  }

];

function assertCasinoDataIntegrity(profiles: CasinoProfile[]) {
  const slugs = new Set<string>();

  const assertSecureSource = (source: CasinoSource, context: string) => {
    let parsed: URL;
    try {
      parsed = new URL(source.url);
    } catch {
      throw new Error(`Invalid source URL in ${context}: ${source.url}`);
    }
    if (parsed.protocol !== 'https:' || !source.label.trim()) {
      throw new Error(`Source must have an HTTPS URL and a label in ${context}.`);
    }
    if (!source.checkedOn.trim() || Number.isNaN(Date.parse(source.checkedOn))) {
      throw new Error(`Source must include a valid source-specific checked date in ${context}: ${source.url}`);
    }
  };

  for (const profile of profiles) {
    if (!profile.slug.trim() || slugs.has(profile.slug)) {
      throw new Error(`Missing or duplicate casino profile slug: ${profile.slug}`);
    }
    slugs.add(profile.slug);

    if (!profile.entities.length || !profile.licenceRecords.length || !profile.marketNotes.length) {
      throw new Error(`Incomplete entity, licence or market data for ${profile.slug}.`);
    }

    const entityIds = new Set<string>();
    for (const entity of profile.entities) {
      if (!entity.id.trim() || entityIds.has(entity.id)) {
        throw new Error(`Missing or duplicate entity ID in ${profile.slug}: ${entity.id}`);
      }
      entityIds.add(entity.id);
      if (!entity.name.trim() || !entity.jurisdiction.trim() || !entity.role.trim() || !entity.sources.length) {
        throw new Error(`Incomplete legal-entity record in ${profile.slug}: ${entity.id}`);
      }
      entity.sources.forEach((source) => assertSecureSource(source, `${profile.slug}/entity/${entity.id}`));
    }

    const licenceIds = new Set<string>();
    for (const record of profile.licenceRecords) {
      if (!record.id.trim() || licenceIds.has(record.id)) {
        throw new Error(`Missing or duplicate licence record ID in ${profile.slug}: ${record.id}`);
      }
      licenceIds.add(record.id);

      if (!entityIds.has(record.entityId)) {
        throw new Error(`Licence ${record.id} in ${profile.slug} references an unknown entity: ${record.entityId}`);
      }
      if (
        !record.authority.trim() ||
        !record.jurisdiction.trim() ||
        !record.licenceNumber.trim() ||
        !record.productScope.trim() ||
        !record.statusLabel.trim() ||
        !record.checkedOn.trim() ||
        !record.summary.trim() ||
        !record.sources.length
      ) {
        throw new Error(`Incomplete licence record in ${profile.slug}: ${record.id}`);
      }
      record.sources.forEach((source) => assertSecureSource(source, `${profile.slug}/licence/${record.id}`));
      record.domains.forEach((domain) => {
        if (!domain.domain.trim() || !domain.statusLabel.trim()) {
          throw new Error(`Incomplete domain status in ${profile.slug}/licence/${record.id}`);
        }
      });
    }

    for (const note of profile.marketNotes) {
      if (!note.market.trim() || !note.statusLabel.trim() || !note.summary.trim() || !note.sources.length) {
        throw new Error(`Incomplete market note in ${profile.slug}: ${note.market}`);
      }
      note.sources.forEach((source) => assertSecureSource(source, `${profile.slug}/market/${note.market}`));
    }

    const allProfileSources = [
      ...profile.sources,
      ...profile.regulatoryCheck.sources,
      ...(profile.regulatoryCheck.enforcementSources ?? [])
    ];
    allProfileSources.forEach((source) => assertSecureSource(source, `${profile.slug}/profile`));
  }
}

assertCasinoDataIntegrity(casinos);

export function getCasino(slug: string) {
  return casinos.find((casino) => casino.slug === slug);
}
