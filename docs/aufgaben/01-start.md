# 01 · Offline-Einstieg und Grundlayout

**Auftrag.** Baue den Einstieg für ein deutschsprachiges Java-Lernspiel einer 11. Klasse. Die Lernenden kennen Variablen und `if`. Sie öffnen `index.html` per Doppelklick. Alle Texte, Stile und Skripte kommen aus dem mitgegebenen Ordner.

**Deine Dateien:** `index.html`, `spiel/start.js`, `spiel/basis.css`. Du kannst sofort mit Platzhaltern im lokalen Test arbeiten. Für die vollständige Startprüfung müssen die unten genannten Skripte und Styles vorliegen.

- Setze `lang="de"`, UTF-8 und den mobilen Viewport. Lege drei dauerhafte Geschwisterelemente an: `#ansicht` für Einstieg, Karte oder Ofen, `#aufgabe` für die aktive Mission und `#begleitung` für die Figur Mika. Zu Beginn ist `#aufgabe` verborgen.
- Initialisiere im Dokument zuerst `window.Backbus = {karten: {}, ofen: {}}`. Binde danach lokale klassische Skripte mit `defer` in dieser Reihenfolge ein: `inhalt/teigkueche.js`, `inhalt/vorratskammer.js`, `inhalt/rezeptbuch.js`, `inhalt/ofen-struktur.js`, `inhalt/ofen-namen.js`, `inhalt/ofen-doku.js` und aus `spiel/` die Dateien `mika.js`, `fortschritt.js`, `aufgabe.js`, `ofen.js`, `karte.js`, `start.js`. Lade aus `spiel/` die Styles `basis.css`, `mika.css`, `aufgabe.css`, `karte.css` und `ofen.css`.
- Lass `start.js` in `#ansicht` ein bereits gelöstes Beispiel zeigen, etwa `int verdopple(int menge) { return menge * 2; }`. Zeige am Aufruf `verdopple(3)`, wo die 3 hineingeht und die 6 herauskommt. Mika begrüßt per `Backbus.sage(text, 'neutral')`. Eine Schaltfläche „Zur Karte“ ruft `Backbus.zeigeKarte()` auf.
- Reserviere im Grundlayout neben der Aufgabe einen sichtbaren Platz für Mika, auf schmalen Bildschirmen am Rand des Aufgabenbereichs. Wähle Systemschriften, gut lesbaren Code und sichtbare Tastaturfokusse. Der Einstieg benötigt weder Server noch Internet, Build-Schritt oder Java-Installation.

**Abnahme.** Öffne die HTML-Datei offline als lokale Datei in Firefox und einem Chromium-Browser. Prüfe Beispiel, Begrüßung und Aufruf der Karte per Tastatur. Die drei Hosts bleiben beim Übergang im DOM. Bei schmalem Fenster bleiben Text und Startknopf erreichbar. Für einen isolierten Vorabtest genügen zwei temporäre Funktionen für Begrüßung und Kartenwechsel.
