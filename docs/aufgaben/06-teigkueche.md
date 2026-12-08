# 06 · Drei Missionen für die Teigküche

**Auftrag.** Erstelle ausschließlich `inhalt/teigkueche.js`. Die erste Karte des deutschen Offline-Spiels „Backbus“ hat neun Minuten für drei Aufgaben. Klasse 11 kennt Variablen und `if`. Start sofort möglich.

1. **Klammern lesen** (`wahl`). Zeige einen kurzen Ausschnitt mit einer Anweisung im `if` und einer nach der schließenden Klammer. Frage, welche Anweisung auch bei falscher Bedingung ausgeführt wird. Erkläre das an der Blockgrenze.
2. **Einrückung reparieren** (`einzug`). Die Lernenden rücken jede Zeile eines Rezepts selbst ein. In der Startfassung sieht eine Anweisung hinter der schließenden Klammer aus, als gehöre sie noch zum `if`. Die Lernenden stellen anhand der Klammern die richtige Tiefe ein. Zeige die vereinbarte Regel im Auftrag: vier Leerzeichen je Blockebene.
3. **Zwei Arbeitsschritte gliedern** (`einzug`). Lasse einen kurzen Ausschnitt mit zwei Blöcken selbstständig einrücken. Eine vorgegebene Leerzeile gruppiert Vorbereitung und Backen. Der Erfolgstext zeigt am Beispiel, wie gleiche Einrückung, Abstände und Leerzeilen das Lesen erleichtern.

**Lieferformat.** Ein klassisches Skript weist `Backbus.karten.struktur` ein Array mit diesen drei Missionen in dieser Reihenfolge zu. Die Startseite stellt `window.Backbus = {karten: {}, ofen: {}}` bereit. IDs sind `struktur-01` bis `struktur-03`. Die Position bestimmt Schwierigkeit und Belohnung.

- Pflichtfelder je Mission: `id, titel, auftrag, typ, erfolg`. Alle außer dem festgelegten Typ sind Texte. `code` ist ein optionaler Java-Ausschnitt als Text.
- Bei `typ: 'wahl'` enthält `optionen` drei Einträge mit `text`, `richtig` (Boolean) und `feedback`; genau eine Antwort passt. Jede Rückmeldung stammt von der Küchenfigur Mika und erklärt die Auswahl oder lenkt den nächsten Versuch.
- Bei `typ: 'einzug'` enthält `zeilen` feste Codezeilen als `{text, start, soll}`. Text beginnt ohne Einrückung. Start- und Zielstufe sind ganze Zahlen ab null, eine Stufe entspricht vier Leerzeichen. Eine feste Leerzeile hat leeren Text und Stufe null. Die Oberfläche prüft nur die Einrückung.

**Abnahme.** Lade das Skript mit dem obigen leeren `Backbus` in einer lokalen Browser-Testseite. Prüfe IDs, Reihenfolge, genau eine richtige Wahl und für beide Einrückungen mindestens eine Zeile mit `start !== soll`. Lies beide Zielfassungen mit je vier Leerzeichen pro Stufe: Die Klammern und die sichtbaren Blockgrenzen müssen übereinstimmen.
