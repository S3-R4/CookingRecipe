# 13 · Missionsdaten prüfen

**Auftrag.** Schreibe ausschließlich `tests/daten.cjs`. Der Test prüft die tatsächlichen Missionsdaten des offline spielbaren deutschen Java-Lernspiels. Nutze die Node-Standardbibliothek. Die Klasse startet weiterhin nur die HTML-Datei.

**Eingabe.** Nach Aufgaben 06–11 liegen diese klassischen Skripte unter `inhalt/`. Lege in einem gemeinsamen `node:vm`-Kontext `window` als Alias des globalen Objekts und `Backbus = {karten: {}, ofen: {}}` an. Lade alle sechs Dateien. Löse ihre Pfade relativ zur Testdatei auf.

| Datei | Array unter `Backbus` | Erwartete IDs in Reihenfolge |
|---|---|---|
| `teigkueche.js` | `karten.struktur` | `struktur-01` bis `struktur-03` |
| `vorratskammer.js` | `karten.namen` | `namen-01` bis `namen-03` |
| `rezeptbuch.js` | `karten.doku` | `doku-01` bis `doku-03` |
| `ofen-struktur.js` | `ofen.struktur` | `ofen-struktur-01` bis `ofen-struktur-17` |
| `ofen-namen.js` | `ofen.namen` | `ofen-namen-01` bis `ofen-namen-17` |
| `ofen-doku.js` | `ofen.doku` | `ofen-doku-01` bis `ofen-doku-16` |

**Prüfungen.** Verlange exakt diese IDs, Mengen und Reihenfolgen. Prüfe je Mission die nichtleeren Texte `titel`, `auftrag` und `erfolg`. Die optionalen Felder `code` und `vorschau` sind Zeichenketten.

- Bei `typ: 'wahl'` gibt es genau drei unterschiedliche Antworttexte in `optionen`. Jede Option enthält `text`, `richtig` als Boolean und ein eigenes nichtleeres `feedback`. Genau eine Option ist richtig. Die beiden Namenspakete bestehen ausschließlich aus Wahlaufgaben.
- Bei `typ: 'einzug'` enthält `zeilen` feste Codezeilen mit `text` als Zeichenkette und den ganzzahligen, nichtnegativen Einrückungsstufen `start` und `soll`. Eine Stufe entspricht vier Leerzeichen. Eine feste Leerzeile hat leeren Text und für beide Stufen den Wert null. Mindestens eine Zeile braucht eine Änderung. Die Strukturkarte enthält zwei solche Aufgaben, das Strukturpaket für den Ofen vier. In der dritten Rezeptbuchmission ist eine nichtleere Javadoc-Vorschau erforderlich. Weise unbekannte Typen zurück.

**Fertig, wenn** `node tests/daten.cjs` im Projekt mit den fertigen Daten erfolgreich endet und neun Kartenmissionen sowie 50 Ofenaufgaben meldet. Probiere einen doppelten richtigen Antwortwert und eine fehlende Ofen-ID in einer temporären Kopie aus. Beide müssen einen Fehlerstatus mit Fundstelle liefern. Halte den Test unabhängig von Browser, Netzwerk und Paketinstallation.
