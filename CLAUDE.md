# Gedächtnis für Claude – „Julian lernt“

Diese Datei liest Claude Code zu Beginn jeder Sitzung automatisch. Hier steht, was über Sitzungen hinweg wichtig bleibt. Neue Erkenntnisse (Prof-Hinweise, fehlende Folien, Vorlieben) bitte hier ergänzen.

## Projekt
- Lern-Web-App für Julian (DHBW Mannheim, BWL – Spedition, Transport und Logistik, Kurs WSTL 26, 1. Semester).
- Statische Single-Page-App ohne Build: `index.html`, `css/`, `js/`. Online über GitHub Pages vom Branch `claude/learning-platform-flashcards-0yqok6` – nur dorthin pushen.
- Genutzt als Home-Bildschirm-App auf **iPad (mit Apple Pencil)** und **iPhone**. Alles auf Deutsch, einfache Sprache.
- Zustand im Browser (`localStorage`, Schlüssel `julian-lernen-v1`); der API-Key bleibt nur dort und geht nur an `api.anthropic.com`.

## Dateien
- `js/app.js` – gesamte Logik (Hash-Router, Ansichten). `js/ink.js` – Handschrift. `js/claude.js` – Claude-Anbindung.
- `js/decks/*.js` – Karteikarten je Ordner (`important: true` = prüfungsrelevant), `js/decks/klausur.js` – Klausuraufgaben, `js/mc/*.js` – Multiple-Choice-Antworten (erste = richtig, alle gleich lang und plausibel). Bei Schröder (`logistik-s.js`, `logistik-p.js`) stehen die MC-Antworten direkt in der Stapel-Datei.
- `js/lessons/*.js` – Lektionen (+ `priming.js`). Zu jeder Lektion entsteht automatisch ein Lernzettel – außer ein handgeschriebener Lernzettel nennt die Lektion in `lessons: [...]` (z. B. Schröder Teil 1). `js/lessons/logistik-s.js` (Schröder) wird nach den Schaubild-Dateien geladen und bringt sein Priming selbst mit.
- `js/lernfragen.js` – Lernfragen je Ordner: offizielle der Profs (`official: true`) + vermutete; `pts` = Kernpunkte der Musterantwort.
- `js/lernzettel.js` – handgeschriebene Lernzettel für Blöcke ohne Lektion (Stil: Kopfband, nummerierte Abschnitte, Tabellen, gelbe Merke-Kästen – wie Julians VBL-Lernzettel).
- `js/schaubilder.js` – Schaubild-Bausteine (`SB.matrix/tree/chain/bars/conflicts/bell/profile/hub/temple/gantt/plot`, Grundformen in `SB.u`) + fertige Schaubilder `SB.S` (Schröder Teil 1), `SB.B` (Bahn), `SB.K` (KV), `SB.P` (KEP); `js/schaubilder-pl.js` = `SB.PL` (Schröder Teil 2 Produktionslogistik, 45 Schaubilder).
- `js/lz-plus.js` – Zusatz für die Lernzettel aus Lektionen: je Lektion `sum` (30-Sekunden-Zusammenfassung) und `after["Überschrift"]` = Schaubilder `{ fig, t, read }`.
- **Julians Wunsch (Nov. 2026):** Lernzettel mit **vielen Schaubildern + Erklärung** („So liest du das“), damit man die Sachen versteht – gilt für **alle** Lernzettel, auch neue. Jedes Schaubild bekommt einen Titel und eine Lese-Erklärung; Texte dürfen sich nicht mit Linien überschneiden (vorher per Screenshot prüfen, auch dunkel und 390 px).
- **Erklärung + 2× aufschreiben beim Vergleichen (Julians Wunsch, Dez. 2026):** Er will beim Vergleichen **nicht auf eine PDF verwiesen werden**, sondern die Erklärung **direkt dort** lesen und die Antwort danach **2× nochmal aufschreiben** (1× mit Blick auf die Erklärung, 1× aus dem Kopf – dann ist alles zugedeckt) und jedes Mal direkt mit den Kernpunkten vergleichen. `js/erklaerungen.js` = `window.ERKLAERUNG["ordner/lernfrage"] = { s: ["Lernzettel-ID|Überschrift", …], x: [Lernzettel-Blöcke] }` (`s` = passende Lernzettel-Abschnitte, `x` = eigene Erklärung, wenn kein Abschnitt alle Kernpunkte erklärt). **Jede neue Lernfrage braucht dort einen Eintrag** (alle Kernpunkte müssen in der Erklärung vorkommen); Überschriften müssen exakt stimmen – nach dem Umbenennen eines Lernzettel-Abschnitts prüfen.
- **Musterlösung je Lernfrage (Julians Wunsch, Dez. 2026):** Nicht nur Erklärung, sondern eine **ausformulierte Musterlösung** – „das, was ich am Ende perfekt wissen muss“. `js/musterloesungen.js` = `window.MUSTERLOESUNG["ordner/lernfrage"]` = Text als `String.raw`-Template (`R`) (je Zeile: Absatz · `1. …` nummeriert · `- …` Aufzählung · `$$…$$` allein auf der Zeile = Formel · Zeile mit `Beispiel`/`Rechenbeispiel` = Beispielkasten · `**Fazit:**`/`**Merke:**` = gelber Kasten · `**fett**`, `$Formel$`). Sie steht beim Vergleichen unter der Erklärung; das 1. Mal schreibt Julian sie ab, das 2. Mal aus dem Kopf (dann zugedeckt, beim Vergleichen steht sie neben seiner Antwort). **Jede neue Lernfrage braucht eine Musterlösung** mit allen Kernpunkten (keine erfundenen Fakten; Rechnungen nachrechnen, `%` in Formeln als `\%`, kein `€` in Formeln).
- **Originalfolie (optional):** Unter der Erklärung lässt sich „🖼️ Originalfolie ansehen“ aufklappen – nur wenn die PDF schon auf dem Gerät liegt, sonst erscheint nichts (kein „PDF auswählen“ mehr bei der Frage). `js/folien.js` = nur die Zuordnung: `sets` (Foliensatz → Ordner, Name, Dateiname, Seitenzahl, `fol` = Foliennummer je PDF-Seite) und `map` (`"ordner/lernfrage": "satz:seite,seite"`, PDF-Seiten). `js/folien-view.js` zeigt die PDFs mit pdf.js (`vendor/pdfjs`, Legacy-Build 3.11, wird erst bei Bedarf geladen).
  **Die Folien der Profs NIE ins Repo legen** – es ist öffentlich. Julian wählt die PDFs einmal pro Gerät aus (⚙️ Mehr → 📑 Folien), sie liegen nur in IndexedDB `julian-folien`; erkannt werden sie an Seitenzahl + Dateiname.
  **Jede neue Lernfrage braucht einen Eintrag in `map`**, jeder neue Foliensatz ein Set (Dateiname + Seitenzahl genau wie Julians PDF). Seiten per `pdftotext` je Seite suchen und von Hand prüfen; die erste Seite ist die, mit der die Erklärung beginnt.
- Bei **jeder** Änderung an js/css die Cache-Version `?v=…` in `index.html` überall erhöhen.

## Regeln für Inhalte (Julian wünscht sich ausdrücklich nur prüfungsrelevante Fragen)
1. **Lernfragen/Lernziele der Profs haben oberste Priorität** – der Prof sagt: wer sie sicher beantworten kann, ist perfekt vorbereitet. Jede offizielle Lernfrage bekommt eine Musterantwort mit Kernpunkten. Julian (Nov. 2026): Genau diese Lernziele soll die App ihm beibringen – je Lernziel eine Lernfrage mit Musterantwort, mindestens eine ⭐-Karte und eine Erklärung in der Lektion.
   **Keine vagen Aufgaben** (Julian war enttäuscht von „Erklär: Der Einkauf als Hebel“ – „Was willst du denn hören?“): Jede Aufgabe/Frage in der App muss konkret sagen, was gefragt ist und was in die Antwort gehört (Teile der Frage, Operator, Anzahl Kernpunkte). Der Erklär-Schritt (Feynman) nutzt deshalb die Lernfragen der Lektion (`ref` = Lektion) samt „So sieht eine gute Antwort aus“ (`fyGuide` in app.js); neue Lektionen brauchen also immer passende Lernfragen mit `ref`.
2. Danach Übungen auf den Folien und Julians Notizen („wichtig“, „Klausurfrage“, „Folie X nochmal angucken“).
3. Keine Fragen zu Zitaten, Autoren/Literaturlisten, Jahreszahlen, Verordnungsnummern, Farben, Organisatorischem oder Zahlen-Trivia – außer der Prof hebt es hervor.
4. Fragen konkret und prüfungsnah stellen (Operatoren nennen, erläutern, abgrenzen, berechnen, beurteilen).
5. Julians Handschrift-Notizen in den GoodNotes-PDFs genau lesen (Seiten als Bild rendern) – dort stehen Prof-Hinweise.

## Fächer, Prüfungen, Quellen
| Ordner | Prüfung | Teile / Dozenten | Stand |
|---|---|---|---|
| `logistik` Grundlagen & Funktionen der Logistik | 7. Jan. | Nehm (Grundlagen, 20 Lernfragen Folie 64) · **Schröder** (Teil 1 Beschaffungslogistik, 48 Lernziele · Teil 2 Produktionslogistik, Folien 121–266, 47 Lernziele, Stapel `p-kosten`, `p-grundlagen`, `p-systeme`, `p-pps`, `p-lean`) | Schröder Teil 3 Distributionslogistik fehlt noch |
| `bwl` Grundlagen der BWL | 11. Jan. | von Medem (BWL, 80 Min.) · Stenger (Marketing, 40 Min.) | nur BWL-Block 1–2 vorhanden, Blöcke 3–10 fehlen |
| `mathe` Mathematik & Statistik | 13. Jan. | Finanzmathematik 2.1–2.3.1 (Abschreibung, Zinseszins, unterjährig/stetig, Rentenrechnung) – Mitschrift vom 11.11. | Tilgungsrechnung (Rest von 2.3) und Statistik fehlen noch |
| `vbl1` VBL 1 | 15. Jan. | Nehm (Spedition, 21 Lernfragen Folie 51) · Hasselberg (Straße/Europa) · Bahnverkehr (Dräger, Hanisch, Hackelberg) · KV · KEP | **KV- und KEP-Foliensätze fehlen** – bisher nur Julians Notizen; Zuordnung Bahn/KV/KEP zu VBL 1 von Julian noch zu bestätigen |

Schröder Largest Candidate Rule: In der Vorlesung zählt eine Aufgabe als zulässig, wenn ihre Vorgänger in einer **früheren** Station liegen (Folie 185: 9 Stationen, E ≈ 0,62) – so in der App erklärt.

Wichtige Prof-Hinweise aus Notizen: Logistik „Klausurfrage: Umsatz KEP-Bereich“, „Folie 21 nochmal angucken“ · Schröder: ABC-Analyse „verstehen, aber keine Klausurfrage“, Nutzwert-Rechenbeispiel „nicht klausurrelevant“, Folie 78 (z-Wert/Φ) „ganz wichtig“ · Bahn: Trassen, Lastgrenze, Privatgüterwagen „wichtig“, AVV/RIV „sehr wichtig“ · KEP: Quelle BIEK wichtig, Folie 21 Überschrift, Folie 41, Folie 63. · Mathe: Bankvergleich „Endbetrag der besseren Bank dreimal so groß – allgemeine Formel für n“ = **„Klausur!“**

## Arbeitsweise
- Neue Folien: Text mit `pdftotext` holen, Handschrift-Seiten als Bild ansehen, dann einarbeiten: Lernfragen → Lernzettel (mit Schaubildern + „So liest du das“) → Karteikarten + MC → (Lektion + Einträge in `js/lz-plus.js`) → Erklärung je Lernfrage in `js/erklaerungen.js` → Musterlösung je Lernfrage in `js/musterloesungen.js` → Folien-Zuordnung in `js/folien.js` → README.
- Vor dem Push mit Playwright prüfen (iPhone 390 px, iPad 1194 px, hell/dunkel, keine JS-Fehler, kein seitliches Scrollen).
- Commit-Nachrichten auf Deutsch; keine Modellnamen in Dateien.
