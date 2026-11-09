export interface CasinoSource {
  label: string;
  url: string;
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
  editorialStatus: 'desk-research';
  caveat: string;
}

export const casinos: CasinoProfile[] = [
  {
    slug: '888casino',
    name: '888casino',
    homepage: 'https://www.888casino.com/',
    shortDescription: 'An established casino brand with separate operating entities and regulatory arrangements for different customer regions.',
    operator: 'The operating entity depends on the customer’s location. The official licensing page names 888 UK Limited, Virtual Digital Services Limited, Virtual Global Digital Services Limited and 888 Eire Limited for different services and territories.',
    licenceSummary: 'The operator group publishes Gibraltar remote gaming licences 112 and 113 for Virtual Global Digital Services Limited, UK Gambling Commission account 39028 for 888 UK Limited, and Malta Gaming Authority licence MGA/CRP/121/2006-09 for Virtual Digital Services Limited. These are not one universal licence for every visitor.',
    availabilitySummary: 'The brand uses different operating entities and local arrangements. The operator states that some jurisdictions are not serviced; the applicable website and entity must be checked for the visitor’s location.',
    productSummary: 'The wider 888 brand group presents casino and poker products. The products, contracting company and site experience differ by territory.',
    gamesSummary: 'The public site presents an online casino lobby. The actual game titles, providers, live-casino selection and game availability have not been checked across regional versions.',
    paymentsSummary: '888 publishes a withdrawal guide and states that timing depends on the selected payment method. Its guide says additional authorisation or documents may sometimes be requested. The current cashier options and limits must be checked on the relevant regional site.',
    bonusSummary: 'The help centre advertises a welcome promotion on the version indexed during research, but the offer amount, eligibility and terms are not universal. We do not treat that page as a global offer.',
    supportSummary: 'The brand About page claims 24/7 customer support and live chat. This is an operator statement; response times and service quality have not been independently tested.',
    saferPlaySummary: 'The brand publishes responsible-gambling and player-support information. The availability and operation of specific account limits and exclusion tools have not been tested.',
    languagesSummary: 'The brand states that its service is available in 18 languages. This is an operator-published claim, not an independent usability test.',
    lastChecked: '9 November 2026',
    sources: [
      { label: 'Official licensing and operator details', url: 'https://www.888casino.com/security-and-privacy/licensing/' },
      { label: 'Official brand information and language claim', url: 'https://www.888casino.com/about/' },
      { label: 'Official help: country availability', url: 'https://help.888.com/hc/en-gb/articles/20773940467741-Can-I-play-on-your-site-from-my-country-of-residence' },
      { label: 'Official withdrawal guide', url: 'https://www.888casino.com/banking/withdrawal/how-to-withdraw/' },
      { label: 'Official help centre', url: 'https://www.888casino.com/help/' }
    ],
    editorialStatus: 'desk-research',
    caveat: 'The legal entity, licence and available products depend on the visitor’s location. We have not completed account, cashier, withdrawal or customer-support testing.'
  },
  {
    slug: 'stake',
    name: 'Stake',
    homepage: 'https://stake.com/',
    shortDescription: 'An international casino and sportsbook brand whose own terms contain a substantial list of prohibited jurisdictions.',
    operator: 'Medium Rare N.V., according to the current Stake.com terms of service. The operator’s public site also identifies the company registration number and Curaçao address.',
    licenceSummary: 'Stake’s terms identify a Curaçao Gaming Authority licence, number OGL/2024/1451/0918. This statement is based on the operator’s own published terms and should be checked against the regulator’s current records.',
    availabilitySummary: 'The operator terms prohibit play from numerous jurisdictions, including the Netherlands, the United Kingdom, Germany, France, Spain, Australia and the United States, among others. The complete current list must be checked before relying on this summary.',
    productSummary: 'The website combines a casino product with a sportsbook. The actual offer, payment methods and access conditions require a separate location-aware review.',
    gamesSummary: 'The public navigation lists slots, live casino, roulette, blackjack and poker, as well as game publishers and promotional sections. The live catalogue and provider mix were not tested.',
    paymentsSummary: 'Stake’s own payment guide discusses cryptocurrency deposits and payment partners that may support cards, Apple Pay, Google Pay and bank-transfer rails. Available methods depend on location and payment partner; we have not tested a deposit or withdrawal.',
    bonusSummary: 'The site lists promotions and competitions, but no offer value is recorded here because eligibility, terms and access restrictions are location- and account-dependent.',
    supportSummary: 'The public site links to a Help Centre, live support, fairness information and gambling support resources. Availability and response quality have not been tested.',
    saferPlaySummary: 'The site links to responsible-gambling information and self-exclusion. The account controls and exclusion process have not been independently tested.',
    languagesSummary: 'Language availability and account functionality have not been independently tested for this profile.',
    lastChecked: '9 November 2026',
    sources: [
      { label: 'Official terms of service — operator, licence and prohibited jurisdictions', url: 'https://stake.ac/policies/terms' },
      { label: 'Official licensing information', url: 'https://stake.com/pl/licenses' },
      { label: 'Official casino and support navigation', url: 'https://stake.com/' },
      { label: 'Official deposit and withdrawal information', url: 'https://stake.com/blog/deposit-withdrawal-methods-online-betting' }
    ],
    editorialStatus: 'desk-research',
    caveat: 'Stake’s own terms expressly exclude many jurisdictions. This profile is not a suggestion to access the service from a restricted location or to bypass location controls.'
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
    editorialStatus: 'desk-research',
    caveat: 'Betway uses market-specific versions. We have not verified every local operator, licence, bonus, payment method or product variant.'
  }
];

export function getCasino(slug: string) {
  return casinos.find((casino) => casino.slug === slug);
}
