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
}

export const germanCasinoCopy: Record<string, GermanCasinoCopy> = {
  '888casino': {
    intro: 'Eine internationale Casino-Marke mit verschiedenen Betreibergesellschaften und regulatorischen Regelungen für unterschiedliche Kundengruppen und Regionen.',
    operator: 'Der Vertragspartner hängt vom Standort und vom genutzten Produkt ab. Der Anbieter nennt unter anderem 888 UK Limited, Virtual Digital Services Limited, Virtual Global Digital Services Limited und 888 Eire Limited. Das öffentliche irische B2C-Register führt außerdem 888 EIRE LTD unter dem Registereintrag a-1090. Diese Gesellschaften dürfen nicht zu einem vermeintlich einheitlichen Lizenzinhaber zusammengefasst werden.',
    regulatorStatus: 'Mehrere Registereinträge – jeweils nur für die genannte Gesellschaft und den jeweiligen Markt',
    regulatorySummary: 'Die UK Gambling Commission führt 888 UK Limited (Konto 39028) mit einer aktiven Remote-Casino-Lizenz. Die Malta Gaming Authority führt Virtual Digital Services Limited unter MGA/CRP/121/2006-09 als lizenziert und nennt 888casino.com im Zertifikat. Das aktuelle Gibraltar-Register führt Virtual Global Digital Services Limited; die veröffentlichte Markenliste nennt RGL 112 (Gaming Operator), RGL 113 (Bookmaker) und die Marke 888 Casino. In Irland ist 888 EIRE LTD im GRAI-Register unter a-1090 aufgeführt. Die konkrete Remote-Betting-Nummer und der Sportsbook-Umfang stammen aus den irischen Bedingungen des Anbieters.',
    scopeNote: 'Die Anbieterangabe, dass 888 Eire Limited für Casino und Poker Gibraltar RGL 112 nutzt, bleibt als Anbieterangabe gekennzeichnet. Das aktuell geprüfte Gibraltar-B2C-Register nennt Virtual Global Digital Services Limited, nicht 888 Eire Limited. Die unterschiedlichen Einträge bestätigen keine universelle Lizenz für alle 888-Websites oder Länder.',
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
    regulatorySummary: 'Die UK Gambling Commission führt Betway Limited (Konto 39372) mit einer aktiven Remote-Casino-Lizenz. Das Register nennt außerdem betway.com unter den mit diesem Konto verbundenen Domains. Für Irland führt das GRAI-Register Betway Limited unter Eintrag a-0524; die genaue Remote-Betting-Nummer GRAI-0524-RB-26-0001 stammt aus den Bedingungen des Anbieters. Die Malta Gaming Authority führt MGA/CRP/130/2006 mit Casino- und Wettkategorien.',
    scopeNote: 'Der UKGC-Eintrag bezieht sich auf Betway Limited und den Geltungsbereich Großbritannien. Die irischen Wettangaben sind keine Casino-Lizenz. Der MGA-Eintrag ist eine eigenständige regulatorische Grundlage. Keiner dieser Nachweise beweist, dass jede Betway-Version in jedem Land zugelassen ist.',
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
    regulatorySummary: 'Das UKGC-Register führt Platinum Gaming Limited (Konto 45322) mit aktiven Remote-Casino-, Remote-Bingo- und Remote-Betting-Kategorien. Die Domainliste der Aufsicht führt www.unibet.co.uk als aktiv. Das irische GRAI-Register nennt Platinum Gaming Limited unter Eintrag a-0890; die Remote-Betting-Nummer GRAI-0890-RB-26-0001 wird den Bedingungen des Anbieters entnommen. Gibraltar führt Platinum Gaming mit RGL 91 (Remote Gaming) und RGL 92 (Remote Bookmaker).',
    scopeNote: 'Diese Einträge betreffen die jeweils genannte Gesellschaft und Jurisdiktion. Die UK-Lizenz belegt nicht, dass andere Unibet-Domains dieselbe Gesellschaft oder Genehmigung nutzen. Das Gibraltar-Register nennt Marken- und Lizenzumfänge gesondert; eine Domain, die in einem bestimmten Dokument nicht aufgeführt ist, wird nicht als dort bestätigt ausgegeben.',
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
    scopeNote: 'Die Gibraltar-Einträge betreffen die Online-Gesellschaft und die genannten Produktkategorien. Grosvenor Casinos Limited ist eine separate landbasierte Gesellschaft mit eigenem UKGC-Konto 614. Eine gegen landbasierte Unternehmen verhängte finanzielle Maßnahme wird nicht dem Online-Betreiber zugeschrieben.',
    product: 'Dieses Profil behandelt das Online-Casino-Angebot von Grosvenor. Standorte und Produkte landbasierter Casinos sind nicht Teil derselben Online-Prüfung.',
    games: 'Eine vollständige unabhängige Prüfung der Online-Spielebibliothek und aller Anbieter liegt nicht vor.',
    payments: 'Ein- und Auszahlungen wurden nicht mit Echtgeld getestet. Zahlungsarten, Limits und Bearbeitungszeiten müssen anhand der aktuellen Online-Bedingungen geprüft werden.',
    bonuses: 'Bonusbedingungen können nach Konto und Angebot variieren. Wir stellen keinen regionalen Bonus als universell verfügbar dar.',
    support: 'Kundendienst und Reaktionszeiten wurden nicht in einem dokumentierten Praxistest geprüft.',
    saferPlay: 'Die konkrete Funktionsweise von Limits, Auszeiten und Ausschlusswerkzeugen wurde nicht praktisch getestet.',
    languages: 'Eine unabhängige Vollprüfung der verfügbaren Sprachfassungen wurde nicht vorgenommen.',
    enforcement: 'Eine finanzielle Maßnahme über 5.012.261 GBP vom 7. Oktober 2026 gegen eine separate landbasierte Rank-Gesellschaft ist nicht der Online-Gesellschaft Rank Interactive (Gibraltar) Limited zuzuordnen.'
  }
};
