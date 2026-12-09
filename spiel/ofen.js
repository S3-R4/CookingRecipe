(() => {
  const backbus = window.Backbus;

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function knopf(text, symbol, aktion) {
    const button = element('button', text);
    button.type = 'button';
    button.dataset.symbol = symbol;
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
    const aktionen = element('div');
    aktionen.className = 'aktionsleiste';
    const zurKueche = knopf('Zur Küche', 'links', () => backbus.zeigeKarte());
    zurKueche.className = 'aktionsleiste-zurueck';
    const starten = knopf('Backrunde starten', 'start', backen);
    starten.className = 'knopf-primaer';
    aktionen.append(zurKueche, starten);
    bereich.append(
      titel,
      element('p', 'Du hast fünf Minuten. Mit fünf richtigen Lösungen backst du einen Keks. Je fünf weitere Lösungen bringen eine Verzierung.'),
      aktionen,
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

      titel.textContent = 'Backrunde läuft';
      const uhr = element('p');
      uhr.setAttribute('role', 'timer');
      const punktestand = element('p');
      const symbol = element('span');
      symbol.className = 'ofen-gebaeck';
      symbol.setAttribute('aria-hidden', 'true');
      const zustand = element('span');
      const gebaeck = element('p');
      gebaeck.append(symbol, zustand);
      const ziel = element('p');
      ziel.className = 'ofen-ziel';
      bereich.replaceChildren(titel, uhr, punktestand, gebaeck, ziel);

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
        const rest = 5 - (punkte % 5);
        ziel.textContent = punkte < 5
          ? `Bis zum fertigen Keks: noch ${rest}.`
          : `Bis zur nächsten Verzierung: noch ${rest}.`;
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
          if (punkte === 5) return '+1 richtige Lösung. Dein erster Keks ist fertig!';
          if (punkte % 5 === 0) return '+1 richtige Lösung. Du hast eine Verzierung verdient!';
          return `+1 richtige Lösung. Stand: ${punkte}.`;
        }, () => {
          stopp();
          backbus.zeigeKarte();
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
        const fehlen = 5 - punkte;
        const ergebnis = element('p', fehlen > 0
          ? (fehlen === 1
            ? 'Zum fertigen Keks fehlt dir noch eine richtige Lösung.'
            : `Zum fertigen Keks fehlen dir noch ${fehlen} richtige Lösungen.`)
          : 'Dein Keks ist fertig!');
        ergebnis.className = fehlen > 0 ? 'ofen-ergebnis ofen-ergebnis-fehlt' : 'ofen-ergebnis';
        const neueRunde = knopf('Neue Runde vorbereiten', 'wiederholen', backbus.starteOfen);
        neueRunde.className = 'knopf-primaer';
        aktionen.replaceChildren(zurKueche, neueRunde);
        bereich.replaceChildren(titel, element('p', grund), punktestand, gebaeck, ergebnis, aktionen);
        titel.focus();
        backbus.sage(ergebnis.textContent, fehlen > 0 ? 'hinweis' : 'freude');
      }
    }
  };
})();
