export type GermanyProductCategory =
  | 'sports-betting'
  | 'virtual-slots'
  | 'online-poker'
  | 'online-casino-games';

export interface GermanyDomainPermission {
  domain: string;
  categories: GermanyProductCategory[];
}

export interface GermanyMarketEntry {
  slug: string;
  operator: string | null;
  reviewedDomainNote: 'related-domains-only' | 'no-matching-domain';
  exactReviewedDomainListed: boolean;
  domains: GermanyDomainPermission[];
  note: {
    en: string;
    de: string;
  };
}

/**
 * A dated comparison of the six casino websites currently profiled by Slot Reviews
 * against the official GGL Whitelist. This is not a complete list of German licensees.
 *
 * Source snapshot: GGL Whitelist, last updated 2 November 2026.
 * Slot Reviews checked the published snapshot on 11 November 2026.
 * No permission is inferred from a brand name, foreign licence or related domain.
 */
export const germanyMarketSource = {
  authority: 'Gemeinsame Glücksspielbehörde der Länder (GGL)',
  sourceLabel: 'Official GGL Whitelist',
  sourceUrl: 'https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist',
  sourceSnapshotDate: '2026-11-02',
  checkedOn: '2026-11-11',
  nextReview: '2026-12-11'
} as const;

export const germanyMarketEntries: GermanyMarketEntry[] = [
  {
    slug: '888casino',
    operator: '888 Germany Limited',
    reviewedDomainNote: 'related-domains-only',
    exactReviewedDomainListed: false,
    domains: [
      { domain: '888.de', categories: ['online-poker', 'virtual-slots'] },
      { domain: '888poker.de', categories: ['online-poker'] },
      { domain: '888sport.de', categories: ['sports-betting'] },
      { domain: '888slots.de', categories: ['virtual-slots'] }
    ],
    note: {
      en: 'The GGL lists 888 Germany Limited for the specific German domains and product categories shown here. It also lists mrgreen.de for virtual slots under the same legal entity; that is a separate brand and is not presented here as an 888casino domain. The reviewed profile is 888casino.com; that international domain is not included in these German entries. The permissions of 888.de or 888slots.de must not be transferred to 888casino.com or to other 888 group companies.',
      de: 'Die GGL führt 888 Germany Limited für die hier genannten deutschen Domains und Spielarten. Unter derselben juristischen Person ist außerdem mrgreen.de für virtuelle Automatenspiele aufgeführt; dies ist eine separate Marke und wird hier nicht als 888casino-Domain dargestellt. Das recherchierte Profil betrifft 888casino.com; diese internationale Domain ist in den deutschen Einträgen nicht enthalten. Die Erlaubnisse für 888.de oder 888slots.de dürfen weder auf 888casino.com noch auf andere Gesellschaften der 888-Gruppe übertragen werden.'
    }
  },
  {
    slug: 'betway',
    operator: 'Betway Limited',
    reviewedDomainNote: 'related-domains-only',
    exactReviewedDomainListed: false,
    domains: [
      { domain: 'betway.de', categories: ['sports-betting', 'virtual-slots'] }
    ],
    note: {
      en: 'No entry for betway.com was found in the snapshot. The GGL instead lists betway.de for sports betting and virtual slots under Betway Limited. The .de listing does not establish permission for the .com domain or for online-casino games.',
      de: 'Für betway.com wurde in diesem Datenstand kein Eintrag gefunden. Die GGL führt stattdessen betway.de unter Betway Limited für Sportwetten und virtuelle Automatenspiele. Der Eintrag für die .de-Domain belegt weder eine Erlaubnis für betway.com noch für Online-Casinospiele.'
    }
  },
  {
    slug: 'leovegas',
    operator: 'LVSports Limited',
    reviewedDomainNote: 'related-domains-only',
    exactReviewedDomainListed: false,
    domains: [
      { domain: 'leovegas.de', categories: ['sports-betting', 'virtual-slots'] }
    ],
    note: {
      en: 'No entry for leovegas.co.uk was found in the snapshot. The GGL instead lists leovegas.de under LVSports Limited for sports betting and virtual slots. These are different domains and market scopes; the German entry must not be applied to the UK website.',
      de: 'Für leovegas.co.uk wurde in diesem Datenstand kein Eintrag gefunden. Die GGL führt stattdessen leovegas.de unter LVSports Limited für Sportwetten und virtuelle Automatenspiele. Es handelt sich um unterschiedliche Domains und Marktbereiche; der deutsche Eintrag gilt nicht automatisch für die britische Website.'
    }
  },
  {
    slug: 'stake',
    operator: null,
    reviewedDomainNote: 'no-matching-domain',
    exactReviewedDomainListed: false,
    domains: [],
    note: {
      en: 'No matching entry for stake.com was found in the GGL Whitelist snapshot dated 2 November 2026. This is a bounded register-search result, not a court finding or a general legal conclusion about every service that may use the Stake name.',
      de: 'In der GGL-Whitelist mit Stand 2. November 2026 wurde kein passender Eintrag für stake.com gefunden. Das ist das Ergebnis einer auf diese Domain begrenzten Registersuche, keine gerichtliche Feststellung und keine pauschale rechtliche Aussage zu jedem Angebot unter dem Namen Stake.'
    }
  },
  {
    slug: 'unibet',
    operator: null,
    reviewedDomainNote: 'no-matching-domain',
    exactReviewedDomainListed: false,
    domains: [],
    note: {
      en: 'No matching entry for the reviewed UK domain unibet.co.uk was found in the GGL Whitelist snapshot dated 2 November 2026. The search did not establish a German Unibet domain or permission for this UK website.',
      de: 'In der GGL-Whitelist mit Stand 2. November 2026 wurde kein passender Eintrag für die recherchierte britische Domain unibet.co.uk gefunden. Die Suche hat weder eine deutsche Unibet-Domain noch eine Erlaubnis für diese britische Website belegt.'
    }
  },
  {
    slug: 'grosvenor',
    operator: null,
    reviewedDomainNote: 'no-matching-domain',
    exactReviewedDomainListed: false,
    domains: [],
    note: {
      en: 'No matching entry for the reviewed domain grosvenorcasinos.com was found in the GGL Whitelist snapshot dated 2 November 2026. This does not turn the UK and Gibraltar records in the profile into German permissions.',
      de: 'In der GGL-Whitelist mit Stand 2. November 2026 wurde kein passender Eintrag für die recherchierte Domain grosvenorcasinos.com gefunden. Die im Profil dokumentierten britischen und Gibraltar-bezogenen Einträge werden dadurch nicht zu deutschen Erlaubnissen.'
    }
  }
];
