# 09 · 17 Ofenaufgaben zur Codestruktur

**Auftrag.** Erstelle ausschließlich `inhalt/ofen-struktur.js`. Im fünfminütigen Finale des deutschen Offline-Spiels „Backbus“ bekommt die 11. Klasse kurze, einzeln lösbare Aufgaben in wechselnder Reihenfolge. Variablen und `if` sind bekannt. Start sofort möglich.

**Inhalt.** Schreibe 17 verschiedene Mini-Aufgaben: fünf zur Zugehörigkeit von Anweisungen zu Blöcken, vier zur konsistenten Formatierung, vier zum Gruppieren durch Leerraum und vier zur manuellen Einrückung. Formuliere für Stilentscheidungen den vereinbarten Rezeptstil im jeweiligen Auftrag. Verwende kurze Küchenbeispiele, in denen sich eine Entscheidung auf einen Blick prüfen lässt. Wechsle das Problem zwischen Aufgaben; das bloße Umbenennen einer Zutat erzeugt keine neue Aufgabe.

**Lieferformat.** Das klassische Skript weist `Backbus.ofen.struktur` ein Array mit den IDs `ofen-struktur-01` bis `ofen-struktur-17` zu. Die Startseite stellt `window.Backbus = {karten: {}, ofen: {}}` bereit. Auswahl und Wertung übernimmt das Spiel.

- Pflichtfelder: `id, titel, auftrag, typ, erfolg`. Ergänze bei Bedarf `code` als kurzen Java-Ausschnitt. Sämtliche sichtbaren Texte sind deutsch.
- Die 13 Auswahlaufgaben verwenden `typ: 'wahl'` und `optionen` mit drei Objekten `{text, richtig, feedback}`. Genau eine Antwort erhält `richtig: true`, die anderen erhalten `false`. Jede Option hat eine konkrete deutsche Rückmeldung für die Sprechblase von Küchenfigur Mika.
- Bei den vier Aufgaben mit `typ: 'einzug'` stellen die Lernenden die Einrückung selbst ein. `zeilen` enthält feste Zeilen als `{text, start, soll}`. Der Text beginnt ohne Einrückung. Stufen sind ganze Zahlen ab null und entsprechen je vier Leerzeichen. Eine feste Leerzeile hat leeren Text und Stufe null.

**Abnahme.** Lade das Skript mit dem obigen leeren `Backbus` in einer lokalen Browser-Testseite. Prüfe 17 eindeutige IDs und 13 Auswahlaufgaben mit genau einer richtigen Option. Für jede der vier Einrückungen unterscheiden sich Start und Ziel in mindestens einer Zeile. Prüfe die Blockzugehörigkeit aller Lösungen anhand der Klammern.
