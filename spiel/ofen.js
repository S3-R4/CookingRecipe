(() => {
  const backbus = window.Backbus;

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function knopf(text, aktion) {
    const button = element('button', text);
    button.type = 'button';
    button.addEventListener('click', aktion, { once: true });
    return button;
  }

  backbus.starteOfen = function () {
    const ansicht = document.getElementById('ansicht');
    const aufgabe = document.getElementById('aufgabe');
    const bereich = element('section');
    bereich.className = 'backbus-ofen';
    const titel = element('h2', 'Am Backofen');
    titel.tabIndex = -1;
    bereich.append(
      titel,
      element('p', 'Du hast fünf Minuten. Mit fünf richtigen Lösungen backst du einen Keks. Je fünf weitere Lösungen bringen eine Verzierung.'),
      knopf('Backrunde starten', backen),
      knopf('Zur Karte', () => backbus.zeigeKarte()),
    );
    ansicht.replaceChildren(bereich);
    titel.focus();
    backbus.sage('Wenn du bereit bist, starte die Backrunde.', 'neutral');

    function backen() {
      if (!bereich.isConnected) return;
      const { struktur, namen, doku } = backbus.ofen;
      const stapel = [...new Map([...struktur, ...namen, ...doku].map((mission) => [mission.id, mission])).values()];
      for (let i = stapel.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [stapel[i], stapel[j]] = [stapel[j], stapel[i]];
      }

      const uhr = element('p');
      uhr.setAttribute('role', 'timer');
      const punktestand = element('p');
      const symbol = element('span');
      symbol.className = 'ofen-gebaeck';
      symbol.setAttribute('aria-hidden', 'true');
      const zustand = element('span');
      const gebaeck = element('p');
      gebaeck.append(symbol, zustand);
      bereich.replaceChildren(titel, uhr, punktestand, gebaeck);

      let punkte = 0;
      let beendet = false;
      let aktiveMission;
      const frist = Date.now() + 300_000;
      const timer = setInterval(pruefeZeit, 250);
      aufgabe.addEventListener('submit', pruefeAbgabe, true);
      pruefeZeit();
      zeigeBackfortschritt();
      naechsteAufgabe();

      function zeigeBackfortschritt() {
        const verzierungen = Math.max(0, Math.floor(punkte / 5) - 1);
        punktestand.textContent = `Richtige Lösungen: ${punkte}`;
        symbol.textContent = punkte < 5 ? '🥣' : `🍪${'✦'.repeat(verzierungen)}`;
        zustand.textContent = punkte < 5
          ? 'Teig'
          : `Keks mit ${verzierungen} ${verzierungen === 1 ? 'Verzierung' : 'Verzierungen'}`;
      }

      function pruefeZeit() {
        if (beendet) return false;
        if (!bereich.isConnected) {
          stopp();
          return false;
        }
        const rest = frist - Date.now();
        if (rest <= 0) {
          zeigeErgebnis('Die Backzeit ist abgelaufen.');
          return false;
        }
        const sekunden = Math.ceil(rest / 1000);
        const anzeige = `Restzeit: ${Math.floor(sekunden / 60)}:${String(sekunden % 60).padStart(2, '0')}`;
        if (uhr.textContent !== anzeige) uhr.textContent = anzeige;
        return true;
      }

      function pruefeAbgabe(event) {
        if (pruefeZeit()) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      }

      function naechsteAufgabe() {
        const mission = stapel.pop();
        if (!mission) {
          zeigeErgebnis('Du hast alle Aufgaben bearbeitet.');
          return;
        }
        aktiveMission = mission;
        let geloest = false;
        backbus.zeigeAufgabe(mission, () => {
          if (aktiveMission !== mission || !pruefeZeit() || !geloest) return;
          naechsteAufgabe();
        }, () => {
          if (aktiveMission !== mission || !pruefeZeit() || geloest) return;
          geloest = true;
          punkte++;
          zeigeBackfortschritt();
        });
      }

      function stopp() {
        beendet = true;
        clearInterval(timer);
        aufgabe.removeEventListener('submit', pruefeAbgabe, true);
      }

      function zeigeErgebnis(grund) {
        stopp();
        aufgabe.replaceChildren();
        aufgabe.hidden = true;
        titel.textContent = 'Dein Backergebnis';
        bereich.replaceChildren(
          titel, element('p', grund), punktestand, gebaeck,
          knopf('Erneut backen', backbus.starteOfen),
          knopf('Zur Karte', () => backbus.zeigeKarte()),
        );
        titel.focus();
        if (punkte < 5) {
          const fehlen = 5 - punkte;
          backbus.sage(fehlen === 1
            ? 'Zum fertigen Keks hat dir noch eine richtige Lösung gefehlt.'
            : `Zum fertigen Keks haben dir noch ${fehlen} richtige Lösungen gefehlt.`, 'hinweis');
        } else {
          backbus.sage('Dein Keks ist fertig!', 'freude');
        }
      }
    }
  };
})();
