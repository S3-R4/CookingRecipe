# Mit dem Backbus durch Java

Die Lernenden machen ein kleines Rezeptprogramm für die nächste Person leichter lesbar. Am Stundenende können sie eine konkrete Verbesserung an Codegliederung, Benennung oder Dokumentation auswählen und begründen. Das Spiel ist auf Deutsch, einschließlich Aufträgen, Hilfen und Rückmeldungen. Die Java-Beispiele verwenden deutsche Bezeichner und die normalen Java-Schlüsselwörter.

## Eine Unterrichtsstunde

| Minuten | Station | Was die Klasse tut |
|---|---|---|
| 0–4 | Einstieg mit Mika | Ein gelöstes Beispiel lesen. An einem Methodenaufruf sehen, wie Argument, Parameter und Rückgabewert zusammenhängen. Variablen und `if` sind bekannt. |
| 4–13 | Teigküche | Blockgrenzen an Klammern erkennen. Einrückung selbst einstellen. Abstände und Leerzeilen als Lesehilfen beurteilen und einen einheitlichen Stil anwenden. |
| 13–22 | Vorratskammer | Für Klasse, Variable und Methode die passende Schreibweise wählen. Zweck, Einheit, angemessene Kürze und einheitliche Sprache bewerten. Am Aufruf passende Parameter- und Methodennamen erkennen. |
| 22–31 | Rezeptbuch | Überflüssige, begründende und veraltete Kommentare unterscheiden. Ein passendes Javadoc mit Zweck, `@param` und `@return` aus Vorlagen wählen und die zugehörige Dokumentationsansicht lesen. |
| 31–36 | Ofen | Bekannte Entscheidungen in kurzen gemischten Aufgaben anwenden. |
| 36–45 | Wechsel und Auswertung | Einen frischen Ausschnitt gemeinsam besprechen. „Welche Änderung hilft der nächsten Person beim Lesen, und warum?“ |

## Wie eine Station spielt

1. Auf der Karte wählt die Schülerin oder der Schüler eine freigeschaltete Haltestelle. Der Bus fährt dorthin. Ein bis drei Sterne zeigen die Schwierigkeit. Die drei Stationen einer Karte bauen aufeinander auf.
2. **Mika, die Küchenbegleitung, steht am Rand des Arbeitsbereichs.** Die Figur schaut zur Aufgabe und begrüßt die Lernenden, lenkt nach einem Fehlversuch den Blick auf eine konkrete Stelle und erklärt einen Erfolg. Auf schmalen Bildschirmen erhält Mika einen eigenen Platz am Rand. Code, Optionen und Schaltflächen bleiben zugänglich.
3. Die Lernenden wählen aus vorgegebenen Antworten. **Namen werden ausschließlich ausgewählt.** Bei Einrückungsaufgaben setzen die Lernenden die Tiefe jeder Codezeile selbst mit zeilenweisen Bedienelementen. Es gibt unbegrenzt Versuche. Hinweise und erneutes Probieren kosten weder Zutaten noch Zeit auf den drei Lernkarten.
4. Die erste erfolgreiche Lösung der zweiten Station gibt Streusel. Die dritte gibt Schokostückchen und die Kartenzutat. Die erste Station öffnet die nächste Haltestelle. Die drei Kartenzutaten sind Mehl, Butter und Zucker. Beim Wiederholen bleibt der Vorrat gleich.

**Beispiel für eine Namensmission.** „Diese Variable speichert die Backdauer in Minuten. Welcher Name macht Zweck und Einheit beim Lesen sichtbar?“ Zur Wahl stehen `intZeit`, `backzeitMinuten` und `backzeitSekunden`. Bei `intZeit` sagt Mika „Den Typ erkennst du schon an int. Woran würdest du sehen, ob 12 Minuten oder Sekunden gemeint sind?“ Bei der richtigen Antwort erklärt Mika, welche Verwechslung der Name verhindert.

**Beispiel für Dokumentation.** Ein Kommentar kann erklären, weshalb ein Rezept nussfrei bleiben muss. Ein Javadoc beschreibt für Aufrufende, was eine Methode erwartet und liefert. Javadoc ist selbst ein Dokumentationskommentar. Eine vorbereitete lokale Vorschau zeigt, wie die Angaben auf einer erzeugten HTML-Seite aussehen. Das Erzeugen mit dem JDK bleibt ein freiwilliger Unterrichtsausblick.

## Ofen und Erprobung

Alle drei Zutaten öffnen den Ofen. Pro Runde laufen fünf Minuten. Aus 50 unterschiedlichen Kurzaufgaben erscheint jede höchstens einmal. Die fünfte richtige Lösung backt den Keks fertig, je fünf weitere ergeben eine zusätzliche Verzierungsstufe. Vor Ablauf abgegebene richtige Antworten zählen sofort. Nach Ablauf sieht die Klasse das Ergebnis und kann mit allen Zutaten neu starten.

Neun Kernmissionen, fünf Minuten und die Schwelle von fünf Lösungen sind Entwurfswerte. Bei einem Unterrichtsversuch festhalten, wie viele Lernende alle Karten erreichen, wie lange sie für fünf Ofenaufgaben brauchen und wo Mikas Hinweise den zweiten Versuch erleichtern. Die fachliche Auswertung der Stunde findet auch statt, wenn jemand den Ofen nicht rechtzeitig erreicht.
