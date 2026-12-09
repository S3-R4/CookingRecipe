(function () {
  const backbus = window.Backbus;

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function wahlEingabe(feld, optionen) {
    const auswahlHinweis = element('p', 'Wähle eine Antwort aus und klicke dann auf „Prüfen“.');
    auswahlHinweis.id = 'aufgabe-auswahl-hinweis';
    auswahlHinweis.className = 'aufgabe-hinweis';
    auswahlHinweis.hidden = true;
    feld.append(auswahlHinweis);

    const antworten = optionen.map((option, index) => {
      const zeile = element('div');
      zeile.className = 'aufgabe-option';
      const beschriftung = element('label');
      const antwort = element('input');
      antwort.type = 'radio';
      antwort.name = 'antwort';
      const hinweis = element('p', `Noch nicht richtig. ${option.feedback}`);
      hinweis.id = `aufgabe-option-hinweis-${index + 1}`;
      hinweis.className = 'aufgabe-hinweis';
      hinweis.hidden = true;
      beschriftung.append(antwort, element('span', option.text));
      zeile.append(beschriftung, hinweis);
      feld.append(zeile);
      return { antwort, hinweis, option, zeile };
    });
    let markiert;
    const ersteAntwort = antworten[0].antwort;

    function entferneHinweis() {
      if (!auswahlHinweis.hidden) {
        auswahlHinweis.hidden = true;
        ersteAntwort.removeAttribute('aria-describedby');
      }
      if (markiert) {
        markiert.antwort.removeAttribute('aria-invalid');
        markiert.antwort.removeAttribute('aria-describedby');
        markiert.zeile.classList.remove('aufgabe-fehler');
        markiert.hinweis.hidden = true;
        markiert = undefined;
      }
    }

    feld.addEventListener('change', entferneHinweis);

    return function pruefeWahl() {
      entferneHinweis();
      const gewaehlt = antworten.find(({ antwort }) => antwort.checked);
      if (!gewaehlt) {
        auswahlHinweis.hidden = false;
        ersteAntwort.setAttribute('aria-describedby', auswahlHinweis.id);
        return { fokus: ersteAntwort, hinweis: auswahlHinweis.textContent };
      }
      if (gewaehlt.option.richtig) return { feedback: gewaehlt.option.feedback };

      markiert = gewaehlt;
      const { antwort, hinweis, zeile } = gewaehlt;
      zeile.classList.add('aufgabe-fehler');
      hinweis.hidden = false;
      antwort.setAttribute('aria-invalid', 'true');
      antwort.setAttribute('aria-describedby', hinweis.id);
      return { fokus: antwort, hinweis: 'Unter deiner Antwort findest du einen Tipp für den nächsten Versuch.' };
    };
  }

  function einzugHinweis(zeile, richtung) {
    const text = zeile.text.trimStart();
    let regel;
    if (/^}\s*else\b/.test(text)) {
      regel = 'Die Zeile mit else gehört auf die Höhe des zugehörigen if.';
    } else if (text.startsWith('}')) {
      regel = 'Richte die schließende Klammer an der Zeile aus, die den Block öffnet.';
    } else if (zeile.soll === 0) {
      regel = 'Diese Zeile steht außerhalb der geschweiften Klammern und beginnt ganz links.';
    } else {
      regel = 'Rücke diese Zeile eine Stufe tiefer ein als den Kopf des Blocks, in dem sie steht.';
    }
    return `Rücke die Zeile weiter nach ${richtung === 'rechts' ? 'rechts (→)' : 'links (←)'}. ${regel}`;
  }

  function einzugEingabe(feld, zeilen) {
    const pruefungen = zeilen.flatMap((zeile, index) => {
      const reihe = element('div');
      reihe.className = 'aufgabe-zeile';
      feld.append(reihe);
      if (zeile.text === '') return [];

      const nummer = index + 1;
      const links = element('button', '←');
      const rechts = element('button', '→');
      links.type = rechts.type = 'button';
      links.setAttribute('aria-label', `Zeile ${nummer} eine Stufe ausrücken`);
      rechts.setAttribute('aria-label', `Zeile ${nummer} eine Stufe einrücken`);
      const code = element('code');
      const hinweis = element('p');
      hinweis.id = `aufgabe-zeile-hinweis-${nummer}`;
      hinweis.className = 'aufgabe-hinweis';
      hinweis.hidden = true;
      reihe.append(element('span', nummer), links, rechts, code, hinweis);

      let tiefe = zeile.start;
      function pruefeZeile() {
        if (tiefe === zeile.soll) {
          if (!hinweis.hidden) {
            hinweis.hidden = true;
            delete reihe.dataset.korrektur;
            links.removeAttribute('aria-describedby');
            rechts.removeAttribute('aria-describedby');
          }
          return null;
        }
        const richtung = tiefe < zeile.soll ? 'rechts' : 'links';
        reihe.dataset.korrektur = richtung;
        hinweis.textContent = einzugHinweis(zeile, richtung);
        hinweis.hidden = false;
        links.setAttribute('aria-describedby', hinweis.id);
        rechts.setAttribute('aria-describedby', hinweis.id);
        return richtung === 'rechts' ? rechts : links;
      }

      function einruecken(stufe) {
        tiefe = Math.max(0, tiefe + stufe);
        code.textContent = ' '.repeat(4 * tiefe) + zeile.text;
        if (!hinweis.hidden) pruefeZeile();
      }

      links.addEventListener('click', () => einruecken(-1));
      rechts.addEventListener('click', () => einruecken(1));
      einruecken(0);
      return [pruefeZeile];
    });

    return function pruefeEinzug() {
      const fehler = pruefungen.map((pruefeZeile) => pruefeZeile()).filter(Boolean);
      if (!fehler.length) return {};
      const hinweis = fehler.length === 1
        ? 'Lies den Tipp an der markierten Zeile.'
        : `Lies die Tipps an den ${fehler.length} markierten Zeilen.`;
      return { fokus: fehler[0], hinweis };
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
        ergebnis.fokus.focus();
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

    const auftrag = element('p', mission.auftrag);
    host.replaceChildren(titel, auftrag);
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
