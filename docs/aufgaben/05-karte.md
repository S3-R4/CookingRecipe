# 05 · 3D-Küche, Stationen und Zutaten

**Auftrag.** Gestalte eine begehbare Backbus-Küche für eine deutsche 11. Klasse. Die Spielfigur erreicht Teigküche, Vorratskammer, Rezeptbuch und Backofen zu Fuß. Erfolge öffnen Aufgaben und liefern Zutaten für den Ofen.

**Dateien.** `spiel/kueche.js` zeichnet die 3D-Szene und bewegt die Figur. `spiel/karte.js` verbindet die Steuerung und Stationen mit den Lernaufgaben. `spiel/karte.css` gestaltet die Bedienelemente.

- `Backbus.zeigeKarte()` öffnet die Küche in `#ansicht` und schließt `#aufgabe`. Die Figur läuft mit den Pfeiltasten oder den Richtungstasten unter der Szene. Wände und Arbeitsflächen begrenzen die Bewegung. Bei der Rückkehr aus einer Aufgabe bleibt die Figur an ihrer Station.
- In Reichweite einer Station öffnet Enter die nächste verfügbare Aufgabe. Stationsschaltflächen erlauben es, gelöste Aufgaben zu wiederholen, und zeigen Schwierigkeit und Status. Gesperrte Stationen nennen die erste noch offene Voraussetzung.
- Die Arrays `Backbus.karten.struktur`, `.namen` und `.doku` geben die Lernreihenfolge vor. Eine Aufgabe ist verfügbar, sobald die vorherigen Aufgaben in `Backbus.geloest` stehen. `Backbus.zeigeAufgabe(mission, beiErfolg)` zeigt die gewählte Aufgabe. „Weiter“ schließt sie mit `Backbus.abschliessen(mission.id)` ab und öffnet die Küche erneut.
- Pro Themenstation gibt die zweite Aufgabe Streusel und die dritte Aufgabe Schokostückchen plus eine Grundzutat (Mehl, Butter bzw. Zucker). Sobald alle drei Zutaten vorliegen, öffnet die Interaktion am Backofen `Backbus.starteOfen()`.

**Abnahme.** Öffne `index.html` offline. Halte eine Pfeiltaste gedrückt und lasse sie los. Die Figur läuft nur beim Drücken und bleibt vor Arbeitsflächen stehen. Öffne beim ersten Besuch nur die erste Aufgabe mit Enter. Löse die drei Aufgaben der Teigküche. Der Vorrat zeigt Mehl, einmal Streusel und einmal Schokostückchen. Nun ist die Vorratskammer spielbar. Wiederhole eine abgeschlossene Aufgabe und prüfe, ob ihr Abschluss den Vorrat unverändert lässt. Löse alle neun Aufgaben und öffne am Backofen die Backrunde. Prüfe bei 360 CSS-Pixeln auch die Richtungstasten und Stationsschaltflächen.
