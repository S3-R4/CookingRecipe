# 08 · Drei Missionen für das Rezeptbuch

**Auftrag.** Erstelle ausschließlich `inhalt/rezeptbuch.js`. Die Dokumentationskarte des deutschen Offline-Spiels „Backbus“ hat neun Minuten für drei Aufgaben der 11. Klasse. Variablen und `if` sind bekannt. Alle Antworten sind vorgegeben. Start sofort möglich.

1. **Absicht erkennen.** Eine erklärungsbedürftige Entscheidung im Backcode erhält einen kurzen Kommentar zum Grund. Lasse ihn aus drei Kommentaren auswählen und stelle daneben eine selbsterklärende Zeile, die ohne Zusatz auskommt.
2. **Einen veralteten Kommentar berichtigen.** Zeige einen klaren Widerspruch zwischen Rezeptvorgabe, Code und altem Kommentar. Die Lernenden wählen die zutreffende Berichtigung. Die Aufgabenstellung muss eindeutig erkennen lassen, welches Verhalten beabsichtigt ist.
3. **Javadoc lesen und ergänzen.** Stelle Zweck, Parameter und Rückgabewert einer kleinen Methode knapp vor. Lasse den passenden Dokumentationskommentar mit `/** … */`, `@param` und `@return` auswählen. Gib in dieser Mission `vorschau` als vorformatierten Klartext für die vorbereitete HTML-Dokuansicht nach Erfolg mit. Zeige Methode, Beschreibung, Parameter und Rückgabe so, dass sich die Einträge wiederfinden lassen. Die Ansicht funktioniert ohne JDK.

**Lieferformat.** Ein klassisches Skript weist `Backbus.karten.doku` ein Array zu. Die Startseite stellt `window.Backbus = {karten: {}, ofen: {}}` bereit. IDs sind `doku-01` bis `doku-03` in der obigen Reihenfolge. Die Position bestimmt Schwierigkeit und Belohnung.

Eine Mission enthält die Texte `id, titel, auftrag, erfolg`, optional `code` als Java-Ausschnitt, `typ: 'wahl'` und `optionen` mit drei Einträgen `{text, richtig, feedback}`. Genau ein `richtig` ist `true`, die übrigen sind `false`. Schreibe für jede Auswahl eine deutsche Sprechblase von Küchenfigur Mika, die den Schülern hilft, die betreffende Code- oder Dokumentationsstelle zu lesen.

**Abnahme.** Lade die Datei mit dem obigen leeren `Backbus` in einer lokalen Browser-Testseite. Prüfe IDs, Aufgabenanzahl und genau einen Treffer je Aufgabe. Vergleiche zuletzt Methodenkopf, richtigen Javadoc-Kommentar und Vorschau auf Parameternamen, Einheit und Ergebnis. Die Vorschau enthält lesbaren Text und steht ausschließlich in Aufgabe drei.
