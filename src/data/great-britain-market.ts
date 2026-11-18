import type { MarketSnapshot } from './market-schema';
import { casinos } from './casinos';

const licenceCategories = {
  'remote-casino': { en: 'Remote casino', de: 'Remote-Casino' },
  'remote-bingo': { en: 'Remote bingo', de: 'Remote-Bingo' },
  'real-event-betting': { en: 'Real-event betting', de: 'Sportwetten auf reale Ereignisse' },
  'virtual-event-betting': { en: 'Virtual-event betting', de: 'Sportwetten auf virtuelle Ereignisse' },
  'pool-betting': { en: 'Pool betting', de: 'Poolwetten' },
  'remote-gambling-software': { en: 'Remote gambling software', de: 'Glücksspielsoftware (Fernvertrieb)' }
} as const;

const businessRegister = 'https://www.gamblingcommission.gov.uk/public-register/businesses';
const domainUrl = (account: string) => `https://www.gamblingcommission.gov.uk/public-register/business/detail/domain-names/${account}`;
const businessUrl = (account: string) => `https://www.gamblingcommission.gov.uk/public-register/business/detail/${account}`;
const actionsUrl = (account: string) => `https://www.gamblingcommission.gov.uk/public-register/business/detail/actions/${account}`;

const accounts = {
  eight88: '39028',
  betway: '39372',
  leovegas: '39198',
  unibet: '45322',
  grosvenor: '57924',
  pokerstars: '39108'
};

const activities = {
  bingo: { label: { en: 'Bingo Remote', de: 'Bingo (Fernvertrieb)' }, statusLabel: { en: 'Active', de: 'Aktiv' }, categories: ['remote-bingo'] },
  casino: { label: { en: 'Casino Remote', de: 'Casino (Fernvertrieb)' }, statusLabel: { en: 'Active', de: 'Aktiv' }, categories: ['remote-casino'] },
  real: { label: { en: 'General Betting Standard — Real Event Remote', de: 'Allgemeine Wettlizenz — reale Ereignisse (Fernvertrieb)' }, statusLabel: { en: 'Active', de: 'Aktiv' }, categories: ['real-event-betting'] },
  virtual: { label: { en: 'General Betting Standard — Virtual Event Remote', de: 'Allgemeine Wettlizenz — virtuelle Ereignisse (Fernvertrieb)' }, statusLabel: { en: 'Active', de: 'Aktiv' }, categories: ['virtual-event-betting'] },
  pool: { label: { en: 'Pool Betting Remote', de: 'Poolwetten (Fernvertrieb)' }, statusLabel: { en: 'Active', de: 'Aktiv' }, categories: ['pool-betting'] },
  software: { label: { en: 'Gambling Software Remote', de: 'Glücksspielsoftware (Fernvertrieb)' }, statusLabel: { en: 'Active', de: 'Aktiv' }, categories: ['remote-gambling-software'] }
};

const profileBySlug = new Map(casinos.map((casino) => [casino.slug, casino]));

function profileDomain(slug: string): string {
  const profile = profileBySlug.get(slug);
  if (!profile) throw new Error('Missing casino profile: ' + slug);
  return new URL(profile.homepage).hostname;
}

export const greatBritainMarketSnapshot: MarketSnapshot = {
  key: 'great-britain',
  territory: { en: 'Great Britain', de: 'Großbritannien' },
  title: {
    en: 'Great Britain Gambling Market Check | Slot Reviews',
    de: 'Glücksspiel-Marktcheck Großbritannien | Slot Reviews'
  },
  description: {
    en: 'A dated check of seven casino website profiles against the UK Gambling Commission business, licence and domain registers. The scope is Great Britain: England, Scotland and Wales.',
    de: 'Datierter Abgleich von sieben Casino-Website-Profilen mit den Unternehmens-, Lizenz- und Domainregistern der UK Gambling Commission. Der Geltungsbereich ist Großbritannien: England, Schottland und Wales.'
  },
  eyebrow: { en: 'MARKET EXPLORER / GREAT BRITAIN', de: 'MARKT-EXPLORER / GROSSBRITANNIEN' },
  headingFirst: { en: 'The licence matters.', de: 'Die Lizenz zählt.' },
  headingSecond: { en: 'The domain too.', de: 'Die Domain auch.' },
  lede: {
    en: 'A source-led comparison of the exact website hosts, named licensees and remote activities recorded by the UK Gambling Commission. The register covers Great Britain, not the whole United Kingdom, and an active operator licence is not a product-quality rating.',
    de: 'Ein quellenbasierter Vergleich der konkreten Website-Hosts, genannten Lizenzinhaber und Fernvertriebsaktivitäten im Register der UK Gambling Commission. Das Register betrifft Großbritannien, nicht das gesamte Vereinigte Königreich. Eine aktive Betreiberlizenz ist keine Qualitätsbewertung.'
  },
  authority: 'Gambling Commission',
  authorityShort: 'UKGC',
  registerName: 'Public Register of gambling businesses',
  sourceUrl: businessRegister,
  sourceLastUpdated: '2026-11-17',
  checkedOn: '2026-11-16',
  nextReview: '2026-12-15',
  categories: Object.entries(licenceCategories).map(([id, label]) => ({ id, label })),
  scopeNote: {
    en: 'The Gambling Commission states that its Gambling Act 2005 jurisdiction covers England, Scotland and Wales. Gambling regulation in Northern Ireland is devolved and is outside the Commission’s ordinary gambling remit (the National Lottery is a separate exception). This page must therefore be read as a Great Britain check, not a United Kingdom-wide licence search.',
    de: 'Die Gambling Commission erklärt, dass ihr Zuständigkeitsbereich nach dem Gambling Act 2005 England, Schottland und Wales umfasst. Die Glücksspielregulierung in Nordirland ist dezentral geregelt und fällt nicht in die gewöhnliche Glücksspielzuständigkeit der Kommission (die National Lottery ist eine gesonderte Ausnahme). Diese Seite ist daher ein Marktcheck für Großbritannien und keine Lizenzsuche für das gesamte Vereinigte Königreich.'
  },
  sourceLimitations: {
    en: 'The UKGC explains that domain and trading-name information is supplied by the gambling business and is not guaranteed by the Commission. Its Remote Casino activity covers casino games including poker, roulette, blackjack and online slots; that defines the licence activity, not a hands-on test or a promise that every listed game appears on every domain. “Active” is the status recorded in the register at the checked date; it does not independently establish that every product is currently displayed, available to every person or suitable for a particular user. Licence activities are recorded against the named legal entity, not automatically against every domain or every group company. A search with no exact domain match is not a court finding.',
    de: 'Die UKGC weist darauf hin, dass Domain- und Handelsnamenangaben vom Glücksspielunternehmen bereitgestellt werden und von der Kommission nicht garantiert werden. Die Aktivität Remote Casino umfasst Casinospiele wie Poker, Roulette, Blackjack und Online-Slots; dies definiert die Lizenzaktivität, ist aber kein Praxistest und keine Zusage, dass jedes genannte Spiel auf jeder Domain verfügbar ist. „Active“ ist der zum Prüfdatum im Register geführte Status; daraus folgt nicht unabhängig, dass jedes Produkt aktuell angezeigt wird, jeder Person zur Verfügung steht oder für eine bestimmte Person geeignet ist. Lizenzaktivitäten werden der genannten juristischen Person zugeordnet und nicht automatisch jeder Domain oder jedem Konzernunternehmen. Eine Suche ohne exakten Domain-Treffer ist keine gerichtliche Feststellung.'
  },
  refreshNote: {
    en: 'The UKGC business-register index showed a last-updated date of 17 November 2026. The overall seven-profile snapshot remains checked on 16 November because the no-match search for stake.com could not be refreshed in this pass; the PokerStars domain was separately rechecked on 17 November. The static data below is not a live connection or automatic synchronisation with the UKGC.',
    de: 'Der Index des UKGC-Unternehmensregisters wies als Aktualisierungsdatum den 17. November 2026 aus. Der vollständige Snapshot für sieben Profile bleibt auf den 16. November datiert, da die Suche ohne Treffer für stake.com in diesem Durchgang nicht erneut bestätigt werden konnte; die PokerStars-Domain wurde am 17. November separat geprüft. Die statischen Daten sind keine Live-Verbindung und keine automatische Synchronisierung mit der UKGC.'
  },
  entries: [
    {
      slug: '888casino',
      name: '888casino',
      reviewedDomain: profileDomain('888casino'),
      exactDomainStatus: 'related-domain-only',
      operator: '888 UK Limited',
      accountNumber: accounts.eight88,
      licenceStatusLabel: { en: 'Active', de: 'Aktiv' },
      domains: [
        {
          domain: '888casino.com',
          statusLabel: { en: 'Active', de: 'Aktiv' },
          categories: [],
          note: {
            en: 'The register lists the apex domain 888casino.com. The reviewed profile homepage uses the www. host; the register view does not show that host as a separate row.',
            de: 'Das Register führt die Stammdomain 888casino.com. Die Startseite des recherchierten Profils verwendet den www.-Host; das Register weist diesen Host nicht als eigene Zeile aus.'
          },
          sourceUrl: domainUrl(accounts.eight88)
        }
      ],
      activities: [activities.bingo, activities.casino, activities.real, activities.virtual],
      note: {
        en: 'The UKGC register records an active Casino Remote activity for 888 UK Limited (account 39028) and lists 888casino.com as an active domain. The licence activities belong to 888 UK Limited; this entry does not validate other 888 group companies or their websites.',
        de: 'Das UKGC-Register führt für 888 UK Limited (Konto 39028) eine aktive Casino-Remote-Aktivität und 888casino.com als aktive Domain. Die Lizenzaktivitäten gehören zu 888 UK Limited; dieser Eintrag bestätigt keine anderen Gesellschaften der 888-Gruppe oder deren Websites.'
      },
      sources: [
        { label: 'UKGC licence summary — account 39028', url: businessUrl(accounts.eight88) },
        { label: 'UKGC domain names — account 39028', url: domainUrl(accounts.eight88) },
        { label: 'UKGC regulatory actions — account 39028', url: actionsUrl(accounts.eight88) }
      ]
    },
    {
      slug: 'betway',
      name: 'Betway',
      reviewedDomain: profileDomain('betway'),
      exactDomainStatus: 'listed',
      operator: 'Betway Limited',
      accountNumber: accounts.betway,
      licenceStatusLabel: { en: 'Active', de: 'Aktiv' },
      domains: [
        { domain: 'betway.com', statusLabel: { en: 'Active', de: 'Aktiv' }, categories: [], sourceUrl: domainUrl(accounts.betway) }
      ],
      activities: [activities.casino, activities.real, activities.virtual],
      note: {
        en: 'The UKGC register identifies Betway Limited (account 39372), records active Casino Remote and remote betting activities, and lists betway.com as an active domain. This is a register entry for the named licensee and exact recorded domain, not an endorsement of the operator.',
        de: 'Das UKGC-Register nennt Betway Limited (Konto 39372), führt aktive Casino-Remote- und Fernwettaktivitäten und listet betway.com als aktive Domain. Dies ist ein Registereintrag für den genannten Lizenzinhaber und die konkret aufgeführte Domain, keine Empfehlung des Anbieters.'
      },
      sources: [
        { label: 'UKGC licence summary — account 39372', url: businessUrl(accounts.betway) },
        { label: 'UKGC domain names — account 39372', url: domainUrl(accounts.betway) },
        { label: 'UKGC regulatory actions — account 39372', url: actionsUrl(accounts.betway) }
      ]
    },
    {
      slug: 'leovegas',
      name: 'LeoVegas',
      reviewedDomain: profileDomain('leovegas'),
      exactDomainStatus: 'related-domain-only',
      operator: 'LeoVegas Gaming PLC',
      accountNumber: accounts.leovegas,
      licenceStatusLabel: { en: 'Active', de: 'Aktiv' },
      domains: [
        {
          domain: 'leovegas.co.uk',
          statusLabel: { en: 'Active', de: 'Aktiv' },
          categories: [],
          note: {
            en: 'The register lists leovegas.co.uk as active. The reviewed profile homepage uses www.leovegas.co.uk; the www. host is not shown as a separate row for this .co.uk domain.',
            de: 'Das Register führt leovegas.co.uk als aktiv. Die Startseite des recherchierten Profils verwendet www.leovegas.co.uk; der www.-Host wird für diese .co.uk-Domain nicht als eigene Zeile ausgewiesen.'
          },
          sourceUrl: domainUrl(accounts.leovegas)
        }
      ],
      activities: [activities.bingo, activities.casino, activities.real, activities.virtual],
      note: {
        en: 'The UKGC register records account 39198 for LeoVegas Gaming PLC, active Casino Remote and betting activities, and an active leovegas.co.uk domain. The domain and www host are shown separately so the register wording is not silently normalised.',
        de: 'Das UKGC-Register führt Konto 39198 für LeoVegas Gaming PLC, aktive Casino-Remote- und Wettaktivitäten sowie die aktive Domain leovegas.co.uk. Domain und www.-Host werden getrennt dargestellt, damit der Registerwortlaut nicht stillschweigend vereinheitlicht wird.'
      },
      sources: [
        { label: 'UKGC licence summary — account 39198', url: businessUrl(accounts.leovegas) },
        { label: 'UKGC domain names — account 39198', url: domainUrl(accounts.leovegas) },
        { label: 'UKGC regulatory actions — account 39198', url: actionsUrl(accounts.leovegas) }
      ]
    },
    {
      slug: 'unibet',
      name: 'Unibet',
      reviewedDomain: profileDomain('unibet'),
      exactDomainStatus: 'listed',
      operator: 'Platinum Gaming Limited',
      accountNumber: accounts.unibet,
      licenceStatusLabel: { en: 'Active', de: 'Aktiv' },
      domains: [
        { domain: 'www.unibet.co.uk', statusLabel: { en: 'Active', de: 'Aktiv' }, categories: [], sourceUrl: domainUrl(accounts.unibet) }
      ],
      activities: [activities.bingo, activities.casino, activities.real, activities.virtual, activities.pool],
      note: {
        en: 'The UKGC register lists www.unibet.co.uk as active under Platinum Gaming Limited (account 45322). On 22 September 2025, the Commission announced a £10 million financial penalty, a warning and additional licence conditions following findings concerning anti-money-laundering controls and customer interaction between January 2023 and May 2024. The operator co-operated with the investigation.',
        de: 'Das UKGC-Register führt www.unibet.co.uk unter Platinum Gaming Limited (Konto 45322) als aktiv. Am 22. September 2025 verhängte die Kommission nach Feststellungen zu Geldwäscheprävention und Kundeninteraktion im Zeitraum Januar 2023 bis Mai 2024 eine Geldstrafe von 10 Millionen Pfund, eine Verwarnung und zusätzliche Lizenzauflagen. Der Betreiber kooperierte mit der Untersuchung.'
      },
      sources: [
        { label: 'UKGC licence summary — account 45322', url: businessUrl(accounts.unibet) },
        { label: 'UKGC domain names — account 45322', url: domainUrl(accounts.unibet) },
        { label: 'UKGC decision — £10 million penalty, 22 September 2025', url: 'https://www.gamblingcommission.gov.uk/public-register/regulatory-action/detail/291' }
      ]
    },
    {
      slug: 'grosvenor',
      name: 'Grosvenor Casinos',
      reviewedDomain: profileDomain('grosvenor'),
      exactDomainStatus: 'related-domain-only',
      operator: 'Rank Interactive (Gibraltar) Limited',
      accountNumber: accounts.grosvenor,
      licenceStatusLabel: { en: 'Active', de: 'Aktiv' },
      domains: [
        {
          domain: 'grosvenorcasinos.com',
          statusLabel: { en: 'Active', de: 'Aktiv' },
          categories: [],
          note: {
            en: 'The register lists the apex domain grosvenorcasinos.com as active. The reviewed profile homepage uses www.grosvenorcasinos.com; the www. host is not shown as a separate row.',
            de: 'Das Register führt die Stammdomain grosvenorcasinos.com als aktiv. Die Startseite des recherchierten Profils verwendet www.grosvenorcasinos.com; der www.-Host wird nicht als eigene Zeile ausgewiesen.'
          },
          sourceUrl: domainUrl(accounts.grosvenor)
        }
      ],
      activities: [activities.bingo, activities.casino, activities.real, activities.virtual, activities.software],
      note: {
        en: 'The UKGC register identifies Rank Interactive (Gibraltar) Limited (account 57924), records active Casino Remote and other remote activities, and lists grosvenorcasinos.com as active. The profile homepage uses the www. host, which is not shown as a separate row in the domain list.',
        de: 'Das UKGC-Register nennt Rank Interactive (Gibraltar) Limited (Konto 57924), führt aktive Casino-Remote- und weitere Fernvertriebsaktivitäten und listet grosvenorcasinos.com als aktiv. Die Profil-Startseite verwendet den www.-Host, der in der Domainliste nicht als eigene Zeile erscheint.'
      },
      sources: [
        { label: 'UKGC licence summary — account 57924', url: businessUrl(accounts.grosvenor) },
        { label: 'UKGC domain names — account 57924', url: domainUrl(accounts.grosvenor) },
        { label: 'UKGC regulatory actions — account 57924', url: actionsUrl(accounts.grosvenor) }
      ]
    },
    {
      slug: 'stake',
      name: 'Stake',
      reviewedDomain: profileDomain('stake'),
      exactDomainStatus: 'not-listed',
      operator: null,
      accountNumber: null,
      licenceStatusLabel: null,
      domains: [
        {
          domain: 'Stake.uk.com',
          statusLabel: { en: 'Historical closure — 11 March 2025', de: 'Historische Schließung — 11. März 2025' },
          categories: [],
          note: {
            en: 'This was a separate white-label website operated by TGP Europe Limited, not stake.com. The UKGC said the Great Britain site would close by 11 March 2025.',
            de: 'Dies war eine separate White-Label-Website, betrieben von TGP Europe Limited, nicht stake.com. Die UKGC teilte mit, dass die Website für Großbritannien bis zum 11. März 2025 geschlossen werde.'
          },
          sourceUrl: 'https://www.gamblingcommission.gov.uk/news/article/consumer-information-notice-stake-leaving-gb-market'
        }
      ],
      activities: [],
      note: {
        en: 'No matching stake.com domain entry was identified in the UKGC business-register search checked on 16 November 2026. Separately, the Commission published a consumer notice on 12 February 2025 stating that TGP Europe Limited would close the Stake.uk.com white-label site by 11 March 2025. These are different domains and arrangements; the historical notice is not evidence of a current licence for stake.com.',
        de: 'In der am 16. November 2026 geprüften Suche des UKGC-Unternehmensregisters wurde kein passender Domain-Eintrag für stake.com ermittelt. Davon getrennt veröffentlichte die Kommission am 12. Februar 2025 einen Verbraucherhinweis, wonach TGP Europe Limited die White-Label-Website Stake.uk.com bis zum 11. März 2025 schließen werde. Dies sind unterschiedliche Domains und Vertragsmodelle; der historische Hinweis ist kein Nachweis einer aktuellen Lizenz für stake.com.'
      },
      sources: [
        { label: 'UKGC public-register search for stake.com', url: 'https://www.gamblingcommission.gov.uk/public-register/businesses/results?business-search=stake.com' },
        { label: 'UKGC consumer notice — Stake leaving the Great Britain market', url: 'https://www.gamblingcommission.gov.uk/news/article/consumer-information-notice-stake-leaving-gb-market' }
      ]
    },
    {
      slug: 'pokerstars',
      name: 'PokerStars',
      reviewedDomain: profileDomain('pokerstars'),
      exactDomainStatus: 'listed',
      operator: 'Stars Interactive Limited',
      accountNumber: accounts.pokerstars,
      licenceStatusLabel: { en: 'Active', de: 'Aktiv' },
      domains: [
        { domain: 'www.pokerstars.uk', statusLabel: { en: 'Inactive', de: 'Inaktiv' }, categories: [], note: {
          en: 'The UKGC domain register checked on 17 November 2026 lists www.pokerstars.uk as Inactive. The five licence activities recorded under account 39108 remain Active; these are separate register fields.',
          de: 'Das am 17. November 2026 geprüfte UKGC-Domainregister führt www.pokerstars.uk als Inactive. Die fünf Lizenzaktivitäten unter Konto 39108 bleiben Active; dies sind getrennte Registerangaben.'
        }, sourceUrl: domainUrl(accounts.pokerstars) }
      ],
      activities: [activities.casino, activities.software, activities.real, activities.virtual, activities.pool],
      note: {
        en: 'The UKGC register records Stars Interactive Limited (account 39108) with five Active remote licence activities, while its separate domain register lists www.pokerstars.uk as Inactive (checked 17 November 2026). The operator’s UK terms identify TSG Interactive Plc as the contracting party for Real Money Games and Stars Mobile Limited for Play Money Games; neither should be substituted for the UKGC licensee named in account 39108. The account licence and exact host status are separate fields. This record is specific to Great Britain and is not a product-quality assessment or an endorsement.',
        de: 'Das UKGC-Register führt Stars Interactive Limited (Konto 39108) mit fünf aktiven Remote-Lizenzaktivitäten; das separate Domainregister führt www.pokerstars.uk seit der Prüfung am 17. November 2026 als Inactive. Die britischen Anbieterbedingungen nennen TSG Interactive Plc als Vertragspartner für Echtgeldspiele und Stars Mobile Limited für Spielgeldspiele; keine dieser Gesellschaften darf anstelle des im UKGC-Konto 39108 genannten Lizenzinhabers eingesetzt werden. Lizenzkonto und Domainstatus sind getrennte Registerangaben. Dieser Eintrag bezieht sich ausschließlich auf Großbritannien und ist weder eine Produktqualitätsbewertung noch eine Empfehlung.'
      },
      sources: [
        { label: 'UKGC licence summary — account 39108', url: businessUrl(accounts.pokerstars) },
        { label: 'UKGC domain names — account 39108', url: domainUrl(accounts.pokerstars) },
        { label: 'UKGC regulatory actions — account 39108', url: actionsUrl(accounts.pokerstars) }
      ]
    }
  ]
};
