# 02 · Auswahl und Einrückung bedienen

**Auftrag.** Erstelle für ein deutsches Java-Lernspiel der Klasse 11 eine gemeinsame Missionsansicht. Namen wählen die Lernenden aus vorgegebenen Antworten. Bei Einrückungsaufgaben setzen sie die Tiefe jeder Codezeile selbst.

**Deine Dateien:** `spiel/aufgabe.js`, `spiel/aufgabe.css`. Sofort mit einem Testelement `#aufgabe` und einer Ersatzfunktion `Backbus.sage(text, stimmung)` umsetzbar. Der Einstieg erstellt `window.Backbus` und die dauerhaften Hosts. Karte und Ofen rufen deine Funktion auf.

**Vertrag.** `Backbus.zeigeAufgabe(mission, beiErfolg, beiRichtig?)` ersetzt und öffnet `#aufgabe`, setzt den Fokus auf den Aufgabentitel und liefert keinen Wert. Beide Rückrufe haben keine Argumente. `beiRichtig` läuft optional genau einmal beim ersten richtigen Prüfen. `beiErfolg` läuft genau einmal beim anschließenden „Weiter“. Ein neuer Aufruf startet eine frische Mission.

- Gemeinsam sind `id`, `titel`, `auftrag`, optional `code` als Text, `typ` und `erfolg` als Feedbacktext. Optional enthält `vorschau` einen lesbaren Dokumentationstext, den du nach richtiger Lösung als kleine Dokuseite anzeigst. Zeige Inhalte als Text, auch Java-Vergleiche wie `a < b`.
- Bei `typ: 'wahl'` enthält `optionen` Objekte mit `text`, `richtig` (Boolean) und `feedback`. Eine Antwort ist richtig. Biete beschriftete Einfachauswahl und „Prüfen“. Nach einem Fehler spricht Mika den Hinweis dieser Option. Die Auswahl bleibt änderbar.
- Bei `typ: 'einzug'` enthält `zeilen` Objekte mit festem `text` und ganzzahligen Tiefen `start` und `soll`. Baue je nichtleerer Zeile zwei per Maus und Tastatur erreichbare Schaltflächen für eine Stufe hinein oder hinaus. Eine Stufe entspricht vier Leerzeichen, Minimum null. Leerzeilen bleiben fest. Prüfe alle nichtleeren Zeilen. Bei einem Fehler nennt Mika die erste abweichende Zeilennummer und verweist auf den zugehörigen Block. Die bisherigen Eingaben bleiben erhalten.
- Verwende `Backbus.sage(text, 'neutral'|'hinweis'|'freude')` für Auftrag, Hilfe und Erfolg. Bei richtiger Auswahl kombiniere das Feedback der Option und `erfolg` in einer Meldung. Sperre die Eingabe vor dem Rückruf, zeige „Weiter“ und entwerte dessen Aktion vor dem Navigieren. Bildschirm und Rückrufe dürfen auf Mehrfachklicks nur einmal reagieren.

**Abnahme.** Teste je eine Wahl- und Einrückungsmission per Tastatur. Prüfe eine leere Auswahl, zwei Fehlversuche, anschließend richtige Lösung und Doppelklick auf „Weiter“. Zähler für beide Rückrufe stehen am Ende je auf eins. Vor „Weiter“ steht nur der Zähler für `beiRichtig` auf eins. Prüfe sichtbare Javadoc-Vorschau, feste Leerzeile und eine Folgemission ohne alten Eingabestand.
