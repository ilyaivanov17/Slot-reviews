export interface CasinoSource {
  label: string;
  url: string;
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
  evidenceLevel: 'regulator-register' | 'operator-published';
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
    operator: 'The operating entity depends on the customer’s location. The operator identifies 888 UK Limited, Virtual Digital Services Limited, Virtual Global Digital Services Limited and 888 Eire Limited for different services and territories.',
    licenceSummary: 'The operator’s current licensing page identifies 888 UK Limited under Great Britain Gambling Commission account 39028; Virtual Digital Services Limited under Malta Gaming Authority licence MGA/CRP/121/2006-09; Virtual Global Digital Services Limited under Gibraltar Remote Gaming Licences 112 and 113; and 888 Eire Limited under Gibraltar Remote Gaming Licence 112 for Casino and Poker, plus Irish Remote Betting Licence GRAI-1090-RB-26-0001 for Sportsbook. These permissions apply to different entities, products and territories; they are not one universal licence.',
    availabilitySummary: 'The brand uses different operating entities and local arrangements. The operator’s licensing page assigns services by customer region. The applicable website, company and authorisation must be checked for the visitor’s location.',
    productSummary: 'The wider 888 brand group presents casino and poker products. The products, contracting company and site experience differ by territory.',
    gamesSummary: 'The public site presents an online casino lobby. The actual game titles, providers, live-casino selection and game availability have not been checked across regional versions.',
    paymentsSummary: '888 publishes a withdrawal guide and states that timing depends on the selected payment method. Its guide says additional authorisation or documents may sometimes be requested. The current cashier options and limits must be checked on the relevant regional site.',
    bonusSummary: 'The help centre advertises promotions on some versions, but offer amounts, eligibility and terms are not universal. We do not treat a regional promotion as a global offer.',
    supportSummary: 'The brand About page claims 24/7 customer support and live chat. This is an operator statement; response times and service quality have not been independently tested.',
    saferPlaySummary: 'The brand publishes responsible-gambling and player-support information. The availability and operation of specific account limits and exclusion tools have not been tested.',
    languagesSummary: 'The brand states that its service is available in 18 languages. This is an operator-published claim, not an independent usability test.',
    lastChecked: '9 November 2026',
    sources: [
      { label: 'Official licensing and regional operating-entity details', url: 'https://www.888casino.com/security-and-privacy/licensing/' },
      { label: 'Official brand information and language claim', url: 'https://www.888casino.com/about/' },
      { label: 'Official help: country availability', url: 'https://help.888.com/hc/en-gb/articles/20773940467741-Can-I-play-on-your-site-from-my-country-of-residence' },
      { label: 'Official withdrawal guide', url: 'https://www.888casino.com/banking/withdrawal/how-to-withdraw/' },
      { label: 'Official help centre', url: 'https://www.888casino.com/help/' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — 888 UK Limited / Great Britain',
      summary: 'The UK Gambling Commission register lists 888 UK Limited (account 39028) with an active Remote Casino licence. This verifies the recorded UK licence status for that legal entity; it does not verify every 888-branded website or the licences used in other territories.',
      scopeNote: 'The UK record relates to 888 UK Limited and Great Britain. The 888 brand uses other companies and regulators in other markets. A licence entry is not a product-quality rating or permission to offer gambling in every country.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC register — 888 UK Limited, account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39028' },
        { label: 'UKGC register — domain names associated with account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39028' }
      ],
      enforcementSummary: 'The UKGC register records three financial penalties for 888 UK Limited: £23,000 on 19 August 2024 concerning credit-card rules; £33,075 on 7 August 2025 concerning customer-identification controls across group accounts; and £86,843 on 18 November 2025 concerning a remote self-exclusion reporting/control requirement. The Commission noted self-reporting and remedial action in the published decisions. These are findings against the UK licensee, not a score for every 888 entity or market.',
      enforcementSources: [
        { label: 'UKGC regulatory actions — 888 UK Limited, account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/39028' }
      ]
    },
    entities: [
      { id: '888-uk', name: '888 UK Limited', jurisdiction: 'Great Britain', role: 'UK contracting and licensed entity for the scope recorded under UKGC account 39028.', sources: [{ label: 'UKGC business register — account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39028' }] },
      { id: '888-vds', name: 'Virtual Digital Services Limited', jurisdiction: 'Malta', role: 'Entity named by the operator for services in specified territories; this profile does not independently confirm its current licence status.', sources: [{ label: 'Operator licensing and regional entity disclosure', url: 'https://www.888casino.com/security-and-privacy/licensing/' }] },
      { id: '888-vgds', name: 'Virtual Global Digital Services Limited', jurisdiction: 'Gibraltar', role: 'Entity named by the operator for specified remote gaming services; country and product scope must be checked separately.', sources: [{ label: 'Operator licensing and regional entity disclosure', url: 'https://www.888casino.com/security-and-privacy/licensing/' }] },
      { id: '888-eire', name: '888 Eire Limited', jurisdiction: 'Ireland / Gibraltar', role: 'Entity named by the operator for specified Casino, Poker and Sportsbook services.', sources: [{ label: 'Operator licensing and regional entity disclosure', url: 'https://www.888casino.com/security-and-privacy/licensing/' }] }
    ],
    licenceRecords: [
      { id: '888-ukgc-39028', entityId: '888-uk', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 39028', productScope: 'Remote Casino', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The register lists an active Remote Casino licence for 888 UK Limited. This record applies to the named legal entity and Great Britain scope only.', domains: [], sources: [{ label: 'UKGC register — 888 UK Limited', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39028' }] },
      { id: '888-mga-vds', entityId: '888-vds', authority: 'Malta Gaming Authority', jurisdiction: 'Malta', licenceNumber: 'MGA/CRP/121/2006-09', productScope: 'As described on the operator licensing page', statusLabel: 'Operator-published — not independently rechecked in this register entry', evidenceLevel: 'operator-published', checkedOn: '10 November 2026', summary: 'The operator publishes this licence number for Virtual Digital Services Limited. Its current status and exact website/product coverage require a separate MGA register match.', domains: [], sources: [{ label: 'Operator licensing information', url: 'https://www.888casino.com/security-and-privacy/licensing/' }] },
      { id: '888-gi-vgds', entityId: '888-vgds', authority: 'Gibraltar Gambling Division', jurisdiction: 'Gibraltar', licenceNumber: 'Remote Gaming Licences 112 and 113', productScope: 'As described on the operator licensing page', statusLabel: 'Operator-published — scope not independently rechecked', evidenceLevel: 'operator-published', checkedOn: '10 November 2026', summary: 'The operator identifies licences 112 and 113 for Virtual Global Digital Services Limited. This entry is not presented as an independent status verification.', domains: [], sources: [{ label: 'Operator licensing information', url: 'https://www.888casino.com/security-and-privacy/licensing/' }] },
      { id: '888-gi-eire', entityId: '888-eire', authority: 'Gibraltar Gambling Division', jurisdiction: 'Gibraltar', licenceNumber: 'Remote Gaming Licence 112', productScope: 'Casino and Poker, as stated by the operator', statusLabel: 'Operator-published — scope not independently rechecked', evidenceLevel: 'operator-published', checkedOn: '10 November 2026', summary: 'The operator identifies Gibraltar Remote Gaming Licence 112 for specified Casino and Poker services of 888 Eire Limited.', domains: [], sources: [{ label: 'Operator licensing information', url: 'https://www.888casino.com/security-and-privacy/licensing/' }] },
      { id: '888-irish-betting', entityId: '888-eire', authority: 'Irish Revenue Commissioners', jurisdiction: 'Ireland', licenceNumber: 'GRAI-1090-RB-26-0001', productScope: 'Remote Betting / Sportsbook, as stated by the operator', statusLabel: 'Operator-published — not independently rechecked', evidenceLevel: 'operator-published', checkedOn: '10 November 2026', summary: 'The operator publishes this Irish remote betting licence number for 888 Eire Limited. The product scope is not a casino licence.', domains: [], sources: [{ label: 'Operator licensing information', url: 'https://www.888casino.com/security-and-privacy/licensing/' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Specific UK entity and licence recorded', summary: 'The UKGC entry checked here is for 888 UK Limited and Remote Casino. It must not be transferred to other 888 entities or markets.', sources: [{ label: 'UKGC business register — account 39028', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39028' }] },
      { market: 'Other territories', statusLabel: 'Entity and product scope vary', summary: 'The operator publishes different entities and licences for different territories. This profile does not treat those operator disclosures as independently verified market access.', sources: [{ label: 'Operator licensing and regional entity disclosure', url: 'https://www.888casino.com/security-and-privacy/licensing/' }] }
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
    licenceSummary: 'Stake’s terms identify a Curaçao Gaming Authority licence, number OGL/2024/1451/0918. The regulator’s certificate of operation identifies Medium Rare N.V. as the operator of stake.com under that licence.',
    availabilitySummary: 'Stake’s current terms list the Netherlands, United Kingdom, Germany, France, Spain, Australia and the United States among its Prohibited Jurisdictions, along with other locations. The terms prohibit real-money play from people located in those jurisdictions and prohibit attempts to bypass location controls. The current full list must be checked in the operator’s terms.',
    productSummary: 'The website combines a casino product with a sportsbook. The actual offer, payment methods and access conditions require a separate location-aware review.',
    gamesSummary: 'The public navigation lists slots, live casino, roulette, blackjack and poker, as well as game publishers and promotional sections. The live catalogue and provider mix were not tested.',
    paymentsSummary: 'Stake’s own payment guide discusses cryptocurrency deposits and payment partners that may support cards, Apple Pay, Google Pay and bank-transfer rails. Available methods depend on location and payment partner; we have not tested a deposit or withdrawal.',
    bonusSummary: 'The site lists promotions and competitions, but no offer value is recorded here because eligibility, terms and access restrictions are location- and account-dependent.',
    supportSummary: 'The public site links to a Help Centre, live support, fairness information and gambling support resources. Availability and response quality have not been tested.',
    saferPlaySummary: 'The site links to responsible-gambling information and self-exclusion. The site also describes account controls such as limits and time-out options, but the controls and exclusion process have not been independently tested.',
    languagesSummary: 'Language availability and account functionality have not been independently tested for this profile.',
    lastChecked: '9 November 2026',
    sources: [
      { label: 'Official terms of service — operator and prohibited jurisdictions', url: 'https://stake.ac/policies/terms' },
      { label: 'Official licensing information', url: 'https://stake.com/pl/licenses' },
      { label: 'Official casino and support navigation', url: 'https://stake.com/' },
      { label: 'Official deposit and withdrawal information', url: 'https://stake.com/blog/deposit-withdrawal-methods-online-betting' }
    ],
    regulatoryCheck: {
      authority: 'Curaçao Gaming Authority certificate of operation',
      statusLabel: 'Active — certificate for stake.com',
      summary: 'The Curaçao Gaming Authority certificate identifies stake.com as operated by Medium Rare N.V. (company number 145353) under licence OGL/2024/1451/0918. The certificate displays its current status as Active.',
      scopeNote: 'The certificate is specific to stake.com and Medium Rare N.V. It does not make the service legal or available in every country. Stake’s terms list the Netherlands and several other territories as Prohibited Jurisdictions and prohibit circumvention of location controls.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'Curaçao Gaming Authority — certificate of operation for stake.com', url: 'https://cert.cga.cw/certificate?id=ZXlKcGRpSTZJbkJtT0dKb04zWTRhbmc1VERsd1RXTTRRMjVHZDNjOVBTSXNJblpoYkhWbElqb2lSVEJwU2t0emJYSm9LMUkzYm04NVVqSkZRMnRxZHowOUlpd2liV0ZqSWpvaVpEWm1NV0kwT1dNeE9YWmpaVFkyTnpFd01HVmpPV1V4WmpWaU5qRm1NVEprWXpjd05tTTJaamczWkdNM1pHSXdaVEl6T1RFeVlUSXlOell6TnpJNVpTSXNJblJoWnlJNklpSjk%3D' },
        { label: 'Stake terms — prohibited jurisdictions and location controls', url: 'https://stake.ac/policies/terms' }
      ]
    },
    entities: [
      { id: 'stake-medium-rare', name: 'Medium Rare N.V.', jurisdiction: 'Curaçao', role: 'Operator identified by the Curaçao Gaming Authority certificate for stake.com.', companyNumber: '145353', sources: [{ label: 'Curaçao Gaming Authority certificate for stake.com', url: 'https://cert.cga.cw/certificate?id=ZXlKcGRpSTZJbkJtT0dKb04zWTRhbmc1VERsd1RXTTRRMjVHZDNjOVBTSXNJblpoYkhWbElqb2lSVEJwU2t0emJYSm9LMUkzYm04NVVqSkZRMnRxZHowOUlpd2liV0ZqSWpvaVpEWm1NV0kwT1dNeE9YWmpaVFkyTnpFd01HVmpPV1V4WmpWaU5qRm1NVEprWXpjd05tTTJaamczWkdNM1pHSXdaVEl6T1RFeVlUSXlOell6TnpJNVpTSXNJblJoWnlJNklpSjk%3D' }] }
    ],
    licenceRecords: [
      { id: 'stake-cga-1451', entityId: 'stake-medium-rare', authority: 'Curaçao Gaming Authority', jurisdiction: 'Curaçao', licenceNumber: 'OGL/2024/1451/0918', productScope: 'stake.com', statusLabel: 'Active — regulator certificate', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The CGA certificate identifies Medium Rare N.V. as the operator of stake.com and displays the certificate status as Active.', domains: [{ domain: 'stake.com', statusLabel: 'Named on certificate' }], sources: [{ label: 'CGA certificate of operation', url: 'https://cert.cga.cw/certificate?id=ZXlKcGRpSTZJbkJtT0dKb04zWTRhbmc1VERsd1RXTTRRMjVHZDNjOVBTSXNJblpoYkhWbElqb2lSVEJwU2t0emJYSm9LMUkzYm04NVVqSkZRMnRxZHowOUlpd2liV0ZqSWpvaVpEWm1NV0kwT1dNeE9YWmpaVFkyTnpFd01HVmpPV1V4WmpWaU5qRm1NVEprWXpjd05tTTJaamczWkdNM1pHSXdaVEl6T1RFeVlUSXlOell6TnpJNVpTSXNJblJoWnlJNklpSjk%3D' }] }
    ],
    marketNotes: [
      { market: 'Netherlands, United Kingdom, Germany, France, Spain, Australia and United States', statusLabel: 'Listed as prohibited in operator terms', summary: 'Stake’s published terms list these and other territories as Prohibited Jurisdictions and prohibit bypassing location controls. This is an operator terms statement, not a complete legal opinion for every territory.', sources: [{ label: 'Stake terms — prohibited jurisdictions', url: 'https://stake.ac/policies/terms' }] }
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
    licenceSummary: 'The published terms identify a Great Britain Gambling Commission account number 39372 for Betway Limited. A licence in one market should not be read as permission to offer gambling everywhere.',
    availabilitySummary: 'The official site directs visitors to different country versions, including Great Britain, Canada, Ireland and Germany. The applicable domain, operator and product permissions need to be checked for each visitor location.',
    productSummary: 'The brand presents sports betting and gaming. Casino product availability and scope vary by market-specific website.',
    gamesSummary: 'The British casino page presents slots and other casino games. Game providers, live-casino selection and catalogue size have not been independently tested, and should not be generalised to other versions.',
    paymentsSummary: 'The British casino FAQ lists debit cards, e-wallets and open-banking services among deposit and withdrawal options, and says using the same method for withdrawals can make the process smoother. This is a UK-version statement, not a global payment list.',
    bonusSummary: 'Promotions are published with offer-specific terms. Eligibility, opt-in, qualifying deposits, expiry and wagering conditions need to be checked on the exact regional site before any offer is described.',
    supportSummary: 'The British casino FAQ describes browser and app access on mobile. Support channels and service quality have not been independently tested in this review.',
    saferPlaySummary: 'The British product page includes responsible-play tools and limits information. The functionality of account controls has not been tested.',
    languagesSummary: 'Language and product versions vary across the brand’s market-specific websites; not independently tested for this profile.',
    lastChecked: '9 November 2026',
    sources: [
      { label: 'Official terms and company information', url: 'https://betway.com/terms-and-conditions/en?promoid=1092365' },
      { label: 'Official Betway website and country versions', url: 'https://betway.com/' },
      { label: 'Betway UK casino page and FAQ', url: 'https://betway.com/gb/en/casino' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — Remote Casino / Great Britain',
      summary: 'The UK Gambling Commission register lists Betway Limited (account 39372) with an active Remote Casino licence. The register also lists betway.com among the domains associated with this account.',
      scopeNote: 'This is a record for Betway Limited and its Great Britain permissions. It does not establish that every Betway-branded product or country version is authorised in every location.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC register — Betway Limited, account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39372/' },
        { label: 'UKGC register — domains associated with account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39372' }
      ],
      enforcementSummary: 'The UK Gambling Commission public register stated that no regulatory actions had been recorded for Betway Limited (account 39372) at the time of this check. This is a statement about that register entry only, not a general certification of the company or its products.',
      enforcementSources: [
        { label: 'UKGC regulatory actions — Betway Limited, account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39372' }
      ]
    },
    entities: [
      { id: 'betway-limited', name: 'Betway Limited', jurisdiction: 'Malta / Great Britain licensing scope', role: 'Entity recorded by the UKGC under account 39372 for the Great Britain licence checked in this profile.', companyNumber: 'C39710', sources: [{ label: 'UKGC business register — account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39372/' }, { label: 'Operator terms and company details', url: 'https://betway.com/terms-and-conditions/en?promoid=1092365' }] }
    ],
    licenceRecords: [
      { id: 'betway-ukgc-39372', entityId: 'betway-limited', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 39372', productScope: 'Remote Casino', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The UKGC register lists an active Remote Casino licence for Betway Limited.', domains: [{ domain: 'betway.com', statusLabel: 'Listed in UKGC domain record' }], sources: [{ label: 'UKGC register — Betway Limited', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39372/' }, { label: 'UKGC domain names — account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39372' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Specific UK entity and licence recorded', summary: 'The checked UKGC record covers Betway Limited and Remote Casino in Great Britain. It is not a global authorisation.', sources: [{ label: 'UKGC register — account 39372', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39372/' }] },
      { market: 'Other territories', statusLabel: 'Not assessed in this profile', summary: 'Betway uses market-specific website versions. The local operating entity and permissions need separate checks before making a market availability statement.', sources: [{ label: 'Betway country versions', url: 'https://betway.com/' }] }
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
      { label: 'LeoVegas UK terms — company, account and website scope (version 6.2, 24 September 2026)', url: 'https://www.leovegas.co.uk/terms' },
      { label: 'LeoVegas Group history and regional operations', url: 'https://www.leovegasgroup.com/about-us/our-history/' },
      { label: 'UK Gambling Commission — LeoVegas Gaming PLC, account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39198' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — LeoVegas Gaming PLC / Great Britain',
      summary: 'The UKGC register lists active Remote Casino, Bingo Remote and General Betting Standard Remote licence categories for LeoVegas Gaming PLC (account 39198). The operator’s UK terms identify this company and account for leovegas.co.uk.',
      scopeNote: 'The active domain record includes leovegas.co.uk. The same domain record lists leovegas.com and www.leovegas.com as Inactive. This entry is specific to the named UK licensee and its recorded domains, not a universal permission for every LeoVegas website or country.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC licence summary — LeoVegas Gaming PLC, account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39198' },
        { label: 'UKGC domain names — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198' },
        { label: 'UKGC regulatory actions — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39198' }
      ],
      enforcementSummary: 'The UKGC public register stated that no regulatory actions had been recorded for LeoVegas Gaming PLC (account 39198) at the time of this check. This statement applies only to that register entry.',
      enforcementSources: [
        { label: 'UKGC regulatory actions — LeoVegas Gaming PLC', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39198' }
      ]
    },
    entities: [
      { id: 'leovegas-uk-plc', name: 'LeoVegas Gaming PLC', jurisdiction: 'Malta / Great Britain licensing scope', role: 'Contracting entity named in the UK terms for leovegas.co.uk; UKGC account 39198.', companyNumber: 'C59314', sources: [{ label: 'LeoVegas UK terms', url: 'https://www.leovegas.co.uk/terms' }, { label: 'UKGC business register — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39198' }] }
    ],
    licenceRecords: [
      { id: 'leovegas-ukgc-39198', entityId: 'leovegas-uk-plc', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 39198 / 039198-R-319450-029', productScope: 'Remote Casino, Bingo Remote, General Betting Standard — Real Event Remote and Virtual Event Remote', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The UKGC register lists these remote licence activities as Active for LeoVegas Gaming PLC.', domains: [{ domain: 'leovegas.co.uk', statusLabel: 'Active in UKGC domain record' }, { domain: 'leovegas.com', statusLabel: 'Inactive in UKGC domain record' }, { domain: 'www.leovegas.com', statusLabel: 'Inactive in UKGC domain record' }], sources: [{ label: 'UKGC licence summary', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39198' }, { label: 'UKGC domain names', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Active UKGC record for leovegas.co.uk', summary: 'The UK terms and register identify LeoVegas Gaming PLC and account 39198 for customers located in the United Kingdom. The .co.uk domain is listed Active.', sources: [{ label: 'LeoVegas UK terms', url: 'https://www.leovegas.co.uk/terms' }, { label: 'UKGC domain names — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198' }] },
      { market: 'leovegas.com', statusLabel: 'Inactive in the checked UKGC domain record', summary: 'The UKGC domain record for account 39198 lists leovegas.com and www.leovegas.com as Inactive. This is a domain-register status, not a conclusion about the .com site’s authorisation in any other jurisdiction.', sources: [{ label: 'UKGC domain names — account 39198', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39198' }] }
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
    licenceSummary: 'The UKGC register lists active Remote Casino, Bingo Remote and remote betting licence activities for Platinum Gaming Limited under account 45322. The regulator’s domain record lists www.unibet.co.uk as Active. The same licensee has a published £10 million financial penalty and warning, decided on 22 September 2025.',
    availabilitySummary: 'This profile covers the Great Britain record for www.unibet.co.uk only. The presence of an active UKGC record is not evidence of availability or legal permission in other countries. No conclusion is drawn about other regional Unibet domains.',
    productSummary: 'The UK website presents casino, live casino, bingo, poker and sportsbook sections. The operator’s live catalogue and product features have not been independently tested.',
    gamesSummary: 'The public site presents slots, table games and live casino. Game titles, providers, catalogue size, RTP values and regional availability have not been independently checked.',
    paymentsSummary: 'The website publishes payment and withdrawal terms. Current cashier methods, limits, fees and real processing times have not been tested.',
    bonusSummary: 'The operator publishes promotional terms, but no offer amount is recorded here because offers and eligibility conditions can change and vary by account.',
    supportSummary: 'The UK website links to help and support material. Response quality, resolution times and complaint handling have not been independently tested.',
    saferPlaySummary: 'The website describes account limits, safer-gambling controls and self-exclusion. The functionality of these tools has not been independently tested in an account.',
    languagesSummary: 'This profile covers the UK English-language website only. Other regional Unibet editions are outside this check.',
    lastChecked: '10 November 2026',
    sources: [
      { label: 'Unibet UK website and regulatory disclosure', url: 'https://www.unibet.co.uk/' },
      { label: 'UK Gambling Commission — Platinum Gaming Limited, account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322' },
      { label: 'UKGC domain names — account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322' },
      { label: 'UKGC £10 million sanction notice (22 September 2025)', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/45322' },
      { label: 'UKGC announcement naming unibet.co.uk as an operated domain', url: 'https://www.gamblingcommission.gov.uk/news/article/gbp10m-fine-for-online-operator-platinum-gaming-limited' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — Platinum Gaming Limited / Great Britain',
      summary: 'The UKGC register lists active Remote Casino, Bingo Remote and remote betting licence categories for Platinum Gaming Limited (account 45322). The UKGC identifies Platinum Gaming Limited as the operator of unibet.co.uk.',
      scopeNote: 'This record is for Platinum Gaming Limited and the Great Britain scope. It does not establish that other Unibet regional websites use the same company or permissions. The regulator’s domain record lists www.unibet.co.uk as Active.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC licence summary — Platinum Gaming Limited, account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322' },
        { label: 'UKGC domain names — account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322' }
      ],
      enforcementSummary: 'The UKGC imposed a £10,000,000 financial penalty, a warning and an additional licence condition on Platinum Gaming Limited by decision dated 22 September 2025. The findings concerned anti-money-laundering controls and customer-interaction / social-responsibility requirements during January 2023 to May 2024. The Commission also noted that the licensee cooperated. The finding is against Platinum Gaming Limited, not every Unibet-branded business or market.',
      enforcementSources: [
        { label: 'UKGC regulatory sanction — Platinum Gaming Limited, account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/45322' },
        { label: 'UKGC press notice — Platinum Gaming Limited / unibet.co.uk', url: 'https://www.gamblingcommission.gov.uk/news/article/gbp10m-fine-for-online-operator-platinum-gaming-limited' }
      ]
    },
    entities: [
      { id: 'unibet-platinum', name: 'Platinum Gaming Limited', jurisdiction: 'Great Britain licensing scope', role: 'UKGC licensee and operator identified by the Gambling Commission for unibet.co.uk.', sources: [{ label: 'UKGC business register — account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322' }, { label: 'UKGC announcement identifying unibet.co.uk', url: 'https://www.gamblingcommission.gov.uk/news/article/gbp10m-fine-for-online-operator-platinum-gaming-limited' }] }
    ],
    licenceRecords: [
      { id: 'unibet-ukgc-45322', entityId: 'unibet-platinum', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 45322 / 045322-R-324275-020', productScope: 'Remote Casino, Bingo Remote, General Betting Standard — Real Event Remote and Virtual Event Remote, Pool Betting Remote', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The register lists the remote licence activities for Platinum Gaming Limited as Active. Regulatory action is recorded separately and is not erased by the current active status.', domains: [{ domain: 'www.unibet.co.uk', statusLabel: 'Active in UKGC domain record' }], sources: [{ label: 'UKGC licence summary', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322' }, { label: 'UKGC domain names', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Active licence and domain record; enforcement action recorded', summary: 'The UKGC register lists active remote licence activities for Platinum Gaming Limited and the domain record lists www.unibet.co.uk as Active. The same licensee has a published £10 million sanction dated 22 September 2025.', sources: [{ label: 'UKGC licence summary', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322' }, { label: 'UKGC domain names', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/45322' }, { label: 'UKGC regulatory sanction', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/45322' }] },
      { market: 'Other territories', statusLabel: 'Not assessed in this profile', summary: 'This profile does not infer the contracting company, licensing or availability of other Unibet regional websites from the UK record.', sources: [{ label: 'UKGC register — account 45322', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/45322' }] }
    ],
    editorialStatus: 'desk-research',
    caveat: 'This profile covers the Unibet UK domain and Platinum Gaming Limited’s Great Britain record only. The £10 million sanction and associated findings apply to that legal entity; they should not be attributed to every Unibet entity or market.'
  },
  {
    slug: 'grosvenor',
    name: 'Grosvenor Casinos',
    scopeLabel: 'UK ONLINE LICENCE / GIBRALTAR DISCLOSURE',
    homepage: 'https://www.grosvenorcasinos.com/',
    shortDescription: 'A UK online-casino profile tied to Rank Interactive (Gibraltar) Limited, with the UKGC licence and active domain record separated from the operator’s Gibraltar licence disclosures.',
    operator: 'The Grosvenor Casinos online terms identify Rank Interactive (Gibraltar) Limited as the contracting company for grosvenorcasinos.com, registered in Gibraltar under company number 120385. The operator is part of The Rank Group Plc. This profile covers the online Grosvenor website and the named UK licence record, not every land-based Grosvenor company or other Rank Group brand.',
    licenceSummary: 'The UK Gambling Commission register lists active Bingo Remote, Casino Remote, Gambling Software Remote, General Betting Standard - Real Event Remote and General Betting Standard - Virtual Event Remote activities for Rank Interactive (Gibraltar) Limited under account 57924. The related domain record lists grosvenorcasinos.com as Active. The operator’s terms separately publish Gibraltar remote gaming licences RGL 133 and RGL 134 for customers outside Great Britain; those Gibraltar disclosures are labelled operator-published here and have not been independently rechecked.',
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
      { label: 'Grosvenor online terms — entity, licence and permitted jurisdictions (last updated 16 December 2025)', url: 'https://www.grosvenorcasinos.com/terms-and-conditions' },
      { label: 'Grosvenor About Us — online operator and regulatory disclosure', url: 'https://www.grosvenorcasinos.com/about-us' },
      { label: 'UKGC register — Rank Interactive (Gibraltar) Limited, account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924' },
      { label: 'UKGC domain names — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — Rank Interactive (Gibraltar) Limited / Great Britain',
      summary: 'The UKGC public register lists Bingo Remote, Casino Remote, Gambling Software Remote, General Betting Standard - Real Event Remote and General Betting Standard - Virtual Event Remote activities as Active for Rank Interactive (Gibraltar) Limited (account 57924), from 11 March 2022. The operator’s terms identify account 57924 for Grosvenor online customers in Great Britain.',
      scopeNote: 'The register record is for Rank Interactive (Gibraltar) Limited and the stated UK licence activities. Its domain record lists grosvenorcasinos.com as Active. This online record must not be conflated with separate licences held by other Rank Group entities for land-based venues.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC licence summary — Rank Interactive (Gibraltar) Limited, account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924' },
        { label: 'UKGC domain names — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924' },
        { label: 'UKGC regulatory actions — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/57924' }
      ],
      enforcementSummary: 'The UKGC public register states that no regulatory actions have been recorded for Rank Interactive (Gibraltar) Limited (account 57924) at the time of this check. This statement applies only to the online licensee’s UKGC record. It does not cover other Rank Group companies or separate land-based casino licences.',
      enforcementSources: [
        { label: 'UKGC regulatory actions — Rank Interactive (Gibraltar) Limited', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/57924' }
      ]
    },
    entities: [
      { id: 'grosvenor-rank-interactive', name: 'Rank Interactive (Gibraltar) Limited', jurisdiction: 'Gibraltar / Great Britain licensing scope', role: 'Contracting entity identified in the Grosvenor online terms for grosvenorcasinos.com and named by the UKGC under account 57924.', companyNumber: '120385', sources: [{ label: 'Grosvenor online terms — company number and registered office', url: 'https://www.grosvenorcasinos.com/terms-and-conditions' }, { label: 'UKGC business register — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924' }] },
      { id: 'grosvenor-landbased-limited', name: 'Grosvenor Casinos Limited', jurisdiction: 'Great Britain', role: 'Separate Rank Group entity associated with land-based casino operations and UKGC account 614. It is not the contracting entity for grosvenorcasinos.com; its 2026 regulatory settlement must not be attributed to the online licensee.', companyNumber: '00877080', sources: [{ label: 'UKGC business register — Grosvenor Casinos Limited, account 614', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/614' }, { label: 'UKGC regulatory settlement — decision dated 7 October 2026', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/347' }, { label: 'Companies House — Grosvenor Casinos Limited', url: 'https://find-and-update.company-information.service.gov.uk/company/00877080' }] }
    ],
    licenceRecords: [
      { id: 'grosvenor-ukgc-57924', entityId: 'grosvenor-rank-interactive', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 57924 / 057924-R-334666-006', productScope: 'Bingo Remote; Casino Remote; Gambling Software Remote; General Betting Standard - Real Event Remote; General Betting Standard - Virtual Event Remote', statusLabel: 'Active — regulator register', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'The public register lists the remote Bingo, Casino, Gambling Software and Real / Virtual Event Betting activities recorded under account 57924 as Active from 11 March 2022 for Rank Interactive (Gibraltar) Limited.', domains: [{ domain: 'grosvenorcasinos.com', statusLabel: 'Active in UKGC domain record' }], sources: [{ label: 'UKGC licence summary', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924' }, { label: 'UKGC domain names', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924' }] },
      { id: 'grosvenor-landbased-ukgc-614', entityId: 'grosvenor-landbased-limited', authority: 'UK Gambling Commission', jurisdiction: 'Great Britain', licenceNumber: 'Account 614 / 000614-N-103221-019; 000614-R-310112-013', productScope: 'Casino 1968 Act Non-Remote; Casino 2005 Act Non-Remote; General Betting Standard - No Gaming Machines Non-Remote; Casino Remote; General Betting Standard - Real Event Remote', statusLabel: 'Active — regulator register; separate land-based group entity', evidenceLevel: 'regulator-register', checkedOn: '10 November 2026', summary: 'This is a separate Rank Group licensee. Its mixed non-remote and remote licence activities are not the licence record for Rank Interactive (Gibraltar) Limited or proof of the grosvenorcasinos.com domain status.', domains: [], sources: [{ label: 'UKGC licence summary — Grosvenor Casinos Limited, account 614', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/614' }, { label: 'UKGC domain names and licensee records are separate', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924' }] },
      { id: 'grosvenor-gibraltar-rgl-133', entityId: 'grosvenor-rank-interactive', authority: 'Gibraltar Gambling Commissioner', jurisdiction: 'Gibraltar', licenceNumber: 'RGL 133', productScope: 'Services offered to customers outside Great Britain, as stated by the operator; exact product mapping not independently checked', statusLabel: 'Operator-published — not independently rechecked', evidenceLevel: 'operator-published', checkedOn: '10 November 2026', summary: 'The operator’s terms identify Gibraltar Remote Gaming Licence 133 for customers outside Great Britain. This disclosure is not presented as an independently verified certificate or a statement of worldwide availability.', domains: [], sources: [{ label: 'Grosvenor online terms — Gibraltar licence disclosure', url: 'https://www.grosvenorcasinos.com/terms-and-conditions' }] },
      { id: 'grosvenor-gibraltar-rgl-134', entityId: 'grosvenor-rank-interactive', authority: 'Gibraltar Gambling Commissioner', jurisdiction: 'Gibraltar', licenceNumber: 'RGL 134', productScope: 'Services offered to customers outside Great Britain, as stated by the operator; exact product mapping not independently checked', statusLabel: 'Operator-published — not independently rechecked', evidenceLevel: 'operator-published', checkedOn: '10 November 2026', summary: 'The operator’s terms identify Gibraltar Remote Gaming Licence 134 for customers outside Great Britain. This disclosure is not presented as an independently verified certificate or a statement of worldwide availability.', domains: [], sources: [{ label: 'Grosvenor online terms — Gibraltar licence disclosure', url: 'https://www.grosvenorcasinos.com/terms-and-conditions' }] }
    ],
    marketNotes: [
      { market: 'Great Britain', statusLabel: 'Active UKGC record and active website domain', summary: 'The UKGC register lists active remote Bingo, Casino, Gambling Software and Real / Virtual Event Betting activities for Rank Interactive (Gibraltar) Limited. The related domain record lists grosvenorcasinos.com as Active. The UKGC actions page states that no regulatory actions have been recorded for this account at the time checked.', sources: [{ label: 'UKGC licence summary — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/57924' }, { label: 'UKGC domain names — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/57924' }, { label: 'UKGC actions — account 57924', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/settlements/57924' }] },
      { market: 'Republic of Ireland, Channel Islands, Isle of Man and Gibraltar', statusLabel: 'Permitted jurisdictions named in operator terms', summary: 'The operator’s terms list these locations and the United Kingdom as Permitted Jurisdictions. The same terms identify Gibraltar RGL 133 and RGL 134 for customers outside Great Britain. The Gibraltar licence disclosures remain operator-published in this profile.', sources: [{ label: 'Grosvenor online terms — permitted jurisdictions and Gibraltar licences', url: 'https://www.grosvenorcasinos.com/terms-and-conditions' }] },
      { market: 'Separate Rank Group land-based operators', statusLabel: '£5m group settlement — not an action against the online licensee', summary: 'On 7 October 2026, the UKGC announced that Rank Group-owned Grosvenor Casinos Limited, Grosvenor Casinos (GC) Limited and Gaming Group Limited would pay a combined £5 million after anti-money-laundering and social-responsibility failures across 51 land-based casinos, with a third-party audit required. The individual UKGC settlement for Grosvenor Casinos Limited (account 614) records a £5,012,261 payment in lieu of a financial penalty and findings relating to AML and premises-based customer interaction. These are separate legal entities and land-based operations; they are not a regulatory action against Rank Interactive (Gibraltar) Limited, account 57924, or the online domain grosvenorcasinos.com.', sources: [{ label: 'UKGC announcement — three land-based Rank Group operators, 7 October 2026', url: 'https://www.gamblingcommission.gov.uk/news/article/land-based-casino-operators-to-pay-gbp5m-for-regulatory-failures' }, { label: 'UKGC settlement — Grosvenor Casinos Limited, account 614', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/347' }, { label: 'UKGC licence record — Grosvenor Casinos (GC) Limited, account 34161', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/34161' }, { label: 'UKGC licence record — Gaming Group Limited, account 33465', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/33465' }] }
    ],
    editorialStatus: 'desk-research',
    caveat: 'This profile covers the online brand website and Rank Interactive (Gibraltar) Limited. The separate £5m settlement concerns other Rank Group land-based licensees and is not attributed to the online operator. UKGC account 57924 is scoped to Great Britain; Gibraltar licence details are recorded as operator-published pending separate regulator confirmation.'
  },
  {
    slug: 'pokerstars',
    name: 'PokerStars',
    homepage: 'https://www.pokerstars.uk/',
    shortDescription: 'A UK-scoped PokerStars profile that separates the real-money contracting company, the play-money contracting company and the legal entity recorded as the UKGC licence holder.',
    scopeLabel: 'UK-SCOPED POKER & CASINO PROFILE',
    operator: 'The PokerStars UK terms in force from 24 September 2026 identify TSG Interactive Plc (Malta company C53434) as the contracting party for Real Money Games and Stars Mobile Limited (Isle of Man company 008457V) as the contracting party for Play Money Games. The same terms say TSG makes Real Money Games available under UKGC remote gambling licence 39108, which the regulator records under the separate legal entity Stars Interactive Limited.',
    licenceSummary: 'The UK Gambling Commission public register lists Stars Interactive Limited under account 39108 with active Casino Remote, Gambling Software Remote, General Betting Standard - Real Event Remote, General Betting Standard - Virtual Event Remote and Pool Betting Remote activities. The related domain record lists www.pokerstars.uk as Active. The operator’s UK terms name TSG Interactive Plc as the real-money contracting party but identify Stars Interactive Limited as the UKGC licensee; those roles must not be collapsed into one company.',
    availabilitySummary: 'This profile covers the PokerStars UK website and the Great Britain register record for Stars Interactive Limited. The UK terms also identify prohibited jurisdictions, including the United States and locations subject to applicable sanctions. This is not a statement that the UK site or licence applies in other countries.',
    productSummary: 'The UK terms refer to Poker Services, Casino Game Rules and Sports Rules. This records the product categories described in the terms; the live catalogue, product availability and account journey have not been independently tested.',
    gamesSummary: 'The terms refer to poker game rules, tournament rules and casino game rules. Game titles, providers, versions, game-specific RTP figures and the availability of individual products have not been independently checked.',
    paymentsSummary: 'The terms describe deposits, balances, verification and withdrawal conditions. We have not created an account or tested cashier methods, fees, limits, payment-provider processing or actual withdrawal times.',
    bonusSummary: 'The terms refer to general promotional terms and offer-specific key terms. No current promotion amount is recorded because offer eligibility and conditions have not been checked through an account or independently verified for a specific campaign.',
    supportSummary: 'The UK website links to Help and Support. Response times, resolution quality and the operation of live support have not been independently tested.',
    saferPlaySummary: 'The UK website links to Responsible Gaming and Set Limits information, while the terms describe account restrictions and self-exclusion eligibility. The live behaviour of limits, time-outs and exclusion tools has not been independently tested.',
    languagesSummary: 'This profile reviews the English-language UK terms only. It does not make a claim about language availability or usability across other PokerStars websites.',
    lastChecked: '10 November 2026',
    sources: [
      { label: 'PokerStars UK general customer terms — version 1.4, in force 24 September 2026', url: 'https://www.pokerstars.uk/tos/' },
      { label: 'UKGC licence summary — Stars Interactive Limited, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108' },
      { label: 'UKGC domain record — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108' },
      { label: 'UKGC trading names — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/trading-names/39108' },
      { label: 'UKGC regulatory actions — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39108' }
    ],
    regulatoryCheck: {
      authority: 'UK Gambling Commission public register',
      statusLabel: 'Active — Stars Interactive Limited / Great Britain',
      summary: 'The UKGC register lists Stars Interactive Limited (account 39108) with active Casino Remote, Gambling Software Remote, General Betting Standard - Real Event Remote, General Betting Standard - Virtual Event Remote and Pool Betting Remote activities. The related domain record lists www.pokerstars.uk as Active. This confirms the recorded Great Britain licence and domain entries for the named account only.',
      scopeNote: 'The licensee on UKGC account 39108 is Stars Interactive Limited. PokerStars UK terms in force from 24 September 2026 identify TSG Interactive Plc as the contracting party for Real Money Games and Stars Mobile Limited for Play Money Games; the terms say TSG makes Real Money Games available under the umbrella of licence 39108. These are distinct legal entities and roles. This profile does not relabel TSG or Stars Mobile as the UKGC licensee and does not infer permission outside Great Britain.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'UKGC licence summary — Stars Interactive Limited, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108' },
        { label: 'UKGC domain names — www.pokerstars.uk listed Active', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108' },
        { label: 'PokerStars UK terms — contracting parties and licence reference', url: 'https://www.pokerstars.uk/tos/' }
      ],
      enforcementSummary: 'The UKGC public register states that no regulatory actions have been recorded for Stars Interactive Limited (account 39108) at the time of this check. This statement applies only to that UKGC register entry; it is not a general certification of PokerStars, Flutter Group or their other legal entities and markets.',
      enforcementSources: [
        { label: 'UKGC regulatory actions — Stars Interactive Limited, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/39108' }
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
          { label: 'PokerStars UK terms — contracting party for Real Money Games', url: 'https://www.pokerstars.uk/tos/' }
        ]
      },
      {
        id: 'stars-mobile-limited',
        name: 'Stars Mobile Limited',
        jurisdiction: 'Isle of Man',
        role: 'Contracting party identified in the PokerStars UK terms for Play Money Games. It is not the licensee named on UKGC account 39108.',
        companyNumber: '008457V',
        sources: [
          { label: 'PokerStars UK terms — contracting party for Play Money Games', url: 'https://www.pokerstars.uk/tos/' }
        ]
      },
      {
        id: 'stars-interactive-limited',
        name: 'Stars Interactive Limited',
        jurisdiction: 'Isle of Man',
        role: 'Legal entity named by the UK Gambling Commission as the licensee on account 39108. The operator terms refer to this company as the holder of the Great Britain remote gambling licence used for Real Money Games.',
        sources: [
          { label: 'UKGC business record — Stars Interactive Limited, account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108' },
          { label: 'PokerStars UK terms — licence 39108 reference', url: 'https://www.pokerstars.uk/tos/' }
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
        checkedOn: '10 November 2026',
        summary: 'The UKGC register lists all five remote activities recorded under account 39108 as Active. The PokerStars UK terms link the Real Money Games service to this account while naming TSG Interactive Plc as the contractual party. The licence remains recorded under Stars Interactive Limited.',
        domains: [
          { domain: 'www.pokerstars.uk', statusLabel: 'Active' },
          { domain: 'pokerstarssports.uk', statusLabel: 'Inactive' },
          { domain: 'www.betstars.uk', statusLabel: 'Inactive' },
          { domain: 'www.fulltilt.uk', statusLabel: 'Inactive' },
          { domain: 'www.pokerstarscasino.uk', statusLabel: 'Inactive' },
          { domain: 'www.uk.fulltilt.com', statusLabel: 'Inactive' }
        ],
        sources: [
          { label: 'UKGC licence summary — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108' },
          { label: 'UKGC domain status — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108' }
        ]
      }
    ],
    marketNotes: [
      {
        market: 'Great Britain',
        statusLabel: 'Active UKGC licence and active pokerstars.uk domain record',
        summary: 'The regulator records five active remote licence activities for Stars Interactive Limited under account 39108 and lists www.pokerstars.uk as Active. The operator terms identify the related UK contracting parties and describe the real-money licence arrangement.',
        sources: [
          { label: 'UKGC licence summary — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108' },
          { label: 'UKGC domain record — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/39108' },
          { label: 'PokerStars UK terms — version 1.4', url: 'https://www.pokerstars.uk/tos/' }
        ]
      },
      {
        market: 'United States and locations subject to applicable sanctions',
        statusLabel: 'Listed as prohibited in operator terms',
        summary: 'The PokerStars UK terms identify the United States and locations subject to applicable trade or economic sanctions as Prohibited Jurisdictions. This is an operator-published terms statement and does not replace local legal advice or establish the status of other countries.',
        sources: [
          { label: 'PokerStars UK terms — geographical restrictions, section 10', url: 'https://www.pokerstars.uk/tos/' }
        ]
      },
      {
        market: 'Other territories and regional websites',
        statusLabel: 'Not assessed in this UK profile',
        summary: 'The account 39108 check is specific to Great Britain and the pokerstars.uk domain record. No conclusion is drawn about pokerstars.com or other regional PokerStars websites, which may use different contracting entities, regulators, licences and terms.',
        sources: [
          { label: 'UKGC licence record — account 39108', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/39108' },
          { label: 'PokerStars UK terms — website scope', url: 'https://www.pokerstars.uk/tos/' }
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
