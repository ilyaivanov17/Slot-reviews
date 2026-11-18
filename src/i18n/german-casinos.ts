export interface GermanCasinoCopy {
  intro: string;
  operator: string;
  regulatorStatus: string;
  regulatorySummary: string;
  scopeNote: string;
  product: string;
  games: string;
  payments: string;
  bonuses: string;
  support: string;
  saferPlay: string;
  languages: string;
  enforcement?: string;
  entityRoles?: Record<string, string>;
}

export const germanCasinoCopy: Record<string, GermanCasinoCopy> = {
  '888casino': {
    intro: 'Eine internationale Casino-Marke mit verschiedenen Betreibergesellschaften und regulatorischen Regelungen für unterschiedliche Kundengruppen und Regionen.',
    operator: 'Der Vertragspartner hängt vom Standort und vom genutzten Produkt ab. Der Anbieter nennt unter anderem 888 UK Limited, Virtual Digital Services Limited, Virtual Global Digital Services Limited und 888 Eire Limited. Das öffentliche irische B2C-Register führt außerdem 888 EIRE LTD unter dem Registereintrag a-1090. Diese Gesellschaften dürfen nicht zu einem vermeintlich einheitlichen Lizenzinhaber zusammengefasst werden.',
    regulatorStatus: 'Mehrere Registereinträge – jeweils nur für die genannte Gesellschaft und den jeweiligen Markt',
    regulatorySummary: 'Die UK Gambling Commission führt 888 UK Limited (Konto 39028) mit einer aktiven Remote-Casino-Lizenz. Die Malta Gaming Authority führt Virtual Digital Services Limited unter MGA/CRP/121/2006-09 als lizenziert und nennt 888casino.com im Zertifikat. Das aktuelle Gibraltar-Register führt Virtual Global Digital Services Limited; die veröffentlichte Markenliste nennt RGL 112 (Gaming Operator), RGL 113 (Bookmaker) und die Marke 888 Casino. In Irland führt das GRAI-Register 888 EIRE LTD unter a-1090. Die aktuelle Lizenzierungsseite des Anbieters nennt für 888 Eire Limited die Remote-Betting-Lizenz GRAI-1090-RB-26-0001 für Sportsbook und Gibraltar RGL 112 für Casino/Poker; die irische Sportsbook-Nutzungsvereinbarung bestätigt die GRAI-Nummer und Gesellschaft 126470. Das Gibraltar-Marken-PDF nennt Virtual Global Digital Services Limited separat unter RGL 112/113, sodass die Casino/Poker-Zuordnung von 888 Eire Limited weiterhin als Anbieterangabe und nicht als eigenständig abgeglichener Registereintrag dargestellt wird.',
    scopeNote: 'Die aktuelle Lizenzierungsseite des Anbieters nennt 888 Eire Limited (Handelsregisternummer 126470) als irische Gesellschaft für Sportsbook sowie Casino/Poker: GRAI-1090-RB-26-0001 für Sportsbook und Gibraltar RGL 112 für Casino/Poker. Die irische Sportsbook-Nutzungsvereinbarung bestätigt Gesellschaftsnummer und GRAI-Lizenznummer. Das Gibraltar-PDF zu zugelassenen Marken nennt separat Virtual Global Digital Services Limited unter RGL 112/113 und die Marke 888 Casino, führt 888 Eire Limited aber nicht als eigene Zeile. Die Casino/Poker-Zuordnung zu RGL 112 bleibt deshalb als aktuelle Anbieterangabe gekennzeichnet; die Beziehung zwischen beiden Gesellschaftseinträgen ist anhand der zugänglichen Gibraltar-Veröffentlichung nicht abschließend geklärt.',
    product: 'Die Unternehmensgruppe bietet je nach Region Casino- und Pokerprodukte an. Produktangebot, Vertragspartner und Website-Version können sich nach dem Standort unterscheiden.',
    games: 'Die öffentliche Website zeigt eine Casino-Lobby. Die konkreten Titel, Spieleanbieter, Live-Casino-Auswahl und Verfügbarkeit wurden nicht für alle regionalen Versionen unabhängig geprüft.',
    payments: 'Der Anbieter veröffentlicht einen Auszahlungsleitfaden und erklärt, dass die Dauer von der gewählten Zahlungsmethode abhängt. Zusätzliche Autorisierungs- oder Dokumentenprüfungen können verlangt werden. Aktuelle Kassenoptionen und Limits müssen auf der passenden regionalen Website geprüft werden.',
    bonuses: 'Das Hilfecenter nennt Aktionen für bestimmte Versionen. Beträge, Teilnahmeberechtigung und Bedingungen sind nicht universell. Eine regionale Aktion ist kein weltweites Angebot.',
    support: 'Die Markenseite wirbt mit Kundendienst rund um die Uhr und Live-Chat. Das ist eine Anbieterangabe; Reaktionszeiten und Servicequalität wurden nicht praktisch getestet.',
    saferPlay: 'Die Marke veröffentlicht Informationen zu verantwortungsvollem Spielen und Unterstützungsangeboten. Die Verfügbarkeit und Funktionsweise konkreter Kontolimits und Sperrwerkzeuge wurden nicht praktisch getestet.',
    languages: 'Der Anbieter erklärt, sein Dienst sei in 18 Sprachen verfügbar. Das ist eine veröffentlichte Anbieterangabe und kein unabhängiger Usability-Test.',
    enforcement: 'Das UKGC-Register dokumentiert für 888 UK Limited drei finanzielle Sanktionen: 23.000 GBP am 19. August 2024 im Zusammenhang mit Kreditkartenregeln, 33.075 GBP am 7. August 2025 zu Kontrollen der Kundenidentifizierung und 86.843 GBP am 18. November 2025 zu Anforderungen bei Meldung und Kontrolle des Selbstausschlusses. Diese Feststellungen betreffen den britischen Lizenzinhaber – nicht automatisch jede 888-Gesellschaft oder jeden Markt.'
  },
  'stake': {
    intro: 'Eine internationale Casino- und Sportwettenmarke. Die offiziellen Curaçao-Unterlagen, die für die Recherche geprüft wurden, enthalten derzeit widersprüchliche Statusangaben.',
    operator: 'Die aktuellen Nutzungsbedingungen von Stake.com nennen Medium Rare N.V. als Betreiber und die Unternehmensnummer 145353. Zahlungsabwicklung kann über andere Gesellschaften der Gruppe erfolgen. Solche Dienstleister sind nicht automatisch der Vertragspartner für das Glücksspielangebot.',
    regulatorStatus: 'Widersprüchliche Angaben der Curaçao Gaming Authority – Status nicht abschließend geklärt',
    regulatorySummary: 'Die Live-Zertifikatsseite der Curaçao Gaming Authority zeigte am 10. November 2026 für Medium Rare N.V. (145353) unter OGL/2024/1451/0918 den Antragsstatus „Granted“ und den Lizenzstatus „Active“; stake.com ist dort als Domain genannt. Das Online-Glücksspielregister der Behörde vom 5. November 2026 führt dieselbe Lizenz dagegen als „Assessment in progress“ und nennt den 9. Juni 2026 als Ablaufdatum. Es klassifiziert den Lizenznehmer als B2C; eine engere Produktkategorie weist diese Registertabelle nicht aus. Die Registerübersicht weist selbst darauf hin, dass ein Eintrag keine aktuelle Gültigkeit garantiert.',
    scopeNote: 'Die geprüften offiziellen Datensätze belegen weder eindeutig eine aktuell gültige Lizenz noch deren Widerruf. Deshalb lösen wir den Widerspruch nicht durch Vermutung auf. Das Zertifikat bezieht sich auf stake.com und Medium Rare N.V.; es ist keine Erlaubnis für jedes Land. Die Stake-Bedingungen nennen die Niederlande und weitere Gebiete als verbotene Jurisdiktionen und untersagen die Umgehung von Standortkontrollen.',
    product: 'Die Marke präsentiert Casino- und Sportwettenprodukte. Welche Produkte tatsächlich angeboten werden dürfen, hängt von Standort, Website-Version und anwendbaren Regeln ab.',
    games: 'Die Casino-Lobby und die dort sichtbaren Anbieter wurden nicht in allen Ländern und Kontoversionen unabhängig getestet. Aus der öffentlichen Darstellung folgt keine Aussage zur Verfügbarkeit in jedem Markt.',
    payments: 'Zahlungsanbieter und verfügbare Methoden können sich nach Region und Konto unterscheiden. Ein praktischer Ein- oder Auszahlungstest wurde nicht durchgeführt; Bearbeitungszeiten werden daher nicht als eigene Beobachtung angegeben.',
    bonuses: 'Aktionen und Bonusbedingungen können je nach Region, Konto und Produkt variieren. Es wird kein Bonusbetrag als global verfügbar dargestellt.',
    support: 'Reaktionszeiten und Qualität des Kundendienstes wurden nicht durch einen dokumentierten Praxistest überprüft.',
    saferPlay: 'Die konkreten Limits, Auszeiten und Selbstausschlussfunktionen wurden nicht praktisch getestet. Nutzer sollten die für ihr Konto und ihren Standort geltenden Regeln prüfen.',
    languages: 'Eine vollständige unabhängige Prüfung aller Sprachfassungen wurde nicht durchgeführt.'
  },
  'betway': {
    intro: 'Eine internationale Wett- und Glücksspielmarke mit länderspezifischen Versionen, unterschiedlichen Gesellschafts- und Lizenzangaben.',
    operator: 'Die veröffentlichten globalen Bedingungen nennen Betway Limited als in Malta registrierte Gesellschaft mit der Registernummer C39710. Regionale Produkte können unter gesonderten Gesellschafts- und Lizenzregelungen laufen.',
    regulatorStatus: 'Aktive britische Remote-Casino-Lizenz für Betway Limited',
    regulatorySummary: 'Die UK Gambling Commission führt Betway Limited (Konto 39372) mit einer aktiven Remote-Casino-Lizenz und nennt betway.com unter den mit diesem Konto verbundenen Domains. Für Irland gibt das GRAI-Register beim Eintrag a-0524 den 30. Juni 2026 als Ausstellungsdatum für die Remote-Betting-Lizenz GRAI-0524-RB-26-0001 an; Betways irische Website nennt für dieselbe Sportwettenlizenz den 1. Juli 2026. Diese eintägige Abweichung bleibt mit Quellenzuordnung bestehen. Die GRAI-Lizenz betrifft Sportwetten, nicht Casino-Spiele. Die Malta Gaming Authority führt MGA/CRP/130/2006 mit Casino- und Wettkategorien.',
    scopeNote: 'Der UKGC-Eintrag bezieht sich auf Betway Limited und den Geltungsbereich Großbritannien. Die irischen GRAI-Angaben betreffen Sportwetten, nicht Casino-Spiele; insbesondere bleibt die Abweichung zwischen dem Registerdatum 30. Juni 2026 und dem Betreiberdatum 1. Juli 2026 ausdrücklich bestehen. Der MGA-Eintrag ist eine eigenständige regulatorische Grundlage. Keiner dieser Nachweise beweist, dass jede Betway-Version in jedem Land zugelassen ist.',
    product: 'Die Marke bietet je nach Markt Sportwetten- und Glücksspielprodukte. Vertragspartner, Lizenz und konkrete Produktpalette sind für die jeweilige Länder-Version zu prüfen.',
    games: 'Die öffentliche Darstellung umfasst Casino- und Wettangebote. Eine vollständige unabhängige Prüfung einzelner Spiele, Anbieter und Live-Angebote liegt nicht für alle regionalen Websites vor.',
    payments: 'Zahlungsarten, Limits und Bearbeitung können sich je nach Standort und Zahlungsmethode unterscheiden. Es wurde keine reale Einzahlung oder Auszahlung durchgeführt.',
    bonuses: 'Die Konditionen von Aktionen können an Land, Konto und Zahlungsmethode gebunden sein. Ein auf einer regionalen Website beworbener Bonus gilt nicht automatisch anderswo.',
    support: 'Die Erreichbarkeit und Qualität des Kundendienstes wurden nicht praktisch getestet.',
    saferPlay: 'Die Marke veröffentlicht Informationen zu Spielerschutz und Kontowerkzeugen. Die konkrete Funktionsweise einzelner Limits und Sperren wurde nicht im Praxistest überprüft.',
    languages: 'Die verfügbaren Sprachen können je nach Website-Version variieren; eine unabhängige Vollprüfung liegt nicht vor.',
    enforcement: 'Die britische Aufsicht verhängte 2020 gegen Betway eine historische finanzielle Sanktion von 11,6 Millionen GBP im Zusammenhang mit Defiziten bei sozialer Verantwortung und Geldwäscheprävention. Diese historische Maßnahme ist von aktuellen Registereinträgen zu unterscheiden und wird der betroffenen Gesellschaft zugeordnet.'
  },
  'leovegas': {
    intro: 'Ein auf die britische Website leovegas.co.uk bezogenes Rechercheprofil. Gesellschaft, Lizenz und Domain werden getrennt von anderen LeoVegas-Angeboten betrachtet.',
    operator: 'Die britischen Bedingungen vom 24. September 2026 nennen LeoVegas Gaming PLC (Unternehmensnummer C59314) als Vertragspartner für leovegas.co.uk und verweisen auf das UKGC-Konto 39198. Dass dieselbe Gesellschaft weitere Marken betreibt, erweitert den Geltungsbereich dieses Profils nicht auf andere Websites.',
    regulatorStatus: 'Aktive Remote-Lizenzen für LeoVegas Gaming PLC / Großbritannien',
    regulatorySummary: 'Das UKGC-Register führt LeoVegas Gaming PLC (Konto 39198) mit aktiven Kategorien für Remote Casino, Remote Bingo und General Betting Standard Remote. Die britischen Bedingungen des Anbieters ordnen leovegas.co.uk dieser Gesellschaft und dem genannten Konto zu.',
    scopeNote: 'Der geprüfte Domain-Eintrag führt leovegas.co.uk als aktiv. leovegas.com und www.leovegas.com sind im selben Register als inaktiv ausgewiesen. Der Eintrag ist auf den genannten britischen Lizenzinhaber und die erfassten Domains begrenzt; er ist keine weltweite Genehmigung für jede LeoVegas-Website.',
    product: 'Das Profil behandelt die britische Casino-Website. Andere Marken oder Länder-Versionen können andere Vertragspartner, Produktumfänge und regulatorische Regeln haben.',
    games: 'Die tatsächliche Spieleauswahl und die Verfügbarkeit einzelner Anbieter wurden nicht über alle Kontovarianten hinweg getestet.',
    payments: 'Es wurden keine Echtgeld-Einzahlungen oder Auszahlungen durchgeführt. Gebühren, Limits und die konkrete Bearbeitungsdauer müssen anhand der aktuellen britischen Zahlungsbedingungen geprüft werden.',
    bonuses: 'Aktionsbedingungen sind an die konkrete Website und Teilnahmeberechtigung gebunden. Eine Aktion wird nicht als allgemeines Angebot für alle LeoVegas-Versionen dargestellt.',
    support: 'Kundendienst und Reaktionszeiten wurden nicht durch dokumentierte Kontaktversuche getestet.',
    saferPlay: 'Die öffentlich beschriebenen Schutzfunktionen werden nicht als praktisch getestet dargestellt. Reichweite und Wirksamkeit einzelner Tools sind gesondert zu prüfen.',
    languages: 'Eine vollständige unabhängige Prüfung aller verfügbaren Sprachfassungen wurde nicht durchgeführt.',
    enforcement: 'Die britische Aufsicht verhängte gegen die benannte britische LeoVegas-Gesellschaft historische finanzielle Sanktionen von 1,32 Millionen GBP im Jahr 2022 und 600.000 GBP im Jahr 2018. Diese Maßnahmen sind als historische Feststellungen zu verstehen und nicht mit dem aktuellen Lizenzstatus gleichzusetzen.'
  },
  'unibet': {
    intro: 'Ein auf die britische Website unibet.co.uk bezogenes Profil. Der UK-Lizenzinhaber und die erfasste Domain werden nicht auf andere Unibet-Versionen übertragen.',
    operator: 'Die UK Gambling Commission nennt Platinum Gaming Limited als Betreiber von unibet.co.uk. Die Gesellschaft wird unter UKGC-Konto 45322 geführt. Dieses Profil bezieht sich auf die britische Domain und den entsprechenden Registereintrag.',
    regulatorStatus: 'Aktive britische Remote-Lizenzen für Platinum Gaming Limited',
    regulatorySummary: 'Das UKGC-Register führt Platinum Gaming Limited (Konto 45322) mit aktiven Remote-Casino-, Remote-Bingo- und Remote-Betting-Kategorien; die Domainliste führt www.unibet.co.uk als aktiv. Für Irland listet eine unabhängige Transkription der GRAI-Registerdatei Platinum Gaming Limited unter GRAI-0890-RB-26-0001 für Remote Betting, ausgestellt am 11. September 2026 und gültig bis 10. September 2029. Die Unibet-Irland-Startseite und die Bedingungen nennen beim Abruf am 18. November 2026 jedoch weiterhin die frühere Revenue-Lizenz 1013174 für Sportwetten. Revenue erklärt, dass die Zuständigkeit für Remote-Bookmaker-Lizenzen am 5. Februar 2026 auf die GRAI überging. Diese Abweichung in den Betreiberangaben bleibt offen. Die GRAI-Lizenz betrifft ausschließlich Remote Betting und ist keine Casino-/Remote-Gaming-Lizenz. Separat bestätigt das Gibraltar-Verzeichnis für Platinum Gaming Limited RGL 91 (Remote Gaming), RGL 92 (Remote Bookmaker) und die Marke Unibet; als Website ist www.unibet.co.uk genannt, nicht unibet.ie. Die RGL-Angabe in den irischen Bedingungen ist daher keine unabhängige Bestätigung der .ie-Domain oder des irischen Produktumfangs.',
    scopeNote: 'Diese Einträge betreffen ausschließlich die jeweils genannte Gesellschaft und Jurisdiktion. Die GRAI-Registerdatei führt Platinum Gaming Limited unter GRAI-0890-RB-26-0001 für Remote Betting; eine unabhängige Transkription nennt den Zeitraum 11. September 2026 bis 10. September 2029. Die Unibet-Irland-Startseite und die Bedingungen führen weiterhin die frühere Revenue-Nummer 1013174 für Sportwetten auf, obwohl Revenue die Zuständigkeit für Remote Betting seit 5. Februar 2026 der GRAI zuordnet. Die widersprüchliche Betreiberangabe bleibt dokumentiert. Aus der GRAI-Wettlizenz wird keine Casino-Erlaubnis abgeleitet. Das Gibraltar-PDF der Aufsicht führt Platinum Gaming Limited unter RGL 91/92 und nennt Unibet sowie www.unibet.co.uk, nicht unibet.ie. Die irischen Bedingungen nennen RGL 091/092 für andere Aktivität; dies bleibt eine Betreiberangabe ohne unabhängigen Nachweis der .ie-Domain.',
    product: 'Unibet tritt in mehreren Ländern mit Sportwetten- und Glücksspielprodukten auf. Dieses Profil konzentriert sich auf die britische Website und trennt davon die weiteren Registereinträge.',
    games: 'Eine vollständige Prüfung der Spielebibliothek, Anbieter und Verfügbarkeit in jedem Markt wurde nicht durchgeführt.',
    payments: 'Die Bedingungen und Zahlungsoptionen können nach Website-Version und Land variieren. Es wurde keine Echtgeldtransaktion als Praxistest durchgeführt.',
    bonuses: 'Bonusangebote sind an konkrete Märkte und Kontobedingungen gebunden. Werbeangaben der einen Version werden nicht auf andere Länder übertragen.',
    support: 'Eine unabhängige Prüfung von Antwortzeiten und Qualität des Kundendienstes wurde nicht dokumentiert.',
    saferPlay: 'Informationen zu Spielerschutz und Kontofunktionen sind in den Anbieterunterlagen zu prüfen. Die Wirksamkeit der einzelnen Werkzeuge wurde nicht praktisch getestet.',
    languages: 'Eine vollständige unabhängige Sprachprüfung wurde nicht durchgeführt.',
    enforcement: 'Die UK Gambling Commission verhängte am 22. September 2025 gegen Platinum Gaming Limited eine finanzielle Sanktion von 10 Millionen GBP. Sie betrifft die genannte juristische Person und darf nicht pauschal auf andere Unternehmen oder regionale Unibet-Websites übertragen werden.'
  },
  'grosvenor': {
    intro: 'Ein britisches Online-Casino-Profil zur Website von Grosvenor. Die Online-Gesellschaft wird von landbasierten Gesellschaften und deren Aufsichtsakten getrennt.',
    operator: 'Der britische Online-Auftritt ist mit Rank Interactive (Gibraltar) Limited und dem entsprechenden UKGC-Registereintrag verknüpft. Landbasierte Grosvenor-Casinos werden von anderen Gesellschaften betrieben; deren Register- oder Sanktionsdaten sind nicht automatisch dem Online-Lizenzinhaber zuzurechnen.',
    regulatorStatus: 'Online-Lizenz- und Domainnachweise getrennt von landbasierten Gesellschaften',
    regulatorySummary: 'Die britischen Daten führen Rank Interactive (Gibraltar) Limited unter UKGC-Konto 57924 und dokumentieren die Online-Domain im jeweiligen Register. Die veröffentlichte Gibraltar-Lizenznehmer- und Markenliste vom 11. August 2026 nennt für Rank Interactive (Gibraltar) Limited RGL 133 (Remote Bookmaker) und RGL 134 (Remote Gaming) sowie die Marke Grosvenor.',
    scopeNote: 'Die Gibraltar-Einträge betreffen die Online-Gesellschaft und die genannten Produktkategorien. Die Bedingungen des Betreibers nennen die Republik Irland als zulässige Jurisdiktion; dies ist eine Betreiberangabe und keine unabhängig bestätigte irische Genehmigung für die konkrete Website oder Online-Aktivität. Das Gibraltar-PDF führt die Marke Grosvenor Casinos und RGL 133/134 auf, nennt aber grosvenorcasinos.com nicht als Website. Grosvenor Casinos Limited ist eine separate landbasierte Gesellschaft mit eigenem UKGC-Konto 614. Eine gegen landbasierte Unternehmen verhängte finanzielle Maßnahme wird nicht dem Online-Betreiber zugeschrieben.',
    product: 'Dieses Profil behandelt das Online-Casino-Angebot von Grosvenor. Standorte und Produkte landbasierter Casinos sind nicht Teil derselben Online-Prüfung.',
    games: 'Eine vollständige unabhängige Prüfung der Online-Spielebibliothek und aller Anbieter liegt nicht vor.',
    payments: 'Ein- und Auszahlungen wurden nicht mit Echtgeld getestet. Zahlungsarten, Limits und Bearbeitungszeiten müssen anhand der aktuellen Online-Bedingungen geprüft werden.',
    bonuses: 'Bonusbedingungen können nach Konto und Angebot variieren. Wir stellen keinen regionalen Bonus als universell verfügbar dar.',
    support: 'Kundendienst und Reaktionszeiten wurden nicht in einem dokumentierten Praxistest geprüft.',
    saferPlay: 'Die konkrete Funktionsweise von Limits, Auszeiten und Ausschlusswerkzeugen wurde nicht praktisch getestet.',
    languages: 'Eine unabhängige Vollprüfung der verfügbaren Sprachfassungen wurde nicht vorgenommen.',
    enforcement: 'Eine finanzielle Maßnahme über 5.012.261 GBP vom 7. Oktober 2026 gegen eine separate landbasierte Rank-Gesellschaft ist nicht der Online-Gesellschaft Rank Interactive (Gibraltar) Limited zuzuordnen.'
  },
  'pokerstars': {
    intro: 'Ein auf die britische Website pokerstars.uk begrenztes Rechercheprofil. Die Vertragspartner für Echtgeld- und Spielgeldangebote werden vom im UKGC-Register genannten Lizenzinhaber unterschieden.',
    operator: 'Die PokerStars-UK-Bedingungen, Version 1.4 mit Wirkung ab dem 24. September 2026, nennen TSG Interactive Plc (Malta, C53434) als Vertragspartner für Echtgeldspiele und Stars Mobile Limited (Isle of Man, 008457V) für Spielgeldspiele. Die UK Gambling Commission führt dagegen Stars Interactive Limited als Lizenzinhaber unter Konto 39108. Die Bedingungen erklären, dass TSG die Echtgeldspiele unter dieser Lizenz bereitstellt; die drei Gesellschaften und ihre Rollen sind nicht gleichzusetzen.',
    regulatorStatus: 'Aktive UKGC-Lizenzaktivitäten; www.pokerstars.uk im separaten Domainregister als inaktiv geführt',
    regulatorySummary: 'Das öffentliche Register der UK Gambling Commission führt Stars Interactive Limited unter Konto 39108 mit fünf aktiven Remote-Lizenzaktivitäten: Casino Remote, Gambling Software Remote, General Betting Standard – Real Event Remote, General Betting Standard – Virtual Event Remote und Pool Betting Remote. Das separate Domainregister führt www.pokerstars.uk dagegen als Inactive (geprüft am 17. November 2026). Der Lizenzstatus des Kontos und der Status des konkreten Hosts sind getrennte Registerangaben. Die Prüfung bezieht sich auf diesen Eintrag und Großbritannien.',
    scopeNote: 'Der Lizenzinhaber im UKGC-Konto 39108 ist Stars Interactive Limited. Die britischen PokerStars-Bedingungen nennen TSG Interactive Plc als Vertragspartner für Echtgeldspiele und Stars Mobile Limited für Spielgeldspiele. TSG stellt Echtgeldspiele laut Bedingungen unter Bezug auf Konto 39108 bereit. Daraus wird weder eine Gleichsetzung der Gesellschaften noch eine Genehmigung für andere Länder oder regionale Websites abgeleitet.',
    product: 'Die britischen Bedingungen beziehen sich auf Poker-Dienste, Casinospielregeln und Sportregeln. Dies beschreibt die in den Bedingungen genannten Produktbereiche; das aktuelle Angebot, die Verfügbarkeit und der Kontoablauf wurden nicht unabhängig praktisch getestet.',
    games: 'Die Bedingungen nennen Poker-, Turnier- und Casinospielregeln. Einzelne Spieletitel, Anbieter, Versionen, RTP-Werte und die Verfügbarkeit bestimmter Spiele wurden nicht unabhängig geprüft.',
    payments: 'Die Bedingungen behandeln Einzahlungen, Guthaben, Verifizierung und Auszahlungsbedingungen. Es wurde kein Konto eröffnet und keine Einzahlung oder Auszahlung getestet; Zahlungsmethoden, Gebühren, Limits und tatsächliche Bearbeitungszeiten sind daher nicht als eigene Testergebnisse ausgewiesen.',
    bonuses: 'Die Bedingungen verweisen auf allgemeine Promotionsbedingungen und auf Angebotsdetails für einzelne Aktionen. Ein konkreter Bonusbetrag wird nicht genannt, da Teilnahmeberechtigung und aktuelle Aktionsbedingungen nicht über ein Konto geprüft wurden.',
    support: 'Die britische Website verweist auf Hilfe und Support. Reaktionszeiten, Lösungsqualität und die tatsächliche Erreichbarkeit des Kundendienstes wurden nicht praktisch getestet.',
    saferPlay: 'Die Website verweist auf Responsible Gaming und Set Limits; die Bedingungen beschreiben außerdem Kontobeschränkungen und Selbstausschluss. Die praktische Funktion von Limits, Auszeiten und Ausschlusswerkzeugen wurde nicht getestet.',
    languages: 'Dieses Profil prüft ausschließlich die englischsprachigen britischen Bedingungen. Es enthält keine Aussage zur Sprachverfügbarkeit oder Benutzerfreundlichkeit anderer PokerStars-Websites.',
    entityRoles: {
      'tsg-interactive-plc': 'In den britischen PokerStars-Bedingungen als Vertragspartner für Echtgeldspiele genannt. Die Bedingungen sagen, dass TSG diese Spiele unter Bezug auf die UKGC-Lizenz 39108 bereitstellt; die Aufsicht führt die Lizenz unter Stars Interactive Limited.',
      'stars-mobile-limited': 'In den britischen PokerStars-Bedingungen als Vertragspartner für Spielgeldspiele genannt. Diese Gesellschaft ist nicht der im UKGC-Konto 39108 eingetragene Lizenzinhaber.',
      'stars-interactive-limited': 'Von der UK Gambling Commission als Lizenzinhaber unter Konto 39108 geführt. Die Gesellschaft ist vom Vertragspartner TSG Interactive Plc für Echtgeldspiele und von Stars Mobile Limited für Spielgeldspiele zu unterscheiden.'
    },
    enforcement: 'Das UKGC-Register weist für Stars Interactive Limited unter Konto 39108 zum Prüfzeitpunkt keine behördlichen Maßnahmen aus. Diese Aussage gilt ausschließlich für den genannten Registereintrag und ist keine allgemeine Bestätigung für PokerStars, die Flutter Group oder andere Gesellschaften und Märkte.'
  }
};

export interface GermanMarketNote {
  market: string;
  status: string;
  summary: string;
}

/** German editorial copy for the market-evidence cards, kept separate from source records. */
export const germanMarketNotes: Record<string, GermanMarketNote[]> = {
  '888casino': [
    {
      market: 'Großbritannien',
      status: 'Konkreter britischer Lizenznehmer und Lizenz dokumentiert',
      summary: 'Der hier geprüfte Eintrag der UK Gambling Commission betrifft 888 UK Limited und Remote Casino. Er darf nicht auf andere 888-Gesellschaften oder Märkte übertragen werden.'
    },
    {
      market: 'Republik Irland',
      status: 'GRAI-B2C-Register führt 888 EIRE LTD',
      summary: 'Das GRAI-Register führt 888 EIRE LTD unter dem Eintrag a-1090. Die aktuelle Lizenzierungsseite des Anbieters und die irische Sportsbook-Nutzungsvereinbarung nennen GRAI-1090-RB-26-0001 für Sportwetten und bestätigen 888 Eire Limited (126470). Für Casino und Poker nennt der Betreiber Gibraltar RGL 112. Das Gibraltar-Marken-PDF führt separat Virtual Global Digital Services Limited unter RGL 112/113 und 888 Casino, nennt 888 Eire Limited aber nicht als eigene Zeile. Die Casino/Poker-Zuordnung bleibt daher eine Anbieterangabe; die Beziehung zwischen beiden Registereinträgen ist nicht abschließend abgeglichen.'
    },
    {
      market: 'Weitere Gebiete',
      status: 'Gesellschaft und Produktumfang unterscheiden sich',
      summary: 'Der Betreiber veröffentlicht für verschiedene Gebiete unterschiedliche Gesellschaften und Lizenzen. Dieses Profil behandelt solche Betreiberangaben nicht als unabhängig bestätigten Nachweis der Marktzulassung.'
    }
  ],
  'stake': [
    {
      market: 'Niederlande, Vereinigtes Königreich, Deutschland, Frankreich, Spanien, Australien und USA',
      status: 'In den Betreiberbedingungen als gesperrt aufgeführt',
      summary: 'Die veröffentlichten Bedingungen von Stake führen diese und weitere Gebiete als „Prohibited Jurisdictions“ auf und untersagen die Umgehung von Standortkontrollen. Dies ist eine Aussage aus den Betreiberbedingungen und keine vollständige rechtliche Bewertung für jedes Gebiet.'
    }
  ],
  'betway': [
    {
      market: 'Großbritannien',
      status: 'Konkreter britischer Lizenznehmer und Lizenz dokumentiert',
      summary: 'Der hier geprüfte UKGC-Eintrag betrifft Betway Limited und Remote Casino in Großbritannien. Er ist keine weltweit gültige Erlaubnis.'
    },
    {
      market: 'Irland',
      status: 'GRAI-Wettlizenz und MGA-Spielzertifikat getrennt dokumentiert',
      summary: 'Das GRAI-Register gibt beim Eintrag a-0524 den 30. Juni 2026 als Ausstellungsdatum der Remote-Betting-Lizenz GRAI-0524-RB-26-0001 an; Betways irische Website veröffentlicht für dieselbe Sportwettenlizenz den 1. Juli 2026. Die eintägige Abweichung ist nicht aufgelöst. Die MGA führt separat die Casino-Zulassung des Unternehmens (Typ 1) und die Website betway.ie auf. Die GRAI-Wettlizenz ist keine Casino-Lizenz; das MGA-Zertifikat allein ist keine allgemeine Aussage zur Zulässigkeit in Irland.'
    },
    {
      market: 'Weitere Gebiete',
      status: 'In diesem Profil nicht geprüft',
      summary: 'Betway verwendet länderspezifische Website-Versionen. Die lokale Betreibergesellschaft und die jeweils geltenden Genehmigungen müssen separat geprüft werden, bevor Aussagen zur Verfügbarkeit in einem Markt getroffen werden.'
    }
  ],
  'leovegas': [
    {
      market: 'Großbritannien',
      status: 'Aktiver UKGC-Eintrag für leovegas.co.uk',
      summary: 'Die britischen Bedingungen und das Register ordnen LeoVegas Gaming PLC und das Konto 39198 Kunden im Vereinigten Königreich zu. Die Domain leovegas.co.uk ist als aktiv aufgeführt.'
    },
    {
      market: 'leovegas.com',
      status: 'Im geprüften UKGC-Domainregister inaktiv',
      summary: 'Das UKGC-Domainregister für Konto 39198 führt leovegas.com und www.leovegas.com als inaktiv. Dies ist ein Status im Domainregister und keine Aussage über die Zulassung der .com-Website in einer anderen Rechtsordnung.'
    }
  ],
  'unibet': [
    {
      market: 'Großbritannien',
      status: 'Aktive Lizenz- und Domainangaben; behördliche Maßnahme dokumentiert',
      summary: 'Das UKGC-Register führt aktive Remote-Lizenzaktivitäten für Platinum Gaming Limited; im zugehörigen Domainregister ist www.unibet.co.uk als aktiv aufgeführt. Gegen dieselbe Gesellschaft wurde am 22. September 2025 eine veröffentlichte Sanktion von 10 Millionen GBP verhängt.'
    },
    {
      market: 'Irland',
      status: 'GRAI-Remote-Betting-Lizenz erfasst; Betreiberbedingungen nennen weiterhin alte Revenue-Nummer 1013174',
      summary: 'Eine unabhängige Transkription der GRAI-Registerdatei führt Platinum Gaming Limited unter GRAI-0890-RB-26-0001 für Remote Betting, ausgestellt am 11. September 2026 und gültig bis 10. September 2029. Die Unibet-Irland-Startseite und die Bedingungen nennen beim Abruf am 18. November 2026 weiterhin die frühere Revenue-Lizenz 1013174 für Sportwetten. Revenue erklärt, dass es Remote-Bookmaker-Lizenzen seit dem 5. Februar 2026 nicht mehr ausstellt; die irische Regierung kündigte die GRAI-Lizenzierung von Remote-Bookmakern ab 1. Juli 2026 an, wenn die bisherigen Revenue-Lizenzen auslaufen. Dieser Widerspruch in den Betreiberangaben bleibt als veraltete Offenlegung dokumentiert. Die GRAI-Lizenz betrifft nur Remote Betting und belegt keine irische Casino-/Remote-Gaming-Lizenz.'
    },
    {
      market: 'Gibraltar / weitere Gebiete',
      status: 'Gibraltar RGL 91/92, Marke Unibet und www.unibet.co.uk im Behörden-PDF aufgeführt',
      summary: 'Das PDF der Gibraltar Gambling Division für Platinum Gaming Limited führt die Lizenzen RGL 91 (Remote Gaming) und RGL 92 (Remote Bookmaker), die Marke Unibet sowie www.unibet.co.uk auf; unibet.ie ist dort nicht genannt. Die irischen Anbieterbedingungen nennen RGL 091/092 für Kunden außerhalb der Republik Irland. Daraus folgt keine irische GRAI-Lizenz und keine automatische Genehmigung für andere Märkte.'
    },
    {
      market: 'Weitere Gebiete',
      status: 'In diesem Profil nicht geprüft',
      summary: 'Aus dem britischen Registereintrag dieses Profils werden keine Aussagen über Vertragspartner, Lizenzierung oder Verfügbarkeit anderer regionaler Unibet-Websites abgeleitet.'
    }
  ],
  'grosvenor': [
    {
      market: 'Großbritannien',
      status: 'Aktiver UKGC-Eintrag und aktive Website-Domain',
      summary: 'Das UKGC-Register führt aktive Remote-Aktivitäten für Bingo, Casino, Glücksspielsoftware sowie Wetten auf reale und virtuelle Ereignisse für Rank Interactive (Gibraltar) Limited. Das zugehörige Domainregister führt grosvenorcasinos.com als aktiv. Laut der Maßnahmenübersicht der UKGC waren für dieses Konto zum Prüfzeitpunkt keine behördlichen Maßnahmen verzeichnet.'
    },
    {
      market: 'Gibraltar',
      status: 'RGL 133/134 und die Marke Grosvenor Casinos im Register aufgeführt',
      summary: 'Die Gibraltar Gambling Division führt Rank Interactive (Gibraltar) Limited als B2C-Anbieter für Remote-Glücksspiel. Der Eintrag zu zugelassenen Marken vom 11. August 2026 weist RGL 133 als Remote Bookmaker und RGL 134 als Remote Gaming aus und nennt Grosvenor Casinos als Marke. Das PDF nennt grosvenorcasinos.com nicht als Website. Aus diesem Lizenzdatensatz folgt keine Verfügbarkeit in jedem Land.'
    },
    {
      market: 'Republik Irland',
      status: 'Vom Betreiber als zulässige Jurisdiktion genannt; irischer Aufsichtsnachweis nicht unabhängig bestätigt',
      summary: 'Die Online-Bedingungen von Rank Interactive (Gibraltar) Limited führen die Republik Irland unter den zulässigen Jurisdiktionen auf. Das ist eine Angabe des Betreibers. Die in Gibraltar veröffentlichten RGL 133/134 und die Marke Grosvenor Casinos bestätigen für sich genommen keine irische Genehmigung für grosvenorcasinos.com oder eine konkrete Online-Aktivität. In dieser Quellenprüfung wurde kein separater irischer Aufsichtsnachweis für diese Website und den betreffenden Produktumfang bestätigt. Daraus wird weder eine Aussage über die Rechtmäßigkeit noch eine gegenteilige Schlussfolgerung abgeleitet.'
    },
    {
      market: 'Separate stationäre Betreiber der Rank Group',
      status: 'Gruppenvergleich in Höhe von 5,012 Mio. GBP – getrennt vom Online-Lizenznehmer',
      summary: 'Am 7. Oktober 2026 teilte die UKGC mit, dass die Rank-Group-Gesellschaften Grosvenor Casinos Limited, Grosvenor Casinos (GC) Limited und Gaming Group Limited zusammen 5 Millionen GBP zahlen sollen. Hintergrund waren Mängel bei der Geldwäscheprävention und der sozialen Verantwortung in 51 stationären Casinos; außerdem wurde ein unabhängiges Audit verlangt. Die separate UKGC-Entscheidung gegen Grosvenor Casinos Limited (Konto 614) dokumentiert eine Zahlung von 5.012.261 GBP anstelle einer Geldstrafe sowie Feststellungen zu Geldwäscheprävention und Kundeninteraktion vor Ort. Dabei handelt es sich um andere juristische Personen innerhalb der Rank Group. Die UKGC-Einträge zu den Konten 614, 34161 und 33465 umfassen sowohl stationäre als auch Remote-Aktivitäten. Keiner davon belegt jedoch den Vertragspartner oder die Domainzuordnung von grosvenorcasinos.com; laut Betreiber ist dies Rank Interactive (Gibraltar) Limited, Konto 57924. Die Maßnahme vom 7. Oktober betrifft den stationären Casino-Betrieb der Gruppe und ist keine behördliche Maßnahme gegen diesen Online-Lizenznehmer.'
    }
  ],
  'pokerstars': [
    {
      market: 'Großbritannien',
      status: 'Fünf aktive UKGC-Remote-Aktivitäten; www.pokerstars.uk im Domainregister inaktiv',
      summary: 'Das UKGC-Register führt Stars Interactive Limited unter Konto 39108 mit fünf aktiven Remote-Lizenzaktivitäten; das separate Domainregister führt www.pokerstars.uk seit der Prüfung am 17. November 2026 als Inactive. Die britischen Bedingungen nennen TSG Interactive Plc als Vertragspartner für Echtgeldspiele und Stars Mobile Limited für Spielgeldspiele. Lizenzkonto und konkreter Domainstatus sind getrennte Angaben. Der Registereintrag bleibt auf Großbritannien und die genannte Gesellschaft begrenzt.'
    },
    {
      market: 'USA und Gebiete unter anwendbaren Sanktionen',
      status: 'In den britischen Anbieterbedingungen als verbotene Jurisdiktionen aufgeführt',
      summary: 'Die PokerStars-UK-Bedingungen nennen die Vereinigten Staaten und Gebiete, die einschlägigen Handels- oder Wirtschaftssanktionen unterliegen, als verbotene Jurisdiktionen. Dies ist eine Aussage aus den Anbieterbedingungen und keine vollständige rechtliche Bewertung anderer Länder.'
    },
    {
      market: 'Weitere Gebiete und regionale Websites',
      status: 'In diesem britischen Profil nicht geprüft',
      summary: 'Die Prüfung von UKGC-Konto 39108 und pokerstars.uk erlaubt keine Aussage über pokerstars.com oder andere regionale PokerStars-Websites. Dort können andere Vertragspartner, Aufsichtsbehörden, Lizenzen und Bedingungen gelten.'
    }
  ]
};
