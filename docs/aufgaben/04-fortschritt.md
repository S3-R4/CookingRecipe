# 04 · Erfolgreiche Stationen merken

**Auftrag.** Halte den Fortschritt einer laufenden Unterrichtsrunde im Speicher. Drei Lernkarten haben je drei Stationen. Eine wiederholte Station soll beliebig oft spielbar sein, ohne eine zweite Belohnung auszulösen.

**Deine Datei:** `spiel/fortschritt.js`. Als klassisches Skript in der lokalen HTML-Datei geladen. Du brauchst nur das vorab initialisierte Objekt `window.Backbus`. Aufrufer ist die Kartenansicht.

- Lege `Backbus.geloest` als zunächst leeres `Set` an. Es enthält die eindeutigen String-IDs erfolgreich abgeschlossener Kartenmissionen.
- `Backbus.abschliessen(id)` trägt eine Missions-ID ein und liefert keinen Wert. Ein wiederholter Aufruf mit derselben ID behält denselben Fortschritt. Der Aufrufer übergibt die ID aus seinen Kartendaten.
- Die Ansicht berechnet Freischaltung, Zutaten und Extras aus diesem Set und der Reihenfolge der Kartendaten. Der Ofen führt seinen Punktestand für jede Backrunde separat. Beim erneuten Öffnen der HTML-Datei beginnt eine frische Unterrichtsrunde.

**Abnahme.** Lade das Skript in einem frischen lokalen Testdokument mit `window.Backbus = {}`. Prüfe mit `console.assert` zuerst die Größe null. Schließe `'struktur-01'` zweimal und `'struktur-02'` einmal ab. Das Set enthält zwei IDs und beide sind per `has` auffindbar. Ein neuer Seitenaufruf startet bei null.
