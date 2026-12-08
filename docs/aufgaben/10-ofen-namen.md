# 10 · 17 Ofenaufgaben zur Namenswahl

**Auftrag.** Erstelle ausschließlich `inhalt/ofen-namen.js`. Im fünfminütigen Finale des deutschen Offline-Spiels „Backbus“ bekommt die 11. Klasse unabhängige Mini-Aufgaben. Eigene Variablen-, Klassen-, Parameter- und Methodennamen werden ausschließlich per Auswahl beantwortet. Vorwissen sind Variablen, `if` und die Unterscheidung zwischen Methodeneingabe und Ergebnis aus der vorigen Karte. Start sofort möglich.

**Inhalt.** Erstelle vier Aufgaben zur Schreibweise von Klassen, Methoden und Variablen, fünf zu Zweck, Kürze, Einheit und überflüssigen Typkürzeln, drei zur Sprachkonsistenz und fünf zur Passung von Methodenkopf und Verhalten. Kurze Küchenbeispiele sollen jeweils eine andere Entscheidung verlangen. Nenne Ziel, Rolle, Sprache oder Einheit, wenn sie über die Lösung entscheiden. Auch ein knapper Name kann im passenden Kontext treffend sein.

**Lieferformat.** Das klassische Skript weist `Backbus.ofen.namen` ein Array mit den IDs `ofen-namen-01` bis `ofen-namen-17` zu. Die Startseite stellt `window.Backbus = {karten: {}, ofen: {}}` bereit.

Eine Mission enthält die Texte `id, titel, auftrag, erfolg`, optional `code` als kurzer Java-Ausschnitt, `typ: 'wahl'` und `optionen` mit drei Objekten `{text, richtig, feedback}`. Genau ein `richtig` ist `true`, die übrigen sind `false`. Küchenfigur Mika gibt zu jeder Auswahl in einer kurzen deutschen Sprechblase Feedback. Schreibe bei falschen Optionen einen Hinweis auf das konkrete Problem, etwa die fehlende Einheit. Verteile die richtige Auswahl über die Antwortpositionen.

**Abnahme.** Lade das Skript mit dem obigen leeren `Backbus` in einer lokalen Browser-Testseite. Prüfe 17 eindeutige IDs, durchgehend `wahl`, je drei unterschiedliche Optionen und genau einen richtigen Treffer. Löse jede Aufgabe allein aus ihrem Auftrag und Beispiel. Ersetze gleichwertige Alternativen oder ergänze das fehlende Entscheidungskriterium.
