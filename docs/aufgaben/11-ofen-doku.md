# 11 · 16 Ofenaufgaben zur Dokumentation

**Auftrag.** Erstelle ausschließlich `inhalt/ofen-doku.js`. Das fünfminütige Finale des deutschen Offline-Spiels „Backbus“ mischt unabhängige Mini-Aufgaben für Klasse 11. Die Lernenden kennen Variablen und `if` und haben im Spiel ein einfaches Javadoc gesehen. Jede Antwort wird ausgewählt. Start sofort möglich.

**Inhalt.** Verteile 16 kurze Küchenbeispiele auf vier Entscheidungen mit je vier Aufgaben:

- Erkennen, wann der Code für sich spricht und ein Kommentar nur die sichtbare Operation wiederholt.
- Aus einer vorgegebenen Rezeptregel den hilfreichen Kommentar zum Grund einer Entscheidung auswählen.
- Einen Widerspruch zwischen Kommentar, Code und ausdrücklich genanntem Sollverhalten erkennen und den passenden Kommentar auswählen.
- Einen kurzen Javadoc-Ausschnitt zu Zweck, Parametern oder Rückgabewert einer Methode vervollständigen. Prüfe besonders die Zuordnung von `@param` und `@return` sowie Einheiten.

Jede Aufgabe soll eine eigene Begründung haben. Zeige nur die für diese Begründung nötigen Codezeilen. Die Antworten erscheinen als fertige Texte zur Auswahl.

**Lieferformat.** Das klassische Skript weist `Backbus.ofen.doku` ein Array mit den IDs `ofen-doku-01` bis `ofen-doku-16` zu. Die Startseite stellt `window.Backbus = {karten: {}, ofen: {}}` bereit. Jede Mission enthält die Texte `id, titel, auftrag, erfolg`, optional `code` als Java-Ausschnitt, `typ: 'wahl'` und `optionen` mit drei Einträgen `{text, richtig, feedback}`. Genau ein `richtig` ist `true`, die übrigen sind `false`. Zu jeder Option spricht Küchenfigur Mika einen kurzen deutschen Satz, der die fachliche Entscheidung erklärt oder einen neuen Versuch unterstützt.

**Abnahme.** Lade die Datei mit dem obigen leeren `Backbus` in einer lokalen Browser-Testseite. Prüfe 16 eindeutige IDs, drei Optionen und genau einen Treffer pro Aufgabe. Lies die richtigen Optionen gegen den Code und die genannte Rezeptregel. Die vier Javadoc-Lösungen müssen mit den jeweiligen Parametern, Einheiten und Rückgaben übereinstimmen.
