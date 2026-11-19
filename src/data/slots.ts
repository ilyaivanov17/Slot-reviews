export type SlotMechanic = {
  slug: string;
  en: string;
  de: string;
};

export type SlotRecord = {
  slug: string;
  name: string;
  provider: string;
  providerSlug: string;
  format: { en: string; de: string };
  grid: { en: string; de: string };
  paylines: { en: string; de: string };
  providerRtp: string | null;
  rtpNote: { en: string; de: string };
  maxWin: string | null;
  gameMath?: { en: string; de: string };
  providerMaximum?: { label: { en: string; de: string }; value: string };
  volatility: { en: string; de: string };
  summary: { en: string; de: string };
  features: { en: string[]; de: string[] };
  mechanics: SlotMechanic[];
  sourceUrl: string;
  sourceLabel: string;
  checkedOn: string;
  evidenceNote: { en: string; de: string };
  additionalSources?: { label: { en: string; de: string }; url: string }[];
};

export const slots: SlotRecord[] = [
  {
    slug: 'gates-of-olympus',
    name: 'Gates of Olympus',
    provider: 'Pragmatic Play',
    providerSlug: 'pragmatic-play',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels × 6 rows', de: '5 Walzen × 6 Reihen' },
    paylines: { en: '20 paylines + pay-anywhere wins (8+ matching symbols)', de: '20 Gewinnlinien + Pay-Anywhere-Gewinne (ab 8 passenden Symbolen)' },
    providerRtp: null,
    rtpNote: {
      en: 'The provider release article reviewed does not state an RTP percentage. Operator-specific configurations have not been checked.',
      de: 'Der geprüfte Veröffentlichungsartikel des Anbieters nennt keinen RTP-Prozentsatz. Betreiberbezogene Konfigurationen wurden nicht geprüft.'
    },
    maxWin: null,
    gameMath: { en: '20 paylines; wins start from 8 matching symbols anywhere; 4+ Zeus Scatters trigger the bonus; multiplier symbols range from 2× to 500×; 4+ Zeus Scatters award 15 free spins.', de: '20 Gewinnlinien; Gewinne ab 8 passenden Symbolen an beliebiger Position; ab 4 Zeus-Scattern startet der Bonus; Multiplikator-Symbole reichen von 2× bis 500×.' },
    volatility: { en: 'Described by the provider as high volatility', de: 'Vom Anbieter als hohe Volatilität beschrieben' },
    summary: {
      en: 'A 5×6 cascading slot in which symbol matches can trigger multipliers that are collected during a win sequence.',
      de: 'Ein Slot mit 5×6-Raster und Kaskaden, bei dem Symbolkombinationen Multiplikatoren auslösen können, die während einer Gewinnfolge gesammelt werden.'
    },
    features: {
      en: ['Pay-anywhere wins require at least 8 matching symbols', 'Winning symbols tumble away and are replaced', 'Displayed multipliers range from 2× to 500×', 'Four or more Zeus Scatter symbols trigger 15 free spins'],
      de: ['Gewinne entstehen ab mindestens 8 passenden Symbolen an beliebiger Position', 'Gewinnende Symbole verschwinden und werden ersetzt', 'Angezeigte Multiplikatoren reichen von 2× bis 500×', 'Vier oder mehr Scatter-Symbole lösen Freispiele aus']
    },
    mechanics: [
      { slug: 'tumble', en: 'Tumbling reels', de: 'Kaskaden' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'pay-anywhere', en: 'Pay anywhere', de: 'Gewinne überall' }
    ],
    sourceUrl: 'https://www.pragmaticplay.com/en/news/pragmatic-play-aims-for-the-heavens-in-gates-of-olympus/',
    sourceLabel: 'Pragmatic Play — Gates of Olympus release information',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'Features are summarised from the provider’s launch material. This is not a test of a casino-hosted game build.',
      de: 'Die Funktionen wurden anhand des Veröffentlichungsmaterials des Anbieters zusammengefasst. Eine von einem Casino bereitgestellte Spielversion wurde nicht getestet.'
    }
  },
  {
    slug: 'sweet-bonanza',
    name: 'Sweet Bonanza',
    provider: 'Pragmatic Play',
    providerSlug: 'pragmatic-play',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '6 reels × 5 rows', de: '6 Walzen × 5 Reihen' },
    paylines: { en: 'Pay anywhere', de: 'Gewinne an beliebigen Positionen' },
    providerRtp: null,
    rtpNote: {
      en: 'The provider launch article reviewed does not state an RTP percentage. Operator-specific configurations have not been checked.',
      de: 'Der geprüfte Launch-Artikel des Anbieters nennt keinen RTP-Prozentsatz. Betreiberbezogene Konfigurationen wurden nicht geprüft.'
    },
    maxWin: '21,175×',
    gameMath: { en: '6×5 tumbling grid; 4+ scatters trigger the free-spins feature; the provider release states potential wins up to 21,175× the original bet, but does not specify the spin count in that article.', de: '6×5-Kaskadenraster; ab 4 Scattern startet die Freispiele-Funktion; der Anbieter nennt ein Gewinnpotenzial bis zum 21.175-Fachen des ursprünglichen Einsatzes, gibt im geprüften Artikel aber keine Anzahl der Freispiele an.' },
    volatility: { en: 'Described by the provider as high volatility', de: 'Vom Anbieter als hohe Volatilität beschrieben' },
    summary: {
      en: 'A candy-themed 6×5 slot built around tumbling symbol groups and a free-spins feature with multipliers.',
      de: 'Ein thematischer Slot mit 6×5-Raster, Kaskaden und einer Freispiele-Funktion mit Multiplikatoren.'
    },
    features: {
      en: ['Winning symbol groups tumble and new symbols fall into place', 'Four or more scatters trigger free spins', 'Multipliers can appear during the free-spins feature'],
      de: ['Gewinnende Symbolgruppen verschwinden und neue Symbole fallen nach', 'Vier oder mehr Scatter lösen Freispiele aus', 'Während der Freispiele können Multiplikatoren erscheinen']
    },
    mechanics: [
      { slug: 'tumble', en: 'Tumbling reels', de: 'Kaskaden' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'pay-anywhere', en: 'Pay anywhere', de: 'Gewinne überall' }
    ],
    sourceUrl: 'https://www.pragmaticplay.com/en/news/pragmatic-play-launches-sweet-bonanza/',
    sourceLabel: 'Pragmatic Play — Sweet Bonanza launch information',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'The volatility label follows the provider’s launch description. RTP and operator configuration are not confirmed by this source.',
      de: 'Die Volatilitätsangabe folgt der Beschreibung des Anbieters zum Start. RTP und Betreiberkonfiguration werden durch diese Quelle nicht bestätigt.'
    }
  },
  {
    slug: 'starburst',
    name: 'Starburst',
    provider: 'NetEnt',
    providerSlug: 'netent',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels × 3 rows', de: '5 Walzen × 3 Reihen' },
    paylines: { en: 'Up to 10 paylines (provider-listed)', de: 'Bis zu 10 Gewinnlinien (Anbieterangabe)' },
    providerRtp: '96.08%',
    rtpNote: {
      en: '96.08% is the RTP published on NetEnt’s game page. It is a provider reference, not confirmation that every casino offers this configuration.',
      de: '96,08 % ist der auf der Spieleseite von NetEnt veröffentlichte RTP-Wert. Er dient als Anbieterreferenz und bestätigt nicht, dass jedes Casino diese Konfiguration anbietet.'
    },
    maxWin: '800×',
    gameMath: { en: 'Provider lists 23% hit frequency, 10 paylines, 96.08% RTP reference, and max payout of 800×. Minimum and maximum bets on the page: €0.10 / €100.', de: 'Der Anbieter nennt 23 % Trefferhäufigkeit, 10 Gewinnlinien, 96,08 % RTP-Referenz und eine maximale Auszahlung von 800×. Min-/Maximal-Einsatz auf der Seite: 0,10 € / 100 €.' },
    volatility: { en: 'Not stated in the provider page reviewed', de: 'Auf der geprüften Anbieterseite nicht angegeben' },
    summary: {
      en: 'A 5×3 classic slot featuring expanding Wild symbols and respins when the Wild feature activates.',
      de: 'Ein klassischer Slot mit 5×3-Raster, expandierenden Wild-Symbolen und Respins bei Aktivierung der Wild-Funktion.'
    },
    features: {
      en: ['Five reels and three rows', '10 paylines', 'Expanding Wilds can cover a reel', 'Wild respins can extend a feature sequence'],
      de: ['Fünf Walzen und drei Reihen', '10 Gewinnlinien', 'Expandierende Wilds können eine Walze ausfüllen', 'Wild-Respins können eine Sequenz verlängern']
    },
    mechanics: [
      { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' },
      { slug: 'respins', en: 'Respins', de: 'Respins' },
      { slug: 'paylines', en: 'Paylines', de: 'Gewinnlinien' }
    ],
    sourceUrl: 'https://beta.netent.com/games/starburst',
    sourceLabel: 'NetEnt — Starburst official game page',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'The numeric RTP and maximum payout are taken from NetEnt’s current public game page. Casino-level RTP variants have not been verified.',
      de: 'Der numerische RTP-Wert und der maximale Gewinn stammen von der aktuellen öffentlichen Spieleseite von NetEnt. RTP-Varianten auf Casino-Ebene wurden nicht überprüft.'
    }
  },
  {
    slug: 'gonzos-quest',
    name: "Gonzo's Quest",
    provider: 'NetEnt',
    providerSlug: 'netent',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels × 3 rows', de: '5 Walzen × 3 Reihen' },
    paylines: { en: 'Up to 20 paylines (provider-listed)', de: 'Bis zu 20 Gewinnlinien (Anbieterangabe)' },
    providerRtp: '95.97%',
    rtpNote: {
      en: '95.97% is the RTP published on NetEnt’s game page. It is a provider reference, not confirmation of an operator-specific build.',
      de: '95,97 % ist der auf der Spieleseite von NetEnt veröffentlichte RTP-Wert. Er ist eine Anbieterreferenz und bestätigt keine betreiberspezifische Spielversion.'
    },
    maxWin: '2,200×',
    gameMath: { en: 'Provider lists 41% hit frequency, 20 paylines and 95.97% RTP reference. Main-game multiplier caps at 5×; Free Falls provides 10 spins and can raise the multiplier to 15×.', de: 'Der Anbieter nennt 41 % Trefferhäufigkeit, bis zu 20 Gewinnlinien und 95,97 % RTP-Referenz. Der Multiplikator im Hauptspiel ist auf 5× begrenzt; Free Falls bietet 10 Freispiele und kann den Multiplikator auf 15× erhöhen.' },
    volatility: { en: 'Not stated in the provider page reviewed', de: 'Auf der geprüften Anbieterseite nicht angegeben' },
    summary: {
      en: 'An adventure-themed slot using the Avalanche mechanic: winning symbols disappear and new symbols fall into the grid.',
      de: 'Ein Abenteuer-Slot mit Avalanche-Mechanik: Gewinnsymbole verschwinden und neue Symbole fallen in das Raster.'
    },
    features: {
      en: ['Avalanche replaces winning symbols instead of spinning new reels', 'Multipliers can increase during consecutive wins', 'The provider lists a maximum payout of 2,200×'],
      de: ['Bei Avalanche werden Gewinnsymbole ersetzt, statt neue Walzen zu drehen', 'Multiplikatoren können bei aufeinanderfolgenden Treffern steigen', 'Der Anbieter nennt einen maximalen Gewinn von 2.200×']
    },
    mechanics: [
      { slug: 'paylines', en: 'Paylines', de: 'Gewinnlinien' },
      { slug: 'avalanche', en: 'Avalanche', de: 'Avalanche' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'cascades', en: 'Cascading symbols', de: 'Kaskadierende Symbole' }
    ],
    sourceUrl: 'https://beta.netent.com/games/gonzos-quest',
    sourceLabel: "NetEnt — Gonzo's Quest official game page",
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'RTP and maximum payout are provider-published values. Casino-level configuration and any alternate RTP versions remain unverified.',
      de: 'RTP und maximaler Gewinn sind vom Anbieter veröffentlichte Werte. Casino-Konfigurationen und alternative RTP-Versionen bleiben ungeprüft.'
    }
  },
  {
    slug: 'book-of-dead',
    name: 'Book of Dead',
    provider: "Play'n GO",
    providerSlug: 'play-n-go',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels × 3 rows', de: '5 Walzen × 3 Reihen' },
    paylines: { en: '10 paylines (adjustable from 1 to 10)', de: '10 Gewinnlinien (von 1 bis 10 auswählbar)' },
    providerRtp: null,
    rtpNote: {
      en: 'The official guide reviewed explains the game and bonus but does not state an RTP percentage. Casino-specific versions have not been checked.',
      de: 'Der geprüfte offizielle Leitfaden erklärt Spiel und Bonus, nennt jedoch keinen RTP-Prozentsatz. Casino-spezifische Versionen wurden nicht geprüft.'
    },
    maxWin: null,
    providerMaximum: { label: { en: 'Provider-stated jackpot', de: 'Vom Anbieter genannter Jackpot' }, value: '5,000×' },
    gameMath: { en: '5×3 grid; 10 paylines, adjustable from 1 to 10; 3 or more Tomb Scatters award 10 free spins; one random symbol becomes an Expanding Symbol; provider guide describes a 5,000× jackpot on a reel full of Rich Wilde symbols.', de: '5×3-Raster; 10 Gewinnlinien, von 1 bis 10 einstellbar; ab 3 Tomb-Scattern gibt es 10 Freispiele; ein zufällig ausgewähltes Symbol wird zum expandierenden Symbol; der Anbieterleitfaden beschreibt einen 5.000×-Jackpot bei einer vollständig mit Rich-Wilde-Symbolen gefüllten Walze.' },
    volatility: { en: 'Described by the provider as high variance', de: 'Vom Anbieter als hohe Varianz beschrieben' },
    summary: {
      en: 'A 5×3 Egyptian-themed slot where three or more scatter symbols trigger free spins with an expanding symbol.',
      de: 'Ein ägyptisch gestalteter Slot mit 5×3-Raster, bei dem mindestens drei Scatter Freispiele mit einem expandierenden Symbol auslösen.'
    },
    features: {
      en: ['Five reels, three rows and 1–10 selectable paylines', 'Three or more scatters trigger 10 free spins', 'A special expanding symbol is selected for the free-spins round'],
      de: ['Fünf Walzen, drei Reihen und 1–10 auswählbare Gewinnlinien', 'Mindestens drei Scatter lösen 10 Freispiele aus', 'Für die Freispiele wird ein spezielles expandierendes Symbol ausgewählt']
    },
    mechanics: [
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'expanding-symbols', en: 'Expanding symbols', de: 'Expandierende Symbole' },
      { slug: 'paylines', en: 'Paylines', de: 'Gewinnlinien' }
    ],
    sourceUrl: 'https://www.playngo.com/post/a-complete-guide-on-how-to-play-book-of-dead',
    sourceLabel: "Play'n GO — Book of Dead official game guide",
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'The feature summary follows the provider’s guide. RTP, volatility and casino-specific game builds are not confirmed by this page.',
      de: 'Die Funktionsübersicht folgt dem Leitfaden des Anbieters. RTP, Volatilität und casino-spezifische Spielversionen werden durch diese Seite nicht bestätigt.'
    }
  },
  {
    slug: 'reactoonz',
    name: 'Reactoonz',
    provider: "Play'n GO",
    providerSlug: 'play-n-go',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '7 × 7 grid', de: '7 × 7-Raster' },
    paylines: { en: 'Cluster wins (5+ matching symbols)', de: 'Cluster-Gewinne (ab 5 passenden Symbolen)' },
    providerRtp: null,
    rtpNote: {
      en: 'The official game page reviewed does not state an RTP percentage. Casino-specific versions have not been checked.',
      de: 'Die geprüfte offizielle Spieleseite nennt keinen RTP-Prozentsatz. Casino-spezifische Versionen wurden nicht geprüft.'
    },
    maxWin: null,
    volatility: { en: 'Not stated in the provider page reviewed', de: 'Auf der geprüften Anbieterseite nicht angegeben' },
    summary: {
      en: 'A 7×7 cluster slot with cascading symbols and a power meter that unlocks additional alien-themed features.',
      de: 'Ein Cluster-Slot mit 7×7-Raster, kaskadierenden Symbolen und einer Energieleiste, die zusätzliche Alien-Funktionen freischaltet.'
    },
    features: {
      en: ['Cluster wins require five or more matching symbols', 'Winning symbols disappear and the grid refills', 'Flux and Wild features interact with the power meter', 'Gargantoon is an additional feature state'],
      de: ['Cluster-Gewinne benötigen mindestens fünf passende Symbole', 'Gewinnende Symbole verschwinden und das Raster füllt sich neu', 'Flux- und Wild-Funktionen interagieren mit der Energieleiste', 'Gargantoon ist ein zusätzlicher Feature-Zustand']
    },
    mechanics: [
      { slug: 'cluster-pays', en: 'Cluster pays', de: 'Cluster-Gewinne' },
      { slug: 'cascades', en: 'Cascading symbols', de: 'Kaskadierende Symbole' },
      { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' }
    ],
    sourceUrl: 'https://www.playngo.com/games/reactoonz',
    sourceLabel: "Play'n GO — Reactoonz official game page",
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'The mechanics are taken from the provider’s public game description. RTP and operator configuration are not published on the page reviewed.',
      de: 'Die Mechaniken stammen aus der öffentlichen Spielbeschreibung des Anbieters. RTP und Betreiberkonfiguration werden auf der geprüften Seite nicht angegeben.'
    }
  },
  {
    slug: 'money-train-4',
    name: 'Money Train 4',
    provider: 'Relax Gaming',
    providerSlug: 'relax-gaming',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: 'Feature-led slot', de: 'Feature-orientierter Slot' },
    paylines: { en: 'Scatter Pays', de: 'Scatter-Pays-System' },
    providerRtp: null,
    rtpNote: {
      en: 'The official product page reviewed does not state an RTP percentage. Casino-specific configurations have not been checked.',
      de: 'Die geprüfte offizielle Produktseite nennt keinen RTP-Prozentsatz. Casino-spezifische Konfigurationen wurden nicht geprüft.'
    },
    maxWin: '150,000×',
    gameMath: { en: 'Provider lists 20+ features, Scatter Pays, a maximum win of 150,000×, and a stated bet range of €0.10–€6 on the product page.', de: 'Der Anbieter nennt mehr als 20 Funktionen, Scatter Pays, einen Maximalgewinn von 150.000× und auf der Produktseite einen Einsatzbereich von 0,10 € bis 6 €.' },
    volatility: { en: 'Not stated in the provider page reviewed', de: 'Auf der geprüften Anbieterseite nicht angegeben' },
    summary: {
      en: 'A feature-heavy sequel built around Scatter Pays and interacting bonus functions.',
      de: 'Eine feature-orientierte Fortsetzung mit Scatter Pays und miteinander kombinierbaren Bonusfunktionen.'
    },
    features: {
      en: ['Scatter Pays format', 'Provider lists more than 20 features', 'Arms Dealer, Respin, Upgrader, Unlocker and Reset feature families', 'Provider-listed maximum win: 150,000×'],
      de: ['Scatter-Pays-Format', 'Der Anbieter nennt mehr als 20 Funktionen', 'Arms Dealer, Respin, Upgrader, Unlocker und Reset als Feature-Familien', 'Vom Anbieter genannter Maximalgewinn: 150.000×']
    },
    mechanics: [
      { slug: 'scatter-pays', en: 'Scatter Pays', de: 'Scatter Pays' },
      { slug: 'respins', en: 'Respins', de: 'Respins' },
      { slug: 'feature-collectors', en: 'Feature interactions', de: 'Feature-Kombinationen' }
    ],
    sourceUrl: 'https://www.relax-gaming.com/products/casino/moneytrain4',
    sourceLabel: 'Relax Gaming — Money Train 4 official product page',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'The feature count and maximum-win figure are provider-published. No casino build, RTP setting or feature frequency has been independently tested.',
      de: 'Funktionsanzahl und Maximalgewinn sind vom Anbieter veröffentlicht. Casino-Version, RTP-Einstellung und Feature-Häufigkeit wurden nicht unabhängig getestet.'
    }
  },
  {
    slug: 'pirots-3',
    name: 'Pirots 3',
    provider: 'ELK Studios',
    providerSlug: 'elk-studios',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '6 × 7 grid', de: '6 × 7-Raster' },
    paylines: { en: 'Grid / CollectR mechanics', de: 'Raster-/CollectR-Mechanik' },
    providerRtp: null,
    rtpNote: {
      en: 'The official product page reviewed does not state an RTP percentage. Casino-specific versions have not been checked.',
      de: 'Die geprüfte offizielle Produktseite nennt keinen RTP-Prozentsatz. Casino-spezifische Versionen wurden nicht geprüft.'
    },
    maxWin: '10,000×',
    gameMath: { en: 'Provider describes a 6×7 grid and potential maximum of 10,000× stake; the product includes CollectR, grid expansion, symbol upgrades and bonus / super-bonus features.', de: 'Der Anbieter beschreibt ein 6×7-Raster und ein Gewinnpotenzial bis zum 10.000-Fachen des Einsatzes; enthalten sind CollectR, Raster-Erweiterung, Symbol-Upgrades sowie Bonus- und Superbonus-Funktionen.' },
    volatility: { en: 'Not stated in the provider page reviewed', de: 'Auf der geprüften Anbieterseite nicht angegeben' },
    summary: {
      en: 'A grid-based slot combining the CollectR mechanic, an expanding play area and symbol upgrades.',
      de: 'Ein Raster-Slot mit CollectR-Mechanik, wachsendem Spielfeld und Symbol-Upgrades.'
    },
    features: {
      en: ['6×7 game grid', 'CollectR mechanic', 'Expanding grid and symbol upgrades', 'Coin wins and bonus / super-bonus features', 'Provider-listed maximum win: 10,000×'],
      de: ['6×7-Spielraster', 'CollectR-Mechanik', 'Erweiterbares Raster und Symbol-Upgrades', 'Münzgewinne sowie Bonus- und Superbonus-Funktionen', 'Vom Anbieter genannter Maximalgewinn: 10.000×']
    },
    mechanics: [
      { slug: 'grid-expansion', en: 'Grid expansion', de: 'Raster-Erweiterung' },
      { slug: 'symbol-upgrades', en: 'Symbol upgrades', de: 'Symbol-Upgrades' },
      { slug: 'collectors', en: 'Collectors', de: 'Sammelmechaniken' }
    ],
    sourceUrl: 'https://www.elk-studios.com/games/pirots3/',
    sourceLabel: 'ELK Studios — Pirots 3 official game page',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'The mechanics and stated maximum win follow the provider’s public product page. RTP and casino-specific settings are not confirmed.',
      de: 'Mechaniken und angegebener Maximalgewinn folgen der öffentlichen Produktseite des Anbieters. RTP und casino-spezifische Einstellungen sind nicht bestätigt.'
    }
  }
  {
    slug: 'jammin-jars',
    name: 'Jammin’ Jars',
    provider: 'Push Gaming',
    providerSlug: 'push-gaming',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '8 × 8 grid', de: '8 × 8-Raster' },
    paylines: { en: 'Cluster wins (5+ matching symbols)', de: 'Cluster-Gewinne (ab 5 passenden Symbolen)' },
    providerRtp: '96.83% / 94.25%',
    rtpNote: {
      en: 'Push Gaming states that RTP may vary per casino and publishes 96.83% and 94.25% on its game page. The setting used by an individual casino must be checked in that game’s information panel or loading screen.',
      de: 'Push Gaming weist darauf hin, dass der RTP je nach Casino variieren kann, und veröffentlicht 96,83 % und 94,25 % auf der Spieleseite. Die Einstellung eines einzelnen Casinos muss im Spiel-Informationsfenster oder Ladebildschirm geprüft werden.'
    },
    maxWin: null,
    providerMaximum: { label: { en: 'Highest observed win', de: 'Höchster beobachteter Gewinn' }, value: '19,998.5×' },
    gameMath: { en: 'Provider lists two RTP references (96.83% and 94.25%), high volatility and a highest observed win of 19,998.5×. This is an observed maximum, not a guaranteed cap.', de: 'Der Anbieter nennt zwei RTP-Referenzen (96,83 % und 94,25 %), hohe Volatilität und einen höchsten beobachteten Gewinn von 19.998,5×. Dies ist kein garantierter Maximalwert.' },
    volatility: { en: 'High (provider-stated)', de: 'Hoch (Angabe des Anbieters)' },
    summary: {
      en: 'An 8×8 cascading cluster slot in which Jam Jars act as Wild and Scatter symbols and carry multipliers.',
      de: 'Ein 8×8-Cluster-Slot mit Kaskaden, in dem Jam-Jar-Symbole als Wild und Scatter fungieren und Multiplikatoren tragen.'
    },
    features: {
      en: ['Cascading 8×8 grid; clusters of five or more can win', 'Jam Jars act as both Wild and Scatter symbols', 'Each Jam Jar carries a multiplier that contributes to wins', 'Three or more Jam Jars trigger free games', 'The provider also describes a randomly triggered Rainbow feature', 'The provider lists a highest observed win of 19,998.5×; this is not a guaranteed outcome'],
      de: ['Kaskadierendes 8×8-Raster; Cluster ab fünf Symbolen können gewinnen', 'Jam-Jar-Symbole fungieren sowohl als Wild als auch als Scatter', 'Jedes Jam Jar trägt einen Multiplikator, der zu Gewinnen beitragen kann', 'Drei oder mehr Jam Jars lösen Freispiele aus', 'Der Anbieter beschreibt zusätzlich eine zufällig ausgelöste Rainbow-Funktion', 'Der Anbieter nennt einen höchsten beobachteten Gewinn von 19.998,5×; dies ist kein garantiertes Ergebnis']
    },
    mechanics: [
      { slug: 'cascades', en: 'Cascading symbols', de: 'Kaskadierende Symbole' },
      { slug: 'cluster-pays', en: 'Cluster pays', de: 'Cluster-Gewinne' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' },
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'rainbow-feature', en: 'Rainbow feature', de: 'Rainbow-Funktion' }
    ],
    sourceUrl: 'https://www.pushgaming.com/games/jammin-jars.html',
    sourceLabel: 'Push Gaming — Jammin’ Jars official game page',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'The provider explicitly says RTP may vary by casino and lists two reference values. These are not a statement of the version available at any named operator.',
      de: 'Der Anbieter weist ausdrücklich darauf hin, dass der RTP je nach Casino variieren kann, und nennt zwei Referenzwerte. Daraus folgt keine Aussage zur Version bei einem bestimmten Betreiber.'
    }
  },
  {
    slug: 'pink-elephants',
    name: 'Pink Elephants',
    provider: 'Thunderkick',
    providerSlug: 'thunderkick',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '6 reels', de: '6 Walzen' },
    paylines: { en: '4,096 pay lines (provider-stated)', de: '4.096 Gewinnlinien (Anbieterangabe)' },
    providerRtp: '96.1%',
    rtpNote: {
      en: '96.1% is the RTP currently listed on Thunderkick’s official game page. Casino-specific versions or alternate settings have not been checked.',
      de: '96,1 % ist der aktuell auf der offiziellen Spieleseite von Thunderkick angegebene RTP. Casino-spezifische Versionen oder alternative Einstellungen wurden nicht geprüft.'
    },
    maxWin: null,
    providerMaximum: { label: { en: 'Max exposure', de: 'Max Exposure' }, value: '8,200×' },
    gameMath: { en: 'Provider lists 96.1% RTP, high volatility, six reels, 4,096 pay lines and max exposure of 8,200×.', de: 'Der Anbieter nennt 96,1 % RTP, hohe Volatilität, sechs Walzen, 4.096 Gewinnlinien und ein Max Exposure von 8.200×.' },
    volatility: { en: 'High (provider-stated)', de: 'Hoch (Angabe des Anbieters)' },
    summary: {
      en: 'A six-reel slot featuring Mystery Scatter, free spins, symbol transformations and retriggers.',
      de: 'Ein Slot mit sechs Walzen, Mystery Scatter, Freispielen, Symboltransformationen und Retriggern.'
    },
    features: {
      en: ['Six reels and 4,096 pay lines according to the provider', 'Mystery Scatter feature', 'Bonus game with free spins', 'Symbol transformations and free-spin retriggers', 'Provider page lists 96.1% RTP and high volatility'],
      de: ['Sechs Walzen und laut Anbieter 4.096 Gewinnlinien', 'Mystery-Scatter-Funktion', 'Bonusrunde mit Freispielen', 'Symboltransformationen und Retrigger der Freispiele', 'Die Anbieterseite nennt 96,1 % RTP und hohe Volatilität']
    },
    mechanics: [
      { slug: 'mystery-scatter', en: 'Mystery Scatter', de: 'Mystery Scatter' },
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'symbol-transform', en: 'Symbol transformation', de: 'Symboltransformation' },
      { slug: 're-triggers', en: 'Retriggers', de: 'Retrigger' }
    ],
    sourceUrl: 'https://www.thunderkick.com/games/pink-elephants/',
    sourceLabel: 'Thunderkick — Pink Elephants official game page',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'RTP and volatility are taken from the provider’s current public game page. Operator configuration and the actual game version available to a player remain unverified.',
      de: 'RTP und Volatilität stammen von der aktuellen öffentlichen Spieleseite des Anbieters. Betreiberkonfiguration und die tatsächlich verfügbare Spielversion bleiben ungeprüft.'
    }
  },

  {
    slug: 'the-dog-house',
    name: 'The Dog House',
    provider: 'Pragmatic Play',
    providerSlug: 'pragmatic-play',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels × 3 rows', de: '5 Walzen × 3 Reihen' },
    paylines: { en: '20 paylines (provider game page)', de: '20 Gewinnlinien (Spieleseite des Anbieters)' },
    providerRtp: null,
    rtpNote: {
      en: 'The official game page and launch article reviewed do not publish an RTP percentage. Casino-specific configurations have not been checked.',
      de: 'Die geprüfte offizielle Spieleseite und der Veröffentlichungsartikel nennen keinen RTP-Prozentsatz. Casino-spezifische Konfigurationen wurden nicht geprüft.'
    },
    maxWin: '6,750×',
    gameMath: {
      en: '5×3 grid with 20 paylines. Wilds carry multipliers on reels 2, 3 and 4; the free-spins feature uses sticky Wilds. Three Bonus Paws trigger Free Spins with a randomly allocated spin count. The launch article states potential wins up to 6,750× the original stake.',
      de: '5×3-Raster mit 20 Gewinnlinien. Wild-Symbole tragen auf Walze 2, 3 und 4 Multiplikatoren; in den Freispielen gibt es Sticky Wilds. Drei Bonuspfoten lösen Freispiele mit zufällig vergebener Anzahl aus. Der Veröffentlichungsartikel nennt ein Gewinnpotenzial bis zum 6.750-Fachen des ursprünglichen Einsatzes.'
    },
    volatility: { en: 'Not stated in the provider sources reviewed', de: 'In den geprüften Anbieterquellen nicht angegeben' },
    summary: {
      en: 'A 5×3 suburban-themed slot with dog symbols, bonus paws and sticky Wilds in the free-spins feature.',
      de: 'Ein Slot mit 5×3-Raster, Hundesymbolen, Bonuspfoten und Sticky Wilds in der Freispiele-Funktion.'
    },
    features: {
      en: ['5×3 grid and 20 paylines according to the provider game page', 'Three Bonus Paws activate a free-spins feature', 'The number of free spins is randomly allocated', 'Wild multipliers on reels 2, 3 and 4; Sticky Wilds during free spins', 'Provider launch article lists potential wins up to 6,750×'],
      de: ['5×3-Raster und 20 Gewinnlinien laut Spieleseite des Anbieters', 'Drei Bonuspfoten lösen eine Freispiele-Funktion aus', 'Die Anzahl der Freispiele wird zufällig vergeben', 'Wild-Multiplikatoren auf Walze 2, 3 und 4; Sticky Wilds während der Freispiele', 'Der Veröffentlichungsartikel des Anbieters nennt ein Gewinnpotenzial bis 6.750×']
    },
    mechanics: [
      { slug: 'paylines', en: 'Paylines', de: 'Gewinnlinien' },
      { slug: 'sticky-wilds', en: 'Sticky Wilds', de: 'Sticky Wilds' },
      { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' }
    ],
    sourceUrl: 'https://www.pragmaticplay.com/en/games/the-dog-house-slot/',
    sourceLabel: 'Pragmatic Play — The Dog House official game page',
    additionalSources: [
      { label: { en: 'Pragmatic Play — The Dog House launch article (9 May 2019)', de: 'Pragmatic Play — Veröffentlichungsartikel zu The Dog House (9. Mai 2019)' }, url: 'https://www.pragmaticplay.com/en/news/pragmatic-play-launches-the-dog-house/' }
    ],
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'The game page describes the format, payline count, multipliers on reels 2–4 and sticky-Wild feature; the launch article states the randomly assigned free-spins count and 6,750× potential win. The provider sources reviewed do not state RTP or the exact random free-spin count.',
      de: 'Die Spieleseite beschreibt Format, Gewinnlinien, Multiplikatoren auf Walze 2–4 und Sticky-Wild-Funktion; der Veröffentlichungsartikel nennt die zufällige Freispiele-Anzahl und das Gewinnpotenzial von 6.750×. Die geprüften Anbieterquellen nennen weder RTP noch die genaue zufällige Anzahl der Freispiele.'
    }
  },
  {
    slug: 'big-bass-bonanza',
    name: 'Big Bass Bonanza',
    provider: 'Pragmatic Play',
    providerSlug: 'pragmatic-play',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: 'Reel layout not stated in the game page reviewed', de: 'Walzenraster in der geprüften Spieleseite nicht angegeben' },
    paylines: { en: 'Scatter-triggered free spins with Wild collection', de: 'Scatter-ausgelöste Freispiele mit Wild-Sammelfunktion' },
    providerRtp: null,
    rtpNote: {
      en: 'The official game page reviewed describes the feature rules but does not state RTP. Casino-specific configurations have not been checked.',
      de: 'Die geprüfte offizielle Spieleseite beschreibt die Funktionen, nennt jedoch keinen RTP. Casino-spezifische Konfigurationen wurden nicht geprüft.'
    },
    maxWin: null,
    providerMaximum: { label: { en: 'Money-symbol value up to', de: 'Geldsymbolwert bis' }, value: '2,000×' },
    gameMath: {
      en: 'Three, four or five Scatters award 10, 15 or 20 free spins respectively. During the feature, Wilds collect all visible money symbols. Every fourth Wild retriggers the feature with 10 extra spins; the retrigger multiplier progresses through 2×, 3× and 10×.',
      de: 'Drei, vier oder fünf Scatter gewähren 10, 15 oder 20 Freispiele. Während der Funktion sammeln Wilds alle sichtbaren Geldsymbole ein. Jeder vierte Wild löst 10 zusätzliche Freispiele aus; der Retrigger-Multiplikator steigt über 2×, 3× bis 10×.'
    },
    volatility: { en: 'Not stated in the provider page reviewed', de: 'Auf der geprüften Anbieterseite nicht angegeben' },
    summary: {
      en: 'A fishing-themed slot with money symbols, Scatters and Wilds that collect visible cash values during free spins.',
      de: 'Ein Angel-Slot mit Geldsymbolen, Scattern und Wilds, die während der Freispiele sichtbare Geldwerte einsammeln.'
    },
    features: {
      en: ['Scatters award 10, 15 or 20 free spins depending on the number landed', 'Wilds collect all visible money symbols during the feature', 'Every fourth collected Wild awards 10 extra spins', 'The provider lists money-symbol values up to 2,000×', 'The retrigger multiplier progresses through 2×, 3× and 10×'],
      de: ['Scatter gewähren je nach Anzahl 10, 15 oder 20 Freispiele', 'Wilds sammeln während der Funktion alle sichtbaren Geldsymbole ein', 'Jeder vierte eingesammelte Wild gewährt 10 zusätzliche Freispiele', 'Der Anbieter nennt Geldsymbolwerte bis 2.000×', 'Der Retrigger-Multiplikator steigt über 2×, 3× und 10×']
    },
    mechanics: [
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' },
      { slug: 'collectors', en: 'Collection mechanics', de: 'Sammelmechaniken' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' }
    ],
    sourceUrl: 'https://www.pragmaticplay.com/en/games/big-bass-bonanza/',
    sourceLabel: 'Pragmatic Play — Big Bass Bonanza official game page',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'The provider page publishes the scatter thresholds, free-spin counts, Wild collection mechanic and maximum money-symbol value. It does not state RTP, volatility or an overall maximum game payout.',
      de: 'Die Anbieterseite veröffentlicht Scatter-Schwellen, Anzahl der Freispiele, Wild-Sammelmechanik und maximalen Geldsymbolwert. RTP, Volatilität und ein gesamter maximaler Spielgewinn werden dort nicht genannt.'
    }
  },
  {
    slug: 'big-bass-bonanza-1000',
    name: 'Big Bass Bonanza 1000',
    provider: 'Pragmatic Play',
    providerSlug: 'pragmatic-play',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: 'Grid details not stated in the launch article reviewed', de: 'Rasterangaben im geprüften Veröffentlichungsartikel nicht enthalten' },
    paylines: { en: 'Scatter-triggered bonus with Wild collection', de: 'Scatter-ausgelöster Bonus mit Wild-Sammelfunktion' },
    providerRtp: null,
    rtpNote: {
      en: 'The official launch article reviewed does not state RTP. Market-specific bonus-buy options are not a statement of universal availability.',
      de: 'Der geprüfte offizielle Veröffentlichungsartikel nennt keinen RTP. Marktbezogene Bonuskauf-Optionen bedeuten keine allgemeine Verfügbarkeit.'
    },
    maxWin: '20,000×',
    providerMaximum: { label: { en: 'Money-symbol value up to', de: 'Geldsymbolwert bis' }, value: '1,000×' },
    gameMath: {
      en: 'Three to five Scatters award 10–20 free spins; two Scatters can randomly activate the Hook feature. Money symbols range from 2× to 1,000×. Every fourth collected Wild retriggers the feature with 10 extra spins and a multiplier that rises from 2× to 10× by the third retrigger. The provider states wins up to 20,000×.',
      de: 'Drei bis fünf Scatter gewähren 10–20 Freispiele; zwei Scatter können die Hook-Funktion zufällig aktivieren. Geldsymbole reichen von 2× bis 1.000×. Jeder vierte eingesammelte Wild löst 10 zusätzliche Freispiele und einen Multiplikator aus, der bis zum dritten Retrigger von 2× auf 10× steigt. Der Anbieter nennt Gewinne bis 20.000×.'
    },
    volatility: { en: 'Not stated in the provider launch article reviewed', de: 'Im geprüften Veröffentlichungsartikel nicht angegeben' },
    summary: {
      en: 'A higher-value Big Bass sequel featuring money symbols up to 1,000×, a Hook feature and a retriggering free-spins round.',
      de: 'Eine Big-Bass-Fortsetzung mit Geldsymbolen bis 1.000×, Hook-Funktion und wieder auslösbarer Freispiele-Runde.'
    },
    features: {
      en: ['Three to five Scatters award 10–20 free spins', 'Two Scatters can randomly activate the Hook feature', 'Wilds collect visible money symbols during free spins', 'Money-symbol values range from 2× to 1,000×', 'Provider states wins up to 20,000×', 'Two bonus-buy options are listed for select markets only'],
      de: ['Drei bis fünf Scatter gewähren 10–20 Freispiele', 'Zwei Scatter können die Hook-Funktion zufällig aktivieren', 'Wilds sammeln während der Freispiele sichtbare Geldsymbole ein', 'Geldsymbolwerte reichen von 2× bis 1.000×', 'Der Anbieter nennt Gewinne bis 20.000×', 'Zwei Bonuskauf-Optionen werden nur für ausgewählte Märkte genannt']
    },
    mechanics: [
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' },
      { slug: 'collectors', en: 'Collection mechanics', de: 'Sammelmechaniken' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'scatter-pays', en: 'Scatter Pays', de: 'Scatter Pays' }
    ],
    sourceUrl: 'https://www.pragmaticplay.com/en/news/pragmatic-play-supercharges-fan-favourite-series-in-big-bass-bonanza-1000/',
    sourceLabel: 'Pragmatic Play — Big Bass Bonanza 1000 official launch article',
    checkedOn: '2026-11-18',
    evidenceNote: {
      en: 'Game mathematics and win potential are transcribed from the provider’s launch article. RTP, reel layout and volatility are not stated in that source; bonus-buy options are described as market-dependent.',
      de: 'Spielmathematik und Gewinnpotenzial wurden aus dem Veröffentlichungsartikel des Anbieters übernommen. RTP, Walzenraster und Volatilität werden dort nicht genannt; Bonuskauf-Optionen sind marktbezogen.'
    }
  },


  {
    slug: 'dead-or-alive',
    name: 'Dead or Alive',
    provider: 'NetEnt',
    providerSlug: 'netent',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels × 3 rows', de: '5 Walzen × 3 Reihen' },
    paylines: { en: 'Up to 9 paylines (provider-listed)', de: 'Bis zu 9 Gewinnlinien (Anbieterangabe)' },
    providerRtp: '96.82%',
    rtpNote: {
      en: '96.82% is the RTP published on NetEnt’s current game page. It is a provider reference; operator-specific game configurations have not been checked.',
      de: '96,82 % ist der auf der aktuellen Spieleseite von NetEnt veröffentlichte RTP-Wert. Er ist eine Anbieterreferenz; betreiberspezifische Spielkonfigurationen wurden nicht geprüft.'
    },
    maxWin: '8,600×',
    gameMath: {
      en: 'Provider lists 30% hit frequency, 96.82% RTP, a 5×3 layout, up to 9 paylines and a maximum payout of 8,600×. Two or more Scatters can pay immediately; 3+ Scatters award 12 free spins. During free spins, line wins are doubled and Sticky Wilds on every reel award 5 extra spins.',
      de: 'Der Anbieter nennt 30 % Trefferhäufigkeit, 96,82 % RTP, ein 5×3-Raster, bis zu 9 Gewinnlinien und eine maximale Auszahlung von 8.600×. Ab 2 Scattern sind direkte Scatter-Gewinne möglich; ab 3 Scattern gibt es 12 Freispiele. Während der Freispiele werden Liniengewinne verdoppelt; Sticky Wilds auf jeder Walze gewähren 5 zusätzliche Freispiele.'
    },
    volatility: { en: 'Not stated in the provider game page reviewed', de: 'Auf der geprüften Spieleseite des Anbieters nicht angegeben' },
    summary: {
      en: 'A classic Wild West slot with scatter payouts and a choice of free-spins features built around Sticky Wilds and multipliers.',
      de: 'Ein klassischer Western-Slot mit Scatter-Auszahlungen und mehreren Freispiele-Varianten rund um Sticky Wilds und Multiplikatoren.'
    },
    features: {
      en: ['5×3 layout and up to 9 paylines', 'Two or more Scatters can award an immediate payout', 'Three or more Scatters trigger 12 free spins', 'Free spins include Sticky Wilds and a 2× line-win multiplier', 'Additional free spins can be awarded when Sticky Wilds appear on every reel'],
      de: ['5×3-Raster und bis zu 9 Gewinnlinien', 'Ab 2 Scattern kann eine direkte Auszahlung erfolgen', 'Mindestens 3 Scatter lösen 12 Freispiele aus', 'Die Freispiele enthalten Sticky Wilds und einen 2×-Multiplikator auf Liniengewinne', 'Weitere Freispiele sind möglich, wenn Sticky Wilds auf jeder Walze erscheinen']
    },
    mechanics: [
      { slug: 'paylines', en: 'Paylines', de: 'Gewinnlinien' },
      { slug: 'scatter-pays', en: 'Scatter Pays', de: 'Scatter Pays' },
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'sticky-wilds', en: 'Sticky Wilds', de: 'Sticky Wilds' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' }
    ],
    sourceUrl: 'https://netent.com/games/dead-or-alive',
    sourceLabel: 'NetEnt — Dead or Alive official game page',
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'The RTP, hit frequency, payout and feature rules are taken from the current NetEnt game page. The page does not provide an operator-specific configuration check.',
      de: 'RTP, Trefferhäufigkeit, Auszahlung und Funktionsregeln stammen von der aktuellen Spieleseite von NetEnt. Eine Prüfung der Konfiguration eines bestimmten Betreibers liegt nicht vor.'
    }
  },
  {
    slug: 'rise-of-olympus',
    name: 'Rise of Olympus',
    provider: "Play'n GO",
    providerSlug: 'play-n-go',
    format: { en: 'Grid slot', de: 'Grid-Slot' },
    grid: { en: 'Grid dimensions not stated in the provider page reviewed', de: 'Rastergröße auf der geprüften Anbieterseite nicht angegeben' },
    paylines: { en: 'Grid-based win structure; detailed pay rules not stated', de: 'Rasterbasierte Gewinnstruktur; genaue Auszahlungsregeln nicht angegeben' },
    providerRtp: null,
    rtpNote: {
      en: 'The provider game page reviewed describes the features but does not publish an RTP percentage. Casino-specific versions have not been checked.',
      de: 'Die geprüfte Spieleseite des Anbieters beschreibt die Funktionen, nennt jedoch keinen RTP-Prozentsatz. Casino-spezifische Versionen wurden nicht geprüft.'
    },
    maxWin: null,
    gameMath: {
      en: 'Released 22 August 2018. Play’n GO identifies the game type as Grid Slot. The Round Multiplier can build during a single spin; Hand of God and Wrath of God are feature states, and the Clear the Grid bonus during Free Spins awards 100× the bet.',
      de: 'Veröffentlicht am 22. August 2018. Play’n GO ordnet das Spiel als Grid-Slot ein. Der Round-Multiplikator kann sich innerhalb eines Spins aufbauen; Hand of God und Wrath of God sind Feature-Zustände. Der Clear-the-Grid-Bonus während der Freispiele gewährt das 100-Fache des Einsatzes.'
    },
    volatility: { en: 'Not stated in the provider game page reviewed', de: 'Auf der geprüften Spieleseite des Anbieters nicht angegeben' },
    summary: {
      en: 'A mythology-themed grid slot built around three gods, a Round Multiplier and feature states that culminate in a Clear the Grid bonus.',
      de: 'Ein mythologischer Grid-Slot mit drei Göttern, einem Round-Multiplikator und Feature-Zuständen bis zum Clear-the-Grid-Bonus.'
    },
    features: {
      en: ['Grid Slot format; dimensions and paytable are not stated on the reviewed page', 'Round Multiplier builds during a single spin', 'Hand of God and Wrath of God are named feature states', 'Free Spins let the player choose a god that assists on non-winning spins', 'Clear the Grid bonus during Free Spins awards 100× the bet'],
      de: ['Grid-Slot-Format; Rastergröße und Auszahlungstabelle sind auf der geprüften Seite nicht genannt', 'Der Round-Multiplikator baut sich innerhalb eines Spins auf', 'Hand of God und Wrath of God sind benannte Feature-Zustände', 'Während der Freispiele wird ein Gott gewählt, der bei nicht gewinnenden Spins hilft', 'Der Clear-the-Grid-Bonus während der Freispiele gewährt 100× den Einsatz']
    },
    mechanics: [
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'feature-collectors', en: 'Feature interactions', de: 'Feature-Kombinationen' }
    ],
    sourceUrl: 'https://www.playngo.com/games/rise-of-olympus',
    sourceLabel: "Play'n GO — Rise of Olympus official game page",
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'The profile records the game type, features and named bonus value visible on the provider page. RTP, volatility, grid dimensions and a general maximum payout are not stated in that source.',
      de: 'Das Profil übernimmt Spieltyp, Funktionen und den benannten Bonuswert von der Anbieterseite. RTP, Volatilität, Rastergröße und ein allgemeiner Maximalgewinn werden dort nicht angegeben.'
    }
  },
  {
    slug: 'temple-tumble',
    name: 'Temple Tumble',
    provider: 'Relax Gaming',
    providerSlug: 'relax-gaming',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '6 × 6 grid', de: '6 × 6-Raster' },
    paylines: { en: '46,656 ways to win (provider-listed)', de: '46.656 Gewinnwege (Anbieterangabe)' },
    providerRtp: '90.00% (German game ID)',
    rtpNote: {
      en: 'Relax Gaming lists 90.00% as German RTP and names the German GameID templetumble_90. The same page also lists an alternative UK GameID templetumble_92 but does not state its RTP alongside that ID. This is not a universal casino setting.',
      de: 'Relax Gaming nennt 90,00 % als deutschen RTP und führt die deutsche GameID templetumble_90 auf. Dieselbe Seite nennt außerdem die alternative UK-GameID templetumble_92, weist dieser ID aber keinen RTP-Wert ausdrücklich zu. Dies ist keine allgemeine Casino-Einstellung.'
    },
    maxWin: null,
    gameMath: {
      en: '6×6 video slot with 46,656 ways to win. The provider page lists a German RTP of 90.00%, German GameID templetumble_90, alternative UK GameID templetumble_92 and a published bet range of €0.20–€100. In Free Spins, the player chooses between three hidden underground worlds.',
      de: '6×6-Video-Slot mit 46.656 Gewinnwegen. Die Anbieterseite nennt 90,00 % deutschen RTP, die deutsche GameID templetumble_90, die alternative UK-GameID templetumble_92 und einen veröffentlichten Einsatzbereich von 0,20 € bis 100 €. Während der Freispiele wird zwischen drei verborgenen unterirdischen Welten gewählt.'
    },
    volatility: { en: 'Not stated in the provider product page reviewed', de: 'Auf der geprüften Produktseite des Anbieters nicht angegeben' },
    summary: {
      en: 'A 6×6 ways slot whose Free Spins feature lets the player choose between three hidden worlds.',
      de: 'Ein 6×6-Slot mit Gewinnwegen, bei dem während der Freispiele zwischen drei verborgenen Welten gewählt wird.'
    },
    features: {
      en: ['6×6 grid and 46,656 ways to win', 'Free Spins offer a choice between three hidden underground worlds', 'Provider lists German RTP and a separate German GameID', 'An alternative UK GameID is listed separately', 'Published bet range: €0.20–€100'],
      de: ['6×6-Raster und 46.656 Gewinnwege', 'Die Freispiele bieten eine Wahl zwischen drei verborgenen unterirdischen Welten', 'Der Anbieter nennt deutschen RTP und eine separate deutsche GameID', 'Eine alternative UK-GameID wird gesondert aufgeführt', 'Veröffentlichter Einsatzbereich: 0,20 €–100 €']
    },
    mechanics: [
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' }
    ],
    sourceUrl: 'https://www.relax-gaming.com/products/casino/templetumble',
    sourceLabel: 'Relax Gaming — Temple Tumble official product page',
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'The RTP is explicitly scoped to the German GameID. Do not infer that the alternative UK GameID has the same RTP or that all casino builds use either listed value.',
      de: 'Der RTP ist ausdrücklich der deutschen GameID zugeordnet. Daraus folgt weder, dass die alternative UK-GameID denselben RTP hat, noch dass alle Casino-Versionen einen der beiden Werte verwenden.'
    }
  },
  {
    slug: 'money-train-3',
    name: 'Money Train 3',
    provider: 'Relax Gaming',
    providerSlug: 'relax-gaming',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: 'Feature-led slot; reel dimensions not stated', de: 'Feature-orientierter Slot; Walzenmaße nicht angegeben' },
    paylines: { en: '40 fixed lines (provider-listed)', de: '40 feste Gewinnlinien (Anbieterangabe)' },
    providerRtp: '90.00% (German) / 94.00% (alternative RTP)',
    rtpNote: {
      en: 'Relax Gaming lists 90.00% German RTP and a separate 94.00% alternative RTP. The page also lists alternative UK GameID moneytrain3_92. The published values are variants, not proof of the setting used by a particular casino.',
      de: 'Relax Gaming nennt 90,00 % deutschen RTP und einen separaten alternativen RTP von 94,00 %. Außerdem führt die Seite die alternative UK-GameID moneytrain3_92 auf. Die veröffentlichten Werte sind Varianten und kein Nachweis der Einstellung eines bestimmten Casinos.'
    },
    maxWin: '100,000×',
    gameMath: {
      en: '40 fixed lines; provider-stated win potential up to 100,000× the bet. The product page lists German RTP 90.00%, alternative RTP 94.00%, min/max bets €0.10/€10 and four Bonus Buy options: 100×, 2 Spin Bonus, 1 Spin Bonus and 500× Persistent Bonus.',
      de: '40 feste Gewinnlinien; der Anbieter nennt ein Gewinnpotenzial bis zum 100.000-Fachen des Einsatzes. Die Produktseite führt 90,00 % deutschen RTP, 94,00 % alternativen RTP, Mindest-/Höchsteinsatz von 0,10 €/10 € und vier Bonuskauf-Optionen auf: 100×, 2 Spin Bonus, 1 Spin Bonus und 500× Persistent Bonus.'
    },
    volatility: { en: 'Not stated in the provider product page reviewed', de: 'Auf der geprüften Produktseite des Anbieters nicht angegeben' },
    summary: {
      en: 'A feature-heavy Money Train sequel with 40 fixed lines, persistent bonus systems and a provider-stated 100,000× potential win.',
      de: 'Eine feature-reiche Money-Train-Fortsetzung mit 40 festen Gewinnlinien, persistenten Bonus-Systemen und einem vom Anbieter genannten Gewinnpotenzial von 100.000×.'
    },
    features: {
      en: ['40 fixed paylines', 'Necromancer, Sniper, Collector and Collector-Payer return with persistent features', 'Persistent Shapeshifter can transform into another feature', 'Absorber gathers multipliers; Tommy Gun targets a symbol type', 'Provider-stated potential win up to 100,000×'],
      de: ['40 feste Gewinnlinien', 'Necromancer, Sniper, Collector und Collector-Payer kehren mit persistenten Funktionen zurück', 'Persistent Shapeshifter kann sich in eine andere Funktion verwandeln', 'Absorber sammelt Multiplikatoren; Tommy Gun zielt auf einen Symboltyp', 'Vom Anbieter genanntes Gewinnpotenzial bis 100.000×']
    },
    mechanics: [
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'symbol-transform', en: 'Symbol transformation', de: 'Symboltransformation' },
      { slug: 'collectors', en: 'Collection mechanics', de: 'Sammelmechaniken' },
      { slug: 'feature-collectors', en: 'Feature interactions', de: 'Feature-Kombinationen' }
    ],
    sourceUrl: 'https://www.relax-gaming.com/products/casino/moneytrain3',
    sourceLabel: 'Relax Gaming — Money Train 3 official product page',
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'RTP variants, bet range, line count and potential win are transcribed from Relax Gaming. The page does not identify which RTP variant a particular casino enables.',
      de: 'RTP-Varianten, Einsatzbereich, Gewinnlinienzahl und Gewinnpotenzial wurden von Relax Gaming übernommen. Die Seite weist nicht aus, welche RTP-Variante ein bestimmtes Casino aktiviert.'
    }
  },
  {
    slug: 'nitropolis-4',
    name: 'Nitropolis 4',
    provider: 'ELK Studios',
    providerSlug: 'elk-studios',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '6 reels × 4 rows', de: '6 Walzen × 4 Reihen' },
    paylines: { en: 'Expanding reels and Both Ways feature; line count not stated', de: 'Erweiterbare Walzen und Both-Ways-Funktion; Gewinnlinienzahl nicht angegeben' },
    providerRtp: null,
    rtpNote: {
      en: 'The ELK Studios product page reviewed lists the features and win potential but does not state an RTP percentage.',
      de: 'Die geprüfte Produktseite von ELK Studios nennt Funktionen und Gewinnpotenzial, aber keinen RTP-Prozentsatz.'
    },
    maxWin: '50,000×',
    gameMath: {
      en: '6 reels × 4 rows with provider-stated potential up to 50,000× the bet. Three or more Bonus symbols trigger Free Spins with sticky Nitro Reels. A combination of Bonus and Super Bonus symbols triggers the Super Bonus with Max Rows and Both Ways activated. Nitro Multipliers multiply wins in view and can multiply each other.',
      de: '6 Walzen × 4 Reihen mit einem vom Anbieter genannten Gewinnpotenzial bis zum 50.000-Fachen des Einsatzes. Mindestens 3 Bonus-Symbole lösen Freispiele mit Sticky Nitro Reels aus. Eine Kombination aus Bonus- und Super-Bonus-Symbolen startet den Super-Bonus mit aktivierten Max Rows und Both Ways. Nitro-Multiplikatoren vervielfachen sichtbare Gewinne und können sich gegenseitig multiplizieren.'
    },
    volatility: { en: 'Not stated in the provider game page reviewed', de: 'Auf der geprüften Spieleseite des Anbieters nicht angegeben' },
    summary: {
      en: 'A 6×4 drilling slot with Nitro Booster features, sticky Nitro Reels, expanding rows and compounding multipliers.',
      de: 'Ein Bohr-Slot mit 6×4-Raster, Nitro-Booster-Funktionen, Sticky Nitro Reels, erweiterbaren Reihen und sich multiplizierenden Multiplikatoren.'
    },
    features: {
      en: ['Six reels and four rows', 'Eight Nitro Booster feature types can be triggered randomly', 'Three or more Bonus symbols trigger Free Spins', 'Nitro Reels remain sticky through the free-spins feature', 'Nitro Multipliers can multiply one another', 'Provider-stated potential win up to 50,000×'],
      de: ['Sechs Walzen und vier Reihen', 'Acht Nitro-Booster-Funktionstypen können zufällig ausgelöst werden', 'Mindestens drei Bonus-Symbole lösen Freispiele aus', 'Nitro Reels bleiben während der Freispiele sticky', 'Nitro-Multiplikatoren können sich gegenseitig multiplizieren', 'Vom Anbieter genanntes Gewinnpotenzial bis 50.000×']
    },
    mechanics: [
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 'grid-expansion', en: 'Grid expansion', de: 'Raster-Erweiterung' },
      { slug: 'sticky-reels', en: 'Sticky reels', de: 'Sticky Reels' }
    ],
    sourceUrl: 'https://www.elk-studios.com/games/nitropolis-4/',
    sourceLabel: 'ELK Studios — Nitropolis 4 official game page',
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'The grid, named features and 50,000× potential are taken from the ELK Studios page. RTP and volatility are not stated there.',
      de: 'Raster, benannte Funktionen und Gewinnpotenzial von 50.000× stammen von der Seite von ELK Studios. RTP und Volatilität werden dort nicht angegeben.'
    }
  },
  {
    slug: 'oxygen-3',
    name: 'Oxygen 3',
    provider: 'ELK Studios',
    providerSlug: 'elk-studios',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '6 columns × 7 rows', de: '6 Spalten × 7 Reihen' },
    paylines: { en: 'Grid-based drops; payline count not stated', de: 'Rasterbasierte Drops; Gewinnlinienzahl nicht angegeben' },
    providerRtp: null,
    rtpNote: {
      en: 'The official ELK Studios page reviewed does not state an RTP percentage.',
      de: 'Die geprüfte offizielle Seite von ELK Studios nennt keinen RTP-Prozentsatz.'
    },
    maxWin: '25,000×',
    gameMath: {
      en: '6 columns × 7 rows and provider-stated potential up to 25,000× the bet. Multipliers build on symbol positions when wins repeat there; Multiplier Strike can add multipliers on any drop. Three Bonus symbols trigger a bonus game with an Oxygen Meter that upgrades a cluster of multipliers when filled.',
      de: '6 Spalten × 7 Reihen und ein vom Anbieter genanntes Gewinnpotenzial bis zum 25.000-Fachen des Einsatzes. Multiplikatoren bauen sich auf Symbolpositionen auf, wenn dort wiederholt Gewinne entstehen; Multiplier Strike kann bei jedem Drop weitere Multiplikatoren platzieren. Drei Bonus-Symbole starten ein Bonusspiel mit Oxygen Meter, das bei vollständiger Füllung einen Multiplikator-Cluster verbessert.'
    },
    volatility: { en: 'Not stated in the provider game page reviewed', de: 'Auf der geprüften Spieleseite des Anbieters nicht angegeben' },
    summary: {
      en: 'A 6×7 underwater slot with position-based multipliers, special Wilds and a Clam feature that can trigger redrops, moving Wilds or symbol removal.',
      de: 'Ein Unterwasser-Slot mit 6×7-Raster, positionsbasierten Multiplikatoren, besonderen Wilds und einer Clam-Funktion für Redrops, bewegliche Wilds oder Symbolentfernung.'
    },
    features: {
      en: ['The Clam can trigger Pearl redrops, a moving Squid Wild or a Starfish that removes symbols and raises multipliers', 'Exploding Wild and Blaster Wild have distinct effects', 'Three Bonus symbols trigger a bonus game', 'The Oxygen Meter upgrades a cluster of multipliers when filled', 'Provider-stated potential win up to 25,000×'],
      de: ['The Clam kann Pearl-Redrops, ein bewegliches Squid-Wild oder einen Starfish auslösen, der Symbole entfernt und Multiplikatoren erhöht', 'Exploding Wild und Blaster Wild haben unterschiedliche Effekte', 'Drei Bonus-Symbole starten ein Bonusspiel', 'Das Oxygen Meter verbessert bei vollständiger Füllung einen Multiplikator-Cluster', 'Vom Anbieter genanntes Gewinnpotenzial bis 25.000×']
    },
    mechanics: [
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' },
      { slug: 'cascades', en: 'Cascading symbols', de: 'Kaskadierende Symbole' },
      { slug: 'feature-collectors', en: 'Feature interactions', de: 'Feature-Kombinationen' }
    ],
    sourceUrl: 'https://www.elk-studios.com/games/oxygen-3/',
    sourceLabel: 'ELK Studios — Oxygen 3 official game page',
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'The 6×7 grid, feature names and potential win are transcribed from ELK Studios. The source does not state RTP or volatility.',
      de: '6×7-Raster, Funktionsnamen und Gewinnpotenzial wurden von ELK Studios übernommen. Die Quelle nennt weder RTP noch Volatilität.'
    }
  },
  {
    slug: 'razor-shark',
    name: 'Razor Shark',
    provider: 'Push Gaming',
    providerSlug: 'push-gaming',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels × 4 rows', de: '5 Walzen × 4 Reihen' },
    paylines: { en: '20 paylines', de: '20 Gewinnlinien' },
    providerRtp: '96.70% / 94.06%',
    rtpNote: {
      en: 'Push Gaming lists 96.70% and 94.06% RTP variants and explicitly says RTP may vary by casino. The exact value for a casino version must be checked in its game panel or loading screen.',
      de: 'Push Gaming nennt RTP-Varianten von 96,70 % und 94,06 % und weist ausdrücklich darauf hin, dass der RTP je nach Casino variieren kann. Der konkrete Wert muss im Spiel-Informationsfenster oder Ladebildschirm des Casinos geprüft werden.'
    },
    maxWin: null,
    providerMaximum: { label: { en: 'Razor Reveal instant multiplier range', de: 'Sofort-Multiplikatorbereich bei Razor Reveal' }, value: '1×–2,500×' },
    gameMath: {
      en: '5×4 layout with 20 paylines. Mystery Stacks appear in stacks of four and can trigger Nudge and Reveal. The Golden Shark triggers Razor Reveal, turning mystery symbols into mini-reels with instant multipliers from 1× to 2,500×. Three or more Scatters trigger Free Games; extra Scatters enhance the feature. During Free Games, reels 2 and 4 fill with Mystery symbols that nudge down and increase win multipliers.',
      de: '5×4-Raster mit 20 Gewinnlinien. Mystery Stacks erscheinen in Viererblöcken und können Nudge and Reveal auslösen. Der Golden Shark startet Razor Reveal und verwandelt Mystery-Symbole in Mini-Walzen mit Sofort-Multiplikatoren von 1× bis 2.500×. Mindestens drei Scatter lösen Free Games aus; zusätzliche Scatter verbessern die Funktion. Während Free Games füllen Mystery-Symbole Walze 2 und 4, rücken nach unten und erhöhen Gewinnmultiplikatoren.'
    },
    volatility: { en: 'Described by Push Gaming as high volatility', de: 'Von Push Gaming als hohe Volatilität beschrieben' },
    summary: {
      en: 'A 5×4 underwater slot with Mystery Stacks, a Golden Shark reveal feature and nudging mystery reels during Free Games.',
      de: 'Ein Unterwasser-Slot mit 5×4-Raster, Mystery Stacks, Golden-Shark-Reveal-Funktion und nachrückenden Mystery-Walzen während Free Games.'
    },
    features: {
      en: ['20 paylines and four-symbol Mystery Stacks', 'Golden Shark triggers Razor Reveal and mini-reels', 'Razor Reveal multipliers range from 1× to 2,500×', 'Three or more Scatters trigger Free Games', 'Mystery symbols on reels 2 and 4 nudge down and raise multipliers'],
      de: ['20 Gewinnlinien und vier Symbole hohe Mystery Stacks', 'Golden Shark löst Razor Reveal und Mini-Walzen aus', 'Razor-Reveal-Multiplikatoren reichen von 1× bis 2.500×', 'Mindestens drei Scatter lösen Free Games aus', 'Mystery-Symbole auf Walze 2 und 4 rücken nach unten und erhöhen Multiplikatoren']
    },
    mechanics: [
      { slug: 'paylines', en: 'Paylines', de: 'Gewinnlinien' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'free-spins', en: 'Free games', de: 'Free Games' },
      { slug: 'nudge-reveal', en: 'Nudge and reveal', de: 'Nudge und Reveal' }
    ],
    sourceUrl: 'https://www.pushgaming.com/games/razor-shark.html',
    sourceLabel: 'Push Gaming — Razor Shark official game page',
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'The RTP variants and high-volatility label are provider-published; Push Gaming says the RTP can vary by casino. The 2,500× figure is the Razor Reveal instant-multiplier range, not an overall maximum game win.',
      de: 'RTP-Varianten und die Einstufung als hohe Volatilität stammen vom Anbieter; Push Gaming weist auf casinoabhängige RTP-Werte hin. Die 2.500× bezeichnen den Sofort-Multiplikator bei Razor Reveal und nicht den allgemeinen Maximalgewinn des Spiels.'
    }
  },
  {
    slug: 'sword-of-khans-reborn',
    name: 'Sword of Khans – Reborn',
    provider: 'Thunderkick',
    providerSlug: 'thunderkick',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels; row count not stated', de: '5 Walzen; Reihenanzahl nicht angegeben' },
    paylines: { en: '10 paylines', de: '10 Gewinnlinien' },
    providerRtp: '95.36%',
    rtpNote: {
      en: '95.36% is the RTP displayed on Thunderkick’s official game page. It is a provider reference and is not verified against a particular casino build.',
      de: '95,36 % ist der auf der offiziellen Spieleseite von Thunderkick angezeigte RTP-Wert. Er ist eine Anbieterreferenz und wurde nicht mit einer bestimmten Casino-Version abgeglichen.'
    },
    maxWin: null,
    providerMaximum: { label: { en: 'Max exposure', de: 'Max Exposure' }, value: '10,000×' },
    gameMath: {
      en: 'Five reels and 10 paylines. Thunderkick lists 95.36% RTP, High volatility and max exposure of 10,000×. The Bonus Game unlocks Free Spins with retriggers, Expanding Symbols and increasing multipliers.',
      de: 'Fünf Walzen und 10 Gewinnlinien. Thunderkick nennt 95,36 % RTP, hohe Volatilität und Max Exposure von 10.000×. Das Bonusspiel schaltet Freispiele mit Retriggern, expandierenden Symbolen und steigenden Multiplikatoren frei.'
    },
    volatility: { en: 'High (provider-stated)', de: 'Hoch (Anbieterangabe)' },
    summary: {
      en: 'A five-reel mythological slot with retriggering Free Spins, Expanding Symbols and increasing multipliers.',
      de: 'Ein mythologischer Slot mit fünf Walzen, erneut auslösbaren Freispielen, expandierenden Symbolen und steigenden Multiplikatoren.'
    },
    features: {
      en: ['Five reels and 10 paylines', 'Bonus Game unlocks Free Spins', 'Free Spins can retrigger', 'Expanding Symbols and increasing multipliers', 'Provider lists 10,000× max exposure'],
      de: ['Fünf Walzen und 10 Gewinnlinien', 'Das Bonusspiel schaltet Freispiele frei', 'Freispiele können erneut ausgelöst werden', 'Expandierende Symbole und steigende Multiplikatoren', 'Der Anbieter nennt 10.000× Max Exposure']
    },
    mechanics: [
      { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
      { slug: 're-triggers', en: 'Retriggers', de: 'Retrigger' },
      { slug: 'expanding-symbols', en: 'Expanding symbols', de: 'Expandierende Symbole' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' }
    ],
    sourceUrl: 'https://www.thunderkick.com/games/sword-of-khans-reborn/',
    sourceLabel: 'Thunderkick — Sword of Khans – Reborn official game page',
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'RTP, volatility and max exposure are taken from Thunderkick. Max exposure is not presented as the game’s maximum payout.',
      de: 'RTP, Volatilität und Max Exposure stammen von Thunderkick. Max Exposure wird nicht als maximaler Spielgewinn dargestellt.'
    }
  },
  {
    slug: 'midas-golden-touch-2',
    name: 'Midas Golden Touch 2',
    provider: 'Thunderkick',
    providerSlug: 'thunderkick',
    format: { en: 'Video slot', de: 'Video-Slot' },
    grid: { en: '5 reels × 3 rows', de: '5 Walzen × 3 Reihen' },
    paylines: { en: '15 paylines', de: '15 Gewinnlinien' },
    providerRtp: '94.27%',
    rtpNote: {
      en: '94.27% is the RTP displayed on Thunderkick’s official game page. It is a provider reference, not a verified casino-specific configuration.',
      de: '94,27 % ist der auf der offiziellen Spieleseite von Thunderkick angezeigte RTP-Wert. Er ist eine Anbieterreferenz und keine bestätigte casino-spezifische Konfiguration.'
    },
    maxWin: null,
    providerMaximum: { label: { en: 'Max exposure', de: 'Max Exposure' }, value: '15,000×' },
    gameMath: {
      en: '3×5 layout with 15 paylines. Thunderkick lists RTP 94.27%, Medium volatility and max exposure of 15,000×. Named features include Multiplier Wilds, Gift of Midas, Sticky Respins and an Epic Wild.',
      de: '3×5-Raster mit 15 Gewinnlinien. Thunderkick nennt 94,27 % RTP, mittlere Volatilität und Max Exposure von 15.000×. Zu den benannten Funktionen gehören Multiplier Wilds, Gift of Midas, Sticky Respins und ein Epic Wild.'
    },
    volatility: { en: 'Medium (provider-stated)', de: 'Mittel (Anbieterangabe)' },
    summary: {
      en: 'A five-reel Midas sequel with Multiplier Wilds, Gift of Midas and a bonus game featuring Sticky Respins.',
      de: 'Eine Midas-Fortsetzung mit fünf Walzen, Multiplier Wilds, Gift of Midas und einem Bonusspiel mit Sticky Respins.'
    },
    features: {
      en: ['5×3 layout and 15 paylines', 'Multiplier Wilds', 'Gift of Midas feature', 'Bonus Game with Sticky Respins and an Epic Wild', 'Provider lists 15,000× max exposure'],
      de: ['5×3-Raster und 15 Gewinnlinien', 'Multiplier Wilds', 'Gift-of-Midas-Funktion', 'Bonusspiel mit Sticky Respins und einem Epic Wild', 'Der Anbieter nennt 15.000× Max Exposure']
    },
    mechanics: [
      { slug: 'paylines', en: 'Paylines', de: 'Gewinnlinien' },
      { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
      { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' },
      { slug: 'respins', en: 'Respins', de: 'Respins' }
    ],
    sourceUrl: 'https://www.thunderkick.com/games/midas-golden-touch-2/',
    sourceLabel: 'Thunderkick — Midas Golden Touch 2 official game page',
    checkedOn: '2026-11-19',
    evidenceNote: {
      en: 'RTP, volatility, line count and max exposure are published by Thunderkick. Max exposure is distinct from a maximum payout.',
      de: 'RTP, Volatilität, Gewinnlinienzahl und Max Exposure werden von Thunderkick veröffentlicht. Max Exposure ist nicht mit einem maximalen Gewinn gleichzusetzen.'
    }
  },

];

export type ProviderRecord = {
  slug: string;
  name: string;
  websiteUrl: string;
  summary: { en: string; de: string };
  scopeNote: { en: string; de: string };
};

export const providers: ProviderRecord[] = [
  { slug: 'pragmatic-play', name: 'Pragmatic Play', websiteUrl: 'https://www.pragmaticplay.com/', summary: { en: 'Provider-source profiles for cascading slots, pay-anywhere wins and multiplier features.', de: 'Anbieterbasierte Spielprofile zu Kaskaden, Pay-Anywhere-Gewinnen und Multiplikator-Funktionen.' }, scopeNote: { en: 'The current catalogue includes Gates of Olympus, Sweet Bonanza, The Dog House, Big Bass Bonanza and Big Bass Bonanza 1000. It is a selection of titles, not a complete studio catalogue.', de: 'Der aktuelle Katalog enthält Gates of Olympus, Sweet Bonanza, The Dog House, Big Bass Bonanza und Big Bass Bonanza 1000. Es handelt sich um eine Auswahl, nicht um das vollständige Spieleangebot des Studios.' } },
  { slug: 'netent', name: 'NetEnt', websiteUrl: 'https://netent.com/', summary: { en: 'Classic video-slot profiles with published reference RTP, hit-frequency and payline data where available.', de: 'Profile klassischer Video-Slots mit veröffentlichten RTP-, Trefferhäufigkeits- und Gewinnlinien-Referenzwerten, sofern verfügbar.' }, scopeNote: { en: 'The current catalogue includes Starburst, Gonzo’s Quest and Dead or Alive. Values are provider references and may not match a casino’s selected game configuration.', de: 'Der aktuelle Katalog enthält Starburst, Gonzo’s Quest und Dead or Alive. Die Werte sind Anbieterreferenzen und müssen nicht der im Casino gewählten Spielkonfiguration entsprechen.' } },
  { slug: 'play-n-go', name: "Play'n GO", websiteUrl: 'https://www.playngo.com/', summary: { en: 'Mechanics-led game profiles, including expanding symbols, free spins and cluster-based grids.', de: 'Mechanik-orientierte Spielprofile mit expandierenden Symbolen, Freispielen und Cluster-Rastern.' }, scopeNote: { en: 'The current catalogue includes Book of Dead, Reactoonz and Rise of Olympus. Game rules are taken from the publisher’s public game pages and guides.', de: 'Der aktuelle Katalog enthält Book of Dead, Reactoonz und Rise of Olympus. Die Spielregeln stammen aus den öffentlichen Spieleseiten und Leitfäden des Anbieters.' } },
  { slug: 'relax-gaming', name: 'Relax Gaming', websiteUrl: 'https://www.relax-gaming.com/', summary: { en: 'A source profile of feature-heavy slot systems, Scatter Pays and bonus feature combinations.', de: 'Ein Quellenprofil zu feature-reichen Slot-Systemen, Scatter Pays und kombinierten Bonusfunktionen.' }, scopeNote: { en: 'The current catalogue includes Temple Tumble, Money Train 3 and Money Train 4. Bet limits and maximum-win figures are shown only as published on the official product page.', de: 'Der aktuelle Katalog enthält Temple Tumble, Money Train 3 und Money Train 4. Einsatzlimits und Maximalgewinn-Angaben werden nur so wiedergegeben, wie sie auf der offiziellen Produktseite veröffentlicht sind.' } },
  { slug: 'elk-studios', name: 'ELK Studios', websiteUrl: 'https://www.elk-studios.com/', summary: { en: 'A grid-based game profile featuring CollectR, grid expansion and symbol-upgrade mechanics.', de: 'Ein rasterbasiertes Spielprofil mit CollectR, Raster-Erweiterung und Symbol-Upgrades.' }, scopeNote: { en: 'The current catalogue includes Pirots 3, Nitropolis 4 and Oxygen 3. The 10,000× potential is a provider statement, not a prediction or expected result.', de: 'Der aktuelle Katalog enthält Pirots 3, Nitropolis 4 und Oxygen 3. Das Potenzial von 10.000× ist eine Anbieterangabe, keine Prognose oder erwartetes Ergebnis.' } },
  { slug: 'push-gaming', name: 'Push Gaming', websiteUrl: 'https://www.pushgaming.com/', summary: { en: 'A source profile of cascading cluster mechanics and game-specific RTP variants.', de: 'Ein Quellenprofil zu kaskadierenden Cluster-Mechaniken und spielbezogenen RTP-Varianten.' }, scopeNote: { en: 'The current catalogue includes Jammin’ Jars and Razor Shark. Push Gaming explicitly says its RTP may vary by casino and points players to the game information panel or loading screen.', de: 'Der aktuelle Katalog enthält Jammin’ Jars und Razor Shark. Push Gaming weist ausdrücklich darauf hin, dass der RTP je nach Casino variieren kann, und verweist auf das Spiel-Informationsfenster oder den Ladebildschirm.' } },
  { slug: 'thunderkick', name: 'Thunderkick', websiteUrl: 'https://www.thunderkick.com/', summary: { en: 'A game profile featuring a six-reel grid, Mystery Scatter and a free-spins bonus feature.', de: 'Ein Spielprofil mit sechs Walzen, Mystery Scatter und einer Freispiele-Bonusfunktion.' }, scopeNote: { en: 'The current catalogue includes Pink Elephants, Sword of Khans – Reborn and Midas Golden Touch 2. RTP, volatility and max exposure are transcribed from the official game page and are not verified against individual casinos.', de: 'Der aktuelle Katalog enthält Pink Elephants, Sword of Khans – Reborn und Midas Golden Touch 2. RTP, Volatilität und Max Exposure wurden von der offiziellen Spieleseite übernommen und nicht mit einzelnen Casinos abgeglichen.' } }
];

export const mechanics = [
  { slug: 'tumble', en: 'Tumbling reels', de: 'Kaskaden' },
  { slug: 'multipliers', en: 'Multipliers', de: 'Multiplikatoren' },
  { slug: 'free-spins', en: 'Free spins', de: 'Freispiele' },
  { slug: 'pay-anywhere', en: 'Pay anywhere', de: 'Gewinne überall' },
  { slug: 'wilds', en: 'Wild symbols', de: 'Wild-Symbole' },
  { slug: 'respins', en: 'Respins', de: 'Respins' },
  { slug: 'paylines', en: 'Paylines', de: 'Gewinnlinien' },
  { slug: 'avalanche', en: 'Avalanche', de: 'Avalanche' },
  { slug: 'cascades', en: 'Cascading symbols', de: 'Kaskadierende Symbole' },
  { slug: 'expanding-symbols', en: 'Expanding symbols', de: 'Expandierende Symbole' },
  { slug: 'cluster-pays', en: 'Cluster pays', de: 'Cluster-Gewinne' },
  { slug: 'scatter-pays', en: 'Scatter Pays', de: 'Scatter Pays' },
  { slug: 'feature-collectors', en: 'Feature interactions', de: 'Feature-Kombinationen' },
  { slug: 'grid-expansion', en: 'Grid expansion', de: 'Raster-Erweiterung' },
  { slug: 'symbol-upgrades', en: 'Symbol upgrades', de: 'Symbol-Upgrades' },
  { slug: 'collectors', en: 'Collectors', de: 'Sammelmechaniken' },
  { slug: 'rainbow-feature', en: 'Rainbow feature', de: 'Rainbow-Funktion' },
  { slug: 'mystery-scatter', en: 'Mystery Scatter', de: 'Mystery Scatter' },
  { slug: 'symbol-transform', en: 'Symbol transformation', de: 'Symboltransformation' },
  { slug: 're-triggers', en: 'Retriggers', de: 'Retrigger' },
  { slug: 'sticky-wilds', en: 'Sticky Wilds', de: 'Sticky Wilds' },
  { slug: 'sticky-reels', en: 'Sticky reels', de: 'Sticky Reels' },
  { slug: 'nudge-reveal', en: 'Nudge and reveal', de: 'Nudge und Reveal' }
];

export function getSlot(slug: string): SlotRecord | undefined {
  return slots.find((slot) => slot.slug === slug);
}
