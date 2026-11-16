import type { MarketSnapshot } from './market-schema';
import { casinos } from './casinos';

export type GermanyProductCategory =
  | 'sports-betting'
  | 'virtual-slots'
  | 'online-poker'
  | 'online-casino-games';

export interface GermanyDomainPermission {
  domain: string;
  categories: GermanyProductCategory[];
  operator?: string;
}

export interface GermanyMarketEntry {
  slug: string;
  operator: string | null;
  operators?: string[];
  reviewedDomainNote: 'related-domains-only' | 'no-matching-domain';
  exactReviewedDomainListed: boolean;
  domains: GermanyDomainPermission[];
  note: {
    en: string;
    de: string;
  };
}

/**
 * A dated comparison of the seven casino websites currently profiled by Slot Reviews
 * against the official GGL Whitelist. This is not a complete list of German licensees.
 *
 * Source snapshot: GGL Whitelist, last updated 15 November 2026.
 * Slot Reviews checked the published snapshot on 16 November 2026.
 * No permission is inferred from a brand name, foreign licence or related domain.
 */
export const germanyMarketSource = {
  authority: 'Gemeinsame Glücksspielbehörde der Länder (GGL)',
  sourceLabel: 'Official GGL Whitelist',
  sourceUrl: 'https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist',
  sourceSnapshotDate: '2026-11-15',
  checkedOn: '2026-11-16',
  nextReview: '2026-12-15'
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
      { domain: '888slots.de', categories: ['virtual-slots'] },
      { domain: 'mrgreen.de', categories: ['virtual-slots'] }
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
      en: 'No matching entry for stake.com was found in the GGL Whitelist snapshot dated 15 November 2026. This is a bounded register-search result, not a court finding or a general legal conclusion about every service that may use the Stake name.',
      de: 'In der GGL-Whitelist mit Stand 15. November 2026 wurde kein passender Eintrag für stake.com gefunden. Das ist das Ergebnis einer auf diese Domain begrenzten Registersuche, keine gerichtliche Feststellung und keine pauschale rechtliche Aussage zu jedem Angebot unter dem Namen Stake.'
    }
  },
  {
    slug: 'unibet',
    operator: null,
    reviewedDomainNote: 'no-matching-domain',
    exactReviewedDomainListed: false,
    domains: [],
    note: {
      en: 'No matching entry for the reviewed UK domain unibet.co.uk was found in the GGL Whitelist snapshot dated 15 November 2026. The search did not establish a German Unibet domain or permission for this UK website.',
      de: 'In der GGL-Whitelist mit Stand 15. November 2026 wurde kein passender Eintrag für die recherchierte britische Domain unibet.co.uk gefunden. Die Suche hat weder eine deutsche Unibet-Domain noch eine Erlaubnis für diese britische Website belegt.'
    }
  },
  {
    slug: 'grosvenor',
    operator: null,
    reviewedDomainNote: 'no-matching-domain',
    exactReviewedDomainListed: false,
    domains: [],
    note: {
      en: 'No matching entry for the reviewed domain grosvenorcasinos.com was found in the GGL Whitelist snapshot dated 15 November 2026. This does not turn the UK and Gibraltar records in the profile into German permissions.',
      de: 'In der GGL-Whitelist mit Stand 15. November 2026 wurde kein passender Eintrag für die recherchierte Domain grosvenorcasinos.com gefunden. Die im Profil dokumentierten britischen und Gibraltar-bezogenen Einträge werden dadurch nicht zu deutschen Erlaubnissen.'
    }
  },
  {
    slug: 'pokerstars',
    operator: null,
    operators: ['Reel Germany Limited', 'Cyan Blue International Limited'],
    reviewedDomainNote: 'related-domains-only',
    exactReviewedDomainListed: false,
    domains: [
      { domain: 'pokerstars.de', categories: ['online-poker'], operator: 'Reel Germany Limited' },
      { domain: 'pokerstars.de/vegas', categories: ['virtual-slots'], operator: 'Reel Germany Limited' },
      { domain: 'pokerstars.de/sports', categories: ['sports-betting'], operator: 'Cyan Blue International Limited' }
    ],
    note: {
      en: 'The GGL Whitelist snapshot dated 15 November 2026 records three distinct PokerStars-related domain/category rows: Reel Germany Limited for online poker at pokerstars.de and virtual slots at pokerstars.de/vegas (both first permitted 22 March 2023), and Cyan Blue International Limited for sports betting at pokerstars.de/sports (first permitted 17 June 2024). These are separate legal entities; each operator is shown against its own domain record. The Slot Reviews PokerStars profile reviewed here is the Great Britain host www.pokerstars.uk, which is not one of these German domain records. No permission is transferred between these companies, markets or domains.',
      de: 'Die GGL-Whitelist mit Stand 15. November 2026 führt drei getrennte PokerStars-bezogene Domain- und Spielarteneinträge: Reel Germany Limited für Online-Poker auf pokerstars.de und virtuelle Automatenspiele auf pokerstars.de/vegas (beide erstmals erlaubt am 22. März 2023) sowie Cyan Blue International Limited für Sportwetten auf pokerstars.de/sports (erstmals erlaubt am 17. Juni 2024). Dies sind unterschiedliche juristische Personen; jede Gesellschaft wird dem eigenen Domaineintrag zugeordnet. Das hier recherchierte Slot-Reviews-Profil betrifft den britischen Host www.pokerstars.uk, der nicht zu diesen deutschen Domaineinträgen gehört. Erlaubnisse werden nicht zwischen diesen Gesellschaften, Märkten oder Domains übertragen.'
    }
  },
];


/**
 * Normalised Germany snapshot using the shared market explorer schema.
 * The older named exports above remain temporarily for the former component,
 * but all new market explorer pages consume this shared snapshot.
 */
const germanCategoryLabels = {
  'sports-betting': { en: 'Sports betting', de: 'Sportwetten' },
  'virtual-slots': { en: 'Virtual slots', de: 'Virtuelle Automatenspiele' },
  'online-poker': { en: 'Online poker', de: 'Online-Poker' },
  'online-casino-games': { en: 'Online-casino games', de: 'Online-Casinospiele' }
} as const;

export const germanyMarketSnapshot: MarketSnapshot = {
  key: 'germany',
  territory: { en: 'Germany', de: 'Deutschland' },
  title: {
    en: 'Germany Gambling Market Check | Slot Reviews',
    de: 'Deutschland: Glücksspiel-Marktcheck | Slot Reviews'
  },
  description: {
    en: 'A dated, source-linked check of seven casino website profiles against the official German GGL Whitelist. Domains and product permissions are kept separate.',
    de: 'Datierter Abgleich von sieben Casino-Website-Profilen mit der amtlichen GGL-Whitelist. Domains und Erlaubniskategorien werden getrennt ausgewiesen.'
  },
  eyebrow: { en: 'MARKET EXPLORER / GERMANY', de: 'MARKT-EXPLORER / DEUTSCHLAND' },
  headingFirst: { en: 'One market.', de: 'Ein Markt.' },
  headingSecond: { en: 'Exact domains.', de: 'Exakte Domains.' },
  lede: {
    en: 'A source-led check of the German domains and product categories recorded by the official GGL Whitelist for the casino websites in our directory. A brand name or foreign licence is never treated as German authorisation.',
    de: 'Ein quellenbasierter Abgleich der deutschen Domains und Spielarten, die für die Casino-Websites in unserem Verzeichnis in der amtlichen GGL-Whitelist stehen. Ein Markenname oder eine ausländische Lizenz gilt niemals automatisch als deutsche Erlaubnis.'
  },
  authority: germanyMarketSource.authority,
  authorityShort: 'GGL',
  registerName: 'Official GGL Whitelist',
  sourceUrl: germanyMarketSource.sourceUrl,
  sourceLastUpdated: germanyMarketSource.sourceSnapshotDate,
  checkedOn: germanyMarketSource.checkedOn,
  nextReview: germanyMarketSource.nextReview,
  categories: Object.entries(germanCategoryLabels).map(([id, label]) => ({ id, label })),
  scopeNote: {
    en: 'This comparison covers only the seven casino website profiles currently in the Slot Reviews directory. A Whitelist entry is tied to the exact domain, named operator and product category shown by the GGL. It does not automatically apply to a related international domain, another company in the same group or another product category.',
    de: 'Dieser Abgleich umfasst nur die sieben Casino-Website-Profile des aktuellen Slot-Reviews-Verzeichnisses. Ein Whitelist-Eintrag ist an die von der GGL genannte konkrete Domain, den Veranstalter und die Spielart gebunden. Er gilt nicht automatisch für eine verwandte internationale Domain, eine andere Gesellschaft derselben Gruppe oder eine andere Spielart.'
  },
  sourceLimitations: {
    en: '“No matching entry found” means we did not find the exact reviewed domain in this dated Whitelist snapshot. It is not a court decision or a definitive legal finding about every service using the same brand. A related .de domain does not extend permission to a .com or .co.uk domain.',
    de: '„Kein passender Eintrag gefunden“ bedeutet, dass wir die exakt recherchierte Domain in diesem datierten Whitelist-Datenstand nicht gefunden haben. Das ist weder eine gerichtliche Entscheidung noch eine abschließende rechtliche Feststellung zu jedem Angebot derselben Marke. Eine verwandte .de-Domain überträgt ihre Erlaubnis nicht auf eine .com- oder .co.uk-Domain.'
  },
  refreshNote: {
    en: 'The GGL page displays its own last-updated date. Slot Reviews sets an internal monthly editorial recheck target; this is a planned review, not a live feed or automatic synchronisation.',
    de: 'Die GGL-Seite weist ein eigenes Aktualisierungsdatum aus. Slot Reviews plant eine interne monatliche redaktionelle Nachprüfung; dies ist eine geplante Prüfung, kein Live-Feed und keine automatische Synchronisierung.'
  },
  entries: germanyMarketEntries.map((entry) => {
    const casino = casinos.find((item) => item.slug === entry.slug);
    if (!casino) throw new Error('Missing casino profile: ' + entry.slug);
    return {
      slug: entry.slug,
      name: casino.name,
      reviewedDomain: new URL(casino.homepage).hostname,
      exactDomainStatus: entry.exactReviewedDomainListed ? 'listed' as const : entry.domains.length > 0 ? 'related-domain-only' as const : 'not-listed' as const,
      operator: entry.operator,
      operators: entry.operators,
      accountNumber: null,
      licenceStatusLabel: null,
      domains: entry.domains.map((domain) => ({
        domain: domain.domain,
        statusLabel: { en: 'Listed in GGL Whitelist', de: 'In der GGL-Whitelist gelistet' },
        categories: domain.categories,
        operator: domain.operator,
        sourceUrl: germanyMarketSource.sourceUrl
      })),
      activities: [],
      note: entry.note,
      sources: [{ label: 'Official GGL Whitelist', url: germanyMarketSource.sourceUrl }]
    };
  })
};
