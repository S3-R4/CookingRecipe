(function () {
  const backbus = window.Backbus;

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function wahlEingabe(feld, optionen) {
    const antworten = optionen.map((option) => {
      const beschriftung = element('label', option.text);
      const antwort = element('input');
      antwort.type = 'radio';
      antwort.name = 'antwort';
      beschriftung.prepend(antwort);
      feld.append(beschriftung);
      return antwort;
    });

    return function pruefeWahl() {
      const option = optionen[antworten.findIndex((antwort) => antwort.checked)];
      if (!option) return { hinweis: 'Wähle zuerst eine Antwort aus.' };
      if (!option.richtig) return { hinweis: option.feedback };
      return { feedback: option.feedback };
    };
  }

  function einzugEingabe(feld, zeilen) {
    const tiefen = zeilen.map((zeile, index) => {
      const reihe = element('div');
      reihe.className = 'aufgabe-zeile';
      feld.append(reihe);
      if (zeile.text === '') return null;

      const nummer = index + 1;
      const links = element('button', '←');
      const rechts = element('button', '→');
      links.type = rechts.type = 'button';
      links.setAttribute('aria-label', `Zeile ${nummer} eine Stufe ausrücken`);
      rechts.setAttribute('aria-label', `Zeile ${nummer} eine Stufe einrücken`);
      const code = element('code');
      reihe.append(element('span', nummer), links, rechts, code);

      const tiefe = { wert: zeile.start };
      function einruecken(stufe) {
        tiefe.wert = Math.max(0, tiefe.wert + stufe);
        code.textContent = ' '.repeat(4 * tiefe.wert) + zeile.text;
      }
      links.addEventListener('click', () => einruecken(-1));
      rechts.addEventListener('click', () => einruecken(1));
      einruecken(0);
      return tiefe;
    });

    return function pruefeEinzug() {
      const fehler = tiefen.findIndex((tiefe, index) => tiefe && tiefe.wert !== zeilen[index].soll);
      if (fehler === -1) return {};
      return {
        hinweis: `Prüfe Zeile ${fehler + 1}. Schau an den geschweiften Klammern nach, ` +
          'zu welchem Block sie gehört.',
      };
    };
  }

  backbus.zeigeAufgabe = function (mission, beiErfolg, beiRichtig) {
    const host = document.getElementById('aufgabe');
    const titel = element('h2', mission.titel);
    titel.tabIndex = -1;
    const form = element('form');
    const feld = element('fieldset');
    const istWahl = mission.typ === 'wahl';
    feld.append(element('legend', istWahl ? 'Wähle eine Antwort' : 'Rücke die Codezeilen ein'));
    const pruefen = istWahl ? wahlEingabe(feld, mission.optionen) : einzugEingabe(feld, mission.zeilen);
    const abgabe = element('button', 'Prüfen');
    abgabe.type = 'submit';
    form.append(feld, abgabe);

    const weiter = element('button', 'Weiter');
    weiter.type = 'button';
    let geloest = false;
    weiter.addEventListener('click', () => {
      if (!geloest || weiter.disabled || host.hidden || !host.contains(form)) return;
      weiter.disabled = true;
      beiErfolg();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (geloest || host.hidden || !host.contains(form)) return;
      const ergebnis = pruefen();
      if (ergebnis.hinweis !== undefined) {
        backbus.sage(ergebnis.hinweis, 'hinweis');
        return;
      }

      geloest = true;
      feld.disabled = abgabe.disabled = true;
      if (mission.vorschau) {
        const vorschau = element('section');
        vorschau.className = 'aufgabe-vorschau';
        vorschau.append(element('h3', 'Dokumentation'), element('p', mission.vorschau));
        host.append(vorschau);
      }
      host.append(weiter);
      weiter.focus();
      const meldung = [ergebnis.feedback, mission.erfolg].filter(Boolean).join(' ');
      backbus.sage(meldung, 'freude');
      beiRichtig?.();
    });

    host.replaceChildren(titel);
    if (mission.code) {
      const ausschnitt = element('pre');
      ausschnitt.append(element('code', mission.code));
      host.append(ausschnitt);
    }
    host.append(form);
    host.hidden = false;
    titel.focus();
    backbus.sage(mission.auftrag, 'neutral');
  };
})();
