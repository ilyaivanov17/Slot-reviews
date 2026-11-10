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

export interface CasinoProfile {
  slug: string;
  name: string;
  homepage: string;
  shortDescription: string;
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
      summary: 'The Curaçao Gaming Authority certificate identifies stake.com as operated by Medium Rare N.V. (company number 145353) under licence OGL/2024/1451/0918. The certificate states that the licence was granted on 9 June 2025 and displays its current status as Active.',
      scopeNote: 'The certificate is specific to stake.com and Medium Rare N.V. It does not make the service legal or available in every country. Stake’s terms list the Netherlands and several other territories as Prohibited Jurisdictions and prohibit circumvention of location controls.',
      checkedOn: '10 November 2026',
      sources: [
        { label: 'Curaçao Gaming Authority — certificate of operation for stake.com', url: 'https://cert.cga.cw/certificate?id=ZXlKcGRpSTZJbkJtT0dKb04zWTRhbmc1VERsd1RXTTRRMjVHZDNjOVBTSXNJblpoYkhWbElqb2lSVEJwU2t0emJYSm9LMUkzYm04NVVqSkZRMnRxZHowOUlpd2liV0ZqSWpvaVpEWm1NV0kwT1dNeE9YWmpaVFkyTnpFd01HVmpPV1V4WmpWaU5qRm1NVEprWXpjd05tTTJaamczWkdNM1pHSXdaVEl6T1RFeVlUSXlOell6TnpJNVpTSXNJblJoWnlJNklpSjk%3D' },
        { label: 'Stake terms — prohibited jurisdictions and location controls', url: 'https://stake.ac/policies/terms' }
      ]
    },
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
    editorialStatus: 'desk-research',
    caveat: 'Betway uses market-specific versions. We have not verified every local operator, licence, bonus, payment method or product variant.'
  }
];

export function getCasino(slug: string) {
  return casinos.find((casino) => casino.slug === slug);
}
