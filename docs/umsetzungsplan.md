# Umsetzungsplan für Backbus

## Auslieferung und Ansichten

Die Klasse erhält einen Ordner mit `index.html` sowie den Unterordnern `spiel/` und `inhalt/`. Ein Doppelklick startet das vollständige Spiel offline. Alle Skripte und Stile nutzen relative Pfade. Klassische lokale Skripte liefern auch die Missionsdaten. So braucht der Schülerrechner weder Server noch Installation, Internet, Java-Laufzeit oder Übersetzungsschritt. Die Beispiele werden als Text angezeigt.

Die Startseite initialisiert `window.Backbus = {karten: {}, ofen: {}}` vor allen eingebundenen Skripten. Lokale Skripte mit `defer` laden zuerst die sechs Inhaltspakete, dann Begleitfigur, Fortschritt, Aufgabenansicht, Ofen und Karte, zuletzt den Einstieg. Die Begrüßung zeigt ein durchgespieltes Beispiel. Die Starttaste öffnet die frei begehbare 3D-Küche mit drei Arbeitsstationen und dem Backofen.

| Dauerhafter Bereich | Zuständigkeit |
|---|---|
| `#ansicht` | Einstieg, Küche oder Ofen zeigen den aktuellen Spielkontext. Die Ofenuhr bleibt während der Aufgabe sichtbar. |
| `#aufgabe` | Der gemeinsame Renderer zeigt jeweils genau einen Auftrag einschließlich Antwortmöglichkeiten oder Einrückungswerkzeug. Bei Ansichtswechsel oder Zeitablauf wird der alte Auftrag entfernt. |
| `#begleitung` | Mika bleibt im Bild. Eine sichtbare, per Tastaturbedienung erreichbare Aufgabenansicht und angekündigte Rückmeldungen ermöglichen das Spiel auch ohne Maus. |

Die Küche projiziert Wände, Möbel und Spielfigur aus 3D-Koordinaten auf eine lokale Canvas-Fläche. Mit den Pfeiltasten oder Richtungstasten unter der Küche läuft die Figur zur nächsten Station. Dort startet die Eingabetaste die nächste verfügbare Aufgabe. Die Stationsschaltflächen erlauben auch die Wiederholung gelöster Aufgaben. Bei reduzierter Bewegung entfällt die Schrittanimation. Anzeigen für Zeit und Fortschritt verwenden Text. Nur die aktive Ofenrunde braucht einen laufenden Timer.

## Gemeinsame Schnittstellen

| Schnittstelle auf `Backbus` | Vereinbarung |
|---|---|
| `karten.struktur`, `karten.namen`, `karten.doku` | Je drei Missionen. Reihenfolge bestimmt Sterne, Freischaltung und Belohnung. |
| `ofen.struktur`, `ofen.namen`, `ofen.doku` | 17, 17 und 16 Kurzmissionen. Lokale klassische Inhaltsskripte befüllen jeweils genau ein Array. |
| `zeigeAufgabe(mission, beiErfolg, beiRichtig?)` | Rendert in `#aufgabe`. Beim ersten richtigen Prüfen läuft optional `beiRichtig()` genau einmal. `beiErfolg()` läuft erst beim anschließenden „Weiter“, ebenfalls genau einmal. So zählt eine rechtzeitige Abgabe auch beim Lesen der Erfolgsblase. |
| `sage(text, stimmung)` | Zeigt Mikas Sprechblase mit der Stimmung `neutral`, `hinweis` oder `freude`. |
| `geloest`, `abschliessen(id)` | Sitzungsweiter `Set` eindeutiger Kartenmissions-IDs und idempotenter Abschluss. Die Karte leitet daraus Belohnungen und verfügbare Stationen ab. |
| `zeigeKarte()`, `starteOfen()` | Einstieg in die Küche bzw. eine neue Ofenrunde. Der Rundenzähler ist unabhängig vom Inventar der Lernkarten. |

**Missionsformat.** Jede Mission enthält die Texte `id`, `titel`, `auftrag`, `erfolg` und einen `typ`. Optional sind `code` für das Beispiel und `vorschau` für die Dokumentationsansicht nach Erfolg vorgesehen. Beide werden als Klartext gerendert. IDs haben im jeweiligen Paket eine zweistellige laufende Nummer, etwa `struktur-01` und `ofen-struktur-01`.

- `wahl` enthält `optionen` mit je `text`, `richtig` und `feedback`. Genau eine Option ist unter der Aufgabenstellung fachlich richtig. Alle Namensaufgaben verwenden diesen Typ.
- `einzug` enthält `zeilen` mit festem `text` sowie den ganzzahligen Tiefen `start` und `soll`. Eine Stufe entspricht vier Leerzeichen. Lernende ändern die Stufe pro Zeile. Leerzeilen bleiben fest. Klammern und Anweisungen bleiben beim Einrücken erhalten.

**Fortschritt.** Innerhalb eines geöffneten Spiels bleiben Zutaten und abgeschlossene Stationen beim Navigieren und nach jeder Ofenrunde erhalten. Erneutes Öffnen oder Neuladen beginnt eine neue Unterrichtsrunde. Das ist die gewählte Voreinstellung für 45 Minuten an gemeinsam genutzten Schulgeräten.

## Baufolge und Abnahme

1. Einstieg, Komponenten und Inhalte anhand der jeweiligen Aufgabenkarte umsetzen. Getrennte Dateien und die oben genannten Schnittstellen erlauben unabhängiges Arbeiten. Die genauen Voraussetzungen stehen im [Aufgabenindex](../TASKS.md).
2. Die sechs Inhaltsskripte gemeinsam prüfen. Erwartet werden neun Kartenmissionen, 50 unterschiedliche Ofenaufgaben, eindeutige Lösungen und verständliche Hilfen für jede Fehlentscheidung.
3. Das ausgelieferte Spiel mit lokal geöffneter HTML-Datei in Chrome, Brave und Firefox prüfen. Eine vollständige Route, einen Fehlversuch mit Hilfe, eine manuelle Einrückung per Tastatur und einen Ofenneustart nach Zeitablauf durchspielen. Den fünften Treffer kurz vor Ablauf auch dann zählen, wenn die Erfolgsblase noch offen ist.
4. Die technische Abnahme und den späteren Unterrichtsversuch getrennt protokollieren. Die Eignung von Zeitlimit und Backschwelle wird anhand der Erfahrungen mit der Klasse beurteilt.
