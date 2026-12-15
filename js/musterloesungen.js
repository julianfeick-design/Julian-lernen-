/*
 * 📝 Musterlösungen – zu jeder Lernfrage die Antwort, wie sie in der Klausur stehen sollte.
 * Julians Wunsch (Dez. 2026): nicht nur Kernpunkte und Erklärung, sondern die fertige Musterlösung,
 * die er am Ende perfekt können muss. Danach schreibt er sie 2× auf (1× abschreiben, 1× aus dem Kopf).
 * Schlüssel „ordner/lernfrage“ wie in js/lernfragen.js. Jede Musterlösung enthält alle Kernpunkte (pts).
 * Format je Zeile: Absatz · „1. …“ nummeriert · „- …“ Aufzählung · „$$…$$“ Formel (eigene Zeile) · **fett** · $Formel$
 * Zeilen mit „Beispiel …“ werden als Beispiel-Kasten gezeigt, „**Fazit:** …“/„**Merke:** …“ als gelber Kasten.
 * Neue Lernfrage → hier eine Musterlösung ergänzen.
 */
window.MUSTERLOESUNG = window.MUSTERLOESUNG || {};

// =====================================================================
// 📦 Logistik – Prof. Nehm (Grundlagen der Logistik)
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "logistik/n01": R`Die **7 R** beschreiben die Aufgabe der Logistik. Sie soll Folgendes sicherstellen:
1. das richtige **Produkt**
2. in der richtigen **Menge**
3. zur richtigen **Zeit**
4. am richtigen **Ort**
5. in der richtigen **Qualität**
6. mit den richtigen **Informationen**
7. zu den richtigen **Kosten**
**Ziel** (Definition nach Plowman): den Empfänger **bedarfsgerecht versorgen** – und das zu **minimalen Kosten**.
Dabei gibt es ein Spannungsfeld: **Mehr Service kostet mehr** (z. B. schnellere Lieferung braucht mehr Bestand und mehr Fahrten). Die Logistik muss deshalb Service und Kosten ausbalancieren.`,

    "logistik/n02": R`**TUL** – Transport, Umschlag und Lagerung – sind die **Kernprozesse** der Logistik und die klassischen Leistungen der Spedition. Jede Funktion verändert die Güter auf ihre eigene Weise:
1. **Transport = Raumüberbrückung:** Güter werden zwischen Standorten bewegt, z. B. vom Werk ins Lager.
2. **Lagerung = Zeitüberbrückung:** Bestände werden bis zum Bedarf aufbewahrt, z. B. Weihnachtsware ab September.
3. **Umschlag/Kommissionierung = Veränderung von Menge und Sorte/Anordnung:** Sendungen werden zusammengefasst, aufgelöst, sortiert und Aufträge zusammengestellt.
Daneben gibt es weitere Aufgaben: **Bestandsmanagement**, **Auftragsabwicklung**, **Verpackung** und die **Steuerung des Netzwerks**.`,

    "logistik/n03": R`**Logistik** plant und steuert die logistischen Flüsse – Transport, Lager, Umschlag, Bestände, Auftragsabwicklung – meist aus Sicht des **eigenen (fokalen) Unternehmens**. **SCM** koordiniert dagegen die **gesamte, unternehmensübergreifende Kette** vom Rohstoff bis zum Endkunden.
1. **Blickwinkel:** Logistik = eigenes Unternehmen · SCM = ganze Kette über alle Unternehmen.
2. **Kooperation:** Logistik = interne Bereiche + direkte Partner · SCM = Lieferanten, Dienstleister, Handel und Kunden **über mehrere Stufen**.
3. **Managementebene:** Logistik arbeitet operativ, taktisch und strategisch · SCM ist **stärker strategisch, integrativ, systemisch**.
**Zusammenhang:** Beide koordinieren **Güter-, Informations- und Finanzflüsse**. Das Logistikmanagement ist ein **Teil des SCM**.`,

    "logistik/n04": R`Die Logistik hat sich in fünf Stufen von einzelnen Funktionen zum globalen Netzwerk entwickelt:
1. **1960er: TUL-Logistik** – Transport, Umschlag und Lagerung als einzelne, getrennte Funktionen.
2. **1970/80er: Funktionenintegration & Koordination** – die Funktionen werden abgestimmt, die **7 R** und die **Kundenbedürfnisse** rücken in den Fokus.
3. **1990er: Fließsystemlogistik / SCM** – die ganze Kette wird als Netzwerk gesehen, gesteuert nach der **Pull-Logik**.
4. **2000er: global integrierte Netzwerklogistik** – **AutoID**, **Automatisierung** und **Daten** verbinden weltweite Netze.
5. **Heute: Logistik in der VUCA-/BANI-Welt** – Digitalisierung, Nachhaltigkeit, De-/Globalisierung und demografischer Wandel. Supply Chains müssen deshalb vor allem **resilient** sein.`,

    "logistik/n05": R`Zwischen Logistikservice und Logistikkosten besteht ein Zielkonflikt – wie bei einer Waage:
- **Logistikservice** = marktgerechte Leistung: **Lieferzeit, Lieferqualität, Lieferflexibilität, Lieferbereitschaft/-zuverlässigkeit**.
- **Logistikkosten** = möglichst geringer Aufwand für **Bestände, Handling, Transport, Systeme**.
**Konflikt:** **Mehr Service → höhere Kosten.** Beispiel: Eine Same-Day-Lieferung braucht mehr Bestand nah am Kunden und mehr Transporte.
Ziel ist deshalb ein **ausbalanciertes Optimum** – nicht maximaler Service und nicht minimale Kosten.
Verwandt ist der Konflikt **Effizienz ↔ Verfügbarkeit**: Wer Puffer streicht, spart Kosten, ist bei Störungen aber nicht mehr lieferfähig.`,

    "logistik/n06": R`Das Logistikmarktvolumen in Deutschland liegt bei ca. **331 Mrd. €** (2024). Damit ist die Logistik der **drittgrößte Wirtschaftsbereich** Deutschlands.
Es setzt sich aus zwei Teilen zusammen:
1. **Eigenleistungen von Industrie und Handel** (insourced) – z. B. eigenes Lager, innerbetrieblicher Materialfluss.
2. **Extern vergebene Logistikdienstleistungen** (outsourced) – z. B. Spedition, Transport, KEP, Kontraktlogistik.
Das Verhältnis liegt laut Logistik-Folie etwa bei **50 : 50** (in VBL 1 nennt Prof. Nehm ca. 40 % outsourced zu 60 % insourced).
Man spricht deshalb von **Logistikkosten** und nicht von Umsatz: Die Eigenleistungen werden nicht verkauft, sie verursachen nur Kosten.`,

    "logistik/n07": R`Deutschland ist aus vier Gründen ein bedeutender Logistikstandort:
1. **Hohe Kaufkraft:** großer Absatzmarkt mit rund 85 Mio. Einwohnern – das bevölkerungsreichste Land der EU.
2. **Zentrale Lage in Europa:** Transitland für Nord–Süd- und West–Ost-Verkehre, dazu starke Seehäfen (Hamburg, Bremerhaven, Wilhelmshaven).
3. **Exportnation mit globalen Lieferketten:** starke Handelsverflechtung – viel Import und Export muss bewegt werden.
4. **Effizienz und Zuverlässigkeit:** gute Infrastruktur und eine Top-Platzierung im **Logistics Performance Index** der Weltbank.`,

    "logistik/n08": R`Die Logistikwirtschaft besteht aus mehreren Marktsegmenten. Das größte ist die **Kontraktlogistik** (ca. 80 Mrd. €). Danach folgen die KMU-Inhouse-Logistik (44 Mrd. €), der allgemeine Ladungsverkehr/FTL (36 Mrd. €), die globale Luft- und Seefracht (33 Mrd. €) und der **KEP**-Markt (ca. **27,4 Mrd. €**).
Man unterscheidet vier Wertschöpfungsketten: **Ladungsverkehre, Stückgutverkehr, Paketdienste, Kontraktlogistik**.
Sie lassen sich drei Gruppen zuordnen: internationale Transport-/Logistiksysteme, Bulk- und Direktladungsverkehre sowie handlingsbedürftige Industrie- und Konsumgüterlogistik.
**Akteure:**
- **Verlader** – Industrie und Handel mit eigener Logistik
- **Transportunternehmen/Frachtführer** – führen die Transporte durch
- **Speditionen** – organisieren die Beförderung
- **KEP-Dienste** – Kurier-, Express- und Paketsendungen
- **Kontraktlogistiker** – übernehmen ganze Logistikpakete (z. B. DHL, DSV/Schenker, Dachser, Kühne + Nagel)`,

    "logistik/n09": R`Die vier Bereiche unterscheiden sich danach, welchen Abschnitt des Güterflusses eines Herstellers sie abdecken:
1. **Beschaffungslogistik:** vom Lieferanten bzw. Beschaffungsmarkt bis zum Wareneingang bzw. Rohmateriallager – z. B. Sitze vom Zulieferer ins Autowerk.
2. **Produktionslogistik:** der Materialfluss **innerhalb** der Produktion – vom Lager über die Fertigung bis ins Fertigwarenlager.
3. **Distributionslogistik:** vom Fertigwarenlager **zum Kunden** bzw. Absatzmarkt.
4. **Entsorgungslogistik:** die **Rückflüsse** – Retouren, Verpackungen, Abfälle, Recycling (Reverse Logistics).
Zusammen bilden sie die **funktionalen Logistiksysteme** eines Herstellers.`,

    "logistik/n10": R`In Logistiksystemen laufen drei Flüsse mit jeweils eigener Funktion:
1. **Güterfluss:** bewegt die Ware vom Lieferanten über Hersteller und Handel zum Endkunden (Raum-, Zeit- und Mengenänderung).
2. **Informationsfluss:** läuft in **beide Richtungen** (Bestellungen, Bedarfe, Status, Avis) und steuert den Güterfluss. Informationen sind **vorauseilend** (t0, z. B. Lieferavis), **begleitend** (t1, z. B. Lieferschein) oder **nachfolgend** (t2, z. B. Rechnung, Abliefernachweis).
3. **Finanzfluss:** Die Zahlungen fließen **entgegen** dem Güterstrom – vom Kunden zum Lieferanten.
Die drei Flüsse folgen **eigenen Wegen** (zeitlich und räumlich getrennt) und müssen deshalb koordiniert werden.`,

    "logistik/n11": R`Ein logistisches Netzwerk besteht aus **Knoten** (Lager, Umschlagpunkte, Häfen) und **Kanten** (Transportwege).
**Strukturtypen:**
- **Einstufig:** direkter Güterfluss vom Lieferanten zum Empfänger.
- **Mehrstufig:** indirekter Fluss über einen oder mehrere Knoten.
- **Kombiniert:** beides, je nach Sendung.
**Knotentypen:** Im **Auflösungspunkt (break-bulk)** werden große Sendungen aufgeteilt, im **Sammelpunkt (consolidation point)** werden kleine Sendungen gesammelt.
**Funktionen der Knoten:**
1. **Bündelung** – z. B. Sammelgut im Hauptlauf.
2. **Schnelle Bedarfsbefriedigung** – die Ware liegt zeitlich nah am Kunden.
3. **Sortimentsbildung** – Kommissionierung.
**Nachteil:** Knoten verursachen **Kosten** für Umschlag, Lagerung und Kapitalbindung.`,

    "logistik/n12": R`Die Logistikplanung findet auf drei Ebenen statt:
1. **Strategisch** (langfristig, Strukturen festlegen): z. B. Standortwahl eines Auslieferungslagers, Wahl von Systemlieferanten, Layoutplanung, Make-or-buy.
2. **Taktisch** (mittelfristig, vorhandene Strukturen nutzen): z. B. Prozessketten optimieren, Transportmittel wählen, Serviceniveau festlegen, Umschlagpunkte bestimmen.
3. **Operativ** (kurzfristig, konkrete Aufträge): z. B. Feinabrufe, Transportaufträge auslösen, kurzfristige Tourenplanung.
Die Ebenen bauen aufeinander auf: Die Strategie setzt den Rahmen für Taktik und Tagesgeschäft.`,

    "logistik/n13": R`Die Logistikkonzeption beruht auf drei Denkweisen:
1. **Systemdenken / Gesamtkostendenken:** Optimiert wird das **Gesamtsystem**, nicht einzelne Teilbereiche – Trade-offs werden bewusst in Kauf genommen. Beispiel: Ersatzteile per **teurer Luftfracht** liefern, statt in jedem Land ein großes Lager zu halten. Die Transportkosten steigen, die Gesamtkosten sinken.
2. **Flussdenken:** Ziel ist ein durchgängiger, **ununterbrochener Güter- und Informationsfluss**. Wartezeiten, große Lose und Bestände gelten als Unterbrechung.
3. **Querschnittsfunktionsdenken:** Logistik durchdringt **alle Bereiche** des Unternehmens. Die Schnittstellen werden bereichsübergreifend optimal gestaltet – trotz konkurrierender Ziele (z. B. Einkauf will große Mengen, Lager wenig Bestand).`,

    "logistik/n14": R`Hohe Lagerbestände haben Vor- und Nachteile.
**Vorteile:**
- reibungslose Produktion
- **prompte Lieferfähigkeit**
- **Puffer gegen Störungen**
- wirtschaftliche Losgrößen und konstante Auslastung
**Nachteile:**
- **Kapitalbindung** und Lagerkosten
- Risiko von Veralterung und Schwund
- Bestände **verdecken Probleme** wie Wasser die Felsen: störanfällige Prozesse, unabgestimmte Kapazitäten, Ausschuss, mangelnde Liefertreue
**Gegenposition:** Bestände sind **„nicht böse“, sondern Working Capital** – z. B. Sicherheitsbestände gegen Versorgungsrisiken; Bündelung spart Transporte.
**Fazit:** Bestände nicht pauschal abbauen, sondern **bewusst steuern** – mit einer Balance aus Bestands- und Transportkosten.`,

    "logistik/n15": R`Der **Bullwhip-Effekt** (Peitscheneffekt): Kleine Schwankungen der Endkundennachfrage **schaukeln sich** entlang der Lieferkette zu immer größeren Bestell- und Bestandsschwankungen **auf**.
**Ursachen:** **falsche Prognosen, Informationsasymmetrien, Bündelbestellungen, Preisschwankungen** (z. B. Aktionen).
**Lose Kopplung:** Jede Stufe sieht nur die Bestellungen der nächsten Stufe – die Informationen kommen verzögert an. Folge: hohe Puffer, Fehlmengen, lange Durchlaufzeiten.
**Enge Kopplung:** Die **echten Nachfragedaten** werden **früh an alle Stufen** weitergegeben (Informationsaustausch, z. B. Abverkaufsdaten aus dem Handel).
**Wirkung:** Die Stufen bestellen nicht mehr auf Basis verzerrter Bestellungen, sondern auf Basis der echten Nachfrage. So wird das **Aufschaukeln gebremst** und es sind weniger Bestände nötig.`,

    "logistik/n16": R`**Postponement** bedeutet das **Verschieben der Variantenbildung**: Der **Variantenbestimmungspunkt (Order Penetration Point)** wird in der Lieferkette möglichst weit **nach hinten** verschoben.
Bis zu diesem Punkt wird ein **neutrales Basisprodukt** gefertigt und gelagert. Erst **nach dem Kundenauftrag** wird es individualisiert – ab hier wechselt die Kette von Push zu Pull.
Beispiel: Ein Notebook-Hersteller lagert ein Basisgerät und baut Komponenten und Software erst nach der Bestellung ein. Ähnlich arbeiten Auto- und Bekleidungsindustrie.
**Vorteile:**
- **weniger Sicherheitsbestände** – gelagert wird ein Basisprodukt statt vieler Varianten
- **weniger Fehlmengen**
- **geringeres Veralterungsrisiko**
- mehr reaktive statt spekulative Prozesse
**Nachteil:** etwas **längere Lieferzeit** ab Auftrag.`,

    "logistik/n17": R`Transporte haben **hohe Fixkosten** (Fahrzeug, Fahrer). Je besser ein Fahrzeug ausgelastet ist, desto geringer sind die Kosten je Sendung (**Fixkostendegression**). Deshalb bündelt man Transporte – in vier Formen:
1. **Sendungsverdichtung:** Sendungen einer Region werden im Hauptlauf zusammengefasst → bessere Auslastung, weniger Fahrten (z. B. Gebietsspedition).
2. **Tourenverdichtung:** Verkehre mehrerer Versender in einem Gebiet werden zusammengefasst → kürzere Wege pro Stopp, mehr Empfänger je Tour.
3. **Knotenpunktsysteme (Hub-and-Spoke):** Alle Relationen laufen über einen gemeinsamen Knoten → weniger, besser ausgelastete Fahrzeuge und eine höhere Frequenz (z. B. Sammelgut-Hubs, Luftfracht).
4. **Ringsysteme:** An jeder Station wird Ladung für alle folgenden Stationen aufgenommen → die **Unpaarigkeit** der Verkehrsströme wird abgefedert (z. B. Round-the-World-Lines).`,

    "logistik/n18": R`Im Film läuft die Ware durch eine Transportkette. Jeder Knoten hat eine eigene Funktion:
1. **Fabrik in Vietnam** = Quelle: Die Ware wird produziert und bereitgestellt.
2. **Containerterminal im Abgangshafen:** Umschlag vom Vorlauf (Binnenschiff/Lkw) aufs Seeschiff für den Hauptlauf; die Ware ist in Containern gebündelt.
3. **Terminal Los Angeles:** Umschlag vom Seeschiff auf den Lkw (Nachlauf); der Container wird weitergeleitet.
4. **Umschlaglager / Logistikzentrum:** Container werden aufgelöst, die Ware eingelagert und **kommissioniert**, Sendungen für die Zustellung gebildet.
5. **Zustellung/Senke:** die letzte Meile zum Endkunden.
Entlang der Kette wird die Ladeeinheit immer kleiner: **Container → Palette → Paket → Tüte**.`,

    "logistik/n19": R`**Beteiligte Unternehmen und ihre Aufgaben:**
1. **Hersteller:** Samsung (Fabrik in Vietnam) – produziert und stellt die Ware bereit.
2. **Reedereien** (Evergreen, MSC, Maersk) – Seetransport im Hauptlauf; **Terminaldienstleister** – Umschlag im Hafen.
3. **Spedition/LDL** (z. B. CDL) – organisiert den Weitertransport.
4. **Amazon** – Händler und LDL zugleich (Fulfillment, Flex Delivery, Prime Air); **Paketdienste** wie UPS/FedEx – Zustellung.
**Berufsgruppen:** **Berufskraftfahrer**, **Hafen-/Terminalarbeiter und Kranführer**, **Schiffsbesatzung**, **Speditionskaufleute/Disponenten**, **Fachkräfte für Lagerlogistik** und **Zusteller**.
Die Beziehung Amazon → Privatkunde ist **B2C** (Business to Consumer).`,

    "logistik/n20": R`Im Film werden mehrere Verkehrsträger kombiniert:
1. **Binnenschiff/Lkw** im Vorlauf zum Hafen
2. **Seeschiff** im Hauptlauf (ca. **30 Tage**)
3. **Lkw** vom Hafen zum Umschlaglager
4. **Sprinter/Transporter** auf der letzten Meile
**Warum das Zusammenspiel nötig ist:** Kein Verkehrsträger kann alles. Das Seeschiff transportiert **große Mengen günstig über weite Strecken**, fährt aber nur von Hafen zu Hafen. Der Lkw ist **flexibel und fährt Haus zu Haus**, ist auf langen Strecken aber teuer. Deshalb braucht man eine **intermodale Kette** mit dem Container als einheitlicher Ladeeinheit – umgeschlagen wird, ohne umzupacken.
**Problem:** Die Schnittstellen (Umschlag) sind **kritisch**. Störungen wie **Kanal-Blockaden** oder überlastete Häfen verzögern die ganze Kette. Lösungsideen: mehr **Puffer**, Track & Trace bzw. **Supply-Chain-Visibility** und alternative Routen.`,

    "logistik/p01": R`Der Lieferservice besteht aus vier Elementen:
1. **Lieferzeit:** Zeit von der Auftragserteilung bis zum Wareneingang beim Kunden. Einflussgrößen: Auftragsbearbeitung, Transport, Lagerstandort.
2. **Lieferzuverlässigkeit:** Wahrscheinlichkeit, dass die zugesagte Lieferzeit eingehalten wird. Kennzahl: **Lieferbereitschaftsgrad (%)**.
3. **Lieferqualität:** Die Lieferung kommt wie bestellt und unbeschädigt an. Kennzahl: **Retourenquote (%)**.
4. **Lieferflexibilität:** Anpassung an Kundenwünsche (Termin, Menge, Ort). Sie ist schwer messbar.`,

    "logistik/p02": R`Jeder logistische Prozess verändert die Güter auf eine bestimmte Weise:
1. **Lagern → Zeitänderung**
2. **Transportieren → Raumänderung**
3. **Umschlagen** (zusammenfassen, auflösen) **→ Mengenänderung**; Sortieren → **Sortenänderung**
4. **Verpacken, Signieren →** Änderung der logistischen Eigenschaften (TUL-Eigenschaften, z. B. stapelbar, identifizierbar)
5. **Aufträge übermitteln/bearbeiten →** Änderung der logistischen Determiniertheit (es wird festgelegt, welches Gut zu welchem Auftrag und Ziel gehört)`,

    "logistik/p03": R`**Statistischer Ausgleich:** Fasst man unabhängige, schwankende Nachfragen zusammen, gleichen sich die Schwankungen teilweise aus (**Gesetz der großen Zahl**): Bestellt ein Kunde mehr, bestellt ein anderer oft weniger.
Anwendung: **Zentralisierung von Lagern**, Kapazitätspools, Gleichteile. Nutzen: Insgesamt ist weniger Sicherheitsbestand nötig.
**Standardisierung** gibt es in zwei Formen:
- **materiell:** einheitliche Ladehilfsmittel (Europalette), Verpackungen und Teile → rationelles Handling und Automatisierung.
- **immateriell:** einheitliche Informationen (NVE, **EDIFACT**) und Abläufe → reibungsloser Datenaustausch und bessere Planbarkeit.
Gemeinsames Ziel beider Prinzipien: **Unsicherheit und Komplexität** beherrschen – Kosten senken und Leistung steigern.`,

    "logistik/p04": R`Mit der PESTEL-Analyse ordnet man die Trends der Logistik nach sechs Umweltbereichen:
1. **Political:** Infrastrukturausbau, Förderprogramme, Handelspolitik → beeinflussen Wege, Kosten und Investitionen.
2. **Economic:** E-Commerce-Wachstum, Protektionismus, Kostendruck → mehr kleine Sendungen, mehr Preisdruck.
3. **Social:** **Fahrer-/Fachkräftemangel**, demografischer Wandel, Urbanisierung → Personal wird knapp, die letzte Meile in Städten schwieriger.
4. **Technological:** Digitalisierung, Automatisierung, autonomes Fahren → effizientere Prozesse, aber hohe Investitionen.
5. **Ecological:** CO₂-Reduktion, alternative Antriebe → Flotten und Netze müssen umgebaut werden.
6. **Legal:** Mobilitätspaket, Lenk- und Ruhezeiten, Maut, Mindestlohn → höhere Kosten, strengere Planung.`
  });
})();

// =====================================================================
// 📦 Logistik – Prof. Schröder, Teil 1 Beschaffungslogistik (Kap. 1–3)
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "logistik/s101": R`Logistik lässt sich in drei Grundfunktionen unterteilen. Jede reagiert auf ein bestimmtes Problem:
1. **Transport = Raumüberbrückung:** reagiert auf die **Dislozierung** – Produktion und Bedarf liegen an verschiedenen Orten.
2. **Lagern = Zeitausgleich:** reagiert auf unterschiedliche **Zeitstrukturen** von Angebot und Nachfrage (z. B. Ernte im Herbst, Verbrauch das ganze Jahr).
3. **Umschlag = Bündeln und Ordnen** (Mengen- und Sortenänderung): reagiert auf die **Arbeitsteiligkeit** in der Wertschöpfung.
Logistiker sind damit „**Orchestratoren**“ von Material- und Warenströmen. Logistik ist eine **Querschnittsfunktion** und lässt sich als Netz aus Knoten (Lager, Umschlagpunkte) und Kanten (Transportwege) beschreiben.`,

    "logistik/s102": R`**Beschaffung** ist die Summe aller Maßnahmen zur **Versorgung der Unternehmung**. Beschafft werden:
1. **Material:** Roh-, Hilfs- und Betriebsstoffe, Zulieferteile/Baugruppen/Module, **Handelswaren** und **Ersatzteile**
2. **Dienstleistungen** – z. B. Frachteneinkauf
3. **Betriebsmittel** – Maschinen und Anlagen
4. **Personal**
5. **Informationen** – zweckgebundenes Wissen
6. **Finanzielle Mittel** – Kapital
Der **Einkauf** kümmert sich vor allem um das „Material“.`,

    "logistik/s103": R`Die Materialwirtschaft lässt sich in drei Teilbereiche gliedern:
1. **Einkauf:** Beschaffungsmarktforschung, Beschaffungsanbahnung und -abschluss, Preis- und Wertanalyse, **Lieferantenbewertung**.
2. **Disposition:** Bestandsverwaltung, **Bedarfsermittlung**, Bestellmengen und Bestellpolitiken, Anlieferstrategien.
3. **Lagerhaltung:** Warenannahme und Wareneingangsprüfung, Ein-, Um- und Auslagerung, **Kommissionierung**, innerbetrieblicher Transport.`,

    "logistik/s104": R`Der Einkauf hat sich mit der Marktlage, der Technik, der Globalisierung und den Krisen verändert:
1. **1950 Nachkriegsjahre:** Knappheit – Versorgung um jeden Preis.
2. **1960 Wirtschaftswunder:** preisbewusstes Einkaufen.
3. **1970:** Beginn der EDV (Mikroprozessor).
4. **1980:** Boom der Fremdvergabe – Beginn von **Outsourcing**.
5. **1990:** neue Wettbewerber, Einkauf mit Marketingbezug.
6. **2000:** globale Chancen – **Global Sourcing**.
7. **2020+:** globale Krisen → **Resilienz und Nachhaltigkeit** werden zentral.
**Warum?** Treiber waren die Marktlage (von Knappheit zu Überfluss), die Technik, die Globalisierung und zuletzt die Krisen.`,

    "logistik/s105": R`Der Einkauf hat eine **Hebelwirkung** auf den Gewinn. Das zeigt ein Rechenbeispiel:
**Ausgangslage:** 1,0 Mio. € Umsatz, **50 % Materialkosten** (500 T€), sonstige Kosten 450 T€, Gewinn 50 T€ = **5 % Umsatzrendite**. Ziel: 65 T€ Gewinn (+15 T€).
1. **Über den Vertrieb:** Bei 5 % Umsatzrendite braucht man für 15 T€ mehr Gewinn 300 T€ mehr Umsatz – der Umsatz muss auf **1,3 Mio. € (+30 %)** steigen. Das ist viel Arbeit und am Markt schwer durchzusetzen.
2. **Über den Einkauf:** Es reicht, die Materialkosten um **3 % (15 T€) auf 485 T€** zu senken: 1.000 − 485 − 450 = 65 T€ Gewinn. Die Rendite steigt auf **6,5 %**.
**Begründung:** Jeder eingesparte Euro im Einkauf wirkt **direkt auf den Gewinn**. Vom zusätzlichen Umsatz bleibt dagegen nur die Rendite (5 %) als Gewinn übrig. Je höher der Materialkostenanteil, desto stärker ist diese **Hebelwirkung des Einkaufs**.`,

    "logistik/s106": R`In der Beschaffungslogistik stehen mehrere Ziele im Konflikt (Trade-offs):
1. **Niedrige Beschaffungskosten ↔ hohe Qualität:** Bessere Qualität kostet in der Regel mehr.
2. **Geringe Bestände ↔ hohe Versorgungssicherheit / Risikominimierung:** Wenig Bestand spart Kosten, bei Lieferstörungen ist man aber schneller nicht lieferfähig.
3. **Kurze Beschaffungszeiten ↔ Nachhaltigkeit und Kosten:** Das Seeschiff von China nach Deutschland dauert lange, ist aber günstig und emissionsärmer als die schnelle Luftfracht.
4. **Flexibilität** wirkt auf mehrere Ziele – positiv wie negativ (flexible Lieferanten sind teurer, senken aber das Risiko).
Wichtig: Die Wirkungen (Pfeile) sind nicht fest – sie können je nach Situation **auch anders** ausfallen.`,

    "logistik/s107": R`Ein **Fundamentalziel** wird **um seiner selbst willen** verfolgt und braucht keine weitere Begründung. Ein **Instrumentalziel** wird verfolgt, weil es **ein anderes, fundamentales Ziel fördert**.
**Abgrenzung mit der Testfrage:** „**Warum ist dieses Ziel wichtig?**“ Lautet die Antwort „weil es Ziel X fördert“, ist es ein Instrumentalziel. Notfalls streicht man das Instrumentalziel und ersetzt es durch das Fundamentalziel. Beispiel Urlaub: „viel Sonne“ ist kein Selbstzweck, sondern dient eigentlich dem Wohlgefühl.
**In der Beschaffungslogistik:**
- **Fundamentalziele:** Versorgungssicherheit, niedrige Beschaffungskosten, niedrige Lagerhaltungskosten, hohe Qualität
- **Instrumentalziele:** geringe Bestände, kurze Beschaffungszeiten, Nachhaltigkeit, Flexibilität
- **Risikominimierung** ist eine **Querschnittsanforderung**, die alle Ziele betrifft`,

    "logistik/s201": R`Man unterscheidet drei Bedarfsarten:
1. **Primärbedarf:** marktbestimmte, verkaufsfähige **Endprodukte**, Baugruppen oder Ersatzteile – z. B. das fertige Fahrrad.
2. **Sekundärbedarf:** Rohstoffe, Einzelteile und Baugruppen **für die Herstellung** des Primärbedarfs – er wird aus dem Primärbedarf **abgeleitet** (z. B. zwei Räder je Fahrrad).
3. **Tertiärbedarf:** Hilfs- und Betriebsstoffe sowie Verschleißwerkzeuge – sie sind meist **nicht Bestandteil** des Endprodukts (z. B. Schmieröl).
Außerdem unterscheidet man **Brutto- und Nettobedarf**:
$$\text{Nettobedarf} = \text{Bruttobedarf} - \text{Lagerbestand} - \text{Unterwegsbestand} + \text{reservierter Bestand}$$`,

    "logistik/s202": R`**Programmgebundene (deterministische) Bedarfsermittlung:** Der Bedarf wird aus dem **Produktionsprogramm** über die Stückliste **genau berechnet** – „ich weiß genau, was ich brauche“. Sie eignet sich für hochwertige Teile mit planbarem Bedarf (z. B. A-Güter), weil sich der hohe Aufwand dort lohnt.
**Verbrauchsorientierte (stochastische) Bedarfsermittlung:** Der Bedarf wird aus den **Vergangenheitsverbräuchen prognostiziert** (Statistik: Mittelwert, Streuung). Sie eignet sich für geringwertige Teile mit regelmäßigem Verbrauch (B-/C-Güter). Die Unsicherheit der Prognose wird über einen **Sicherheitsbestand** abgefedert.
**Kurz:** deterministisch = genau berechnet aus dem Plan · stochastisch = geschätzt aus der Vergangenheit.`,

    "logistik/s203": R`Die **empirische Varianz** beschreibt die Streuung einer Grundgesamtheit: Summe der quadrierten Abweichungen vom Mittelwert, **geteilt durch $n$**.
$$\sigma^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i-\mu)^2$$
Beispiel 2, 4, 6 Jahre: $\mu = 4$, $\sigma^2 = \frac{(2-4)^2+(4-4)^2+(6-4)^2}{3} = \frac{8}{3} = 2{,}67$.
Bei einer **Stichprobe** schätzt das Teilen durch $n$ die wahre Varianz **zu niedrig** (Verzerrung um den Faktor $\frac{n-1}{n}$). Die **Stichprobenvarianz** korrigiert das und teilt durch **$n-1$**:
$$s^2 = \frac{1}{n-1}\sum_{i=1}^{n}(x_i-\bar{x})^2$$
Beweis im Beispiel: Der Mittelwert aller 9 möglichen Stichproben ergibt mit $n$ nur 1,33 (falsch), mit $n-1$ genau **2,67** = wahre Varianz.
Die **Standardabweichung** ist die Wurzel daraus: $\sigma = \sqrt{\sigma^2}$ – z. B. Nachfrage $\mu = 500$, $\sigma^2 = 6.687$ → $\sigma \approx 82$ Stück/Woche.`,

    "logistik/s204": R`Beide Analysen dienen dazu, den **Planungsaufwand dort zu konzentrieren, wo er sich lohnt**, und passende Beschaffungsformen zu wählen.
**ABC-Analyse** – Einteilung nach dem **wertmäßigen Verbrauch** (Menge × Preis):
1. Güter nach Verbrauchswert absteigend sortieren.
2. Die Wertanteile **kumulieren**.
3. Grenzen ziehen: **A** = hoher Wertanteil bei wenigen Teilen → rechtfertigt hohen Planungsaufwand · **B** = mittel · **C** = niedriger Wertanteil bei vielen Teilen → verbrauchsorientierte Planung reicht.
**XYZ-Analyse** – Einteilung nach der **Regelmäßigkeit des Verbrauchs**. Maß ist der **Variationskoeffizient** $VK = \frac{\sigma}{\mu}$:
- **X** = 0 bis 0,25: konstant, gut vorhersagbar
- **Y** = über 0,25 bis 0,5: schwankend
- **Z** = über 0,5: sporadisch, schlecht vorhersagbar`,

    "logistik/s205": R`Material- und Warengruppen lassen sich in einem Portfolio mit zwei Achsen ordnen: **Ergebnisbeitrag** (niedrig/hoch) und **Versorgungsrisiko** (niedrig/hoch). So entstehen vier Felder:
1. **Unkritische Güter** (Ergebnisbeitrag niedrig, Risiko niedrig): Standardteile, C-Teile, Büromaterial.
2. **Hebelprodukte** (Ergebnisbeitrag hoch, Risiko niedrig): Standard-Rohstoffe, Verpackungen.
3. **Engpassgüter** (Ergebnisbeitrag niedrig, Risiko hoch): Spezialchemikalien, seltene Ersatzteile.
4. **Strategische Produkte** (Ergebnisbeitrag hoch, Risiko hoch): Schlüsselkomponenten, Halbleiter.
Ergänzend ordnet die **kombinierte ABC-XYZ-Matrix** jeder Gruppe eine Beschaffungsform zu – z. B. AX → JIT, CZ → Einzelbeschaffung.`,

    "logistik/s206": R`Für jede Material- bzw. Warengruppe empfiehlt sich ein anderes Vorgehen:
1. **Hebelprodukte:** Marktmacht ausnutzen, Produktsubstitution prüfen, Mix aus langfristigen Verträgen und Spotmarkt.
2. **Strategische Produkte:** genaue Marktforschung, **langfristige Lieferantenbeziehungen**, Make-or-buy prüfen.
3. **Unkritische Güter:** Produktstandardisierung, **effiziente Abwicklung** (wenig Aufwand je Bestellung), Auftragsmengen optimieren.
4. **Engpassgüter:** **Mengen sichern**, Lieferanten kontrollieren, **Sicherheitsbestände** halten, Ausweichpläne erstellen.
Aus der **ABC-XYZ-Matrix** folgen die Beschaffungsformen: **JIT** für AX/AY/BX (wertvoll und gut planbar), **Kanban** sowie **Konsignationslager/VMI** für die mittleren Felder und **Einzelbeschaffung** für CZ (geringwertig, sporadisch).`,

    "logistik/s301": R`Beschaffungsstrategien lassen sich wieder im Portfolio aus **Ergebnisbeitrag** und **Versorgungsrisiko** ordnen:
1. **Global Sourcing** (Ergebnisbeitrag hoch, Risiko niedrig): weltweit einkaufen – „die ganze Welt ist der Supermarkt“.
2. **Modular Sourcing** (hoch/hoch): ganze **Module** statt Einzelteile vom Systemlieferanten beziehen.
3. **Single bzw. Sole Sourcing** (niedrig/niedrig): nur ein Lieferant. Single Sourcing ist eine bewusste Entscheidung, Sole Sourcing ist **erzwungen**, weil es nur einen Anbieter gibt.
4. **Dual/Multiple Sourcing** (Ergebnisbeitrag niedrig, Risiko hoch): zwei bzw. **mehr als zwei** Lieferanten, um das Risiko zu streuen.`,

    "logistik/s302": R`Je Beschaffungsstrategie empfiehlt sich ein anderes Vorgehen:
1. **Global Sourcing:** globale **Kostenunterschiede** nutzen, Lieferkapazitäten sichern und **Local-content-Vorgaben** erfüllen (Pflicht, einen Teil der Wertschöpfung im Absatzland zu erbringen).
2. **Single Sourcing:** **Mengenrabatte** nutzen, geringere Transport- und **Transaktionskosten**, hohe Qualitätsstandards durch enge Partnerschaft mit dem einen Lieferanten.
3. **Dual/Multiple Sourcing:** **Stillstand minimieren**, wenn ein Lieferant ausfällt; Wettbewerb zwischen den Lieferanten nutzen; niedrige Wechselbarrieren; neue Entwicklungen am Markt erfassen.
4. **Modular Sourcing:** Komplexität an **Modullieferanten** abgeben – z. B. kauft VW den kompletten Außenspiegel statt Glas, Motor und Gehäuse einzeln.`,

    "logistik/s303": R`Nach der räumlichen Distanz unterscheidet man **Global Sourcing, Nearshoring und Local Sourcing**. Welche Strategie passt, zeigt wieder das Portfolio aus Ergebnisbeitrag und Versorgungsrisiko:
1. **Ergebnisbeitrag niedrig, Risiko niedrig:** Der Aufwand für globale Beschaffung ist zu hoch → **Local Sourcing**: Transportwege kurz halten, Administration senken.
2. **Hohes Versorgungsrisiko:** Risikoabsicherung durch **kurze Reaktionszeiten** und hohe Versorgungssicherheit → Local Sourcing bzw. **Nearshoring**.
3. **Ergebnisbeitrag hoch, Risiko hoch:** **Just-in-Time-Konzepte** brauchen Nähe – kurze Reaktionszeiten, hohe Pünktlichkeit → Local Sourcing/Nearshoring.
4. **Ergebnisbeitrag hoch, Risiko niedrig:** Hier lohnt sich **Global Sourcing** bzw. Nearshoring – die Kostenvorteile überwiegen.`,

    "logistik/s304": R`Modular Sourcing hat heute in vielen Branchen, vor allem in der Automobilindustrie, eine große Bedeutung.
**Warum?** Treiber ist die **Individualisierung der Nachfrage**: Kunden konfigurieren ihr Produkt selbst. Das führt zu einer riesigen **Variantenvielfalt** – beim Audi A1 gibt es rund **2,8 Trillionen** Kombinationen.
**Lösung:** Die Komplexität sinkt durch **neue Prozessstufen**: Teil → Komponente → Baugruppe → **Modul** → Endprodukt. **Modullieferanten** bündeln mehrere Unterlieferanten und liefern **komplette Module** ans Band (z. B. den Pkw-Außenspiegel).
**Vorteile für den Hersteller:** **weniger direkte Lieferanten**, geringere Komplexität, Fokus aufs Kerngeschäft.
**Risiko:** **Abhängigkeit** vom Modullieferanten → nötig ist eine enge, langfristige Partnerschaft.`,

    "logistik/s305": R`Bei der Auswahl der Güteranlieferung sind drei Faktorengruppen zu diskutieren:
1. **Güterstruktur:** Produktprogramm, Produktgestaltung und **Fertigungstiefe** („Wie viel mache ich vom Produkt selbst?“).
2. **Lieferantenstruktur:** Anzahl der Lieferanten, ihre **Standorte** und die Transportwege.
3. **Produktionsanbindung:** Anzahl der Übergabepunkte, **Lagerkapazitäten** und zeitliche Restriktionen.
Daraus ergibt sich die passende Form der Anlieferung: **Einzelbeschaffung, Vorratsbeschaffung oder produktionssynchrone Beschaffung (JIT)**.`,

    "logistik/s306": R`**Einzelbeschaffung** (im Bedarfsfall, auftragsbezogen, typisch bei Einzelfertigung)
- Vorteil: keine Lager- und **Kapitalbindungskosten**
- Nachteil: ungünstige Konditionen, v. a. in Hochpreisphasen
**Vorratsbeschaffung**
- Vorteile: hohe **Materialverfügbarkeit**, Mengenrabatte, weniger bestellfixe Kosten, Unabhängigkeit von Lieferengpässen und Preisschwankungen
- Nachteile: Flächenbedarf und Lagerkosten, **Kapitalbindung**, Gefahr von Verderb, Obsoleszenz und Schwund
**Just-in-Time-Beschaffung** (produktionssynchron)
- Vorteile: **kaum Bestand**, geringe Kapitalbindung, kurze Durchlaufzeiten
- Nachteile: hohe **Abhängigkeit** und Störanfälligkeit, hohe Anforderungen an Lieferanten und Logistik
**Vergleich:** Vorratsbeschaffung = große Mengen, eher preisorientiert, lose Lieferantenbeziehung · JIT = kleine Mengen in festen Intervallen, qualitätsorientiert, **enge Kooperation – IT-Anbindung zwingend**.`,

    "logistik/s307": R`Ein **Konsignationslager** ist ein **Lager des Lieferanten beim Abnehmer** (mit strenger Kennzeichnungspflicht).
**Merkmale:** Der **Lieferant bleibt Eigentümer** der Ware bis zur Entnahme. Die **Fakturierung erfolgt erst bei Entnahme**. Das alleinige Verfügungsrecht hat der Kunde.
**Vorteil für den Abnehmer:** hohe Verfügbarkeit **ohne Kapitalbindungskosten** – bezahlt wird erst, was entnommen wird.
**Vorteile für den Lieferanten:** freie Flächen im eigenen Versandlager, mehr Freiheit beim Disponieren und eine stärkere Kundenbindung.
Ein **Rahmenvertrag** regelt das Konsignationslager:
- kaufmännisch: Ort, Lagerkosten, Preise, Eigentumsübergang, Sanktionen bei Stockouts
- operativ: Mindest- und Maximalbestand, Reichweite, Sicherheitsbestand, Zugang, Entnahmeregistrierung`,

    "logistik/s308": R`**Just-in-Sequence (JIS)** = Just-in-Time **plus richtige Reihenfolge**: Die Teile kommen nicht nur pünktlich, sondern **sequenziert** – in genau der Reihenfolge, in der sie am Band eingebaut werden.
Statt **artrein** verpackt (alle gleichen Teile zusammen) wird **sequenziert** verpackt – passend zum jeweiligen Fahrzeug am Band.
**Zweckmäßig** ist JIS bei **hoher Variantenvielfalt** und **Fließfertigung** – typisch in der Automobilindustrie für Sitze, Cockpits oder Stoßfänger: Jedes Auto bekommt seine eigene Variante.
**Vorteile:** kein Lager und kein Suchen am Band, weniger Fläche.
**Voraussetzungen:** exakte Abrufe und ein Lieferant nah am Werk.`,

    "logistik/s309": R`**Ziel** von Just-in-Time ist eine **nachfragegenaue, bestandslose** Versorgung: hohe Lieferflexibilität, weniger Unsicherheit, kurze Durchlaufzeiten.
**Physische Ausgestaltung:**
- Direkt-Abruf beim Lieferanten, **Lieferantenansiedlung in Werksnähe**
- Anlieferung als **Direktverkehr**, über einen **Lieferantenpark/GVZ** bzw. ein Speditionslager oder über einen **Gebietsspediteur**
**Vertragliche Ausgestaltung:** **langfristige (relationale) Verträge**, Null-Fehler-Prinzip, Qualitätskontrolle beim Lieferanten – und eine **Planungshierarchie** mit immer genaueren Abrufen:
1. Rahmenvereinbarung: 12 Monate, ±30 %
2. Rahmenauftrag: 3 Monate, ±10 %
3. **Lieferabruf**: 1 Monat, ±2 %
4. **Feinabruf**: 10 Arbeitstage, **0 % = Frozen Zone**
**Warum so?** Je näher der Liefertermin, desto **weniger Abweichung** ist erlaubt. Das gibt dem Lieferanten Planungssicherheit – und dem Abnehmer die bestandslose Versorgung.`,

    "logistik/s310": R`**Quellen** für die Lieferantensuche:
- Lieferantenportale und **Fachmessen**
- Empfehlungen aus dem Netzwerk
- **Ausschreibungen**
- IHK, Marktforschungsberichte, Pressemitteilungen
**Kriterien** für die Auswahl:
- Preisniveau und Produkt-/Leistungsfähigkeit
- technologische Kompetenz
- **Zertifizierungen** (z. B. Nachhaltigkeit, Qualität)
- **Produktionskapazitäten, Lieferfähigkeit, geografische Lage, finanzielle Stabilität**
Ziel sind meist **langfristige Lieferbeziehungen** – deshalb zählt nicht nur der Preis.`,

    "logistik/s311": R`**Vorgehen:**
1. **Kriterien bestimmen und gewichten** (die Gewichte ergeben zusammen 100 %).
2. Jede Alternative je Kriterium bewerten (z. B. 1–10 Punkte).
3. **Nutzwert = Σ (Bewertung × Gewichtung)** – die Alternative mit dem höchsten Nutzwert gewinnt.
**Kritische Anwendung:** Die Nutzwertanalyse schafft **keine objektive Wahrheit**, sondern strukturiert **subjektive Urteile** transparent. Sie ist „dreifach subjektiv“: bei den Kriterien, den Gewichten und den Bewertungen.
**Subjektivität kontrollieren:** Kriterien und Gewichte **vorher** festlegen, Gewichtung und Bewertung trennen, Ausschlusskriterien definieren, mehrere Bewerter einsetzen und eine **Sensitivitätsanalyse** machen. Kippt das Ergebnis schon bei kleinen Änderungen, ist die Entscheidung **nicht robust**.
**Nicht geeignet** ist sie bei Scheingenauigkeit (7,23 gegen 7,18 sagt nichts aus), bei Verhandlungsentscheidungen (Budget, Standortschließung) und bei nicht messbaren Kriterien. In wissenschaftlichen Arbeiten dient sie nur zum Herleiten einer Entscheidung, nicht als Begründung.`
  });
})();

// Schröder Teil 1 – Kap. 4 Bestandsmanagement, Kap. 5 Lager
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "logistik/s401": R`Bestände gibt es **an jeder Stufe** des Güterflussnetzwerks:
- in der Industrie: Beschaffungslager (inbound), Produktionslager (throughput) und Distributionslager (outbound)
- im **Groß- und Einzelhandel**
- bei **Logistikunternehmen**
- in den Haushalten (Konsumentenlager) und in Recyclinglagern
**Bedeutung:** Bestände **entkoppeln** die Stufen des Güterflusses – jede Stufe kann in ihrem eigenen Takt arbeiten – und puffern Schwankungen von Angebot und Nachfrage.
Gleichzeitig binden sie entlang der ganzen Kette **Kapital**. Deshalb muss man Bestände über die gesamte Kette betrachten, nicht nur im eigenen Unternehmen.`,

    "logistik/s402": R`Bestände wirken über den **ROI** (Return on Investment) auf den Unternehmenserfolg:
$$ROI = \text{Umsatzrendite} \times \text{Kapitalumschlag} = \frac{\text{Gewinn}}{\text{Umsatz}} \times \frac{\text{Umsatz}}{\text{Gesamtkapital}}$$
1. **Kapitalseite:** Bestände erhöhen das **Umlaufvermögen** → mehr **gebundenes Kapital** → der Kapitalumschlag sinkt → der **ROI sinkt**.
2. **Gewinnseite:** Bestände verursachen **Kosten** (Lager, Zinsen, Risiko) → Gewinn und Umsatzrendite sinken → der ROI sinkt zusätzlich.
3. **Aber:** Bestände sichern die **Lieferfähigkeit und den Umsatz**. Ohne Bestände drohen Fehlmengen und Umsatzverluste.
**Fazit:** Es braucht eine Balance – so viel Bestand wie nötig, so wenig wie möglich.`,

    "logistik/s403": R`Der Lagerbestand verläuft idealisiert als **Sägezahnverlauf**: Er sinkt durch den Verbrauch und steigt mit jeder Lieferung sprunghaft um die **Bestellmenge** q.
Er besteht aus drei Bestandteilen:
1. **Bestellmenge (q):** die Menge, die mit jeder Lieferung zugeht.
2. **Meldebestand/Bestellpunkt:** Erreicht der Bestand diesen Wert, wird bestellt. Er deckt die **Nachfrage während der Wiederbeschaffungszeit** (Verbrauch je Tag × Wiederbeschaffungszeit + Sicherheitsbestand).
3. **Sicherheitsbestand:** Puffer gegen Verbrauchs- und Lieferschwankungen; im Normalfall wird er nicht angegriffen.
Der durchschnittliche Lagerbestand beträgt:
$$\text{Durchschnittsbestand} \approx \frac{q}{2} + \text{Sicherheitsbestand}$$`,

    "logistik/s404": R`**Lagerreichweite (LRW):** Wie lange reicht der Bestand beim aktuellen Verbrauch?
$$LRW = \frac{\text{Bestand}}{\text{durchschn. Verbrauch je Tag}}$$
**Lagerumschlagshäufigkeit (LU):** Wie oft wird der Bestand im Jahr erneuert?
$$LU = \frac{\text{Jahresverbrauch}}{\text{durchschn. Bestand}}$$
Zusammenhang: $LRW = \frac{365}{LU}$ und $LU = \frac{365}{LRW}$.
Rechenbeispiel: Jahresverbrauch 7.300 Stück, durchschnittlicher Bestand 730 Stück → LU = 10 → LRW = 365 / 10 = 36,5 Tage.
**Bewertung:**
- **Hohe Reichweite:** hohe Versorgungssicherheit, geringer Bestelldruck – aber hohe Lagerkosten.
- **Hoher Umschlag:** geringe Kapitalbindung, frische Bestände – aber häufige Nachschubprozesse.`,

    "logistik/s405": R`Die Sicht auf Bestände hat sich in drei Phasen gewandelt:
1. **Früher: Bestände als Sicherheit.** Sie überbrücken Störungen und ermöglichen eine reibungslose Produktion, prompte Lieferung und konstante Auslastung.
2. **Lean-Sicht: Bestände verdecken Probleme** – wie Wasser die Felsen: störanfällige Prozesse, unabgestimmte Kapazitäten, mangelnde Flexibilität, Ausschuss, mangelnde Liefertreue. Deshalb werden Bestände abgebaut (JIT, Lean) und gelten als „**Verschwendung**“.
3. **Heute, nach globalen Krisen: Resilienz.** Bestände werden gezielt als **Puffer** eingesetzt – gesucht ist eine Balance aus Effizienz und Sicherheit.`,

    "logistik/s406": R`Es gibt sechs Motive (Funktionen) der Lagerhaltung:
1. **Akquisitionsfunktion** (Marketing): Kaufimpulse auslösen – die Ware ist sichtbar und sofort verfügbar.
2. **Spekulationsfunktion:** erwartete Preisänderungen am Markt ausnutzen (günstig einkaufen, bevor die Preise steigen).
3. **Veredelungsfunktion:** Reifeprozesse und Wertsteigerung während der Lagerung (z. B. Wein, Käse, Holz).
4. **Assortierungsfunktion:** ein bedarfsgerechtes **Sortiment** bilden.
5. **Ausgleichsfunktion** (Logistik/Produktion): ungleiche Kapazitäten und Mengen von Zu- und Abgang überbrücken.
6. **Sicherungsfunktion** (Logistik/Produktion): Schutz gegen Prognosefehler und Lieferstörungen.`,

    "logistik/s407": R`Vier Kostenkategorien beeinflussen die Entscheidungen im Bestandsmanagement:
1. **Variable Bestellkosten:** steigen proportional zur Bestellmenge – inklusive **Einstandspreise** und mengenabhängiger Transportkosten.
2. **Fixe Bestellkosten:** fallen **je Bestellung** an, unabhängig von der Menge – z. B. Verwaltung und Handhabung.
3. **Lagerhaltungskosten:** Lagerinfrastruktur, **Opportunitätskosten des gebundenen Kapitals** und Bestandsrisiko.
4. **Fehlmengenkosten:** entstehen, wenn Ware fehlt – Leerkosten, Nacharbeit, Nachlieferung, Vertragsstrafen, **entgangener Umsatz** und **Loss of Goodwill**.
Zielkonflikt: Große Bestellmengen senken die fixen Bestellkosten je Stück und das Fehlmengenrisiko, erhöhen aber die Lagerhaltungskosten.`,

    "logistik/s408": R`$$\text{Lagerhaltungskosten} = \text{Lagerkosten} + \text{Kapitalbindungskosten}$$
1. **Lagerkosten:** Fläche/Raum, Ausstattung (Regale, Flurförderzeuge, IT/LVS), Personal, Abschreibungen, Energie → zusammengefasst im **Lagerkostensatz**.
2. **Kapitalbindungskosten:** der entgangene Zins einer alternativen Anlage bzw. der Fremdkapitalzins → **kalkulatorischer Zinssatz**; dazu die Bestandsrisiken (Schwund, Verderb, Obsoleszenz) → **kalkulatorischer Wagnissatz**.
Daraus ergibt sich:
$$\text{Lagerhaltungskostensatz} = \text{Lagerkostensatz} + \text{kalk. Zinssatz} + \text{kalk. Wagnissatz}$$
**Senken lassen sie sich durch:**
- **Betriebskosten sparen** – Anbieterwechsel, Leasing, Outsourcing
- **Bestand reduzieren** – Bestellpolitik, späterer Eigentumsübergang (z. B. Konsignationslager)
- **Umschlag erhöhen**`,

    "logistik/s409": R`Kommt es in Periode t1 zu einem Fehlbestand (Stockout), hängen die Fehlmengenkosten davon ab, wie der Kunde reagiert:
**1. Der Kunde wartet (Back Sales)**
- reguläre Nachlieferung → **keine** Fehlmengenkosten
- Eilbestellung → Kosten = **zusätzlicher Aufwand** (z. B. Expressfracht)
**2. Der Kunde wartet nicht (Lost Sales)**
- er kauft ein **Substitut** → Kosten = **Differenz der Deckungsbeiträge**
- er kauft danach wie bisher → Kosten = **entgangener DB in t1**
- er kauft danach **weniger** → entgangener DB in t1 + Summe der entgangenen DB der Folgeperioden
- er kommt **gar nicht mehr** → **entgangener DB ab t1** für alle Zukunft – der schlimmste Fall (Loss of Goodwill)`,

    "logistik/s410": R`**Annahme:** Die Nachfrage ist **normalverteilt** mit Mittelwert μ und Standardabweichung σ.
**Vorgehen:**
1. Den Abstand vom Mittelwert misst man **in Standardabweichungen** – man normiert auf die **Standardnormalverteilung** (μ = 0, σ = 1).
2. Die **Fläche Φ** links vom z-Wert ist die **Wahrscheinlichkeit**, dass die Nachfrage gedeckt ist – die statistische Sicherheit bzw. der Lieferservicegrad.
3. **Tabelle lesen:** vom gewünschten **Prozentwert (Φ) zum z-Wert** – oder umgekehrt.
4. Daraus folgt: **Sicherheitsbestand = z × σ**.
Beispiel mit σ = 82 Stück/Woche: 95 % Sicherheit → z = 1,65 → 1,65 × 82 ≈ **135 Stück**; 97,7 % Sicherheit → z = 2,00 → 2 × 82 = **164 Stück**.`,

    "logistik/s411": R`Der **z-Wert** gibt an, um wie viele **Standardabweichungen** ein Wert x vom Mittelwert μ abweicht:
$$z = \frac{x - \mu}{\sigma}$$
**Warum braucht man ihn?** Absolute Abstände sind nicht vergleichbar. Beispiel Pickleistung: 8 Positionen über dem Mittel sind bei **großem σ** normal, bei **kleinem σ** außergewöhnlich gut. Erst z macht beide Fälle vergleichbar.
**Interpretation** (Fläche Φ der Standardnormalverteilung links von z):
- z = 0 → 50 % aller Werte liegen darunter
- z = 1 → 84,13 %
- z = −2 → nur **2,28 %**
**Anwendung:** z ist der Sicherheitsfaktor für eine Ziel-Sicherheit, z. B. z(95 %) ≈ 1,65. Daraus folgt:
$$\text{Sicherheitsbestand} = z \cdot \sigma$$`,

    "logistik/s412": R`**Bestandskosten:** Mit steigendem **Lieferservicegrad** steigen der Sicherheitsbestand und damit die **Kapitalbindungskosten überproportional**. Gegen 100 % laufen sie **asymptotisch gegen unendlich**, weil z immer größer wird.
Beispiel (10 €/Stück, 8 % Zinssatz): bei 90 % Lieferservice 84 € Kapitalbindungskosten, bei 99,95 % schon 215 €.
**Nachfragereaktion:** Die Nachfrage reagiert nur in einem **relevanten Bereich** auf besseren Service (S-Kurve). Darunter merken die Kunden kaum einen Unterschied, darüber bringt mehr Service kaum noch zusätzlichen Umsatz.
**Folge:** Der **optimale Lieferservicegrad liegt unter 100 %** – dort, wo der Abstand zwischen Umsatz und Bestandskosten (also der Gewinn) am größten ist.`,

    "logistik/s413": R`**Bestellrhythmusverfahren (t):** Bestellt wird in **festen Zeitabständen**, z. B. jeden Montag. Der Bestand muss nicht laufend überwacht werden, nur zum Bestelltermin.
**Bestellpunktverfahren (s):** Bestellt wird, sobald der Bestand den **Meldebestand s** erreicht. Dafür ist eine laufende Bestandskontrolle nötig.
Bei beiden ist die Bestellmenge entweder **fix (q)** oder es wird **variabel bis zum Zielbestand S** aufgefüllt. So entstehen vier Bestellpolitiken: **tq, tS, sq, sS**.
**Unterschied in der Wirkung:** Das Rhythmusverfahren ist planbar und macht wenig Aufwand. Das Bestellpunktverfahren reagiert dagegen auf den **tatsächlichen Verbrauch**.`,

    "logistik/s414": R`**tq** – fester Rhythmus, feste Menge
- Vorteile: geringer Dispositionsaufwand, keine permanente Bestandskontrolle
- Nachteile: reagiert schlecht auf Schwankungen → Über- oder Fehlbestände
**tS** – fester Rhythmus, Auffüllen bis zum Zielbestand S
- Vorteile: administrative Effizienz, Bündelung von Bestellungen, Mengenrabatte
- Nachteile: Fehlmengen bei Nachfragespitzen, Totbestände möglich, S muss regelmäßig geprüft werden
**sq** – Bestellung beim Meldebestand s, feste Menge q
- Vorteile: reagiert auf den Verbrauch, optimale Bestellmenge möglich, gleiche Transportkapazität je Lieferung
- Nachteile: hoher Aufwand, unregelmäßige Bestellzeitpunkte, laufende Kontrolle nötig
**sS** – Bestellung beim Meldebestand s, Auffüllen bis S
- Vorteile: passt die Menge an die Lage an – gut bei schwankendem Verbrauch und teuren Fehlmengen
- Nachteile: laufende Überwachung, schwierige Transportplanung, s und S müssen sorgfältig bestimmt werden`,

    "logistik/s415": R`Die Andlersche Losgrößenformel bestimmt die **optimale Bestellmenge** $q^*$, bei der die Gesamtkosten minimal sind.
**Gesamtkosten** = Einkaufskosten + Bestellkosten + Lagerhaltungskosten:
$$K = B \cdot p + K_f \cdot \frac{B}{q} + \frac{q}{2} \cdot p \cdot i$$
(B = Jahresbedarf, p = Stückpreis, $K_f$ = fixe Kosten je Bestellung, q = Bestellmenge, i = Lagerhaltungskostensatz)
**Zielkonflikt:** Große Mengen → wenige Bestellungen (geringe Bestellkosten), aber hohe Lagerhaltungskosten. Kleine Mengen → umgekehrt.
**Optimum:** Die Kostenfunktion nach q ableiten und null setzen:
$$q^* = \sqrt{\frac{2 \cdot B \cdot K_f}{p \cdot i}}$$
Im Optimum sind **Bestell- und Lagerhaltungskosten gleich hoch**.
**Annahmen:**
- **konstanter, bekannter Bedarf**
- feste Preise (keine Rabatte), konstante Bestellkosten und konstanter Lagerhaltungskostensatz
- **keine Fehlmengen**, sofortige Lieferung
- unbegrenzte Lager- und Finanzkapazität, nur ein Artikel`,

    "logistik/s416": R`Das **News-Vendor-Modell** (Zeitungsverkäufer-Problem) plant eine **einmalige Bestellung vor unsicherer Nachfrage**: Bleibt etwas übrig, entsteht ein **Wertverlust**; bestellt man zu wenig, entgeht Gewinn.
Beispiel Zeitung: Einkauf k = 1,00 €, Verkaufspreis p = 3,00 €, Rückgabepreis r = 0,50 €.
1. **Überbestandskosten** je übrig gebliebenem Stück: $c_o = k - r = 1{,}00 - 0{,}50 =$ **0,50 €**
2. **Unterbestandskosten** je fehlendem Stück (entgangener Gewinn): $c_u = p - k = 3{,}00 - 1{,}00 =$ **2,00 €**
3. **Erwartete Kosten** einer Bestellmenge = **erwarteter Überbestand × c_o + erwarteter Unterbestand × c_u**. Beispiel q = 4: 1,2 × 0,50 + 0,2 × 2,00 = **1,00 €**.
4. **Optimal** ist die Menge, bei der die **Verteilungsfunktion das kritische Verhältnis** erreicht: $\frac{c_u}{c_u + c_o} = \frac{2}{2{,}5} = 0{,}8$.`,

    "logistik/s417": R`Das **kritische Verhältnis** ist der Anteil der Unterbestandskosten an der Summe aus Unter- und Überbestandskosten:
$$KV = \frac{c_u}{c_u + c_o}$$
Im Zeitungsbeispiel: $\frac{2}{2 + 0{,}5} = 0{,}8$.
**Anwendung:** Optimal ist die Bestellmenge q, bei der die **Wahrscheinlichkeit, dass die Nachfrage ≤ q ist, = kritisches Verhältnis** ist – hier also 80 %.
Bei normalverteilter Nachfrage nimmt man das kritische Verhältnis als Servicegrad, liest den **z-Wert** aus der Tabelle ab (80 % → z ≈ 0,84) und rechnet:
$$S^* = \mu + z \cdot \sigma$$
**Interpretation:** Hohe Unterbestandskosten (hohe Marge) → hohes Verhältnis → **mehr bestellen**. Hohe Überbestandskosten (hoher Wertverlust) → weniger bestellen.`,

    "logistik/s418": R`Verbrauchsfolgeverfahren legen fest, zu welchem Preis verbrauchte Vorräte bewertet werden:
1. **FIFO** (first in, first out): Die älteste Ware gilt als zuerst verbraucht. Bei steigenden Preisen wird der Verbrauch zu alten, niedrigen Preisen bewertet → Gewinn höher, Vorräte höher bewertet.
2. **LIFO** (last in, first out): Die neueste Ware gilt als zuerst verbraucht. Bei steigenden Preisen → Gewinn niedriger → **niedrigere Steuerlast**.
3. **Durchschnittsmethode** (periodisch oder gleitend gewogen): realistischer Mischpreis, sehr verbreitet.
4. **FEFO** (first expired, first out): eher ein Lagerprinzip – was zuerst abläuft, geht zuerst raus (Lebensmittel, Medikamente).
5. **LOFO / HIFO** (lowest bzw. highest in, first out): niedrigster bzw. höchster Preis zuerst – stark ergebnissteuernd, nur für interne Analysen.
**Wo erlaubt?**
- **HGB:** FIFO, LIFO und Durchschnitt erlaubt
- **IFRS:** FIFO und Durchschnitt erlaubt, **LIFO nicht**
- FEFO, LOFO und HIFO sind für die Bewertung regelmäßig **nicht zulässig**`,

    "logistik/s501": R`Die Lagerplanung folgt einer Kaskade: **Layout/Zonierung → Sortimentsreinheit → Lagerplatzvergabe → Prioritäten**.
1. **Zonierung** nach Gütereigenschaften: Temperatur, Gefahrstoffe, Sperrgut, Langgut, Kleinteile, Flüssigkeiten, Gase.
2. **Sortimentsreinheit:** Trennung nach Chargen, Serien, Kunden, Regionen und Quarantäne-Ware.
3. **Lagerplatzvergabe:** Festplatz oder chaotisch.
4. **Prioritäten:** Wegeoptimierung (nach Gewicht, Volumen, Stapelbarkeit und Zugriffshäufigkeit nach ABC) und Querverteilung (Engstellen vermeiden, Bundles, Ausfallsicherheit).`,

    "logistik/s502": R`Man unterscheidet drei Lagerungsarten:
**1. Bodenlager** (Block- oder Reihenlager)
- Vorteile: geringe Investition, flexibel, einfach
- Nachteile: geringe Höhennutzung, hoher Flächenbedarf, begrenzte Stapelbarkeit
**2. Regallager** (Paletten-, Fachboden-, Kragarmregal)
- Vorteile: hohe Raumausnutzung, strukturiert, direkter Zugriff auf jede Einheit
- Nachteile: hohe Investition, Regaltechnik und Fördermittel nötig
**3. Speziallager** (Silos, Tanks, Schüttgut-, Hänge-, Explosivstofflager)
- Vorteil: an besondere Gütereigenschaften angepasst
- Nachteile: teuer in Anschaffung und Betrieb, technisch und rechtlich anspruchsvoll`,

    "logistik/s503": R`Lagertechnik lässt sich danach einteilen, ob sich die Ware bewegt:
1. **Statische Lagerung:** Die Ware bleibt an ihrem Platz, bis sie entnommen wird – z. B. **Palettenregal, Kanallagersystem, Lagerlift**.
2. **Dynamische Lagerung:** Die Ware bzw. das Regal bewegt sich – z. B. **Schwerkraft-Durchlaufregal, Schieberegal, Umlaufregal**.
Eine moderne Variante der dynamischen Lagerung ist **AutoStore** – ein Behälterlager, in dem Roboter die Behälter bewegen.`,

    "logistik/s504": R`Neu an **AutoStore** ist der Aufbau ganz ohne Gänge:
1. Die Behälter werden **direkt übereinander gestapelt** in einem **Würfel-Raster (Grid)**.
2. **Roboter fahren oben auf dem Raster** und holen die Behälter von oben heraus.
3. Es gilt das Prinzip **„Ware zur Person“**: Die Behälter kommen zum Kommissionierplatz, die Mitarbeiter müssen nicht laufen.
**Folge:** **sehr hohe Raumausnutzung**, gute Skalierbarkeit (einfach mehr Roboter einsetzen) und eine hohe Pickleistung.`,

    "logistik/s505": R`**Festplatzvergabe:** Jeder Artikel liegt immer am gleichen Platz. Zweckmäßig für **kleine bis mittlere Läger** mit gleichbleibenden Artikeln und **geringer Artikelvielfalt** – z. B. ein Ersatzteillager.
**Chaotische Einlagerung:** Ein Artikel kommt dorthin, wo gerade ein **geeigneter freier Platz** ist. Zweckmäßig für **große Läger** mit vielen Artikeln und wechselnden Beständen – z. B. im **E-Commerce**.
Chaotische Einlagerung funktioniert praktisch nur mit einem **Lagerverwaltungssystem (LVS)** und mobiler Datenerfassung (MDE), weil sich niemand merken kann, wo was liegt.`,

    "logistik/s506": R`**Festplatzvergabe**
- Vorteile: übersichtlich, einfach, geringer Suchaufwand – jeder weiß, wo der Artikel liegt
- Nachteile: schlechte Raumnutzung (Plätze werden auch leer freigehalten), Leerflächen bei schwankenden Beständen, unflexibel bei Sortimentsänderungen
**Chaotische Einlagerung**
- Vorteile: sehr hohe Raumausnutzung, hohe Flexibilität
- Nachteile: ohne LVS kaum praktikabel, das Personal ist auf **MDE** angewiesen, hohe Anforderungen an die **Datenpflege**`
  });
})();

// =====================================================================
// 📦 Logistik – Prof. Schröder, Teil 2 Produktionslogistik (Kap. 1–3)
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "logistik/t101": R`Eine **Isoquante** („Linie gleicher Menge“) ist die Linie aller Faktorkombinationen (r₁, r₂), die **denselben Output** m erzeugen – wie eine Höhenlinie auf der Landkarte.
Grundlage ist die **Produktionsfunktion** m = f(r₁, r₂). Sie enthält nur **effiziente** Kombinationen.
**Ineffizient** ist eine Kombination, wenn eine andere mit weniger von mindestens einem Faktor denselben Output schafft. Im Beispiel (Folie 125) sind A, B, D und H effizient, C, E, F, G und I nicht – für sie braucht man mehr von einem Faktor für denselben Output.
Je weiter außen eine Isoquante liegt, desto **höher ist der Output** (m = 5, 6, 7).`,

    "logistik/t102": R`**Substitutionale Produktionsfunktion:** Die Faktoren sind (in Grenzen) **gegeneinander austauschbar** – weniger r₁ lässt sich durch mehr r₂ ausgleichen. Die Isoquanten sind deshalb **gekrümmte** Kurven. Beispiel: Arbeit ↔ Maschine (mehr Automatisierung, weniger Personal).
**Limitationale Produktionsfunktion:** Die Faktoren müssen in einem **festen Verhältnis** eingesetzt werden (Prozessgerade). Mehr von **nur einem** Faktor erhöht den Output nicht. Die Isoquanten sind deshalb **rechtwinklig**. Beispiel: Ein Fahrrad braucht 1 Rahmen + 2 Räder – mit einem dritten Rad entsteht kein zusätzliches Fahrrad.`,

    "logistik/t103": R`Die Kostentheorie ergänzt das **Mengengerüst** (Produktionsfunktion) um ein **Wertgerüst** (Faktorpreise q):
$$K = q_1 \cdot r_1 + q_2 \cdot r_2 + \dots + q_n \cdot r_n$$
Die Kosten sind also die Summe aus Faktorpreis × Faktormenge. Setzt man die Produktionsfunktion ein, ergibt sich K = f(m) – die Kosten in Abhängigkeit vom Output.
Eine **Kostenisoquante (Isokostengerade)** verbindet alle Faktorkombinationen mit **gleichen Kosten** K⁰:
$$r_2 = -\frac{q_1}{q_2} \cdot r_1 + \frac{K^0}{q_2}$$
- Die Steigung ist das negative **Preisverhältnis** $-\frac{q_1}{q_2}$, die Achsenabschnitte sind $\frac{K^0}{q_1}$ und $\frac{K^0}{q_2}$.
- Steigt das Budget, verschiebt sich die Gerade parallel nach außen.
- Steigt q₁, wird die Gerade steiler; steigt q₂, wird sie flacher.`,

    "logistik/t104": R`Gesucht ist die **billigste** Faktorkombination, mit der ein bestimmter Output m erreicht wird.
**Vorgehen:** Man verschiebt die Kostenisoquante so weit nach innen, bis sie die Isoquante des gewünschten Outputs gerade noch **berührt**. Dieser **Tangentialpunkt** ist die Minimalkostenkombination.
Dort ist die Steigung der Isoquante gleich dem **Faktorpreisverhältnis** q₁/q₂.
**Begründung:** Niedrigere Kostengeraden erreichen den Output nicht, höhere sind teurer als nötig.
Verbindet man die Tangentialpunkte für verschiedene Outputmengen, erhält man die **Minimalkostenlinie**. Aus ihr ergibt sich die langfristige Gesamtkostenfunktion K = f(m).`,

    "logistik/t105": R`1. **Bereitschaftskosten** = Fixkosten $K_f$: fallen an, um produktionsbereit zu sein – auch bei m = 0 (Fixkostensockel), z. B. Miete und Abschreibungen.
2. **Mengenkosten** = variable Kosten $K_v = k_v \cdot m$: steigen mit der Menge. Gesamtkosten: $K = K_f + k_v \cdot m$.
3. **Sprungfixe Kosten:** bleiben bis zur Kapazitätsgrenze fix und **springen** dann auf eine neue Stufe – z. B. eine zweite Maschine oder eine weitere Schicht.
4. **Durchschnittskosten** = Stückkosten $k = \frac{K}{m} = \frac{K_f}{m} + k_v$. Sie sinken mit steigender Menge durch die **Fixkostendegression**.
Rechenbeispiel: $K_f$ = 100.000 €, $k_v$ = 10 € → bei 2.000 Stück k = 50 + 10 = 60 €; bei 4.000 Stück k = 25 + 10 = 35 €.
Die Fixkosten teilen sich außerdem in **Nutzkosten** $K_N = K_f \cdot \frac{\text{Ist-Menge}}{\text{Kapazität}}$ und **Leerkosten** $K_L = K_f - K_N$. Beispiel: 100.000 €, 6.000 von 8.000 Stück → 75.000 € Nutzkosten + 25.000 € Leerkosten.`,

    "logistik/t106": R`**Grenzkosten** sind die Kosten der **letzten** produzierten Einheit – also der Kostenzuwachs für eine Einheit mehr.
**Herleitung:** Man bildet die **erste Ableitung** der Kostenfunktion nach der Menge: $K' = \frac{\partial K}{\partial m}$.
1. **Linearer Verlauf:** $K = 100 + 2x$ → $K' = 2 = k_v$ – die Grenzkosten sind konstant. Die Stückkosten sinken trotzdem: von 12 € (10 Brote: 120 / 10) auf 3 € (100 Brote: 300 / 100).
2. **Mit quadratischem Glied:** $K = 1.000 + 2x + 0{,}1x^2$ → $K' = 2 + 0{,}2x$ – die Grenzkosten steigen (50 Brote: 12 €, 150 Brote: 32 €).
**Aussage:** Die **Stückkosten sind minimal**, wo Grenzkosten = Stückkosten. Im Beispiel bei x = 100: $K' = 2 + 20 = 22$ € und $k = \frac{1.000 + 200 + 1.000}{100} = 22$ €.`,

    "logistik/t107": R`Größeneffekte senken die Stückkosten = (Fixkosten + variable Kosten) / Menge. Man unterscheidet vier Arten:
1. **Economies of Scale** – klassische **Output-Skaleneffekte**: Mit steigender Menge sinken die Stückkosten. Gründe: technisch (effizientere Technologien, größere Anlagen), **Spezialisierung** (Arbeitsteilung) und **Lerneffekte** (Erfahrung bei steigendem Output).
2. **Economies of Density:** mehr Output pro Fläche, Route oder Netz – z. B. mehr Sendungen pro Tour.
3. **Economies of Size:** Vorteile durch eine größere Betriebs- bzw. Unternehmensgröße.
4. **Economies of Scope** (Verbundeffekte): Ressourcen werden gemeinsam für verschiedene Produkte genutzt – zusammen ist es billiger als getrennt:
$$K(q_A, q_B) < K(q_A, 0) + K(0, q_B)$$`,

    "logistik/t108": R`**Wright’s Law:** Bei jeder **Verdopplung der kumulierten** Produktionsmenge sinken die Kosten bzw. die Zeit je Stück auf einen festen Anteil r (Lernrate). Standardwert: **r = 0,8** – also jedes Mal −20 %.
**Formel:**
$$k_x = k_1 \cdot x^{b} \quad \text{mit} \quad b = \frac{\ln r}{\ln 2} = \frac{\ln 0{,}8}{\ln 2} = -0{,}3219$$
Rechenbeispiel: Das 1. Bauteil braucht 100 Ah. Das 8. Bauteil braucht $100 \cdot 8^{-0{,}3219} \approx$ **51,2 Ah**. Gegenprobe über die Verdopplungen: 100 → 80 (2.) → 64 (4.) → 51,2 (8.).
**Begründung der Lerneffekte:**
- Die Arbeiter kennen die Abläufe besser und arbeiten schneller.
- **Fehler** werden vermieden.
- Werkzeuge und Vorrichtungen werden verbessert, Teile passgenauer konstruiert.
- Die Planung wird routinierter.
Studien (Nagy et al.) bestätigen das Gesetz für 62 Technologien. Aber: Nicht jede Kostensenkung bei mehr Menge ist ein Lerneffekt – es wirken auch Skaleneffekte.`,

    "logistik/t201": R`Die Produktion ist heute **global verteilt** – z. B. Volkswagen mit über 100 Werken oder das iPhone mit Teilen aus aller Welt.
Statt eines **räumlich integrierten** Verbundsystems (alles an einem Ort) entsteht ein **räumlich differenziertes** Verbundsystem.
Das Material wechselt dabei mehrfach zwischen **Raumeinheiten** (Werken, Ländern). Jeder Wechsel bringt Transporte sowie Liege- und Wartezeiten.
**Folge:** eine **raumzeitliche Verzögerung** – die Fertigstellung rückt nach hinten, Bestände unterwegs und der Koordinationsaufwand steigen. Genau diese Verzögerung muss die Produktionslogistik beherrschen.`,

    "logistik/t202": R`Man unterscheidet sechs Typen von Produktionsstandorten:
1. **Weltmarktfabrik:** Ein Standort produziert für die ganze Welt – z. B. BMW Spartanburg, Porsche Leipzig, TSMC, Novo Nordisk Kalundborg.
2. **Standortteilung:** Mehrere Standorte erfüllen ähnliche Aufgaben (Parallelproduktion) – z. B. Tesla-Gigafactories, Coca-Cola, Airbus-A320-Endmontage.
3. **Standortspaltung:** Die Wertschöpfung ist auf mehrere Standorte aufgeteilt, mit Materialflüssen dazwischen – z. B. H&M, Airbus-Komponenten, Apple iPhone.
4. **Fokusfabrik:** spezialisiert auf ein Produkt oder eine Technologie, oft ein Leitwerk, das andere Werke beliefert – z. B. Rittal Haiger, HP Herrenberg, Mercedes Gaggenau.
5. **Lokale Fabrik:** Produktion nah am Absatzmarkt – z. B. Welde, Heidelberg Materials, Harry-Brot.
6. **Verlängerte Werkbank:** übernimmt ausführende Fertigung oder Montage im Auftrag anderer – z. B. Foxconn, Magna Steyr, TSMC.`,

    "logistik/t203": R`Die Produktion ist von mehreren Zielkonflikten geprägt:
1. **Große Losgrößen:** Sie bringen geringe Rüstkosten, eine hohe Auslastung und hohe Effizienz – führen aber zu hohen Beständen, langen Durchlaufzeiten und geringer Flexibilität.
2. **Hohe Auslastung ↔ kurze Durchlaufzeit:** Volle Maschinen erzeugen Warteschlangen – die Aufträge warten länger.
3. **Hohe Lieferbereitschaft ↔ geringe Bestände:** Wer immer sofort liefern will, braucht Bestand.
4. **Hohe Effizienz ↔ hohe Flexibilität:** Hoch effiziente, spezialisierte Anlagen lassen sich schlecht umstellen.`,

    "logistik/t204": R`Oberziel der Produktionslogistik ist ein **effizienter Materialfluss** bei ergonomischer Umsetzung. Daraus folgen die Teilziele:
- hohe **Flächen- und Raumnutzung**
- kurze **Durchlaufzeiten** und hohe **Termintreue**
- hohe **Kapazitätsauslastung**
- niedrige **Bestände**
- minimale **Gesamttransportentfernungen**
- hohe **Flexibilität** von Bauten, Anlagen und Organisation
Am Ende sollen alle Ziele zu **niedrigen Kosten** führen.`,

    "logistik/t205": R`Die Maßnahmen folgen der **Chronologie der Planung** – vom Produkt bis zur Make-or-Buy-Entscheidung:
1. **Logistikorientierte Produktgeometrien** – Teile stapelbar und gut handhabbar gestalten.
2. Berücksichtigung von **Demontage und Recycling** schon bei der Konstruktion.
3. **Layout- und Ablaufoptimierung** sowie **Total Quality Management**.
4. **Rüstarme Prozesse** und die Optimierung von **Zwischenbeständen**.
5. **Modularisieren** von (Halb-)Erzeugnissen.
6. **Make-or-Buy**-Rechnungen: selbst fertigen oder zukaufen?`,

    "logistik/t206": R`Die Planung innerbetrieblicher Materialflüsse verbindet drei Inputs:
1. **Produktkonstruktion:** Volumen, Tonnage und Konturen der Teile.
2. **Fertigungsverfahren:** Fertigungs- und Verfahrenstechnik – welche Arbeitsgänge in welcher Reihenfolge.
3. **Produktionsprogramm:** alle Produkte nach Art und Menge, Ort und Zeitpunkt/Zeitraum.
Daraus ergeben sich **Struktur und Stärke der Materialflüsse** in [ME je ZE] (Mengeneinheiten je Zeiteinheit).
Zusammen mit der **Layoutplanung** (Entfernungen zwischen den Bereichen) folgt die **erforderliche Transportleistung** in [(ME × EE) je ZE] – also Menge × Entfernung je Zeiteinheit.`,

    "logistik/t207": R`1. **Transportaufkommen (Total Load):** die transportierte **Menge** – „wie viel?“. Beispiel: 1 t.
2. **Transportleistung (Total Load-Distance):** Menge × Entfernung – „wie viel wie weit?“. Beispiel: 1 t × 200 m = **200 tm** (bzw. tkm).
3. **Fahrleistung (Mileage):** der zurückgelegte **Weg der Fahrzeuge** – unabhängig von der Ladung und inklusive **Leerfahrten**. Beispiel: 200 m beladen hin und leer zurück = 400 m.
**Merke:** Leerfahrten zählen nur bei der Fahrleistung – sie erhöhen weder Aufkommen noch Transportleistung.`,

    "logistik/t208": R`1. **Materialflussmatrix (Von-nach-Matrix):** Die Zeilen zeigen, von wo das Material kommt, die Spalten, wohin es geht. Die Zellen enthalten die Mengen je Zeiteinheit zwischen den Bereichen, dazu Zeilen- und Spaltensummen.
**Aussage:** Sie zeigt die **Intensität der Beziehungen** zwischen den Bereichen – die Grundlage für das Layout (z. B. Dreiecksverfahren).
2. **Sankey-Diagramm:** Pfeile, deren **Breite proportional zur Menge** ist.
**Aussage:** Es zeigt **Flussrichtung, Hauptströme und Verluste** (Ausschuss, Schrott) auf einen Blick.`,

    "logistik/t209": R`Die U-Form wird oft bevorzugt, weil sie mehrere Vorteile vereint:
1. **Übersichtlichkeit und Kompaktheit** – die Linie braucht wenig Fläche.
2. Einfachere **Handhabung** von Material und Werkzeugen und **kürzere Transportwege**.
3. **Flexibler Personaleinsatz** (Mehrfachmaschinenbedienung): Ein- und Ausgang liegen nebeneinander, deshalb kann ein Mitarbeiter die erste und die letzte Station bedienen.
4. **Räumliche Nähe** der Mitarbeiter → bessere Kommunikation und Teamwork.
5. **Sofortige Korrektur** von Fehlern durch unmittelbare Nacharbeit.`,

    "logistik/t301": R`Fertigungstypen lassen sich auf zwei Arten systematisieren:
**1. Nach der Auftragsgröße:** **Einzel-, Serien-/Sorten- und Massenfertigung**.
**2. Nach der Organisation (Anordnung der Maschinen):**
- **Funktionsprinzip** → **Werkstattfertigung**: gleichartige Maschinen stehen zusammen (z. B. alle Fräsen in einer Halle).
- **Objektprinzip** mit einheitlichem Materialfluss: Die Maschinen stehen in der Reihenfolge der Bearbeitung. Ohne zeitliche Bindung → **Reihenfertigung**; mit zeitlicher Bindung → **Fließfertigung** (nicht gekoppelt) bzw. **Transferstraße** (automatisch verkettete Maschinen).
- **Zentrenfertigung:** automatisiert → **flexibles Fertigungssystem**; nicht automatisiert → **Fertigungsinsel**.`,

    "logistik/t302": R`Die Produkt-Prozess-Matrix hat zwei Achsen:
- **Waagerecht:** die **Auftragsgröße** (Einzel- → Serien-/Sorten- → Massenfertigung) bzw. die Beziehung zum Absatzmarkt (**Make-to-Order → Make-to-Stock**).
- **Senkrecht:** der **Materialfluss** (unregelmäßig → kontinuierlich) und die **Produktvielfalt** (hoch → niedrig).
Wirtschaftlich sinnvoll ist die **Diagonale**: Werkstattfertigung (Einzelfertigung, hohe Vielfalt) → Fertigungsinsel → Reihenfertigung → Fließfertigung → Transferstraße (Massenfertigung, kontinuierlicher Fluss).
Abseits der Diagonale wird es entweder zu starr (viele Varianten am Fließband) oder zu teuer (Massenware in der Werkstatt).`,

    "logistik/t303": R`1. **Werkstattfertigung:** zweckmäßig bei Einzel- und Kleinserien, hoher Teilevielfalt, vielen Arbeitsgängen, häufigem Umrüsten und ohne Lagerfertigung. Sie ist flexibel, hat aber lange Durchlaufzeiten, Zwischenbestände und einen hohen Steuerungsaufwand.
2. **Reihenfertigung:** Die Maschinen stehen in der Reihenfolge des Ablaufs, die Reihenfolge ist zwingend und der Fluss möglichst unterbrechungsfrei – aber **ohne festen Takt**.
3. **Fließfertigung:** abhängige Prozesszeiten mit **festem Takt**, oft mit Förderband. Zweckmäßig für **Sorten- und Serienproduktion** mit stabilem Absatz – sie braucht eine belastbare Marktanalyse.
4. **Transferstraße:** automatisch verkettete Maschinen – zweckmäßig für **Massenfertigung** mit wenigen Varianten.
**Reihen- und Fließfertigung im Vergleich:** + gute Flächennutzung, kurze Wege, niedrige Stückkosten · − unflexibel, störanfällig, hoher Kapitalbedarf, Monotonie für die Mitarbeiter.`,

    "logistik/t304": R`Das **Dreiecksverfahren von Schmigalla** ist eine Heuristik für die **Layoutplanung bei Werkstattfertigung**. Idee: Stationen mit starken Materialflüssen sollen **benachbart** liegen.
**Vorgehen:**
1. **Materialflussmatrix** aufstellen und die Flüsse in beide Richtungen addieren.
2. Das Paar mit der **größten Intensität** auf zwei benachbarte Punkte eines **Dreiecksrasters** setzen (Beispiel: Stationen 4 und 5 mit 210).
3. Die Station mit der **größten Summe** der Flüsse zu allen bereits platzierten Stationen wählen (Beispiel Station 3: 180 + 100 = 280) und angrenzend setzen – möglichst neben alle Partner.
4. Wiederholen (z. B. Station 1: 140 + 0 + 170 = 310 …), bis alle Stationen platziert sind.
**Ergebnis:** ein Layout, in dem die stärksten Flüsse kurze Wege haben – nicht garantiert optimal (Heuristik), aber schnell und gut.`,

    "logistik/t305": R`Ein **NP-schweres Problem** ist ein Optimierungsproblem, dessen **Rechenaufwand mit der Problemgröße explodiert** (z. B. faktoriell).
Beispiel Tourenplanung: Bei k Kunden gibt es **k!** mögliche Reihenfolgen (symmetrisch k!/2). 10 Kunden ergeben schon ≈ 3,6 Mio. Möglichkeiten, 20 Kunden ≈ 2,4 Trillionen.
Für große Fälle ist die **exakte** Lösung deshalb praktisch unmöglich – selbst schnelle Computer bräuchten zu lange.
**Folge:** Man nutzt **Heuristiken**. Sie liefern schnell gute, aber nicht garantiert optimale Lösungen.
Auch die **Linienbalancierung** und die Layoutplanung sind NP-schwer – deshalb gibt es dort Heuristiken wie die Largest Candidate Rule oder das Dreiecksverfahren.`,

    "logistik/t306": R`Die **Largest Candidate Rule** ist eine Heuristik zur Linienbalancierung in der Fließfertigung:
1. **Taktzeit** berechnen: T = verfügbare Zeit / Produktionsmenge (z. B. 27.000 s / 450 = 60 s).
2. **Mindestzahl** der Stationen: $N_{min} = \frac{\sum t}{T}$, aufrunden (335 / 60 = 5,58 → 6).
3. Alle Aufgaben nach Bearbeitungszeit **absteigend** sortieren.
4. Stationen nacheinander füllen: immer die **größte zulässige** Aufgabe nehmen, die noch in die **Restzeit** der Station passt. Zulässig ist eine Aufgabe, wenn ihre Vorgänger erledigt sind – in der Vorlesung: wenn die Vorgänger in einer **früheren Station** liegen. Passt nichts mehr → neue Station.
5. **Linieneffizienz** berechnen: $E = \frac{\sum t}{N \cdot T}$. In der Vorlesung ergeben sich 9 Stationen → 335 / 540 ≈ **0,62**, also 205 s (38 %) Leerzeit.`,

    "logistik/t307": R`Es gibt vier Ansätze, um Leerzeiten in einer Linie zu verringern:
1. **Neuverteilung der Arbeitsinhalte:** Teilaufgaben von überlasteten Stationen auf Stationen mit Leerzeit verschieben, Arbeitsplätze zusammenlegen, U-Form nutzen, **Nachfrageglättung** (Taktzeit = verfügbare Zeit / Output).
2. **Flexibilisierung des Personals:** Springer an der Engpass-Station, Training für den Wechsel zwischen Stationen, Ablaufoptimierung mit 5S.
3. **Optimierung technischer Verfügbarkeiten:** TPM (Total Productive Maintenance) und Rüstzeitminimierung mit SMED – internes Rüsten in externes Rüsten umwandeln.
4. **Neugestaltung des Materialflusses:** Kanban (Pull-Prinzip) gegen Stau und Leerlauf sowie **Pufferzonen** vor Stationen mit hoher Varianz.`
  });
})();

// =====================================================================
// 📦 Logistik – Prof. Schröder, Teil 2 Produktionslogistik (Kap. 3–5)
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "logistik/t308": R`Die „Fabrik in der Fabrik“ beruht auf dem Bild der **Fraktale**: selbstähnliche Einheiten – wie ein Farnblatt, das aus vielen kleinen, gleich aufgebauten Blättchen besteht.
Übertragen auf die Produktion heißt das: Das große Werk wird in **kleine, weitgehend selbstständige Einheiten** zerlegt.
Jede Einheit arbeitet wie eine **eigene Fabrik** – mit eigenem Materialfluss, eigener Verantwortung und eigener Steuerung.
Das ist die Grundidee der **Fertigungssegmentierung**. Umgesetzt wird sie z. B. als **Zentrenfertigung**.`,

    "logistik/t309": R`**Fertigungssegmentierung** heißt: Die Produktion wird in Segmente gegliedert – nach **Produkt, Kunde, Region oder Technik** –, statt gleichartige Maschinen zusammenzufassen wie in der Werkstatt.
Jedes Segment hat alle nötigen Maschinen in **Flussrichtung** → kurze Wege.
Die **Zentrenfertigung** ist die konkrete Umsetzung. Sie kombiniert die Vorteile von Werkstatt- und Reihen-/Fließfertigung:
- Zusammengehörige Arbeitsschritte liegen in einem Zentrum → **Komplettbearbeitung**.
- Innen läuft das Material nach dem **Fließprinzip**.
- Das Zentrum trägt eine hohe **Kostenverantwortung**.
- Geeignet ist sie v. a. für **Variantenfertigung** und mittlere Stückzahlen.
**Motive:**
- **Durchlaufzeiten** verkürzen.
- Das **Taylor-Prinzip** überwinden: keine starre Arbeitsteilung, sondern Selbststeuerung und Eigenverantwortung → mehr Motivation, optional mit teilautonomen Gruppen.`,

    "logistik/t310": R`Ausgangslage ist das **Werkstattlayout**: Gleichartige Maschinen sind gebündelt, gefertigt wird in großen Losen, die Wege sind lang und verschlungen.
Stellt man auf ein flussorientiertes Layout um (**Fertigungssegmentierung**), entsteht eine Wirkungskette:
1. Jedes Segment bekommt nur die Maschinen, die es braucht → **Kapazitätsquerschnitt ↓** (weniger gleichartige Maschinen je Segment).
2. Im Segment werden **kleinere Lose** gefertigt → **Losgröße ↓**.
3. Kurze Wege, weniger Warten und kleinere Lose → **Durchlaufzeit ↓**.
**Merke:** Das passt zu Little’s Law – weniger Bestand bedeutet kürzere Durchlaufzeit.`,

    "logistik/t311": R`**Planung** – als **Planungskaskade**: **Transportgut → Transportaufkommen → Transportentfernung → Transportfrequenz → Transportzeiten**. Daraus folgt die Wahl des Fördermittels.
**Klassifikation:**
1. **Stetigförderer:** stetiger Fördergutstrom auf fester Strecke – Rollen-, Band- und Kettenförderer, Kreis- und Power-and-Free-Förderer, Paternoster, Schwerkraftförderer (Rutschen), Strömungsförderer (Rohrpost, Pipeline).
2. **Unstetigförderer:** einzelne Fahrten –
- flurgebunden, gleislos: Hubwagen, Stapler, FTS
- gleisgebunden: Regalbediengerät, Schienenkran
- flurfrei: Brücken-/Portalkran, Elektrohängebahn
- stationär: Aufzug
**Merkmale der Klassifikation:** Art des Fördergutstroms (stetig/unstetig), **Förderebene** (flurgebunden, flurfrei, stationär), **Beweglichkeit** (gleislos, gleisgebunden) und **Antrieb** (manuell, mechanisiert, automatisiert).`,

    "logistik/t401": R`**Gesetz von Little:**
$$\text{Bestand (WIP)} = \text{Durchsatz} \times \text{Durchlaufzeit}$$
Beispiel: 90 Stück/h × 2,5 h = 225 Stück im System. Umgestellt gilt $\text{DLZ} = \frac{\text{WIP}}{\text{Durchsatz}}$.
Die Durchlaufzeit sinkt also nur, wenn man (a) den **WIP reduziert** oder (b) den **Durchsatz steigert**.
**Konsequenzen:**
1. **Bestände aktiv begrenzen:** WIP-Limits setzen, nicht beliebig viele Aufträge freigeben, Engpässe nicht überfluten, Kanban nutzen.
2. **Auftragsfreigabe steuern:** erst freigeben, wenn Kapazität frei ist, nach Belastung planen, Warteschlangen überwachen – „den Fertigungsbereich nicht zumüllen“.
3. **Engpässe aktiv managen:** Engpass identifizieren, Störungen dort zuerst beheben, Rüstzeiten senken, Qualität **vor** dem Engpass sichern – denn der Engpass bestimmt den Durchsatz des ganzen Systems.`,

    "logistik/t402": R`**Steuerung:** Die obere Planungsebene gibt **Top-down-Vorgaben** an die untere Ebene – **ohne Rückmeldung**. Störgrößen wirken unten, werden aber nicht automatisch erkannt und ausgeglichen (offener Ablauf).
**Regelung:** Zusätzlich gibt es eine **Bottom-up-Rückkopplung (Feedback)** von unten nach oben. Soll und Ist werden verglichen, Abweichungen durch Störgrößen werden **korrigiert** (geschlossener Regelkreis). Die Vorgaben von oben heißen hier Feedforward.
**Merke:** Steuerung = offene Kette ohne Feedback · Regelung = geschlossener Kreis mit Feedback.`,

    "logistik/t403": R`Systeme der Produktionsplanung und -steuerung lassen sich nach vier Gegensatzpaaren einordnen:
1. **Steuerung ↔ Regelung:** Vorgaben ohne bzw. mit Rückkopplung.
2. **Bring-Prinzip (Push) ↔ Hol-Prinzip (Pull):** Das Material wird nach Plan weitergeschoben bzw. vom Verbraucher abgerufen.
3. **Programmorientiert ↔ verbrauchsorientiert:** geplant nach Plan/Prognose bzw. nach dem tatsächlichen Verbrauch.
4. **Zentrale Planung ↔ dezentrale Umsetzung:** Beispiel für zentral ist **MRP II**, für dezentral **Kanban**.`,

    "logistik/t404": R`**MRP II = Manufacturing Resources Planning** – eine zentrale, hierarchische PPS nach dem **Push-Prinzip**. Sie erweitert MRP (Material Requirements Planning) um Kapazitäten und Ressourcen.
**Planungslogik in Stufen:**
1. **Geschäftsplanung**
2. **Aggregierte Planung**
3. **Produktionsprogrammplanung (MPS)** → liefert den **Primärbedarf**
4. **Materialbedarfsplanung (MRP)** → liefert den **Sekundärbedarf**
5. **Ablaufplanung** → **Feinterminierung**
Von Stufe zu Stufe nimmt die **Aggregation ab**: zeitlich von Jahren bis zu Stunden, räumlich vom Unternehmen bis zur Maschine, sachlich von monetären Größen bis zum einzelnen Arbeitsgang.
Zwischen den Stufen gibt es **Rückkopplungen**.`,

    "logistik/t405": R`**Kanban** ist die **dezentrale Umsetzung des Pull-Prinzips**: selbststeuernde Regelkreise zwischen den Stationen, mit einem **Pufferlager (Supermarkt)** und einem **Kanban-Board**. Der Transport läuft z. B. per Routenzug.
**Ablauf:** Entnimmt die verbrauchende Stelle Material, geht die **Kanban-Karte** zurück. Die vorgelagerte Stelle produziert genau diese Menge nach.
**Regeln:**
- Trigger (Auslöser) ist der **aktuelle Bedarf** an der Verbrauchsstelle.
- Weder vorzeitig noch mehr bestellen.
- Nicht mehr erzeugen als benötigt.
- Keine fehlerhaften Erzeugnisse liefern.
**Voraussetzungen:**
- harmonisiertes Produktionsprogramm
- materialflussorientierte Organisation
- **geringe Umrüstzeiten**
- hohe **Disziplin** der Mitarbeiter`,

    "logistik/t406": R`**Formel:**
$$\text{Anzahl Kanbans} = \frac{B \cdot (Z_W + Z_P + Z_A) + \sigma \cdot z}{KLT}$$
- B = Bedarf je Zeiteinheit
- $Z_W$ = Wartezeit (von der Abgabe des Kanbans bis zum Produktionsstart), $Z_P$ = Produktionszeit, $Z_A$ = Anlieferzeit
- σ = Standardabweichung des Bedarfs, z = z-Wert der Standardnormalverteilung (99 % → 2,33)
- KLT = Kapazität des Ladungsträgers
Rechenbeispiel: B = 5 St./h; $Z_W + Z_P + Z_A$ = 0,5 + 1 + 1,5 = 3 h; σ = 1; z = 2,33; KLT = 3 → $\frac{5 \cdot 3 + 1 \cdot 2{,}33}{3} = \frac{17{,}33}{3} = 5{,}78$ → **6 Kanbans**.
**Merke:** **Zeiteinheiten angleichen** (Minuten → Stunden) und immer **aufrunden**.`,

    "logistik/t407": R`**Ziel:** die Losgröße q, bei der die Gesamtkosten minimal sind.
**1. Gesamtkosten aufstellen:**
$$K = B \cdot k + K_f \cdot \frac{B}{q} + \frac{q}{2} \cdot k \cdot i$$
- **B · k** = unmittelbare Kosten (Jahresmenge × variable Stückkosten)
- **Kf · B/q** = mittelbare Kosten (Rüstkosten je Rüstvorgang × Anzahl der Rüstvorgänge)
- **(q/2) · k · i** = Lagerhaltungskosten (Ø-Bestandswert × Lagerhaltungskostensatz)
Nur die Rüst- und die Lagerhaltungskosten hängen von q ab – und sie laufen **gegenläufig**: Große Lose senken die Rüstkosten, erhöhen aber die Lagerkosten.
**2. Nach q ableiten und null setzen:**
$$\frac{\partial K}{\partial q} = -\frac{K_f \cdot B}{q^2} + \frac{k \cdot i}{2} = 0$$
**3. Umstellen:**
$$q^2 = \frac{2 \cdot B \cdot K_f}{k \cdot i} \quad \Rightarrow \quad q^* = \sqrt{\frac{2 \cdot B \cdot K_f}{k \cdot i}}$$
**Merke:** Im Optimum sind **Rüstkosten = Lagerhaltungskosten** (Schnittpunkt im EOQ-Diagramm). Die Losgröße ist zugleich ein Kompromiss zwischen Rüstkosten und **Variabilität** im Fluss.`,

    "logistik/t408": R`Der **Variantenbestimmungspunkt** (Order Penetration Point, **OPP**) teilt die Kette in zwei Bereiche:
- **Vor** dem OPP wird nach **Prognose** gearbeitet (antizipativ).
- **Ab** dem OPP wird **kundenauftragsbezogen** gearbeitet (reaktiv).
Die Kette: Beschaffung → Fertigung → Vormontage → Endmontage → Distribution (Zentral-, Regional-, Auslieferungslager) → Kunde.
**Optionen:**
1. **Make-to-Order:** OPP nach der Beschaffung – gefertigt wird erst mit dem Auftrag.
2. **Assemble-to-Order:** OPP vor der Montage – die Teile liegen auf Lager, montiert wird nach Auftrag.
3. **Make-to-Stock:** OPP nach der Endmontage, vor der Distribution – die fertige Ware liegt auf Lager.
**Platzierung:** so, dass die **reaktiven Prozesse in die vom Markt geforderte Lieferzeit** passen. Je weiter vorne der OPP liegt, desto weniger Prognosefehler und Bestand – aber desto länger die Lieferzeit.`,

    "logistik/t409": R`**Postponement** = die gezielte **Verzögerung der Variantenbildung**, bis der Kundenauftrag vorliegt. So gibt es mehr reaktive und weniger antizipative Prozesse.
Möglich wird das durch **Zeitgewinn durch Prozessbeschleunigung**: Mehr Schritte passen in die Lieferzeit. Zusätzlich lassen sich Lagerstufen einsparen (z. B. ZL → AL statt ZL → RL → AL).
**Matrix** (nach Pagh/Cooper und Zinn/Bowersox) mit zwei Achsen:
- **Form:** Speculation = Build-to-stock · Postponement = Build-to-order
- **Geographic:** Speculation = dezentrale Lagerhaltung · Postponement = zentrale Lagerhaltung
Daraus ergeben sich vier Felder:
1. **Full Speculation:** auf Lager produzieren und dezentral lagern.
2. **Form Postponement:** die Variantenbildung (Manufacturing, Assembly, Packaging, Labelling) erst nach dem Auftrag, gelagert wird dezentral.
3. **Geographic Postponement:** auf Lager produzieren, aber zentral lagern und erst nach dem Auftrag verteilen.
4. **Full Postponement:** nach dem Auftrag fertigen und zentral ausliefern.`,

    "logistik/t410": R`Prioritätsregeln legen fest, in welcher **Reihenfolge** wartende Aufträge an einer Maschine bearbeitet werden:
1. **FCFS** (First come, first served): Reihenfolge nach Ankunft – keine Optimierung, aber einfach und fair.
2. **SPT** (Shortest Processing Time): kurze vor langen Aufträgen → minimiert die **durchschnittliche Fertigstellungs-/Durchlaufzeit** (im Beispiel 9,6 h statt 13,2 h).
3. **EDD** (Earliest Due Date): frühe vor späten Fälligkeiten → minimiert die **maximale Verspätung** (im Beispiel Vmax = 7 h).
4. **Moore’s Algorithmus** (Start mit EDD): Beim ersten verspäteten Auftrag wird der **längste** bisher eingeplante Auftrag ans Ende geschoben, dann wiederholen → minimiert die **Anzahl verspäteter Aufträge** (= verärgerte Kunden; im Beispiel nur noch v = 1).
**So rechnest du:** Für jede Reihenfolge eine Tabelle mit der Fertigstellungszeit Ci (Summe der Bearbeitungszeiten bis dahin) und der Verspätung Vi (Fertigstellung minus Fälligkeit, mindestens 0).
**Fazit:** Keine Regel ist in allen Zielen die beste – man wählt die Regel nach dem **Optimierungsziel**.`,

    "logistik/t411": R`Die **Gesamtanlageneffektivität (OEE)** zeigt, wie viel der geplanten Zeit wirklich gute Teile im Soll-Tempo entstehen:
$$\text{OEE} = \text{Verfügbarkeit} \times \text{Leistung} \times \text{Qualität}$$
1. **Verfügbarkeit (Nutzungsgrad)** = tatsächliche Betriebszeit / geplante Produktionszeit. Verluste: Pannen, Werkzeugwechsel, Rüsten, Materialmangel.
2. **Leistung (Geschwindigkeitsgrad)** = produzierte Menge × Soll-Taktzeit / Betriebszeit. Verluste: kleine Stopps, gedrosselte Geschwindigkeit, Engpässe im Materialfluss.
3. **Qualität** = fehlerfreie Teile / alle Teile. Verluste: Verschleiß, Bedienfehler, Materialqualität, Anfahrverluste.
Rechenbeispiel: Verfügbarkeit 336/480 = 70 % · Leistung 268,8/336 = 80 % · Qualität 1.512/1.680 = 90 % → OEE = 0,7 × 0,8 × 0,9 = **50,4 %**.
**Bewertung:** über 80 % = Top · um 60 % = typisch · unter 40 % = starker Handlungsbedarf.`,

    "logistik/t501": R`Die vier Leistungsarten unterscheiden sich danach, ob mit den Kosten auch ein Wert entsteht:
1. **Nutzleistung:** Der Wert steigt mit den Kosten – wertschöpfend. Beispiele: Konstruktion, PPS, Fertigung/Montage.
2. **Scheinleistung:** verursacht Kosten ohne Wertzuwachs, ist aber (derzeit) nötig. Beispiele: Transport, Wareneingang, Rüsten, Maschinen bestücken.
3. **Blindleistung:** Kosten ohne Wert, **vermeidbar**. Beispiele: Sicherheitsbestände, Zwischenläger, Konstruktionsänderungen.
4. **Fehlleistung:** Kosten und sogar **Wertvernichtung**. Beispiele: Ausschuss, Nacharbeit, Fehlerfolgen, Garantien.
**Fazit:** Nutzleistung ausbauen, Schein- und Blindleistung minimieren, Fehlleistung vermeiden.`,

    "logistik/t502": R`1. **Effektivität** = „die richtigen Dinge tun“ – Wirksamkeit, also die Zielerreichung.
2. **Effizienz** = „die Dinge richtig tun“ = Output / Input. Zwei Formen: **Maximalprinzip** (mit festem Input möglichst viel Output) oder **Minimalprinzip** (geplanter Output mit möglichst wenig Input).
3. **Lean** = mit **weniger Ressourcen** auskommen – Personal, Material, Maschinenstunden, Fläche/Raum, Zeit → am Ende weniger Kosten.
**Unterschied:** Traditionelle Effizienz optimiert oft **lokal** (eine Maschine, eine Abteilung). **Lean** optimiert das **Gesamtsystem**.`,

    "logistik/t503": R`**Muda** (japanisch: Verschwendung) sind alle Aktivitäten, die Ressourcen verbrauchen (Zeit, Fläche, Material → Kosten), **ohne Mehrwert** für den Kunden oder das Endprodukt.
Systematisiert wird sie in **sieben Arten – TIMWOOD:**
1. **T**ransport – unnötige Wege
2. **I**nventory – übermäßige Bestände
3. **M**otion – unnötige Bewegungen
4. **W**aiting – Warten
5. **O**verproduction – Produktion über den Bedarf hinaus
6. **O**verprocessing – Überdimensionierung (mehr Bearbeitung als nötig)
7. **D**efects – Fehler und Nacharbeit
Für jede Art sucht man die Ursachen und vermeidet sie – z. B. Überproduktion → Produktion an der Nachfrage ausrichten (Pull, Kanban).`,

    "logistik/t504": R`**Six Sigma** ist ein **Baukasten zur Prozessverbesserung**: Fehler, Verschwendung und **Schwankungen** werden systematisch reduziert.
- Alle Analysen und Entscheidungen beruhen auf **statistischen Methoden** (Normalverteilung).
- **Ziel:** höchstens **3,4 Fehler pro 1 Million Möglichkeiten (DPMO)** – also liegen 99,99966 % aller Werte innerhalb der Toleranzgrenzen.
- Umgesetzt wird es in **Six-Sigma-Projekten** mit speziell geschulten Personen, den „**Belts**“ (White, Yellow, Green, Black).`,

    "logistik/t505": R`Lean Production folgt fünf Prinzipien:
1. **Kundenorientierung:** den Kundenwert maximieren – nur Aktivitäten, für die der Kunde zahlt (Frage z. B.: Ist das Füllmaterial wirklich nötig?).
2. **Prozessorientierung:** alle Prozesse der Lieferkette analysieren und sichtbar machen (**Wertstromanalyse**) – nahtlos und ohne Engpässe.
3. **Flussorientierung:** fließende Prozesse ohne Warteschlangen, Ausfälle und Rückflüsse – **Pull-System**.
4. **Kontinuierliche Verbesserung (Kaizen/KVP):** in kleinen Schritten, mit Beteiligung der Mitarbeiter (Vorschlagswesen, Qualitätszirkel).
5. **Kennzahlenorientierung:** „Was man nicht messen kann, kann man nicht steuern“ – Benchmarking, Dashboards.`,

    "logistik/t506": R`Das **Ishikawa-Diagramm** (Ursache-Wirkungs- oder Fischgräten-Diagramm) dient der **Visualisierung von Ursache und Wirkung** eines Problems.
**Aufbau:** Am Kopf des Fisches steht das **Problem bzw. die Wirkung**. Die Gräten sind **Ursachenkategorien** – die **6 M**: Mensch/Mitarbeiter, Material, Maschine, Methode, Milieu (Umwelt), Messung (im Beispiel auch Money).
**Vorgehen:**
1. Das Problem klar formulieren und an den Kopf schreiben.
2. Im **Team** mögliche Ursachen je Kategorie sammeln.
3. Die Ursachen ordnen und die wichtigsten prüfen.
**Nutzen:** Man findet die **echten Ursachen** statt nur Symptome – das ist die Grundlage für Verbesserungsmaßnahmen.`,

    "logistik/t507": R`**Total Productive Maintenance (TPM)** stammt vom Japan Institute of Plant Maintenance. Ziel: Verluste an Anlagen erkennen und beseitigen – Stillstände, Störungen, Geschwindigkeitsrückgang, Ressourcenengpässe – und so die **Maschinen- und Anlageneffektivität (OEE) steigern**.
**Die acht Prinzipien:**
1. **Continuous Improvement:** Verbesserung in kleinen Schritten.
2. **Autonomous Maintenance:** Die Bediener reinigen, inspizieren und warten ihre Anlage selbst.
3. **Planned Maintenance:** Geplante Wartung senkt die Stillstände.
4. **Training** und Schulung der Mitarbeiter.
5. **Überwachung der Hochlaufphase:** steiler Anlauf neuer Anlagen, z. B. mit digitalem Zwilling.
6. **Quality Management:** Null-Fehler-Ziel.
7. **TPM in der Administration** – auch in den Büros.
8. **Null-Unfälle-Anforderung:** Arbeits-, Gesundheits- und Umweltschutz.`,

    "logistik/t508": R`Die **5S-Methodik** schafft einen geordneten, sauberen und standardisierten Arbeitsplatz:
1. **Seiri – Sortieren:** Überflüssiges vom Arbeitsplatz entfernen → keine Suchzeiten, immer das richtige Werkzeug.
2. **Seiton – Aufräumen:** sichtbare Ordnung, Arbeitsmittel an festen, standardisierten Orten → Fehlendes fällt sofort auf.
3. **Seiso – Sauber halten:** Fehler und Verschleiß schneller erkennen → weniger ungeplante Stillstände, zufriedenere Mitarbeiter.
4. **Seiketsu – Standardisieren:** einheitliche Abläufe, **visuelles Management** (Farbcodes, Bodenmarkierungen) → Ordnung wird zur Gewohnheit.
5. **Shitsuke – Disziplin/stetige Verbesserung:** Standards einhalten, KVP → die ersten 4S dauerhaft verankern.
**Ziel:** Verschwendung (**Muda**) beseitigen – weniger Suchzeiten, weniger Stillstände, weniger Fehler.`
  });
})();

// =====================================================================
// 🚚 VBL 1 – Prof. Nehm (Spedition)
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "vbl1/n01": R`1. **Versender (Verlader):** ein Industrie- oder Handelsunternehmen – der **Auftraggeber**. Er übergibt das Gut. Fährt er selbst, heißt das Werkverkehr.
2. **Spediteur:** **besorgt bzw. organisiert** die Versendung und beauftragt Frachtführer – der Mittler und „Architekt“ der Transportkette.
3. **Frachtführer:** **führt die Beförderung durch** – mit eigenen Fahrzeugen (Lkw, Bahn, Reederei, Airline).
4. **Empfänger:** der Käufer, an den das Gut abgeliefert wird.
**Verhältnisse (Vertragsdreieck):**
- Versender ↔ Empfänger: **Kaufvertrag**
- Versender ↔ Spediteur: **Speditionsvertrag (§ 453 HGB)**
- Spediteur ↔ Frachtführer: **Frachtvertrag (§ 407 HGB)**
Der Warenfluss läuft physisch vom Versender über den Frachtführer zum Empfänger.`,

    "vbl1/n02": R`Der Kern: **Spediteur = organisieren**, **Frachtführer = durchführen**.
**Spediteur:**
- plant die Transportkette, wählt Beförderungsmittel und Weg, wählt die ausführenden Unternehmen aus und beauftragt sie
- **schließt die Verträge**, gibt Informationen und Weisungen weiter, sichert Ansprüche
- **bündelt** Sendungen → Verhandlungsmacht gegenüber den Frachtführern
- klassisch: **TUL** (Transport, Umschlag, Lagerung) plus Zusatzleistungen (Value Added Services, Zoll …)
**Frachtführer:**
- befördert das Gut mit eigenen Fahrzeugen und **liefert es beim Empfänger ab** (§ 407 HGB)
**Merke:** Fährt der Spediteur selbst, ist er zugleich Frachtführer (**Selbsteintritt**).`,

    "vbl1/n03": R`**Warenfluss** und **Vertragsbeziehungen** sind zwei verschiedene Wege:
1. Der **Warenfluss** läuft physisch: Verkäufer → **Frachtführer** → Käufer.
2. Die **Verträge** laufen über den **Spediteur**: Speditionsvertrag mit dem Versender, Frachtvertrag mit dem Frachtführer.
3. Der Spediteur **organisiert nur** – die Ware kommt bei ihm gar nicht vorbei.
Beispiel: Nike beauftragt Schenker (Speditionsvertrag), Schenker beauftragt Willi Betz (Frachtvertrag). Die Schuhe fahren direkt von Nike zu Snipes – Schenker sieht sie nie.`,

    "vbl1/n04": R`**Besorgen** (§ 454 HGB) = die kaufmännisch-organisatorische **Auswahl und Kontrolle** der Verträge mit Frachtführern, Lagerhaltern und sonstigen Dienstleistern.
Es umfasst Entscheidungen in drei Bereichen:
1. **Planung:** Wahl des **Beförderungsmittels** und des **Beförderungswegs** (Kette aus Vor-, Haupt- und Nachlauf).
2. **Ausführung:** Auswahl der **ausführenden Unternehmer**, Abschluss der Fracht-, Lager- und Speditionsverträge, **Informationen und Weisungen** erteilen.
3. **Überwachung:** **Sicherung von Schadenersatzansprüchen** – Abweichungen und Schäden dokumentieren.`,

    "vbl1/n05": R`Ein Spediteur hat **hinsichtlich der Beförderung die Rechte und Pflichten eines Frachtführers** in drei Fällen:
1. **Selbsteintritt (§ 458 HGB):** Er führt die Beförderung selbst mit eigenen Fahrzeugen durch.
2. **Spedition zu festen Kosten (§ 459 HGB):** Es ist ein Festpreis vereinbart, der die Beförderungskosten einschließt.
3. **Sammelladung (§ 460 HGB):** Er bündelt Sendungen mehrerer Versender auf eigene Rechnung in einer Sammelladung.
**Folge:** In diesen Fällen haftet er wie ein Frachtführer (Frachtführerhaftung).`,

    "vbl1/n06": R`Die **ADSp = Allgemeine Deutsche Spediteurbedingungen** sind die **AGB**, auf deren Grundlage fast alle Speditionen arbeiten.
- Sie regeln die Zusammenarbeit bei **speditionsüblichen Leistungen**: Speditions-, Fracht- und Lagergeschäfte.
- Sie **weichen teilweise vom HGB ab**, vor allem bei der **Haftung** – zugunsten von Spediteur, Frachtführer bzw. Lagerhalter.
- Sie gelten **nicht**, wenn **Verbraucher** beteiligt sind – dann gelten andere AGB, z. B. bei Umzügen oder Paketdiensten.`,

    "vbl1/n07": R`Ob ein Verlader seine Logistik selbst macht (insourced) oder vergibt (outsourced), hängt von fünf Kriterien ab:
1. **Mengen & Netz:** Outsourcing bei **schwankenden Mengen und vielen Zielorten** – der Dienstleister bündelt. Insourcing bei **stabilen Mengen auf starken eigenen Relationen**.
2. **Kompetenz:** Insourcing, wenn die Logistik **strategisch zentral** ist. Outsourcing, wenn **Spezialwissen extern** verfügbar ist.
3. **Investitionen:** Outsourcing vermeidet **Kapitalbindung** in Fahrzeuge, Lager und IT.
4. **Steuerung:** Outsourcing, wenn die **Leistung messbar** und vertraglich steuerbar ist – sonst lieber die eigene Kontrolle behalten.
5. **Abhängigkeit:** gegen Outsourcing bei **hohen Wechselkosten / wenigen Anbietern**; dafür, wenn es mehrere geeignete Anbieter gibt.
**Trend:** Die Verlader konzentrieren sich auf ihr **Kerngeschäft** → es wird immer mehr outgesourct.`,

    "vbl1/n08": R`Für die Verkehrsträgerwahl braucht man fünf Gruppen von Auftragsdaten:
1. **Masse, Maße, Verpackung** – sie begrenzen die Lade- und Gewichtskapazität (leichtes, sperriges Gut braucht viel Raum).
2. **Bereitstellung und Lieferfenster** – z. B. Abholzeit, **Cut-off** im Terminal, Zustelltermin.
3. **Wert und Empfindlichkeit** – entscheidend für Versicherung, Temperaturführung und Schadensrisiko.
4. **Infrastruktur und Schnittstellen** – z. B. kein Gleisanschluss beim Empfänger, Rampe oder Ladebordwand nötig.
5. **Auftrag und Dokumentation** – z. B. Umladeverbot, Zollauftrag, Zustellnachweis.`,

    "vbl1/n09": R`Der Kunde erlebt die **gesamte Laufzeit** vom Abholen bis zur Zustellung – nicht nur die Fahrt.
Zur Tür-zu-Tür-Laufzeit gehören **Vorlauf, Umschlag, Wartezeiten** (Cut-off, Abfahrtszeiten), Hauptlauf und **Nachlauf**.
Ein schneller Hauptlauf nützt deshalb wenig, wenn die **Schnittstellen** lange dauern.
Beispiel: Luftfracht ist im Hauptlauf am schnellsten. Mit Vor- und Nachlauf und der Abfertigung am Flughafen kann aber der Lkw auf mittleren Strecken insgesamt schneller sein.`,

    "vbl1/n10": R`**Merkmale des Speditions- und Logistikmarktes:**
1. Sehr **fragmentiert**: viele kleine und mittlere Speditionen neben wenigen Großen.
2. Die **Grenzen verschwimmen**: „Spedition“ ist von anderen Logistikdienstleistern kaum noch sauber zu trennen.
3. Großer Markt (ca. 330 Mrd. € Logistikkosten in Deutschland) im **Wandel** – hin zu mehr Zusatzleistungen und Kontraktlogistik.
**Wichtige Player:** DHL, DB Schenker (heute DSV), Dachser, Kühne + Nagel, Hermes, UPS, DPD, Rhenus.`,

    "vbl1/n11": R`**Kriterien:** Zuverlässigkeit, Schnelligkeit, Massenleistungsfähigkeit/Kapazität, Netzdichte (Haus-zu-Haus möglich?), Sicherheit, Kosten (fix/variabel), Flexibilität und Umwelt (CO₂).
**Vergleich der Verkehrsträger:**
- **Straße:** Haus zu Haus, flexibel, geringe Fixkosten – aber kleine Kapazität und hoher CO₂-Ausstoß.
- **Schiene:** hohe Kapazität für Massen- und Kaufmannsgüter, niedriger CO₂-Ausstoß – aber hohe Fixkosten und nur Station zu Station.
- **Wasser:** sehr große Mengen, günstig – aber langsam und unflexibel.
- **Luft:** sehr schnell, für hochwertige und zeitkritische Güter – aber teuer und sehr CO₂-intensiv.`,

    "vbl1/n12": R`1. **Verkehrsaufkommen** = die beförderte **Menge in Tonnen (t)** – „wie viel?“
2. **Verkehrsleistung** = Menge × Entfernung in **Tonnenkilometern (tkm)** – „wie viel wie weit?“
Am **Modal Split** in Deutschland sieht man den Unterschied:
- Straße: ca. **81 %** des Aufkommens, aber nur ca. **74 %** der Leistung.
- Bahn: ca. 7 % des Aufkommens, aber ca. 16 % der Leistung – weil sie im Schnitt **längere Strecken** fährt.
**Merke:** Wer weite Strecken fährt, hat einen größeren Anteil an der Leistung als am Aufkommen.`,

    "vbl1/n13": R`1. **Vorlauf:** Abholung beim Versender und Zuführung zum Terminal. Die Spedition entscheidet über Abholtour, Zeitfenster und Fahrzeug.
2. **Hauptlauf:** die **gebündelte** Beförderung zwischen den Knoten (Terminals). Entscheidung über Relation, Kapazität und Fahrplan/Abfahrtszeit.
3. **Nachlauf:** Verteilung und Zustellung an den Empfänger. Entscheidung über Zustelltour, Entladebedingungen und Zustellnachweis.
Der Nachlauf verursacht ca. **50 % der Kosten**, weil die gebündelte Ware wieder **vereinzelt** zugestellt wird.
An den **Schnittstellen** (Übernahme, Umschlag) werden Identifikation, Zustand und Menge erfasst.`,

    "vbl1/n14": R`**Formel:**
$$\text{Kosten je Sendung} = \frac{\text{fixe Hauptlaufkosten}}{n} + \text{variable Kosten je Sendung}$$
Rechenbeispiel: 1.000 € Hauptlauf + 80 € je Sendung → bei 10 Sendungen 1.000 / 10 + 80 = **180 €** je Sendung statt 300 € im Direktverkehr.
**Bündelung spart Kosten**, je mehr Sendungen (n) sich die fixen Hauptlaufkosten teilen (**Fixkostendegression**).
**Zusatzkosten** entstehen durch zusätzlichen **Umschlag und Schnittstellen**: Zeit, Personal, Schadens- und Fehlleitungsrisiko.
**Fazit:** Bei zu wenigen Sendungen oder bei Zeitdruck/Umladeverbot ist der **Direktverkehr** günstiger bzw. nötig.`,

    "vbl1/n15": R`**Paarigkeit** = ausgeglichene Hin- und Rücktransporte · **Unpaarigkeit** = ein Ungleichgewicht zwischen beiden Richtungen.
Bei schwacher Rückrichtung fehlt die **Rückladung** → die Lkw fahren **leer oder schlecht ausgelastet** zurück.
Die Kosten der Rückfahrt fallen trotzdem an und müssen über die **Hinfahrt** mitbezahlt werden → die Preise in der starken Richtung steigen.
**Gegenmittel:** **Rundläufe**, Ringsysteme, Frachtbörsen, Kooperationen, Kabotage.`,

    "vbl1/n16": R`Die drei Arten unterscheiden sich nach Sendungsgröße, Umschlag und Netz:
1. **Stückgut/Sammelgut:** kleine Sendungen (ca. 31–3.000 kg) über ein **Netz** aus Abholung, Umschlag und Zustellung – stark gebündelt und **mehrfach umgeschlagen**. Beispiel: zwei Paletten an einen Händler.
2. **Teilladung (LTL):** belegt **einen Teil** des Lkw, wird mit anderen Ladungen kombiniert und läuft meist **direkt ohne Umschlag**. Beispiel: zehn Paletten, die mit einer anderen Ladung mitfahren.
3. **Komplettladung (FTL):** das **ganze Fahrzeug** für einen Auftrag – eine Lade- und eine Entladestelle, kein Umschlag. Es muss nicht physisch voll sein. Beispiel: ein voller Lkw vom Werk ins Zentrallager.
**Merke:** Je größer die Sendung, desto **direkter** und mit **weniger Schnittstellen** läuft sie.`,

    "vbl1/n17": R`**Value Added Services (VAS)** sind **Mehrwertdienste**, die über die Basisleistungen (TUL: Transport, Umschlag, Lagerung) hinausgehen und das Angebot entlang der Wertschöpfungskette aufwerten.
1. **Produktorientiert:** Qualitäts- und Temperaturkontrolle, Montage/Demontage, Reparaturen, Ver- und Umpacken, Prüfungen, Entsorgung/Recycling.
2. **Prozessorientiert:** Auftragsmanagement, **Kommissionierung**, Konfektionierung, Etikettierung, **Retourenmanagement**, Zollservices, Tracking & Tracing.
**Ziel:** stärkere **Kundenbindung** und mehr Wertschöpfung für die Spedition.`,

    "vbl1/n18": R`„Wandel der Spedition“ beschreibt eine Kette aus Ursache, Reaktion und Voraussetzungen:
1. **Ursache:** Die Verlader konzentrieren sich auf ihr **Kerngeschäft** und geben **immer mehr Logistik ab** (Outsourcing).
2. **Reaktion:** Die Spedition entwickelt sich vom reinen Organisator (TUL) zum **umfassenden Logistikdienstleister** mit **Value Added Services**.
3. **Voraussetzungen:** **kundenspezifisches Wissen** und oft **Investitionen** (Lager, IT) – die Richtung geht zur Kontraktlogistik.
**Treiber:** **Digitalisierung, Nachhaltigkeit, E-Commerce, Fachkräftemangel, globale Unsicherheit**.`,

    "vbl1/n19": R`1. **1PL – Transportunternehmen/Frachtführer:** physischer Transport und Umschlag, **keine Planung**. Kunden klein und wechselnd, Integration gering, **kurze** Verträge. Beispiel: Willi Betz.
2. **2PL – Spedition:** **Koordination** – Frachtführer auswählen, Transport planen, Zoll. Kunden groß, eher anonym, Integration moderat, Laufzeit **unter 1 Jahr**. Beispiel: Schenker.
3. **3PL – Kontraktlogistik:** **langfristige Übernahme ganzer Logistikprozesse** (Lager, Kommissionierung, Distribution). Wenige Großkunden mit kundenspezifischen Lösungen, Integration hoch, **3–10 Jahre**. Beispiel: Kühne + Nagel.
**Merke:** Von 1PL zu 3PL steigen **Leistungsumfang, Integrationstiefe und Vertragslaufzeit** – die Kunden werden **weniger, aber größer**.`,

    "vbl1/n20": R`1. Der **Logistikmarkt in Deutschland** umfasst ca. **330 Mrd. €** (2024) – egal, ob die Logistik selbst erbracht oder eingekauft wird.
2. **Outsourced** (an Dienstleister vergeben): ca. **40 %** ≈ **131 Mrd. €** Umsatz der Speditions- und Logistikbranche (2023).
3. **Insourced** (Eigenlogistik von Industrie und Handel): ca. **60 %**.
**Verhältnis:** etwa 40 : 60 – der größere Teil wird also noch selbst erledigt.
**Merke:** Die Logistik-Folie nennt etwa 50 : 50 – in VBL gilt Nehms 40 : 60.`
  });
})();

// =====================================================================
// 🚚 VBL 1 – Nehm (Rest), Hasselberg (Straße/Europa), Bahn (Teil 1)
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "vbl1/n21": R`Die Zahl von etwa 330 Mrd. € ist **kein Umsatz**:
1. Ein großer Teil der Logistikleistungen wird **im eigenen Unternehmen erbracht (insourced)** und gar **nicht verkauft** – dafür gibt es keine Rechnung und damit **keinen Umsatz**.
2. Richtig heißt es deshalb: **Logistikkosten** bzw. **Logistikmarktvolumen** (ca. 330 Mrd. €).
3. Umsatz machen die Logistikdienstleister nur mit dem **outsourced** Teil – das sind ca. **131 Mrd. €** (≈ 40 %).`,

    "vbl1/p01": R`Das **GÜKG** (Güterkraftverkehrsgesetz) gilt für den **gewerblichen** Güterkraftverkehr mit Fahrzeugen **über 3,5 t zGG** – im Inland, grenzüberschreitend mit Start oder Ziel in Deutschland und bei Kabotage.
**Voraussetzungen für die Erlaubnis:**
1. **Zuverlässigkeit** des Unternehmers
2. **Finanzielle Leistungsfähigkeit** (Eigenkapitalnachweis)
3. **Fachliche Eignung** (IHK-Prüfung oder gleichwertig)
**Mitzuführen** sind die Erlaubnisurkunde bzw. eine Ausfertigung und der Nachweis der **Güterschaden-Haftpflichtversicherung**. Kontrolliert wird vom **BALM** (Bundesamt für Logistik und Mobilität).`,

    "vbl1/p02": R`1. **Sattelzug:** 16,50 m, 40 t zGG, **33/34 Europaletten** – der europäische Standard.
2. **Gliederzug:** 18,75 m, 40 t zGG, bis **38 Paletten** mit zwei Wechselbrücken.
3. **Lang-Lkw:** bis 25,25 m, 40 t → bis zu **50 % mehr Volumen**, weniger Fahrten, weniger CO₂ und geringere Kosten pro tkm.
Dazu kommt der **Verteiler-Lkw** (bis 18 t, mit Ladebordwand) für Abholung und Zustellung in der Region.
**Vorteil der Wechselbrücke:** Sie ist ein abnehmbarer Aufbau (ca. 7,45 m) auf Stützfüßen. Der Lkw **muss beim Be- und Entladen nicht warten** – er stellt die Brücke ab, nimmt eine andere auf und fährt weiter → bessere Auslastung von Fahrzeug und Fahrer.`,

    "vbl1/p03": R`**Transportunternehmer (TU) beauftragen:**
- Vorteile: variable statt fixe Kosten → **geringeres Risiko**, keine Kapitalbindung, oft günstiger, **flexibel** bei schwankender Auslastung.
- Nachteile: Verfügbarkeit und Preis **hängen vom Markt** ab, weniger Einfluss auf die Qualität.
**Eigener Fuhrpark:**
- Vorteile: direkter Zugriff auf Laderaum, **volle Dispositionshoheit**, Kundenwünsche sicher erfüllbar, Einfluss auf das Auftreten (Corporate Design).
- Nachteile: **Fixkosten**, Kapitalbindung und vor allem der **Fahrermangel**.
**Fazit:** meist eine **Kombination** – die Grundlast fährt man selbst, die Spitzen übernehmen Transportunternehmer.`,

    "vbl1/p04": R`Mautpflichtig sind Lkw für den Güterkraftverkehr **über 3,5 t** auf **Autobahnen und Bundesstraßen** (seit 2005). Betreiber ist **Toll Collect**.
- Die Maut ist **streckenbezogen**: Mautsatz je km nach **Achszahl/Gewicht, Schadstoffklasse und CO₂-Emissionsklasse**.
- Erfasst wird automatisch per **On-Board-Unit (GPS)**, kontrolliert über Mautbrücken und Kontrollsäulen.
- Ausnahmen gibt es u. a. für Land- und Forstwirtschaft, Polizei und Feuerwehr.
Rechnung: 420 km × 0,348 €/km = **146,16 €**.`,

    "vbl1/p05": R`Der Sammelgutverkehr läuft in fünf Stufen über Nacht – der Kunde erwartet die Zustellung **in 24 h** (am nächsten Werktag):
1. **Vorlauf** (nachmittags): Abholung beim Versender mit leichten/mittelschweren Lkw (Nahverkehr).
2. **Umschlag beim Versandspediteur** (abends): Sendungen nach Zielregionen sortieren und zu **Sammelladungen** bündeln.
3. **Hauptlauf** (nachts): mit Sattel- oder Gliederzügen bis 40 t (oder per Bahn im KV) zum Empfangsspediteur – systemgebundener Risikoverkehr.
4. **Umschlag beim Empfangsspediteur** (früh morgens): Sammelladung auflösen und **Touren bilden**.
5. **Nachlauf** (vormittags): Zustellung an die Empfänger mit Verteiler-Lkw.`,

    "vbl1/p06": R`**Netzwerktypen:**
1. **Firmennetzwerk:** überwiegend **eigene Niederlassungen** eines Konzerns mit zentralen Strukturen – z. B. DHL, Dachser.
2. **Kooperationsnetzwerk:** **rechtlich selbständige** Speditionen unter einer Kooperationsgesellschaft – feste Gebiete, einheitliches Produkt, zentrale Hubs – z. B. CargoLine.
**Hub-and-Spoke (Hub-Verkehr):** Jeder Partner fährt mit seinen Sendungen zum zentralen Hub und lädt dort die Sendungen für sein Zustellgebiet. Grund: **ungleich starke Güterströme** – nicht jede Relation lohnt einen Direktverkehr.
- **Vorteile:** ein 24-h-Netz auch für **kleine Partner**; wirtschaftlich auch in **schwachen Relationen**.
- **Nachteile:** **teurer als Direktverkehr**; zusätzlicher Umschlag → mehr **Schadens- und Fehlverladungsrisiko**.`,

    "vbl1/p07": R`**Vergleich HGB – CMR:**
1. **Charakter:** HGB = nationales Gesetz, **halbzwingend** (ein Korridor von 2–40 SZR ist vereinbar) · CMR = internationales Übereinkommen, **zwingend**.
2. **Güterschaden/Verlust:** beide max. **8,33 SZR je kg Rohgewicht**.
3. **Lieferfristüberschreitung:** HGB max. **3-fache Fracht** · CMR max. **1-fache Fracht**.
4. **Vermögensschäden:** HGB max. das 3-Fache des Verlustbetrags · CMR keine Regelung. Güterfolgeschäden sind in beiden nicht gedeckt.
Rechnung: 1.500 kg × 8,33 SZR × 1,20 € = **14.994 €** Höchsthaftung < 18.000 € Warenwert → **3.006 € bleiben ungedeckt**. Diesen Rest trägt der Versender, wenn er keine Transportversicherung hat.`,

    "vbl1/p08": R`**Drei Verkehrsarten:**
1. **Bilateraler Verkehr:** zwischen Heimatland und Ausland – z. B. ein deutscher Lkw von Mannheim nach Lyon.
2. **Cross-Trade:** zwischen zwei fremden Ländern – z. B. ein polnischer Lkw von Deutschland nach Frankreich.
3. **Kabotage:** ein Inlandstransport in einem fremden EU-Land – z. B. ein polnischer Lkw von München nach Berlin.
**Kabotageregeln:**
- kein Sitz im Kabotageland
- **max. 3 Fahrten in 7 Tagen** nach einer internationalen Lieferung
- danach **4 Tage Abkühlphase**
- das Fahrzeug muss spätestens **alle 8 Wochen** zurück in den Niederlassungsstaat
**Zweck:** **Leerfahrten vermeiden**, Kapazitäten auslasten, Wettbewerb im Binnenmarkt.`,

    "vbl1/p09": R`1. **National:** GÜKG-Erlaubnis (bzw. Ausfertigung), Nachweis der **Güterschaden-Haftpflichtversicherung**, ggf. Frachtbrief.
2. **EU/EWR:** **Gemeinschaftslizenz (EU-Lizenz)** – erlaubt grenzüberschreitende Transporte und zeitweilige Kabotage.
3. **Außerhalb der EU:** **CEMT-Genehmigung** (multilateral) oder bilaterale Genehmigungen.
4. **CMR-Frachtbrief:** Er beweist den Frachtvertrag, die Übernahme und Ablieferung sowie Art, Menge und Zustand der Ware.
5. **Weitere:** bei Entsendung die **A1-Bescheinigung** (Sozialversicherungsnachweis); im Werkverkehr die Werkverkehrsbescheinigung.`,

    "vbl1/p10": R`Das **EU-Mobilitätspaket** regelt vor allem:
1. **Entsendung:** Die Fahrer erhalten **Mindestlohn und Arbeitsbedingungen des Einsatzlandes** (z. B. bei Kabotage).
2. **Rückkehrpflicht:** Das Fahrzeug muss spätestens **alle 8 Wochen** in den Niederlassungsstaat zurück.
3. **Keine regelmäßige 45-Stunden-Wochenruhe im Fahrzeug** – der Fahrer braucht dafür eine Unterkunft.
4. Strengere **Kabotageregeln**: 3 Fahrten in 7 Tagen, danach 4 Tage Pause.
**Folgen:** **höhere Kosten** für Billiganbieter, fairerer Wettbewerb und mehr Dokumentationsaufwand für die Unternehmen; bessere Arbeitsbedingungen für die Fahrer.`,

    "vbl1/p11": R`**Ursachen → passende Maßnahmen:**
1. **Unpaarige Warenströme** (z. B. mehr Importe als Exporte in einer Region) → **Rundläufe**, Kabotage.
2. Fehlende **digitale Vernetzung** zwischen Verladern und Frachtführern → **Frachtbörsen/Digitalisierung**.
3. **Werkverkehr** (besonders hoher Leerfahrtenanteil) und **Spezialtransporte** ohne passende Rückladung → **Kooperationen**, Bündelung.
4. Regionale **Industriecluster** mit einseitigen Strömen → Kooperationen und Frachtbörsen, um Rückladungen zu finden.
**Merke:** Frachtbörsen/Digitalisierung, Kooperationen, Rundläufe, Kabotage und Bündelung sind die fünf Hebel gegen Leerfahrten.`,

    "vbl1/c01": R`**Vorher:** eine bürokratische Staatsbahn mit **Monopol**, starkem Einfluss des Bundes und hohen Verlusten (Personalkosten höher als der Umsatz), über 60 Mrd. DM Schulden und sinkendem Marktanteil.
**Maßnahmen:**
1. **EU-Richtlinie 91/440:** unternehmerische Eigenständigkeit der Bahnen und **Trennung von Netz und Betrieb**. Vier **Eisenbahnpakete** öffnen die Märkte schrittweise bis 2016.
2. **Bahnreform 1994** in Deutschland: Gründung der **DB AG**, unternehmerische Strukturen, **Wettbewerb auf der Schiene**.
**Ergebnis heute:**
- **über 400 nichtbundeseigene Eisenbahnen (NE)**, rund 237 EVU im Schienengüterverkehr
- das Netz ist **diskriminierungsfrei zugänglich**
- zunehmender **intramodaler Wettbewerb** zur DB; die Güterverkehrsleistung der Schiene steigt`,

    "vbl1/c02": R`**Stärken der Bahn:**
- **Massenleistungsfähigkeit:** ein Zug bis ca. 4.000 t gegenüber 24 t beim Lkw
- **Transportsicherheit** (geringe Unfallhäufigkeit), **Berechenbarkeit/Pünktlichkeit**, **Witterungsunabhängigkeit**
- **umweltverträglich:** wenig Energieverbrauch und CO₂ je tkm
**Schwächen:**
- geringe Durchschnittsgeschwindigkeit (ca. 20–30 km/h gegenüber 50 km/h beim Lkw)
- **wenige Netzzugänge** (nur noch rund 2.300 Gleisanschlüsse), wenig flexibel, oft Vor- und Nachlauf auf der Straße nötig
Im Vergleich: Der **Lkw** ist flexibler und in der Fläche schneller; das **Binnenschiff** bewegt noch größere Mengen günstig, ist aber langsamer und an Wasserstraßen gebunden.
**Typische Bahngüter:** Massengüter und schwere Güter – **Kohle, Erz, Kies/Sand, Salz, Holz, Stahl, Mineralöl, Chemie** –, aber auch **Autos** und Großteile (z. B. Windräder).
**Modal Split:** Die Schiene hat rund **19–20 %** der Verkehrsleistung (tkm), die Straße über 70 %.`,

    "vbl1/c03": R`1. **Intermodaler Wettbewerb** = Wettbewerb **zwischen Verkehrsträgern**. Größter Konkurrent der Bahn ist der Lkw (starker Preisdruck, u. a. durch osteuropäische Unternehmen); dazu das Binnenschiff auf dem Rhein und Short-Sea-Verkehre.
2. **Intramodaler Wettbewerb** = Wettbewerb **innerhalb der Schiene**: DB Cargo gegen andere EVU – ausländische Staatsbahnen und deren Töchter, Privatbahnen, Neugründungen.
**Treiber** des intramodalen Wettbewerbs: diskriminierungsfreier Netzzugang, Kapital neuer Investoren, Partnerschaften zwischen Bahnen.
**Entwicklung:** Die Kunden **verteilen ihre Mengen auf mehrere Anbieter** → der Anteil der Wettbewerber der DB nimmt stetig zu.`,

    "vbl1/c04": R`Die Schwierigkeiten lassen sich in vier Gruppen ordnen:
1. **Technische Unterschiede:** 5 Stromsysteme, 7 Signal- und Zugsicherungssysteme, 3 Spurweiten, unterschiedliche Lichtraumprofile, Rechts- und Linksverkehr.
2. **Grenzprozesse:** Lok- und Lokführerwechsel, Bremsprobe, Wagenuntersuchung, Prüfung und Übergabe der Frachtdokumente, Zoll- und Gefahrgutformalitäten.
3. **Zugangsbedingungen:** Lizenzen, Fahrzeugzulassung, Trassenzuweisung und Trassenentgelte je Land, Sicherheits- und Sozialvorschriften.
4. **Verkehrspolitik:** ungleiche Belastung – z. B. Mineralölsteuer-Befreiung von Binnenschiff und Luftverkehr, unterschiedliche Infrastruktur- und externe Kosten.
**Lösungen:** Güterkorridore (z. B. Korridor A Rotterdam–Genua), **ETCS** (einheitliches europäisches Zugsicherungssystem), Mehrsystemloks, Kooperationen.`,

    "vbl1/c05": R`Eine **Trasse** ist die Möglichkeit, einen **bestimmten Streckenabschnitt** zwischen zwei Orten in einem **bestimmten Zeitraum** mit einem Zug bestimmter Bauart zu nutzen – also die fahrplanmäßige Belegung von Gleisabschnitten.
Trassen werden beim Netzbetreiber (DB InfraGO) bestellt und gegen **Trassenentgelt** genutzt.
**Zuglängen in Deutschland:** Gesamtzuglänge max. **740 m**, Wagenzug max. **700 m**. Ausnahme: **Padborg–Maschen 835 m** (andere Länder: 750–850 m).
Begrenzt wird die Länge durch die **Bahnhofs- und Überholgleise**, die Sicherungstechnik und die Zugkräfte (EBO).
**Warum längere Züge?** Bis zu **30 % geringere Produktionskosten** und mehr Streckenkapazität ohne Neubau. Dafür braucht es aber Investitionen in Überholgleise und Technik.`,

    "vbl1/c06": R`**Zugangspunkte zum Schienennetz:** **private Gleisanschlüsse**, Ladestraßen/Freiladegleise, Railports/Logistikzentren, **Seehäfen**, **Binnenhäfen**, **Güterverkehrszentren (GVZ)**, Umschlagbahnhöfe des KV, Automotive Compounds.
Die Zahl der Gleisanschlüsse ist stark gesunken: **1994 rund 11.700 → 2021 rund 2.300**.
Ein **Gleisanschluss** ist **nicht öffentliche Eisenbahninfrastruktur**, die der Anschließer selbst betreibt. Er braucht drei Verträge:
1. **Infrastrukturanschlussvertrag** mit dem Netzbetreiber (EIU, z. B. DB InfraGO)
2. **Betriebsgenehmigung** vom EBA bzw. von der Landesbehörde
3. **Bedienungsvertrag** mit einem EVU (z. B. DB Cargo)
**Hauptanschließer:** schließt direkt an das Netz eines EIU an · **Nebenanschließer:** schließt an eine andere Anlage an (an einen Hauptanschließer oder ein Industriestammgleis).`,

    "vbl1/c07": R`1. **Ganzzug:** fährt **direkt vom Versender zum Empfänger ohne Zwischenbehandlung – „Zug = Sendung“**. Für Massengüter in großen Mengen (Erz, Kohle, Kies, Mineralöl, Autos), bis ca. 6.000 t. + günstig · − stark auslastungsabhängig.
2. **Einzelwagenverkehr:** Einzelne Wagen oder Wagengruppen werden über ein **Knotenpunktsystem gebündelt**: Gleisanschluss → Satellit/Knotenbahnhof → **Rangierbahnhof** → Fernzug → Rangierbahnhof → Verteilung. + flexibel auch für **kleine Mengen** · − aufwendig (Rangieren, Nah-Fern- und Fern-Nah-Umstellung) und teurer.
3. **Kombinierter Verkehr:** Sammlung und Verteilung auf der **Straße**, Hauptlauf auf der **Schiene**. Die **Ladeeinheiten** (Container, Wechselbehälter, Sattelauflieger) werden in Terminals umgeschlagen – im Direktzug oder über eine Drehscheibe (Hub). + verbindet die Flexibilität des Lkw mit der Massenleistung der Bahn · − zusätzlicher Umschlag.
**Produktionsformen im Netz:** Nabe-Speiche (Hub), Stamm-/Flügelzüge, Linienzug, Direktzug.`,

    "vbl1/c08": R`Ein Rangierbahnhof (Zugbildungsanlage) hat vier Bereiche, die die Wagen nacheinander durchlaufen:
1. **Einfahrgruppe:** Die Züge kommen an, werden abgestellt und **entkuppelt**.
2. **Ablaufberg:** Die Wagen werden über den Berg geschoben und rollen **gezielt gelenkt** (Fahrstraßen) in ihre Gleise.
3. **Richtungsgruppe:** Die Wagen werden **gezielt gebremst** und nach Zielrichtungen gesammelt. Wagen mit Ablaufverbot nehmen das Umfahrungsgleis.
4. **Ausfahrgruppe:** **kuppeln, Bremsleitungen verbinden (schlauchen), Bremsprobe** – die Ausfahrt wird vorbereitet.
Beispiel: Der **Rangierbahnhof Mannheim** ist der zweitgrößte von DB Cargo – rund 4.000 Wagen täglich, 40.000 Züge im Jahr.`
  });
})();

// =====================================================================
// 🚚 VBL 1 – Bahn (Teil 2), KEP, Kombinierter Verkehr
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "vbl1/c09": R`1. **Lastgrenze** = die **Höchstlademasse**, bis zu der ein Wagen auf Strecken einer bestimmten **Streckenklasse** beladen werden darf. Sie steht im Lastgrenzenraster am Wagen.
- Auf dem ganzen Weg gilt immer die **Strecke mit der geringsten Streckenklasse**.
- Beförderungsart **S**: beladen bis **100 km/h**; mit höherer Geschwindigkeit (z. B. 120 km/h) uneingeschränkt nur leer.
2. **Lademaß** = der Umriss, den die **Ladung nicht überragen** darf (gemessen ab Schienenoberkante).
- Maßgeblich ist das **kleinste Lademaß** auf dem Beförderungsweg.
- Überschreitungen sind **Lademaßüberschreitungen (LÜ)** und brauchen eine Sondergenehmigung. In Deutschland gilt u. a. das Lademaß GC.`,

    "vbl1/c10": R`**Privatgüterwagen (P-Wagen)** gehören nicht dem EVU, sondern einem **Halter/Vermieter** – v. a. Kesselwagen (z. B. GATX, VTG, Ermewa), sonstige Wagen z. B. Transwaggon, On Rail, AAE.
**Vertragsbeziehungen (Viereck):**
1. **Kunde ↔ EVU:** Fracht- bzw. Beförderungsvertrag – das EVU ist der Beförderer.
2. **EVU ↔ Halter:** Verwendung der Wagen nach dem **AVV**.
3. **Halter ↔ Werkstatt:** Service- bzw. Instandhaltungsvertrag. Seit 2011 muss der Halter eine zuständige **Stelle für die Instandhaltung (ECM)** bei der ERA nachweisen.
4. **Kunde ↔ Halter:** Miet- bzw. Leasingvertrag, wenn der Kunde die Wagen selbst stellt.`,

    "vbl1/c11": R`Der **AVV = Allgemeiner Vertrag für die Verwendung von Güterwagen** ist ein **multilateraler Vertrag** auf Grundlage des **COTIF 1999** und seiner Anlage **CUV**.
Er regelt die **Überlassung von Güterwagen** als Beförderungsmittel an EVU im nationalen und internationalen Verkehr.
**Prinzip „jeder mit jedem“:** **Jeder Halter hat einen Vertrag mit jeder Bahn**, die AVV-Mitglied ist (über 600 Unterzeichner, mehr als 600.000 Wagen) – ohne Einzelverträge.
**Inhalte:**
- **Haftung** (Lieferfristüberschreitung, Schäden am Wagen und durch den Wagen), Schadensfeststellung und -abwicklung
- **Wagenanschriften** und Zugriffsrechte des Halters
- Übernahme und Zurückweisung von Wagen, Beförderungsfristen
- **Disposition leerer Wagen** (CUV-Wagenbrief)
- technische Zulassung, **Instandhaltung** und Wagenuntersuchungen
**Zusammenhang mit dem RIV:** Das **RIV** war das ältere internationale Wagenübereinkommen. Der AVV hat es **2006 abgelöst** – das Kürzel „RIV“ steht aber noch an vielen Wagen.`,

    "vbl1/c12": R`**Rechtsgrundlagen:**
1. **National:** **HGB-Frachtrecht**, ergänzt durch die **ALB** des EVU (z. B. DB Cargo) und ggf. die ADSp; dazu AEG, EBO und GGVSEB (Gefahrgut).
2. **International:** **COTIF** mit Anhang B = **ER CIM** (Frachtvertrag, **CIM-Frachtbrief**), RID für Gefahrgut; im Osten SMGS (kombinierter CIM/SMGS-Frachtbrief).
**Haftung im Vergleich:**
- **HGB/ALB:** **8,33 SZR je kg**; je Schadenfall höchstens **1 Mio. € oder 2 SZR/kg** (der höhere Betrag); Lieferfristüberschreitung max. **3-fache Fracht**; Verlustvermutung 30 Tage nach Ablauf der Lieferfrist.
- **CIM:** verschuldensunabhängige **Obhutshaftung** bis **17 SZR je kg**; Lieferfristüberschreitung bis zur **4-fachen Fracht**; einjährige Verjährung.
**Die ALB regeln außerdem** u. a. den Transportauftrag (Angaben nach **§ 408 HGB**), die Wagenbestellung (bis **10 Uhr am Werktag vor dem Bedarfstag**), die Be- und Entladung (§ 412 HGB) und Gefahrgut (§ 410 HGB).`,

    "vbl1/c13": R`**Pflicht des EVU (z. B. DB Cargo):** Es stellt die Wagen zur Verfügung, wenn sie bis **10 Uhr des Werktags vor dem Bedarfstag** bestellt sind.
**Pflichten des Kunden:**
1. Anzahl und Gattung der Wagen richtig und rechtzeitig angeben.
2. Die bereitgestellten Wagen vor dem Beladen **prüfen** und Schäden sofort melden.
3. Die Wagen nur vertragsgemäß nutzen – er **haftet** für verursachte Schäden.
4. **Be- und Entladung** nach den Verladerichtlinien. **§ 412 HGB:** Der Absender lädt **beförderungssicher**, der Frachtführer sorgt für die **betriebssichere** Verladung.
5. Die Wagen **vollständig geleert und gereinigt**, mit allen losen Teilen und **fristgerecht** zurückgeben; Ladereste beseitigen.
6. **Gefahrgut:** Der Absender muss die Gefahr rechtzeitig in Textform mitteilen (**§ 410 HGB**). Für die Klassen 1, 2 und 7 ist eine schriftliche Übergabevereinbarung nötig.`,

    "vbl1/c14": R`**Bereiche der Kooperation – mit Ziel:**
1. **Produktion** (z. B. HGK und DB Cargo stimmen Fahrpläne ab) → Wirtschaftlichkeit.
2. **Personal** → Zugang zu Ressourcen, Streckenkenntnis.
3. **Vertrieb** und **Logistik** (mit Spediteuren, 3PL/4PL, Häfen) → Marktstellung.
4. **Transportequipment** (Wagen- und Lokpools, z. B. Baureihe 189) → Skaleneffekte.
5. **Beschaffung** (gemeinsamer Einkauf von Loks, Wagen, Trassen) und **F&E/Technik** (Wagen, Signalsysteme, Umspuranlagen) → Kosten und Risiken teilen.
**Wichtige Verbände:**
- **UIC** – weltweiter Bahnverband (1922, Paris): Normen, Interoperabilität
- **CER** – Gemeinschaft der europäischen Bahnen
- **OTIF** – zuständig für das COTIF
- **CIT** – internationales Eisenbahntransportkomitee
- **UIRR** – Kombinierter Verkehr
- **VDV** – Verband Deutscher Verkehrsunternehmen
- außerdem EIM und OSShD`,

    "vbl1/c15": R`**Externe Kosten** sind Kosten, die die Verkehrsteilnehmer verursachen, die aber die **Allgemeinheit trägt** – in Deutschland rund **149 Mrd. €** (2017). Größter Posten sind die **Unfallkosten**, dazu Klima, Luft, Lärm und Natur.
**Verringern durch Internalisierung** (die Verursacher zahlen): entfernungsabhängige Maut, **lärmabhängige Trassenpreise**, Abgaben auf Treibhausgase, emissionsabhängige Gebühren. Emissionen lassen sich mit **EcoTransIT** vergleichen.
**Innovationen für die Schiene:**
1. **Digitale automatische Kupplung (DAK):** automatisches Kuppeln mit Strom- und Datenleitung, längere und schwerere Züge, automatische Bremsprobe (rund 17.500 € je Wagen).
2. **Lange Güterzüge:** bis zu 30 % Kostensenkung.
3. **Wagon Intelligence/Sensorik** und **Wayside Monitoring** → zustandsbasierte Instandhaltung.
4. Zweikraft-/Hybridloks und multifunktionale Wagen (m²).
5. **Containerisierung:** Rund 80–90 % der Transporte sind containerisierbar → günstiger Umschlag, einfacher Wagenpark.`,

    "vbl1/k01": R`**KEP** = Kurier-, Express- und Paketdienste: Sie befördern **kleine, leichte Sendungen** (Dokumente, Pakete) mit hoher Geschwindigkeit über flächendeckende Netze.
1. **Kurier:** Die Sendung wird **persönlich begleitet** und **direkt ohne Umschlag** befördert – am schnellsten und teuersten. Beispiel: dringende Ersatzteile oder Dokumente.
2. **Express:** **zeitgenau garantierte Zustellung** (z. B. „bis 10 Uhr“), läuft über Netze mit Umschlag.
3. **Paket:** **standardisierte Sendungen** (Gewichts- und Maßgrenzen, meist bis ca. 31,5 kg) über stark **automatisierte Hub-Netze**, Regellaufzeit 24–48 h ohne Garantie.
**Abgrenzung:** Stückgut = **Paletten** (LTL/FTL-Netze), KEP = **Pakete**. Beide brauchen **flächendeckende Netze mit mehreren Hubs**.`,

    "vbl1/k02": R`1. KEP macht rund **10 % des Logistikmarkts** aus und **wächst ständig** – seit 2015 um rund **50 %** (Quelle: KEP-Studie des Branchenverbands **BIEK**).
2. Rund **4,4 Mrd. Sendungen** pro Jahr, Marktvolumen (Umsatz) rund **30 Mrd. €**.
3. Der KEP-Markt ist **fast komplett outgesourced** – Versender stellen Pakete kaum selbst zu.
4. **B2C nimmt zu, B2B nimmt ab:** Treiber ist der **Online-Handel** (Privatkunden bestellen immer mehr), während B2B-Sendungen mit der schwächeren Industrie stagnieren.
**Folge:** mehr Einzelzustellungen an Privathaushalte → Druck auf die **letzte Meile**.
**Merke:** Den **Umsatz des KEP-Bereichs** (rund 30 Mrd. €) sicher können – laut deinen Notizen eine Klausurfrage.`,

    "vbl1/k03": R`**Etablierte Player:** **DHL** (Deutsche Post), **Hermes, DPD, GLS, UPS, FedEx**. Die Post war früher ein **Staatsmonopol** – heute ist der Markt weitgehend **privatisiert und liberalisiert**.
**Neue Player:** Quick-Commerce und Lieferplattformen wie **Flink** oder **Lieferando**.
Zur Abgrenzung: Liefert ein **Händler seine eigene Ware selbst** aus (z. B. Gorillas, Flink), ist das **Händler-Logistik im Selbsteintritt – kein Kurierdienst**.
**Amazon** ist inzwischen der **größte Pakettransporteur**. Es transportiert aber vor allem **eigene** (Marktplatz-)Sendungen – deshalb ist Amazon **kein klassischer Paketdienstleister** für fremde Versender.`,

    "vbl1/k04": R`KEP-Preise ändern sich ständig – aus Gründen auf der Markt- und auf der Kostenseite:
**Marktseite:**
1. **Hoher Wettbewerbs- und Preisdruck** – viele Anbieter, neue Player drängen in den Markt.
2. **Nachfrageschwankungen:** Saisonspitzen (Weihnachten, Black Friday) → **Peak-Zuschläge**.
3. **Marktmacht großer Versender** (z. B. Online-Händler) erzwingt individuelle Konditionen und Mengenrabatte.
**Kostenseite:**
4. **Kostenschwankungen:** Personal (Fahrermangel, Mindestlohn), **Energie/Diesel**, Maut (CO₂-Aufschlag).
Außerdem **differenzieren** die Anbieter ihre **Preise** nach Segment (B2C/B2B), Größe und Zustellart (Haustür, Paketshop, Packstation).`,

    "vbl1/k05": R`Die Transportkette im KEP-Bereich:
1. **Hersteller/Händler:** lagert meist in **einem zentralen Bestandslager** – im E-Commerce wegen niedriger Lagerkosten (z. B. notebooksbilliger).
2. **Abholung (Vorlauf)** beim Versender → **Depot/Paketzentrum** des KEP-Dienstes: Sortierung.
3. **Hauptlauf** nachts über **Hubs** zum Ziel-Paketzentrum → dort Sortierung auf **Zustelltouren**.
4. **Letzte Meile:** Zustellung an die Haustür, einen Paketshop oder eine Packstation.
Beispiel: Ein Zentrallager in **Bad Hersfeld** liegt mitten in Deutschland → spätere **Cut-off-Zeit**. Die Ware kann später am Tag an den KEP-Dienst übergeben werden als bei einem Lager in Freiburg, das bis nach Hamburg liefern muss.`,

    "vbl1/k06": R`1. **Direktverkehrsnetz:** Jedes Depot fährt **direkt** jedes andere Depot an. + schnell, wenig Umschlag · − lohnt sich nur bei **hohen Mengen je Relation**, sonst fahren viele Linien schlecht ausgelastet.
2. **Hub-and-Spoke:** Alle Depots fahren zu einem oder mehreren **zentralen Hubs**, dort wird umgeschlagen → **wenige, gut ausgelastete Linien**. + wirtschaftlich auch bei **schwachen Relationen** · − **zusätzlicher Umschlag**, Umwege, Schadensrisiko.
**Fazit:** In der Praxis gibt es oft eine **Mischform**: starke Relationen direkt, schwache über den Hub.`,

    "vbl1/k07": R`**Warum ist die letzte Meile so teuer?**
1. Sie ist der **teuerste Abschnitt**: **hohe Stoppzahl**, wenige Sendungen je Stopp, Fehlzustellungen, Parkplatzsuche.
2. **Wenig Begeisterung der Bevölkerung**: Lieferverkehr, Halten in zweiter Reihe, Lärm und Emissionen in der Stadt.
**Lösungen der Citylogistik** (dort gibt es die meisten neuen Projekte):
- **Mikrohubs** mitten in der Stadt: Umschlag auf **kleinere Fahrzeuge** (Lastenräder, E-Transporter).
- **Paketstationen/Paketshops** – weniger Stopps, keine Fehlzustellungen.
- gebündelte Belieferung, Zustellfenster, alternative Antriebe.`,

    "vbl1/v01": R`**Kombinierter Verkehr (KV)** ist eine Güterbeförderung, bei der der **längere Teil (Hauptlauf) auf Bahn oder Binnenschiff** und nur der **kürzere Vor- und Nachlauf auf dem Lkw** stattfindet.
Umgeschlagen wird nur die **Ladeeinheit** (Container, Wechselbehälter, Sattelauflieger) – das Gut selbst bleibt darin (**ungebrochener** Verkehr).
1. **Unbegleiteter KV:** Nur die Ladeeinheit fährt auf der Bahn, der Lkw bleibt in der Region – der Normalfall.
2. **Begleiteter KV (Rollende Landstraße):** Der **ganze Lkw** fährt auf dem Zug mit, der Fahrer reist mit.
Der **KV-Operateur** ist „wie ein Spediteur“: Er organisiert die Züge und verkauft Stellplätze an Speditionen.`,

    "vbl1/v02": R`**Vorteile:**
1. Im Vor- und Nachlauf darf der Lkw **44 t statt 40 t** wiegen – er kann also **4 t mehr transportieren**.
2. Auf langen Strecken **schneller als der Lkw**, weil der Zug **keine Lenk- und Ruhezeiten** braucht; außerdem sind weniger Fahrer nötig (Fahrermangel).
3. **Umweltfreundlicher** (weniger CO₂), weniger Maut und weniger Straßenverkehr.
**Nachteile:** **weniger flexibel** – feste Abfahrten und **Cut-off-Zeiten** im Terminal, zusätzliche **Umschlagkosten**, ein Terminal muss in der Nähe sein.
**Faustregel** aus der Vorlesung: **ab rund 300 km** lohnt es sich, über KV nachzudenken.`,

    "vbl1/v03": R`**Wagen und Ladeeinheiten:**
1. **Taschenwagen** → **Sattelauflieger** (kranbar)
2. **Containertragwagen** → **Container und Wechselbehälter**
Der Umschlag erfolgt im **KV-Terminal** per Portalkran oder Reachstacker.
**Voraussetzungen für KV:**
- **kranbare Ladeeinheit**
- ein **Terminal** in erreichbarer Nähe
- eine ausreichend **lange Strecke** (ab ca. 300 km)
- Mengen und Zeitfenster passen zu den **Abfahrten/Cut-off-Zeiten**
**Entwicklung:** Seit der **Liberalisierung (Bahnreform 1994)** steigt die Güterverkehrsleistung, und der **Online-Handel** wächst – der KV gewinnt an Bedeutung.`
  });
})();

// =====================================================================
// 💼 BWL – von Medem (Block 1–2) und Stenger (Marketing)
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "bwl/b01": R`1. **Erfahrungsobjekt = der Betrieb** – der wahrnehmbare Ausschnitt der Realität, von dem die Erkenntnis ausgeht.
Ein **Betrieb** ist eine planvoll organisierte Wirtschaftseinheit, in der **Produktionsfaktoren kombiniert** werden, um Güter und Dienstleistungen herzustellen und abzusetzen.
2. **Erkenntnisobjekt = das Wirtschaften im Betrieb** – v. a. die Entscheidungen im privaten Betrieb im Wettbewerb. Das ist der Ausschnitt, den die BWL am Betrieb untersucht.
Die BWL ist **anwendungsorientiert**: Sie will Handlungsempfehlungen geben.
**Einordnung:** Wissenschaften → **Realwissenschaften** → Geisteswissenschaften → **Wirtschaftswissenschaften** → BWL (neben der VWL).`,

    "bwl/b02": R`1. **Induktion:** vom **Einzelnen aufs Allgemeine** – aus Beobachtungen (Empirie) wird eine allgemeine Hypothese bzw. Theorie abgeleitet. Beispiel: In vielen Speditionen sinken die Stückkosten, wenn die Lkw besser ausgelastet sind → allgemeine Hypothese „Mehr Auslastung senkt die Stückkosten“.
2. **Deduktion:** vom **Allgemeinen aufs Einzelne** – aus Theorien werden logisch Aussagen bzw. Hypothesen für den Einzelfall abgeleitet. Beispiel: Aus der Fixkostendegression folgt, dass auch Spedition X bei besserer Auslastung günstiger fährt.
**Drei Gütekriterien:**
- **Objektivität:** Das Ergebnis ist **unabhängig von der Person**, die erhebt oder auswertet.
- **Reliabilität (Zuverlässigkeit):** Bei **Wiederholung** kommt das **gleiche Ergebnis** heraus.
- **Validität (Gültigkeit):** Es wird **wirklich das gemessen**, was untersucht werden soll.`,

    "bwl/b03": R`Die wichtigsten Ansätze der BWL – in der Reihenfolge ihrer Entstehung:
1. **Produktivitätsorientiert** (Gutenberg): Verhältnis von Faktoreinsatz und Ertrag; Produktions- und Kostentheorie; Annahme **vollkommener Information**.
2. **Entscheidungsorientiert** (Heinen): gibt die vollkommene Information auf und entwickelt **realitätsnahe Entscheidungsmodelle**.
3. **Systemorientiert** (Ulrich): das Unternehmen als **System**, Ziele als Sollwerte, interdisziplinär.
4. **Verhaltensorientiert:** statt des Homo Oeconomicus **verhaltenswissenschaftliche Erkenntnisse** – Menschen handeln nicht immer rational.
5. **Umweltorientiert:** die ökologische Sicht einbeziehen; Gewinn ist nicht das einzige Ziel (Stakeholder-Ansatz).
6. **Institutionenorientiert:** Verfügungsrechte, **Transaktionskosten**, Informationsökonomik (wer weiß was?).`,

    "bwl/b04": R`Ein **System** ist eine Menge von Elementen, die durch Beziehungen verknüpft sind. Der Betrieb ist ein **sozio-ökonomisches** System.
1. **Offen:** Er tauscht sich mit der Umwelt aus – z. B. kauft eine Spedition Diesel und nimmt Aufträge an.
2. **Dynamisch:** Er verändert sich ständig – z. B. durch neue Kunden, Saisonspitzen, Digitalisierung.
3. **Fremdbestimmt:** Er wird von außen beeinflusst – z. B. durch Gesetze (Lenkzeiten, Maut), den Markt und die Kunden.
4. **Komplex:** viele Elemente und Beziehungen – Fahrer, Fahrzeuge, Lager, IT, Partner.
**Gegenbeispiel Armbanduhr:** **geschlossen, statisch, autonom** – sie läuft immer gleich, ohne Austausch mit der Umwelt.`,

    "bwl/b05": R`**Begriffe:**
1. **Betrieb:** planvoll organisierte Wirtschaftseinheit.
2. **Unternehmung:** ein Betrieb in der **Marktwirtschaft**.
3. **Firma:** der **Name**, unter dem ein Kaufmann seine Geschäfte betreibt.
4. **Geschäft:** eine einzelne Transaktion bzw. der Ort, an dem sie stattfindet.
5. **Fabrik/Werk:** der Ort der Sachgüterproduktion.
**Typologien** – Betriebe lassen sich typisieren nach:
- **Betriebsziel** (Gewinn vs. Non-Profit)
- **Art der Leistung** (Sach- vs. Dienstleistung)
- **Wirtschaftszweig**
- **Betriebsgröße** – Beispiel KMU-Grenzen: Kleinst < 10 MA/< 2 Mio. €, klein < 50 MA/< 10 Mio. €, **mittel 50–249 MA/< 50 Mio. €**, groß ab 250 MA/> 50 Mio. € Umsatz.`,

    "bwl/b06": R`Gutenberg unterscheidet **systemunabhängige** und **systemabhängige** Bestimmungsfaktoren:
**Systemunabhängig** (gelten in jedem Wirtschaftssystem):
1. **Produktionsfaktoren**
2. **Prinzip der Wirtschaftlichkeit**
3. **Prinzip des finanziellen Gleichgewichts** (jederzeit zahlungsfähig sein)
**Systemabhängig** – je nach Wirtschaftsordnung:
- **Marktwirtschaft:** **erwerbswirtschaftliches Prinzip** (Gewinnmaximierung), **Autonomieprinzip** (der Betrieb entscheidet selbst), **Privateigentum** → der Betrieb ist ein **Unternehmen**.
- **Planwirtschaft:** **Planerfüllungsprinzip**, **Organprinzip**, **Gemeinschaftseigentum** → der Betrieb ist ein **Organ der Gesamtwirtschaft**.`,

    "bwl/b07": R`**Gliederung nach Gutenberg:**
1. **Elementarfaktoren:** **ausführende Arbeit**, **Betriebsmittel**, **Werkstoffe** (Roh-, Hilfs- und Betriebsstoffe).
2. **Dispositiver Faktor:** die **Leitung** – Planung, Organisation, Kontrolle.
**Zuordnung bei der Paketzustellung:**
- ausführende Arbeit = **Fahrer, Sortierer**
- Betriebsmittel = **Lkw, Sortieranlage, Software**
- Werkstoffe = **Diesel (Betriebsstoff), Verpackung, Etiketten**
- dispositiver Faktor = **Tourenplanung, Disposition**
**Merke:** Rohstoff = Hauptbestandteil des Produkts, Hilfsstoff = Nebenbestandteil, **Betriebsstoff geht nicht ins Produkt ein** (z. B. Diesel).`,

    "bwl/b08": R`**Die Kette Bedürfnis → Bedarf → Nachfrage:**
1. **Bedürfnis:** ein empfundener **Mangel**, unkonkret und unbegrenzt – „Ich habe Hunger.“
2. **Bedarf:** das Bedürfnis, **konkretisiert** in Art und Menge – „Ich will eine Pizza essen.“
3. **Nachfrage:** der Bedarf **mit Kaufkraft am Markt** – „Ich kaufe eine Pizza Salami.“
**Güter:**
- **Freie Güter:** Preis = 0 – in ausreichender Menge vorhanden (z. B. Luft).
- **Knappe Güter (Wirtschaftsgüter):** Preis > 0 – nur sie sind Gegenstand des Wirtschaftens.
- Wirtschaftsgüter sind **materiell** (Produktions- und Konsumgüter) oder **immateriell** (Dienstleistungen, Rechte).`,

    "bwl/b09": R`Das **ökonomische Prinzip** heißt: mit knappen Mitteln vernünftig wirtschaften – das Verhältnis von Output zu Input optimieren. Es gibt drei Ausprägungen:
1. **Maximalprinzip:** Der Aufwand ist gegeben → den **Ertrag maximieren**. Beispiel: Mit 5.000 € Dieselbudget möglichst viele Touren fahren.
2. **Minimalprinzip:** Der Ertrag ist gegeben → den **Aufwand minimieren**. Beispiel: 200.000 € Gewinn mit möglichst wenig Kapital erreichen.
3. **Extremum- bzw. Optimumprinzip:** Beides ist variabel → das **beste Verhältnis** von Ertrag und Aufwand.
**Achtung:** „Mit möglichst wenig Diesel möglichst weit fahren“ ist streng genommen **nicht erfüllbar** – man kann nicht gleichzeitig minimieren und maximieren. Sinnvoll ist nur das optimale Verhältnis.`,

    "bwl/b10": R`Der betriebliche Leistungsprozess lässt sich als zwei parallele Ketten darstellen (Input – Transformation – Output):
1. **Güterwirtschaftlich:** **Beschaffung** (Input: Produktionsfaktoren) → **Produktion** (Faktorkombination) → **Absatz** (Output).
2. **Finanzwirtschaftlich:** **Finanzierung** (Mittelherkunft) → **Investition** (Mittelverwendung) → **Rückfluss** liquider Mittel durch den Absatz.
- **Beschaffung:** Bedarf ermitteln, Bezugsquellen finden, bestellen, lagern.
- **Absatz:** Marketing & Vertrieb, physische Distribution (4P).
**Merke:** Güterstrom und Geldstrom laufen **entgegengesetzt** – die Güter fließen zum Kunden, das Geld fließt zurück ins Unternehmen.`,

    "bwl/b11": R`1. **Produktivität = Output / Input** (mengenmäßig) – z. B. Touren pro Fahrerstunde. Man braucht sie für die **technische Effizienz** einzelner Faktoren.
2. **Wirtschaftlichkeit = Ertrag / Aufwand** bzw. Erlös / Kosten (wertmäßig). Ein Wert **> 1** heißt **wirtschaftlich**. Man braucht sie, um zu beurteilen, ob sich die Leistung in Geld lohnt.
3. **Rentabilität** = Gewinn im Verhältnis zu Kapital oder Umsatz (in %). Man braucht sie für **Kapitalgeber und den Vergleich von Investitionen**.
$$\text{Umsatzrendite} = \frac{\text{Gewinn}}{\text{Umsatz}} \cdot 100$$
$$\text{EK-Rendite} = \frac{\text{Gewinn}}{\text{EK}} \cdot 100$$
$$\text{GK-Rendite} = \frac{\text{Gewinn} + \text{FK-Zinsen}}{\text{Gesamtkapital}} \cdot 100$$`,

    "bwl/b12": R`Ausgangspunkt ist die Formel **Wirtschaftlichkeit = Erlös / Kosten**. Man kann also die Erlöse erhöhen (Zähler) oder die Kosten senken (Nenner):
1. **Preis pro Tour erhöhen** (Flittiflotti: auf 162,80 € für eine Wirtschaftlichkeit von 2,2) – am Markt mit starkem Wettbewerb **kaum durchsetzbar**.
2. **Löhne senken** (Flittiflotti: auf 18,50 €/Std. für 1,6) – wegen des **Fahrermangels praktisch nicht umsetzbar**.
3. Realistischer: die **Produktivität steigern** – mehr Touren pro Stunde, weniger Diesel pro Tour (Tourenplanung, Bündelung, bessere Auslastung).
**Fazit:** Kennzahlen zeigen die **Ansatzpunkte** – die Umsetzung muss aber **marktfähig** sein.`,

    "bwl/m01": R`**Definition:** Marketing ist eine **unternehmerische Denkhaltung**. Sie umfasst Analyse, Planung, Umsetzung und Kontrolle aller Aktivitäten, die durch **Ausrichtung am Kundennutzen** absatzmarktorientierte Unternehmensziele erreichen.
**Kernaussagen:**
1. **Denkhaltung statt Abteilung** – Marketing betrifft das ganze Unternehmen.
2. **Kundennutzen statt Produkteigenschaft** – „Der Kunde kauft keinen Bohrer, sondern ein Loch.“
3. **Unternehmensziele statt Selbstzweck** – Kundenorientierung ist Mittel, nicht Ziel.
**Duale Führungsfunktion:** Marketing ist eine Funktion bzw. Abteilung **und** das Leitkonzept der gesamten Unternehmensführung.`,

    "bwl/m02": R`Ein **Markt** besteht aus den aktuellen und potenziellen **Nachfragern** und **Anbietern** einer Leistung und ihren **Beziehungen** zueinander.
**Marktteilnehmer:**
1. **Nachfrager**
2. **Anbieter**
3. **Absatzmittler** – Handel, Plattformen
4. **Absatzhelfer** – Spedition, Zahlungsdienstleister
5. **Beeinflusser** – Bewertungen, Medien, Regulierung
Ein **Tausch** kommt zustande, wenn beide Seiten das Erhaltene höher bewerten als das Abgegebene.
**Warum ist der Absatzhelfer für die Logistik so wichtig?** Der **Zusteller** ist oft der **einzige persönliche Kontakt** zum Endkunden – der wirksamste Kontaktpunkt des Herstellers, den dieser aber nicht selbst kontrolliert. Deshalb sind **Lieferzeit und Zustellqualität Marketinginstrumente** (Place).`,

    "bwl/m03": R`**Verkäufer- vs. Käufermarkt:**
1. **Verkäufermarkt** (früher): Nachfrage > Angebot. Der Engpass ist die **Produktion** – Marketing ist nur Absatzorganisation.
2. **Käufermarkt** (heute): Angebot > Nachfrage. Der Engpass ist der **Kunde** → Marketing wird zur **Führungsfunktion**.
**Transaktions- vs. beziehungsorientiertes Marketing:**
1. **Transaktionsorientiert:** Fokus auf den **einzelnen Kaufakt**; Erfolgsmaß sind Abschluss und Reichweite (z. B. Impulskäufe).
2. **Beziehungsorientiert:** Fokus auf den **Beziehungszyklus**; Erfolgsmaß ist der **Kundenwert über die Zeit** – ein Stammkunde ist günstiger als ein Neukunde (z. B. Abo, B2B, E-Commerce).`,

    "bwl/m04": R`Das **strategische Dreieck** hat drei Bezugspunkte: **Unternehmen – Kunde – Wettbewerber**. Ein Wettbewerbsvorteil entsteht immer im Vergleich mit den Wettbewerbern – aus Sicht des Kunden.
Ein **Wettbewerbsvorteil** muss drei Bedingungen erfüllen:
1. Er muss für den Kunden **relevant** sein.
2. Er muss vom Kunden **wahrnehmbar** sein.
3. Er muss für das Unternehmen **nachhaltig/dauerhaft** sein – also schwer kopierbar.
Beispiel: eine verlässliche Zustellung im 2-Stunden-Fenster mit Live-Tracking – nicht zwingend der billigste Preis.`,

    "bwl/m05": R`1. **S-R-Modell:** betrachtet nur beobachtbare Größen – Reiz (Stimulus) → Reaktion. Es erklärt aber nicht, **warum dieselbe Anzeige bei verschiedenen Menschen unterschiedlich wirkt**.
2. **S-O-R-Modell:** Zwischen Reiz und Reaktion steht der **Organismus** mit nicht beobachtbaren, inneren Prozessen. Deshalb erklärt es das Verhalten besser.
**Einflussgrößen im „O“:**
- **Aktivierung & Emotion** – **Aktiviertheit** = allgemeine innere Erregung
- **Motive & Einstellungen**
- **Involvement** = themenbezogene Ich-Beteiligung
- **Erfahrung & Lernen**
**Folge:** Menschen reagieren auf denselben Reiz verschieden → eine **Segmentierung** ist nötig.`,

    "bwl/m06": R`Die vier Typen ergeben sich aus einer 2×2-Matrix aus **Involvement** (hoch/niedrig) und **Markenunterschieden** (groß/gering):
1. Hohes Involvement + große Markenunterschiede: **komplexes Kaufverhalten** – z. B. Auto, Immobilie, Wahl eines Kontraktlogistikers.
2. Hohes Involvement + geringe Unterschiede: **dissonanzreduzierendes Kaufverhalten** – z. B. Versicherung, Tablet.
3. Niedriges Involvement + große Unterschiede: **Variety Seeking** (Abwechslung suchen) – z. B. Wein, Snacks.
4. Niedriges Involvement + geringe Unterschiede: **habitualisiertes Kaufverhalten** (Gewohnheit) – z. B. Zahnpasta, Milch.
**Besonderheiten des B2B-Kaufs:**
- **Formalisierung** (Ausschreibungen)
- **Buying Center** – mehrere Personen entscheiden gemeinsam (Kollektiventscheidung)
- Fremdbestimmung, Anreize/Einsparziele und Compliance-Regeln`,

    "bwl/m07": R`**Forschungsarten:**
1. **Sekundärforschung:** vorhandene Daten auswerten – günstig, aber oft nicht passgenau oder aktuell.
2. **Primärforschung:** neue Daten erheben – passgenau und aktuell, aber teuer.
**Methoden der Primärforschung:**
1. **Befragung:** erfasst Gründe und Absichten – aber Menschen wissen nicht immer, warum sie handeln; online droht **Selbstselektion** (nur bestimmte Leute antworten).
2. **Beobachtung:** zeigt, was Menschen **tun** – aber nicht, warum.
3. **Experiment:** zeigt **Ursachen (Kausalität)** – ist aber aufwendig. Beispiel **A/B-Test**: Die Besucher eines Onlineshops werden zufällig auf zwei Versionen einer Seite verteilt; man vergleicht, welche mehr verkauft.`,

    "bwl/m08": R`**Begriffe:**
1. **Marktvolumen:** die tatsächlich abgesetzte Menge **aller** Anbieter.
2. **Marktpotenzial:** die maximal mögliche Absatzmenge aller Anbieter.
3. **Absatzvolumen:** die abgesetzte Menge **eines** Unternehmens.
4. **Marktanteil** = Absatzvolumen / Marktvolumen × 100.
**Rechnung:**
$$\text{Marktanteil} = \frac{4{,}2\ \text{Mio.}}{60\ \text{Mio.}} \cdot 100 = 7\,\%$$
$$\text{relativer Marktanteil} = \frac{\text{eigener MA}}{\text{MA des stärksten Wettbewerbers}} = \frac{7\,\%}{12\,\%} \approx 0{,}58$$
Ein relativer Marktanteil unter 1 heißt: Das Unternehmen ist kleiner als der stärkste Wettbewerber.
**Merke:** Den relevanten Markt **sachlich, räumlich und zeitlich** abgrenzen – nicht zu eng am eigenen Produkt.`,

    "bwl/m09": R`1. **SWOT-Analyse:** **Stärken und Schwächen = intern** (das Unternehmen selbst), **Chancen und Risiken = extern** (die Umwelt). Sie verbindet die Unternehmens- mit der Umweltanalyse.
2. **BCG-Matrix:** Die Achsen sind das **Marktwachstum** (senkrecht) und der **relative Marktanteil** (waagerecht). Vier Felder mit Normstrategien:
- **Question Marks:** hohes Wachstum, geringer Anteil → investieren oder aufgeben
- **Stars:** hohes Wachstum, hoher Anteil → investieren, ausbauen
- **Cash Cows:** geringes Wachstum, hoher Anteil → abschöpfen
- **Poor Dogs:** geringes Wachstum, geringer Anteil → desinvestieren
**Grenzen der BCG-Matrix:** **nur zwei Größen**, sie ignoriert Verbundeffekte zwischen Produkten, unterstellt einen typischen Lebenszyklus und erklärt nicht, **warum** ein Produkt dort steht.`,

    "bwl/m10": R`**Operationalisiertes Ziel** = **Zielinhalt + Ausmaß + Zeitbezug**. Beispiel: „Die Zahl der Neukunden in der Luftfracht um 15 % bis Ende 2027 steigern.“ (Inhalt: Neukunden Luftfracht · Ausmaß: +15 % · Zeit: bis Ende 2027)
**Zielarten:**
1. **Ökonomische Ziele:** Gewinn, Umsatz, Deckungsbeitrag, Marktanteil.
2. **Vorökonomische Ziele:** Bekanntheit, Image, Zufriedenheit, Weiterempfehlung.
3. **Ökologische und soziale Ziele:** z. B. CO₂-Reduktion, faire Arbeit.
**Zielbeziehungen:**
- **komplementär:** Ein Ziel fördert das andere.
- **neutral:** keine Wirkung aufeinander.
- **konkurrierend:** Ein Ziel behindert das andere – klassisch: niedrige Lieferkosten ↔ schnelle Lieferung.`,

    "bwl/m11": R`**Marktsegmentierung** = die Aufteilung eines heterogenen Gesamtmarkts in **intern homogene, untereinander verschiedene** Teilmärkte (Segmente), um sie differenziert zu bearbeiten.
**Anforderungen an Segmentierungskriterien:**
1. **Verhaltensrelevanz** – die wichtigste! Das Kriterium muss das Kaufverhalten erklären.
2. **Messbarkeit**
3. **Zugänglichkeit** – das Segment ist erreichbar.
4. **Handlungsfähigkeit** – es lassen sich Maßnahmen ableiten.
5. **Wirtschaftlichkeit** – der Nutzen ist größer als die Kosten.
6. **zeitliche Stabilität**
**Kriterien:** B2C: verhaltensorientiert, psychographisch, soziodemographisch, geographisch · B2B: Branche, Unternehmensgröße, Sendungsvolumen, Buying Center.
**Merke:** „Alle zwischen 18 und 29“ ist ein Merkmal, **kein Segment** – es fehlt die Verhaltensrelevanz.`
  });
})();

// =====================================================================
// 🧮 Mathe – Finanzmathematik (Abschreibung, Zinsen, Renten)
// =====================================================================
(function () {
  const R = String.raw;
  Object.assign(window.MUSTERLOESUNG, {
    "mathe/q01": R`Bei der **degressiven Abschreibung** wird jedes Jahr **derselbe Prozentsatz p vom Restwert** abgeschrieben.
**Restwert nach n Jahren** (A = Anschaffungswert):
$$R_n = A \cdot q^n \quad \text{mit} \quad q = 1 - \frac{p}{100}$$
Die **Abschreibungsbeträge sinken**, weil der feste Prozentsatz von einem immer kleineren Restwert berechnet wird.
**Abschreibung im Jahr k:**
$$a_k = R_{k-1} \cdot \frac{p}{100}$$
**Abschreibungssatz gesucht** – die n-te Wurzel ziehen:
$$q = \sqrt[n]{\frac{R_n}{A}} \quad \Rightarrow \quad p = (1 - q) \cdot 100$$
**Laufzeit gesucht** – n steht im Exponenten, also den **Logarithmus** anwenden:
$$n = \frac{\ln(R_n / A)}{\ln q}$$
Rechenbeispiel: A = 100.000 €, p = 20 % → q = 0,8. Nach 3 Jahren: $R_3 = 100.000 \cdot 0{,}8^3 = 51.200$ €. Abschreibung im 1. Jahr 20.000 €, im 2. Jahr 16.000 €, im 3. Jahr 12.800 € – die Beträge sinken.`,

    "mathe/q02": R`Bei der **Zinseszinsrechnung** werden die Zinsen am Jahresende zum Kapital addiert und im nächsten Jahr **mitverzinst** – „Zinsen auf Zinsen“.
**Grundformel:**
$$K_n = K_0 \cdot q^n \quad \text{mit} \quad q = 1 + \frac{p}{100}$$
**Startkapital gesucht (Abzinsen):**
$$K_0 = \frac{K_n}{q^n}$$
**Zinssatz gesucht:**
$$q = \sqrt[n]{\frac{K_n}{K_0}} \quad \Rightarrow \quad p = (q - 1) \cdot 100$$
**Laufzeit gesucht:**
$$n = \frac{\ln(K_n / K_0)}{\ln q}$$
Sonderfall **Verdopplung** ($K_n = 2 K_0$): $n = \frac{\ln 2}{\ln q}$ – das Startkapital kürzt sich weg.
Rechenbeispiel: 10.000 € zu 5 % für 10 Jahre → $K_{10} = 10.000 \cdot 1{,}05^{10} \approx 16.288{,}95$ €. Verdopplung bei 5 %: $n = \frac{\ln 2}{\ln 1{,}05} \approx 14{,}21$ Jahre.`,

    "mathe/q03": R`Bei **unterjähriger Verzinsung** werden die Zinsen **m-mal pro Jahr** gutgeschrieben (monatlich m = 12, vierteljährlich m = 4). Je Periode gibt es den Zins $\frac{p}{m}$, insgesamt gibt es $m \cdot n$ Perioden:
$$K_n = K_0 \cdot \left(1 + \frac{p}{100 \cdot m}\right)^{m \cdot n}$$
Der **effektive Jahreszins** liegt **über dem nominellen**, weil schon **während des Jahres Zinsen auf Zinsen** anfallen – die Zinsen aus dem Januar werden ab Februar mitverzinst.
**Effektiver Jahreszins:**
$$p^* = \left[\left(1 + \frac{p}{100 \cdot m}\right)^{m} - 1\right] \cdot 100$$
Rechenbeispiel: 6 % nominal, monatlich verzinst → $p^* = \left(1{,}005^{12} - 1\right) \cdot 100 \approx 6{,}17\,\%$.`,

    "mathe/q04": R`Die **stetige Verzinsung** ist der Grenzfall unendlich häufiger Verzinsung (**m → ∞**). Aus der unterjährigen Formel wird dann die e-Funktion:
$$K_n = K_0 \cdot e^{\frac{p}{100} \cdot n}$$
**Laufzeit gesucht** – mit ln umstellen:
$$n = \frac{\ln(K_n / K_0)}{p / 100}$$
Beispiel Verdopplung bei 6 %: $n = \frac{\ln 2}{0{,}06} \approx 11{,}55$ Jahre.
**Effektiver Jahreszins:**
$$p^* = \left(e^{p/100} - 1\right) \cdot 100$$
Beispiel: 7 % stetig → $p^* = \left(e^{0{,}07} - 1\right) \cdot 100 \approx 7{,}25\,\%$. Mehr kann man durch häufigeres Verzinsen nicht herausholen.`,

    "mathe/q05": R`Bei mehreren Phasen mit unterschiedlichen Sätzen werden die **Faktoren der Phasen hintereinander multipliziert**:
$$K_n = K_0 \cdot q_1^{n_1} \cdot q_2^{n_2} \cdot q_3^{n_3}$$
Bei der Abschreibung genauso, mit $q_i = 1 - \frac{p_i}{100}$:
$$R = A \cdot q_1^{n_1} \cdot q_2^{n_2} \cdot \ldots$$
Bei **unterjährigen Phasen** bekommt jede Phase ihr eigenes m und den Exponenten $m \cdot n$, z. B. $\left(1 + \frac{p_1}{100 \cdot m_1}\right)^{m_1 \cdot n_1}$.
**Laufzeit einer Phase gesucht:** alles Bekannte auf eine Seite bringen, dann den ln anwenden – z. B.:
$$n_3 = \frac{\ln\left(\frac{R}{A \cdot q_1^{n_1} \cdot q_2^{n_2}}\right)}{\ln q_3}$$
Rechenbeispiel: 10.000 € erst 2 Jahre zu 3 %, dann 3 Jahre zu 4 % → $K_5 = 10.000 \cdot 1{,}03^2 \cdot 1{,}04^3 \approx 11.933{,}68$ €.`,

    "mathe/q06": R`**Vergleich:** Fair vergleicht man die Angebote über den **effektiven Jahreszins** $p^*$ – der Nominalzins allein täuscht, weil die Banken unterschiedlich oft verzinsen:
$$p^* = \left[\left(1 + \frac{p}{100 \cdot m}\right)^{m} - 1\right] \cdot 100$$
**Wann ist ein Guthaben doppelt so hoch?** Gleiches $K_0$, gleiche Laufzeit n, Bank 2 ist die bessere:
$$K_0 \cdot q_2^n = 2 \cdot K_0 \cdot q_1^n$$
1. $K_0$ **kürzt sich weg**: $q_2^n = 2 \cdot q_1^n$
2. Durch $q_1^n$ teilen: $\left(\frac{q_2}{q_1}\right)^n = 2$
3. ln anwenden und nach n auflösen:
$$n = \frac{\ln 2}{\ln(q_2 / q_1)}$$
Bei unterschiedlichem m setzt man für q jeweils den **Jahresfaktor** $\left(1 + \frac{p}{100 \cdot m}\right)^m$ ein.
Rechenbeispiel: Bank 1 zahlt 2 %, Bank 2 zahlt 6 % (jährlich) → $n = \frac{\ln 2}{\ln(1{,}06 / 1{,}02)} \approx 18{,}02$ Jahre.`,

    "mathe/q07": R`Der **Rentenendwert (REW)** ist der Endwert einer Reihe **regelmäßiger, gleich hoher Einzahlungen E** – samt Zinseszins.
**Vorschüssig** (Einzahlung am **Anfang** jeder Periode):
$$K_n = E \cdot q \cdot \frac{q^n - 1}{q - 1}$$
**Nachschüssig** (Einzahlung am **Ende** jeder Periode):
$$K_n = E \cdot \frac{q^n - 1}{q - 1}$$
Vorschüssig bringt genau das **q-Fache**, weil jede Rate **eine Periode länger** verzinst wird.
Rechenbeispiel (Vorlesung): 500 € jährlich vorschüssig, 2,5 %, 15 Jahre → $K_{15} = 500 \cdot 1{,}025 \cdot \frac{1{,}025^{15} - 1}{0{,}025} \approx 9.190{,}11$ €. Nachschüssig wären es nur $\frac{9.190{,}11}{1{,}025} \approx 8.965{,}96$ €.`,

    "mathe/q08": R`**Rate E gesucht** – durch den Rentenfaktor teilen:
- vorschüssig: $E = \dfrac{K_n}{q \cdot \frac{q^n - 1}{q - 1}}$
- nachschüssig: $E = \dfrac{K_n}{\frac{q^n - 1}{q - 1}}$
**Laufzeit n gesucht** (nachschüssig) – erst $q^n$ allein stellen, dann ln:
1. $\frac{K_n}{E} = \frac{q^n - 1}{q - 1}$
2. Mit $(q - 1)$ malnehmen: $\frac{K_n}{E} \cdot (q - 1) = q^n - 1$
3. 1 addieren: $\frac{K_n}{E} \cdot (q - 1) + 1 = q^n$
4. ln anwenden und durch $\ln q$ teilen:
$$n = \frac{\ln\left(\frac{K_n}{E} \cdot (q - 1) + 1\right)}{\ln q}$$
**Vorschüssig:** zuerst durch $E \cdot q$ teilen (statt durch E), dann genauso weiter.
**Merke – die Falle:** Den ln nicht auf den ganzen Bruch anwenden – erst muss $q^n$ ganz allein stehen.
Rechenbeispiel: Ziel 10.000 €, 500 € nachschüssig, 2,5 % → $n = \frac{\ln(20 \cdot 0{,}025 + 1)}{\ln 1{,}025} = \frac{\ln 1{,}5}{\ln 1{,}025} \approx 16{,}42$ → nach **17 Jahren** ist das Ziel erreicht.`,

    "mathe/q09": R`**Ansatz:** Beide Banken haben dasselbe Startkapital $K_0$ und dieselbe Laufzeit n; Bank 2 ist die bessere ($p_1 < p_2$). Gesucht ist n, bei dem der Endbetrag der besseren Bank **dreimal so groß** ist:
$$K_0 \cdot q_2^n = 3 \cdot K_0 \cdot q_1^n$$
1. $K_0$ **kürzt sich weg**: $q_2^n = 3 \cdot q_1^n$
2. ln auf beiden Seiten: $n \cdot \ln q_2 = \ln 3 + n \cdot \ln q_1$
3. n-Terme zusammenfassen: $n \cdot (\ln q_2 - \ln q_1) = \ln 3$
4. Nach n auflösen:
$$n = \frac{\ln 3}{\ln q_2 - \ln q_1}$$
**Allgemein für das k-Fache:**
$$n = \frac{\ln k}{\ln q_2 - \ln q_1}$$
Bei **unterjähriger Verzinsung** steht statt $\ln q$ jeweils $m \cdot \ln\left(1 + \frac{p}{100 \cdot m}\right)$.
Rechenbeispiel: Bank 1 zahlt 2 %, Bank 2 zahlt 6 % → $n = \frac{\ln 3}{\ln 1{,}06 - \ln 1{,}02} \approx 28{,}56$ Jahre.
**Merke:** In deiner Mitschrift als „Klausur!“ markiert – die Herleitung Schritt für Schritt aufschreiben können.`
  });
})();
