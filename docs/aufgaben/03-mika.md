# 03 · Küchenbegleitung Mika mit Sprechblase

**Auftrag.** Gestalte die eigene Küchenfigur Mika für einen deutschsprachigen Java-Lernbus der 11. Klasse. Mika beobachtet die Aufgabe sichtbar vom Bildschirmrand aus und reagiert mit einer Sprechblase auf Eingaben. Die Aufgabe bleibt auch bei langen Hinweisen bedienbar.

**Deine Dateien:** `spiel/mika.js`, `spiel/mika.css`. Sofort isoliert umsetzbar mit `window.Backbus = {}` und einem Element `#begleitung`. Dieses Element liegt als dauerhafter Nachbar von `#ansicht` und `#aufgabe` im Grundlayout. Einstieg, Aufgabenansicht und Ofen rufen deine API auf.

- Zeichne Mika mit lokalen, leichten Mitteln direkt in deinen Dateien. Gib der Figur eine eigene Silhouette, etwa eine Küchenazubine mit Halstuch und Teigschaber. Richte Blick oder Körper zum Aufgabenbereich. Mika und Sprechblase bleiben in Lernmissionen und im Finale sichtbar.
- Stelle `Backbus.sage(text, stimmung)` bereit. Der erste Aufruf erstellt Figur und Sprechblase, spätere Aufrufe aktualisieren dieselben Elemente. `neutral` begleitet den Auftrag, `hinweis` markiert einen Denkimpuls und `freude` ein Erfolgserlebnis. Nutze Mimik und kurze zugängliche Zustandsbezeichnungen. Die aufrufende Mission liefert den konkreten deutschen Wortlaut.
- Halte den Meldungstext als Text im DOM. Eine bestehende höfliche Live-Region kündigt Änderungen ohne Fokuswechsel an. Der Hinweis bleibt bis zur nächsten Meldung lesbar. Auf schmalen Bildschirmen bekommt Mika einen kompakten Randplatz ohne Überlagerung der Antwortknöpfe. Beachte reduzierte Bewegung, falls du animierst.

**Abnahme.** Rufe nacheinander alle drei Stimmungen mit kurzen und mehrzeiligen Sätzen auf. Es gibt genau eine sichtbare Figur und eine aktuelle Sprechblase. Die Figur reagiert erkennbar, auch ohne Farbwahrnehmung. Prüfe bei 360 CSS-Pixeln Breite und bei Tastaturbedienung, dass Mika, Meldung und aktive Antwort erreichbar bleiben und ein Hinweis den Fokus im Formular lässt.
