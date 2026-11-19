import { mechanics, slots, type SlotRecord } from './slots';

export type MechanicGuide = {
  slug: string;
  name: { en: string; de: string };
  summary: { en: string; de: string };
  explanation: { en: string[]; de: string[] };
  checks: { en: string[]; de: string[] };
};

export const mechanicGuides: MechanicGuide[] = [
  {
    slug: 'tumble',
    name: { en: 'Tumbling reels', de: 'Kaskaden' },
    summary: { en: 'Winning symbols disappear and new symbols fall into the open spaces.', de: 'Gewinnende Symbole verschwinden und neue Symbole fallen in die freien Felder.' },
    explanation: {
      en: ['In a tumbling game, a winning result can remove the symbols that formed it. New symbols then enter the grid, creating another chance for a result within the same paid spin.', 'The number of possible tumbles, whether wins can chain repeatedly and how multipliers are applied are game-specific. A tumble animation by itself does not disclose the game’s RTP or the probability of a feature.'],
      de: ['Bei einem Kaskadenspiel können die Symbole eines Gewinns aus dem Raster entfernt werden. Neue Symbole fallen nach und können innerhalb desselben bezahlten Spins einen weiteren Treffer bilden.', 'Wie viele Kaskaden möglich sind, ob Treffer mehrfach aufeinanderfolgen und wie Multiplikatoren angewendet werden, hängt vom jeweiligen Spiel ab. Eine Kaskadenanimation verrät weder den RTP noch die Wahrscheinlichkeit einer Funktion.']
    },
    checks: { en: ['Which symbols are removed after a win?', 'Can a cascade create another win in the same paid spin?', 'Does the game show a cap or a maximum number of cascades?'], de: ['Welche Symbole werden nach einem Gewinn entfernt?', 'Kann eine Kaskade innerhalb desselben bezahlten Spins einen weiteren Gewinn bilden?', 'Nennt das Spiel eine Begrenzung oder maximale Kaskadenanzahl?'] }
  },
  {
    slug: 'multipliers',
    name: { en: 'Multipliers', de: 'Multiplikatoren' },
    summary: { en: 'A game-defined factor that changes the value of a qualifying win.', de: 'Ein vom Spiel festgelegter Faktor, der den Wert eines qualifizierten Gewinns verändert.' },
    explanation: {
      en: ['A multiplier is applied to a win according to the specific game rules. Some games show a multiplier on a symbol; others accumulate a multiplier across a feature or a sequence of consecutive wins.', 'The displayed maximum is not an expected return. Read whether the multiplier applies to one symbol, one cluster, one line, a feature win or the total result, and whether it resets between spins.'],
      de: ['Ein Multiplikator wird nach den Regeln des jeweiligen Spiels auf einen Gewinn angewendet. Manche Spiele zeigen ihn direkt auf einem Symbol; andere sammeln ihn während einer Funktion oder einer Folge aufeinanderfolgender Treffer.', 'Der angezeigte Höchstwert ist keine erwartete Auszahlung. Entscheidend ist, ob der Multiplikator für ein Symbol, einen Cluster, eine Gewinnlinie, einen Bonusgewinn oder das Gesamtergebnis gilt und wann er zurückgesetzt wird.']
    },
    checks: { en: ['What exact win does the multiplier apply to?', 'Does it accumulate, reset or attach to a symbol?', 'Is the published maximum a feature maximum or a maximum game payout?'], de: ['Auf welchen konkreten Gewinn wird der Multiplikator angewendet?', 'Wird er gesammelt, zurückgesetzt oder an ein Symbol gebunden?', 'Bezeichnet der veröffentlichte Höchstwert das Bonusfeature oder den maximalen Spielgewinn?'] }
  },
  {
    slug: 'free-spins',
    name: { en: 'Free spins', de: 'Freispiele' },
    summary: { en: 'A bonus round that awards a stated number of additional spins under the game rules.', de: 'Eine Bonusrunde, die nach den Spielregeln eine festgelegte Anzahl zusätzlicher Spins gewährt.' },
    explanation: {
      en: ['Free spins are usually triggered by a scatter or another game-defined symbol combination. The trigger, initial number of spins, retrigger conditions and bonus-only features differ from game to game.', 'A provider launch article may confirm that a free-spins feature exists without stating the number of spins. This catalogue leaves that number unstated unless the reviewed source provides it.'],
      de: ['Freispiele werden meist durch Scatter oder eine andere vom Spiel definierte Symbolkombination ausgelöst. Auslöser, anfängliche Anzahl, Retrigger-Bedingungen und Bonusfunktionen unterscheiden sich je nach Spiel.', 'Ein Veröffentlichungsartikel kann die Freispiele-Funktion bestätigen, ohne die Anzahl der Spins zu nennen. Der Katalog lässt diese Zahl offen, sofern die geprüfte Quelle sie nicht angibt.']
    },
    checks: { en: ['How many scatters or symbols trigger the feature?', 'How many spins are awarded initially?', 'Can the feature retrigger, and under what conditions?'], de: ['Wie viele Scatter oder Symbole lösen die Funktion aus?', 'Wie viele Freispiele werden anfangs vergeben?', 'Kann die Funktion erneut ausgelöst werden und unter welchen Bedingungen?'] }
  },
  {
    slug: 'pay-anywhere',
    name: { en: 'Pay anywhere', de: 'Gewinne an beliebigen Positionen' },
    summary: { en: 'A win condition based on matching symbol counts across the grid rather than a single fixed path.', de: 'Eine Gewinnbedingung, die passende Symbole im Raster zählt, statt nur einem festen Linienverlauf zu folgen.' },
    explanation: {
      en: ['“Pay anywhere” is a label for a specific win rule, not a universal formula. In Gates of Olympus, the provider describes 20 paylines alongside a pay-anywhere rule that pays clusters of eight or more matching symbols.', 'The exact symbol count, eligible positions and interaction with paylines must be read from the individual game rules. Do not assume every game using the label works the same way.'],
      de: ['„Pay anywhere“ bezeichnet eine konkrete Gewinnregel und keine universelle Formel. Bei Gates of Olympus nennt der Anbieter 20 Gewinnlinien neben einer Pay-Anywhere-Regel, bei der Cluster ab acht passenden Symbolen gewinnen.', 'Die genaue Symbolanzahl, zulässigen Positionen und das Zusammenspiel mit Gewinnlinien müssen in den Regeln des jeweiligen Spiels geprüft werden. Nicht jedes Spiel mit diesem Begriff funktioniert gleich.']
    },
    checks: { en: ['How many matching symbols are required?', 'Can symbols appear anywhere or only in specified positions?', 'Does the game also use paylines or another win structure?'], de: ['Wie viele passende Symbole sind erforderlich?', 'Dürfen die Symbole überall erscheinen oder nur an bestimmten Positionen?', 'Verwendet das Spiel zusätzlich Gewinnlinien oder eine andere Gewinnstruktur?'] }
  },
  {
    slug: 'wilds',
    name: { en: 'Wild symbols', de: 'Wild-Symbole' },
    summary: { en: 'Symbols that substitute for other symbols under the game’s stated rules.', de: 'Symbole, die nach den Regeln des Spiels andere Symbole ersetzen.' },
    explanation: {
      en: ['A Wild usually substitutes for one or more regular symbols to help complete a winning combination. Its exact scope varies: it may be restricted to certain reels, expand to cover a reel, carry a multiplier, or have a second role such as Scatter.', 'The label “Wild” alone does not tell you which symbols it can replace or whether it participates in every feature.'],
      de: ['Ein Wild ersetzt meist eines oder mehrere reguläre Symbole, um eine Gewinnkombination zu vervollständigen. Der genaue Umfang variiert: Es kann auf bestimmte Walzen beschränkt sein, eine ganze Walze ausfüllen, einen Multiplikator tragen oder zusätzlich als Scatter fungieren.', 'Die Bezeichnung „Wild“ allein sagt nicht, welche Symbole ersetzt werden oder ob das Symbol an jeder Funktion teilnimmt.']
    },
    checks: { en: ['Which symbols can the Wild replace?', 'Does it expand, move or carry a multiplier?', 'Can it also act as a Scatter or trigger a bonus?'], de: ['Welche Symbole kann das Wild ersetzen?', 'Expandiert oder bewegt es sich oder trägt es einen Multiplikator?', 'Kann es zusätzlich als Scatter fungieren oder einen Bonus auslösen?'] }
  },
  {
    slug: 'respins',
    name: { en: 'Respins', de: 'Respins' },
    summary: { en: 'An additional reel spin granted by a game feature after a qualifying event.', de: 'Ein zusätzlicher Walzenspin, den eine Spielfunktion nach einem bestimmten Ereignis gewährt.' },
    explanation: {
      en: ['A respin is another reel outcome granted by a specific feature without treating it as an ordinary new paid spin. The trigger and the number of respins are defined by the game.', 'In Starburst, NetEnt describes an expanding Wild that can fill a reel and trigger a respin. Other games may use respins for different features, so the term should not be read as a common rule.'],
      de: ['Ein Respin ist ein weiterer Walzenlauf, der durch eine bestimmte Funktion gewährt wird und nicht wie ein gewöhnlicher neuer bezahlter Spin behandelt wird. Auslöser und Anzahl legt das Spiel fest.', 'Bei Starburst beschreibt NetEnt ein expandierendes Wild, das eine Walze ausfüllen und einen Respin auslösen kann. Andere Spiele verwenden Respins für andere Funktionen.']
    },
    checks: { en: ['What event grants the respin?', 'Can more than one respin be awarded?', 'Does the feature preserve symbols or change the reel layout?'], de: ['Welches Ereignis gewährt den Respin?', 'Können mehrere Respins vergeben werden?', 'Bleiben Symbole erhalten oder ändert sich das Walzenlayout?'] }
  },
  {
    slug: 'paylines',
    name: { en: 'Paylines', de: 'Gewinnlinien' },
    summary: { en: 'Defined symbol paths across reels that determine which combinations qualify for a line win.', de: 'Festgelegte Symbolpfade über Walzen, die bestimmen, welche Kombinationen als Liniengewinn zählen.' },
    explanation: {
      en: ['A payline is a path through the reels. The number of available lines and whether the player can select them are game-specific. A provider may publish the maximum number of lines rather than saying that every configuration always uses them all.', 'This is different from cluster pays and from pay-anywhere conditions. Read the paytable for left-to-right or other matching rules and the number of active lines.'],
      de: ['Eine Gewinnlinie ist ein Pfad über die Walzen. Die Anzahl verfügbarer Linien und ob Spieler sie auswählen können, ist vom Spiel abhängig. Ein Anbieter kann die maximale Linienzahl veröffentlichen, ohne zu sagen, dass jede Konfiguration alle Linien nutzt.', 'Das unterscheidet sich von Cluster-Gewinnen und Pay-Anywhere-Regeln. Die Auszahlungstabelle erklärt die Symbolfolge und die Zahl aktiver Linien.']
    },
    checks: { en: ['How many lines exist and how many are active?', 'Are lines fixed or selectable?', 'What symbol order and direction qualify for a win?'], de: ['Wie viele Linien gibt es und wie viele sind aktiv?', 'Sind die Linien fest oder auswählbar?', 'Welche Symbolfolge und Richtung zählen als Gewinn?'] }
  },
  {
    slug: 'avalanche',
    name: { en: 'Avalanche', de: 'Avalanche' },
    summary: { en: 'A cascading mechanic in which winning symbols are removed and replaced by new symbols.', de: 'Eine Kaskadenmechanik, bei der Gewinnsymbole entfernt und durch neue Symbole ersetzt werden.' },
    explanation: {
      en: ['NetEnt describes the Avalanche feature in Gonzo’s Quest: after a winning combination, symbols explode and new ones fall into the empty spaces. Consecutive wins can increase the game’s win multiplier under its own rules.', 'Avalanche is a named implementation. Other providers may use “tumble” or “cascade” for similar visual sequences, but the bonus rules and multiplier behaviour need not match.'],
      de: ['NetEnt beschreibt die Avalanche-Funktion in Gonzo’s Quest so: Nach einer Gewinnkombination explodieren Symbole und neue fallen in die freien Felder. Aufeinanderfolgende Treffer können den Gewinnmultiplikator nach den Spielregeln erhöhen.', 'Avalanche ist eine konkrete Umsetzung. Andere Anbieter verwenden Begriffe wie „Tumble“ oder „Cascade“ für ähnliche Abläufe; Bonusregeln und Multiplikatoren müssen deshalb nicht übereinstimmen.']
    },
    checks: { en: ['What is removed after each win?', 'How does the multiplier change across consecutive avalanches?', 'What resets the sequence?'], de: ['Was wird nach jedem Gewinn entfernt?', 'Wie verändert sich der Multiplikator bei aufeinanderfolgenden Avalanches?', 'Was setzt die Sequenz zurück?'] }
  },
  {
    slug: 'cascades',
    name: { en: 'Cascading symbols', de: 'Kaskadierende Symbole' },
    summary: { en: 'A general label for symbols falling or entering after a win, potentially creating another result.', de: 'Ein allgemeiner Begriff für Symbole, die nach einem Gewinn nachfallen und einen weiteren Treffer bilden können.' },
    explanation: {
      en: ['Cascade is a broad description of a sequence in which symbols are removed, fall or are replaced after a win. The exact implementation can use clusters, paylines, symbol multipliers or feature meters.', 'Do not compare cascade frequency across games unless the same rules and measurement method are available. The visual animation does not reveal the underlying probability model.'],
      de: ['Cascade ist eine allgemeine Beschreibung für Abläufe, bei denen Symbole nach einem Gewinn entfernt, verschoben oder ersetzt werden. Die konkrete Umsetzung kann Cluster, Gewinnlinien, Symbolmultiplikatoren oder Feature-Leisten verwenden.', 'Die Kaskadenhäufigkeit verschiedener Spiele ist ohne identische Regeln und Messmethode nicht vergleichbar. Die Animation verrät nicht das zugrunde liegende Wahrscheinlichkeitsmodell.']
    },
    checks: { en: ['Are the cascades based on clusters or paylines?', 'Can the same paid spin contain multiple wins?', 'Are symbols or multipliers carried into the next cascade?'], de: ['Beruhen Kaskaden auf Clustern oder Gewinnlinien?', 'Kann ein bezahlter Spin mehrere Gewinne enthalten?', 'Werden Symbole oder Multiplikatoren in die nächste Kaskade übernommen?'] }
  },
  {
    slug: 'expanding-symbols',
    name: { en: 'Expanding symbols', de: 'Expandierende Symbole' },
    summary: { en: 'A selected or special symbol grows to cover more of the grid or a reel.', de: 'Ein ausgewähltes oder besonderes Symbol vergrößert sich und bedeckt mehr Felder oder eine Walze.' },
    explanation: {
      en: ['An expanding symbol can cover a full reel or a defined part of the grid. In Book of Dead, the provider guide says a random symbol is selected for the free-spins feature and may expand when prizes are available on active paylines.', 'Expansion conditions and payout effects are not universal. Check whether the symbol expands on every appearance, only during a bonus or only when a qualifying combination is present.'],
      de: ['Ein expandierendes Symbol kann eine ganze Walze oder einen festgelegten Teil des Rasters bedecken. Bei Book of Dead wird laut Anbieterleitfaden für die Freispiele ein zufälliges Symbol ausgewählt, das sich bei Gewinnen auf aktiven Linien ausdehnen kann.', 'Auslöser und Auszahlungseffekte sind nicht universell. Prüfen Sie, ob das Symbol bei jedem Erscheinen, nur im Bonus oder nur bei bestimmten Kombinationen expandiert.']
    },
    checks: { en: ['Which symbol can expand?', 'Does expansion happen only in a bonus round?', 'Which paylines or positions must be active?'], de: ['Welches Symbol kann expandieren?', 'Findet die Expansion nur in einer Bonusrunde statt?', 'Welche Gewinnlinien oder Positionen müssen aktiv sein?'] }
  },
  {
    slug: 'cluster-pays',
    name: { en: 'Cluster pays', de: 'Cluster-Gewinne' },
    summary: { en: 'Matching symbols form a group or cluster that qualifies for a win.', de: 'Passende Symbole bilden eine Gruppe oder einen Cluster, der einen Gewinn auslösen kann.' },
    explanation: {
      en: ['Cluster games define a minimum group size and the positions that count as connected. Jammin’ Jars describes matches of five or more on an 8×8 cascading grid; Reactoonz requires clusters of at least five matching aliens on a 7×7 grid.', 'The connection rule, minimum count and payout table are game-specific. A cluster label does not disclose the probability of a particular size or payout.'],
      de: ['Cluster-Spiele legen eine Mindestgröße und die als verbunden geltenden Positionen fest. Jammin’ Jars beschreibt Treffer ab fünf Symbolen auf einem kaskadierenden 8×8-Raster; Reactoonz benötigt mindestens fünf passende Aliens auf einem 7×7-Raster.', 'Verbindungsregel, Mindestanzahl und Auszahlungstabelle hängen vom jeweiligen Spiel ab. Die Cluster-Bezeichnung verrät nicht die Wahrscheinlichkeit einer bestimmten Größe oder Auszahlung.']
    },
    checks: { en: ['How many symbols are needed?', 'Must symbols touch horizontally, vertically or diagonally?', 'Are winning symbols removed and replaced?'], de: ['Wie viele Symbole sind erforderlich?', 'Müssen Symbole horizontal, vertikal oder diagonal verbunden sein?', 'Werden Gewinnsymbole entfernt und ersetzt?'] }
  },
  {
    slug: 'scatter-pays',
    name: { en: 'Scatter Pays', de: 'Scatter Pays' },
    summary: { en: 'A payout structure that uses scatter-symbol conditions rather than a conventional payline path.', de: 'Eine Auszahlungsstruktur, die Scatter-Bedingungen statt eines klassischen Gewinnlinienpfads verwendet.' },
    explanation: {
      en: ['Scatter Pays is the payout mechanic listed by Relax Gaming for Money Train 4. The exact symbol counts, positions and feature interactions must be read from the rules for the particular game.', 'Do not infer the number of scatters required or the payout value from the name alone. A Scatter may also trigger a bonus, but that is a separate rule to verify.'],
      de: ['Relax Gaming nennt Scatter Pays als Auszahlungsmechanik für Money Train 4. Die genaue Symbolanzahl, Positionen und Wechselwirkungen mit Funktionen müssen den Regeln des jeweiligen Spiels entnommen werden.', 'Aus der Bezeichnung allein lässt sich weder die erforderliche Scatter-Anzahl noch der Auszahlungswert ableiten. Ein Scatter kann zusätzlich einen Bonus auslösen; auch das ist eine separate Spielregel.']
    },
    checks: { en: ['How many scatters qualify for a payout?', 'Do positions matter?', 'Is a scatter payout separate from the bonus trigger?'], de: ['Wie viele Scatter sind für eine Auszahlung erforderlich?', 'Sind die Positionen entscheidend?', 'Ist die Scatter-Auszahlung vom Bonusauslöser getrennt?'] }
  },
  {
    slug: 'feature-collectors',
    name: { en: 'Feature interactions', de: 'Feature-Kombinationen' },
    summary: { en: 'Game systems that unlock, upgrade, reset or combine multiple features.', de: 'Spielsysteme, die mehrere Funktionen freischalten, verbessern, zurücksetzen oder kombinieren.' },
    explanation: {
      en: ['Some slots combine several named features, meters and collection systems. Money Train 4’s provider page lists feature families such as Arms Dealer, Respin, Upgrader, Unlocker and Reset; Pirots 3 includes CollectR and multiple bonus states.', 'The names are not interchangeable across providers. Read each feature’s own trigger and effect rather than assuming that a “collector” or “upgrader” works the same in another game.'],
      de: ['Manche Slots verbinden mehrere benannte Funktionen, Leisten und Sammelsysteme. Die Produktseite von Money Train 4 nennt unter anderem Arms Dealer, Respin, Upgrader, Unlocker und Reset; Pirots 3 enthält CollectR und mehrere Bonuszustände.', 'Die Bezeichnungen sind zwischen Anbietern nicht austauschbar. Prüfen Sie Auslöser und Wirkung jeder Funktion einzeln, statt anzunehmen, dass ein „Collector“ oder „Upgrader“ in anderen Spielen gleich funktioniert.']
    },
    checks: { en: ['What triggers each feature?', 'Are collected items persistent between spins or rounds?', 'Can several features interact in one bonus?'], de: ['Was löst jede Funktion aus?', 'Bleiben gesammelte Elemente über Spins oder Runden hinweg erhalten?', 'Können mehrere Funktionen innerhalb eines Bonus zusammenwirken?'] }
  },
  {
    slug: 'grid-expansion',
    name: { en: 'Grid expansion', de: 'Raster-Erweiterung' },
    summary: { en: 'The playable symbol area grows or changes size during a game or feature.', de: 'Das bespielbare Symbolraster wächst oder verändert seine Größe während des Spiels oder einer Funktion.' },
    explanation: {
      en: ['A grid-expansion feature changes the number of available rows, columns or cells. ELK Studios describes Pirots 3 as a 6×7 game with an expanding grid.', 'The starting grid is not necessarily the maximum grid. Check when expansion occurs, whether it is persistent and whether the payout table changes with the extra space.'],
      de: ['Eine Raster-Erweiterung verändert die Anzahl verfügbarer Reihen, Spalten oder Felder. ELK Studios beschreibt Pirots 3 als 6×7-Spiel mit erweiterbarem Raster.', 'Das Start-Raster muss nicht dem maximalen Raster entsprechen. Prüfen Sie, wann die Erweiterung erfolgt, ob sie bestehen bleibt und ob sich die Auszahlungstabelle mit dem zusätzlichen Platz verändert.']
    },
    checks: { en: ['What are the starting and maximum grid dimensions?', 'What triggers the expansion?', 'Does the expanded grid persist during the bonus?'], de: ['Wie groß sind Start- und Maximalraster?', 'Was löst die Erweiterung aus?', 'Bleibt das größere Raster während des Bonus bestehen?'] }
  },
  {
    slug: 'symbol-upgrades',
    name: { en: 'Symbol upgrades', de: 'Symbol-Upgrades' },
    summary: { en: 'A feature changes a symbol into a different or more valuable symbol under the rules.', de: 'Eine Funktion wandelt ein Symbol nach den Spielregeln in ein anderes oder höherwertiges Symbol um.' },
    explanation: {
      en: ['An upgrade feature changes symbol state or value. ELK Studios lists symbol upgrades among the features in Pirots 3; that statement does not imply that every symbol can be upgraded or that each upgrade guarantees a win.', 'The eligible symbols, upgrade steps and timing must be checked in the game rules.'],
      de: ['Eine Upgrade-Funktion verändert den Zustand oder Wert eines Symbols. ELK Studios führt Symbol-Upgrades als Funktion von Pirots 3 auf; daraus folgt nicht, dass jedes Symbol aufgewertet werden kann oder jedes Upgrade einen Gewinn garantiert.', 'Welche Symbole betroffen sind, welche Stufen möglich sind und wann das Upgrade erfolgt, muss in den Spielregeln geprüft werden.']
    },
    checks: { en: ['Which symbols are eligible?', 'How many upgrade levels exist?', 'Does an upgrade affect the paytable or only a feature?'], de: ['Welche Symbole können aufgewertet werden?', 'Wie viele Upgrade-Stufen gibt es?', 'Verändert ein Upgrade die Auszahlungstabelle oder nur eine Funktion?'] }
  },
  {
    slug: 'collectors',
    name: { en: 'Collection mechanics', de: 'Sammelmechaniken' },
    summary: { en: 'A system that accumulates symbols, items or progress toward a game feature.', de: 'Ein System, das Symbole, Gegenstände oder Fortschritt für eine Spielfunktion sammelt.' },
    explanation: {
      en: ['Collection mechanics can store progress on a meter or use collected items to unlock a feature. ELK Studios identifies CollectR as a Pirots 3 mechanic; the provider also describes keys and other feature triggers on the game page.', 'The catalogue records the provider’s named mechanic. It does not infer collection frequency, the expected time to unlock a feature or a probability of a bonus.'],
      de: ['Sammelmechaniken können Fortschritt in einer Leiste speichern oder gesammelte Elemente zum Freischalten einer Funktion verwenden. ELK Studios nennt CollectR als Mechanik in Pirots 3; außerdem beschreibt der Anbieter Schlüssel und weitere Auslöser.', 'Der Katalog hält die vom Anbieter benannte Mechanik fest. Er leitet daraus weder Sammelhäufigkeit noch erwartete Zeit bis zum Freischalten oder Bonuswahrscheinlichkeiten ab.']
    },
    checks: { en: ['What is collected and where is progress shown?', 'Does progress persist between spins?', 'What happens when the meter or collection is complete?'], de: ['Was wird gesammelt und wo ist der Fortschritt sichtbar?', 'Bleibt der Fortschritt zwischen Spins erhalten?', 'Was geschieht, wenn Leiste oder Sammlung vollständig sind?'] }
  },
  {
    slug: 'rainbow-feature',
    name: { en: 'Rainbow feature', de: 'Rainbow-Funktion' },
    summary: { en: 'A named special feature that the provider says can trigger randomly in Jammin’ Jars.', de: 'Eine benannte Sonderfunktion, die laut Anbieter in Jammin’ Jars zufällig ausgelöst werden kann.' },
    explanation: {
      en: ['Push Gaming describes the Rainbow Feature in Jammin’ Jars as a randomly triggered event that brings large fruits to the grid, which can burst into wins.', 'The provider description does not publish a trigger frequency. This page therefore describes the stated mechanic without assigning odds or an expected return.'],
      de: ['Push Gaming beschreibt die Rainbow-Funktion in Jammin’ Jars als zufällig ausgelöstes Ereignis, bei dem große Früchte auf das Raster kommen und Gewinne bilden können.', 'Die Anbieterbeschreibung veröffentlicht keine Auslösehäufigkeit. Diese Seite beschreibt deshalb nur die angegebene Mechanik und weist ihr keine Quoten oder erwartete Rendite zu.']
    },
    checks: { en: ['Does the provider specify a trigger condition?', 'Which symbols or grid positions are affected?', 'Is a trigger frequency published?'], de: ['Nennt der Anbieter eine Auslösebedingung?', 'Welche Symbole oder Rasterpositionen sind betroffen?', 'Wird eine Auslösehäufigkeit veröffentlicht?'] }
  },
  {
    slug: 'mystery-scatter',
    name: { en: 'Mystery Scatter', de: 'Mystery Scatter' },
    summary: { en: 'A provider-labelled Scatter feature whose exact reveal and trigger rules are game-specific.', de: 'Eine vom Anbieter bezeichnete Scatter-Funktion, deren Aufdeckungs- und Auslöseregeln vom Spiel abhängen.' },
    explanation: {
      en: ['Thunderkick lists a Mystery Scatter feature in Pink Elephants. The public page reviewed names the feature but does not explain every possible symbol outcome or probability.', 'The catalogue therefore records the feature name and leaves its detailed mathematics unstated until a complete public rule sheet can be verified.'],
      de: ['Thunderkick führt bei Pink Elephants eine Mystery-Scatter-Funktion auf. Die geprüfte öffentliche Seite nennt die Funktion, erklärt aber nicht alle möglichen Symbolergebnisse oder Wahrscheinlichkeiten.', 'Der Katalog vermerkt deshalb den Funktionsnamen und lässt die Detailmathematik offen, bis eine vollständige öffentliche Spielregel verifiziert werden kann.']
    },
    checks: { en: ['What can the mystery symbol reveal?', 'Does it also count toward the bonus trigger?', 'Is the reveal probability disclosed?'], de: ['Was kann das Mystery-Symbol aufdecken?', 'Zählt es auch für den Bonusauslöser?', 'Wird die Aufdeckungswahrscheinlichkeit veröffentlicht?'] }
  },
  {
    slug: 'symbol-transform',
    name: { en: 'Symbol transformation', de: 'Symboltransformation' },
    summary: { en: 'A feature changes one symbol into another symbol during a round or bonus.', de: 'Eine Funktion verwandelt während einer Runde oder eines Bonus ein Symbol in ein anderes.' },
    explanation: {
      en: ['Thunderkick lists symbol transformation among the Pink Elephants features. The public description confirms that the feature exists, but does not provide a full probability model or a casino-specific configuration.', 'The affected symbol, timing and resulting symbol are determined by the individual game rules.'],
      de: ['Thunderkick nennt die Symboltransformation als Funktion von Pink Elephants. Die öffentliche Beschreibung bestätigt die Funktion, enthält aber kein vollständiges Wahrscheinlichkeitsmodell und keine casino-spezifische Konfiguration.', 'Welches Symbol wann und in welches andere Symbol umgewandelt wird, bestimmen die Regeln des jeweiligen Spiels.']
    },
    checks: { en: ['Which symbols can transform?', 'When can the transformation occur?', 'Does the transformed symbol retain its original features?'], de: ['Welche Symbole können umgewandelt werden?', 'Wann kann die Umwandlung stattfinden?', 'Behält das neue Symbol Eigenschaften des ursprünglichen Symbols?'] }
  },
  {
    slug: 're-triggers',
    name: { en: 'Retriggers', de: 'Retrigger' },
    summary: { en: 'A bonus condition that awards additional spins or extends an active feature.', de: 'Eine Bonusbedingung, die zusätzliche Spins gewährt oder eine laufende Funktion verlängert.' },
    explanation: {
      en: ['A retrigger occurs when a qualifying event during an active feature awards more spins or extends the feature. Thunderkick lists free-spin retriggers for Pink Elephants; other games may use different conditions.', 'The number of extra spins and the maximum length of a feature must be checked in the game rules.'],
      de: ['Ein Retrigger tritt ein, wenn ein qualifizierendes Ereignis während einer aktiven Funktion weitere Spins gewährt oder die Funktion verlängert. Thunderkick nennt Retrigger der Freispiele bei Pink Elephants; andere Spiele können andere Bedingungen haben.', 'Die Anzahl zusätzlicher Spins und die maximale Dauer einer Funktion müssen in den Spielregeln geprüft werden.']
    },
    checks: { en: ['What event retriggers the feature?', 'How many additional spins are granted?', 'Is there a maximum number of retriggers?'], de: ['Welches Ereignis löst den Retrigger aus?', 'Wie viele zusätzliche Spins werden gewährt?', 'Gibt es eine maximale Anzahl von Retriggern?'] }
  }
  {
    slug: 'sticky-wilds',
    name: { en: 'Sticky Wilds', de: 'Sticky Wilds' },
    summary: { en: 'Wild symbols that remain in place for a defined part of a feature or sequence.', de: 'Wild-Symbole, die während eines festgelegten Teils einer Funktion oder Sequenz an ihrer Position bleiben.' },
    explanation: {
      en: ['Sticky Wilds are Wild symbols that stay in place across one or more feature events instead of disappearing immediately after a result. The exact duration and whether the symbol keeps its multiplier are game-specific.', 'In The Dog House, Pragmatic Play says the free-spins round uses a Sticky Wilds feature. Its official game page also states that Wilds carry multipliers on reels 2, 3 and 4. Those are separate details: the profile does not infer that every Sticky Wild in every game has a multiplier.'],
      de: ['Sticky Wilds sind Wild-Symbole, die während eines oder mehrerer Feature-Ereignisse an ihrer Position bleiben, statt sofort nach einem Ergebnis zu verschwinden. Dauer und mögliche Multiplikatoren hängen vom jeweiligen Spiel ab.', 'Bei The Dog House nennt Pragmatic Play eine Sticky-Wild-Funktion während der Freispiele. Die offizielle Spieleseite gibt außerdem an, dass Wilds auf Walze 2, 3 und 4 Multiplikatoren tragen. Das sind konkrete Angaben zu diesem Spiel und keine allgemeine Regel für alle Sticky Wilds.']
    },
    checks: {
      en: ['How many spins or feature steps does the Wild remain?', 'Does the Sticky Wild retain a multiplier or another modifier?', 'Can new Sticky Wilds stack, replace or extend existing ones?'],
      de: ['Wie viele Spins oder Feature-Schritte bleibt das Wild stehen?', 'Behält das Sticky Wild einen Multiplikator oder eine andere Eigenschaft?', 'Können neue Sticky Wilds bestehende Symbole stapeln, ersetzen oder verlängern?']
    }
  },
  {
    slug: 'sticky-reels',
    name: { en: 'Sticky reels', de: 'Sticky Reels' },
    summary: { en: 'Reels or reel elements that remain locked in place for part of a feature.', de: 'Walzen oder Walzenelemente, die während eines Teils einer Funktion an ihrer Position fixiert bleiben.' },
    explanation: {
      en: ['A sticky reel or reel element remains fixed for a defined part of a feature rather than being replaced on every spin. The exact object that sticks can be a full reel, a special reel or a set of symbols; the term must be read in the context of the game rules.', 'ELK Studios describes Nitropolis 4 Nitro Reels as sticky during Free Spins. The provider does not describe them as Wilds on that page, so this guide keeps Sticky Reels separate from Sticky Wilds.'],
      de: ['Eine Sticky-Walze oder ein Walzenelement bleibt während eines festgelegten Teils einer Funktion fixiert, statt bei jedem Spin ersetzt zu werden. Was genau bestehen bleibt — eine ganze Walze, eine Spezialwalze oder einzelne Symbole — ergibt sich aus den jeweiligen Spielregeln.', 'ELK Studios beschreibt die Nitro Reels in Nitropolis 4 während der Freispiele als sticky. Auf der Anbieterseite werden sie nicht als Wilds bezeichnet; deshalb unterscheiden wir Sticky Reels von Sticky Wilds.']
    },
    checks: {
      en: ['What exactly remains fixed: a reel, a symbol stack or individual symbols?', 'For how many spins or feature steps does it remain fixed?', 'Does the sticky element carry a multiplier or change the grid layout?'],
      de: ['Was bleibt genau fixiert: eine Walze, ein Symbolstapel oder einzelne Symbole?', 'Für wie viele Spins oder Feature-Schritte bleibt es fixiert?', 'Trägt das fixierte Element einen Multiplikator oder verändert es das Raster?']
    }
  },
  {
    slug: 'nudge-reveal',
    name: { en: 'Nudge and reveal', de: 'Nudge und Reveal' },
    summary: { en: 'A feature in which symbol stacks move by a position and reveal a hidden result or multiplier.', de: 'Eine Funktion, bei der Symbolstapel um eine Position rücken und ein verborgenes Ergebnis oder einen Multiplikator aufdecken.' },
    explanation: {
      en: ['A nudge moves a reel symbol or stack by one position according to the game rules. In a reveal feature, the movement can uncover a hidden symbol, mini-reel or value. The trigger and whether each nudge increases a multiplier are game-specific.', 'Push Gaming describes Razor Shark Mystery Stacks that can trigger Nudge and Reveal. Its Razor Reveal feature turns mystery symbols into mini-reels with instant multipliers; during Free Games, mystery symbols on reels two and four nudge down and increase win multipliers.'],
      de: ['Bei einem Nudge wird ein Walzensymbol oder Symbolstapel nach den Spielregeln um eine Position verschoben. Eine Reveal-Funktion kann dadurch ein verborgenes Symbol, eine Mini-Walze oder einen Wert aufdecken. Auslöser und mögliche Multiplikator-Steigerungen hängen vom jeweiligen Spiel ab.', 'Push Gaming beschreibt bei Razor Shark Mystery Stacks, die Nudge und Reveal auslösen können. Razor Reveal verwandelt Mystery-Symbole in Mini-Walzen mit Sofort-Multiplikatoren; während Free Games rücken Mystery-Symbole auf Walze zwei und vier nach unten und erhöhen Gewinnmultiplikatoren.']
    },
    checks: {
      en: ['What triggers the nudge or reveal?', 'Which position or reel moves, and by how many steps?', 'Does the reveal show a symbol, a multiplier or a separate mini-reel?'],
      de: ['Was löst Nudge oder Reveal aus?', 'Welche Position oder Walze bewegt sich und um wie viele Schritte?', 'Deckt das Reveal ein Symbol, einen Multiplikator oder eine separate Mini-Walze auf?']
    }
  },
];

export function getMechanicGuide(slug: string): MechanicGuide | undefined {
  return mechanicGuides.find((guide) => guide.slug === slug);
}

export function getMechanicSlots(slug: string): SlotRecord[] {
  return slots.filter((slot) => slot.mechanics.some((mechanic) => mechanic.slug === slug));
}

export function getProviderSlots(slug: string): SlotRecord[] {
  return slots.filter((slot) => slot.providerSlug === slug);
}
