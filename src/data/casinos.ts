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
    productSummary: 'Casino, poker and other products are presented across the brand group. Product availability and the contracting company differ by territory.',
    languagesSummary: 'The brand states that its service is available in 18 languages. This is an operator-published claim, not an independent usability test.',
    lastChecked: '9 November 2026',
    sources: [
      { label: 'Official licensing and operator details', url: 'https://www.888casino.com/security-and-privacy/licensing/' },
      { label: 'Official brand information and language claim', url: 'https://www.888casino.com/about/' },
      { label: 'Official help: country availability', url: 'https://help.888.com/hc/en-gb/articles/20773940467741-Can-I-play-on-your-site-from-my-country-of-residence' }
    ],
    editorialStatus: 'desk-research',
    caveat: 'The legal entity, licence and available products depend on the visitor’s location. We have not completed account, cashier, withdrawal or customer-support testing.'
  },
  {
    slug: 'stake',
    name: 'Stake',
    homepage: 'https://stake.com/',
    shortDescription: 'An international casino and sportsbook brand whose own terms contain a substantial list of prohibited jurisdictions.',
    operator: 'Medium Rare N.V., according to the current Stake.com terms of service.',
    licenceSummary: 'Stake’s terms identify a Curaçao Gaming Authority licence, number OGL/2024/1451/0918. This statement is based on the operator’s own published terms and should be checked against the regulator’s current records.',
    availabilitySummary: 'The operator terms prohibit play from numerous jurisdictions, including the Netherlands, the United Kingdom, Germany, France, Spain, Australia and the United States, among others. The complete current list must be checked before relying on this summary.',
    productSummary: 'The website presents casino games and sportsbook products. The actual offer, payment methods and access conditions require a separate location-aware review.',
    languagesSummary: 'Language availability and account functionality have not been independently tested for this profile.',
    lastChecked: '9 November 2026',
    sources: [
      { label: 'Official terms of service — operator, licence and prohibited jurisdictions', url: 'https://stake.ac/policies/terms' },
      { label: 'Official licensing information', url: 'https://stake.com/pl/licenses' }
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
    productSummary: 'The brand presents sports betting and gaming, including online casino, slots and live casino on relevant market versions. Product scope varies by market.',
    languagesSummary: 'Language and product versions vary across the brand’s market-specific websites; not independently tested for this profile.',
    lastChecked: '9 November 2026',
    sources: [
      { label: 'Official terms and company information', url: 'https://betway.com/terms-and-conditions/en?promoid=1092365' },
      { label: 'Official Betway website and country versions', url: 'https://betway.com/' }
    ],
    editorialStatus: 'desk-research',
    caveat: 'Betway uses market-specific versions. We have not verified every local operator, licence, bonus, payment method or product variant.'
  }
];

export function getCasino(slug: string) {
  return casinos.find((casino) => casino.slug === slug);
}
