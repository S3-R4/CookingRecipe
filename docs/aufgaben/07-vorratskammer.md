# 07 · Drei Missionen für die Vorratskammer

**Auftrag.** Erstelle ausschließlich `inhalt/vorratskammer.js`. In dieser Karte des deutschen Offline-Spiels „Backbus“ hat die 11. Klasse neun Minuten, um verständliche Java-Namen auszuwählen. Variablen und `if` sind bekannt. Jede Antwort wird aus vorgegebenen Optionen gewählt. Start sofort möglich.

1. **Schreibweisen erkennen.** Führe `UpperCamelCase` für Klassen und `lowerCamelCase` für Variablen und Methoden an `Rezept`, `backzeitMinuten` und `berechneBackzeit` vor. Lasse die zur Rolle und Konvention passende Zusammenstellung wählen.
2. **Eine Größe benennen.** Gesucht ist die Backdauer in Minuten. Lasse zwischen Namen wie `backzeitMinuten`, `intZeit` und `t` wählen. Erkläre, was Einheit und Zweck vermitteln. Die Aufgabe nennt Deutsch als vereinbarte Sprache für eigene Namen im Rezept.
3. **Eine Methode vorhersagen.** Zeige eine kleine Methode und erkläre Parameter als Eingabe und `return` als Ergebnis. Lasse aus vollständigen Methodenköpfen wählen. Der treffende Kopf sagt, was berechnet wird, benennt die Eingabe sinnvoll und passt zum gezeigten Ergebnis. Leite die Auswahl aus dem Verhalten und dem vereinbarten Sprachstil her.

**Lieferformat.** Das klassische Skript weist `Backbus.karten.namen` ein Array zu. Die Startseite stellt `window.Backbus = {karten: {}, ofen: {}}` bereit. IDs sind `namen-01` bis `namen-03` in der obigen Reihenfolge. Die Position bestimmt Schwierigkeit und Belohnung.

Eine Mission enthält die Texte `id, titel, auftrag, erfolg`, optional `code` als Java-Ausschnitt, `typ: 'wahl'` und `optionen` mit drei Objekten `{text, richtig, feedback}`. Genau ein `richtig` ist `true`, die übrigen sind `false`. Schreibe für jede Auswahl eine kurze deutsche Sprechblase von Küchenfigur Mika. Bei einer falschen Wahl soll Mika die konkrete Lücke benennen, etwa „Woran erkennst du hier die Einheit?“.

**Abnahme.** Lade die Datei mit dem obigen leeren `Backbus` in einer lokalen Browser-Testseite. Prüfe Anzahl, IDs, drei Optionen und genau einen Treffer pro Aufgabe. Begründe bei jeder falschen Option mit dem angegebenen Kontext, warum sie schlechter passt. Zwei gleich gute Namen erfordern eine präzisere Frage oder eine andere Ablenkantwort.
