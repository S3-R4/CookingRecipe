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
      const hinweis = element('p');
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
      const { antwort, hinweis, option, zeile } = gewaehlt;
      hinweis.textContent = `${option.richtig ? 'Richtig.' : 'Noch nicht richtig.'} ${option.feedback}`;
      hinweis.hidden = false;
      antwort.setAttribute('aria-describedby', hinweis.id);
      if (option.richtig) {
        zeile.classList.add('aufgabe-richtig');
        return {};
      }

      markiert = gewaehlt;
      zeile.classList.add('aufgabe-fehler');
      antwort.setAttribute('aria-invalid', 'true');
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

  function einzugVergleich(name) {
    const zeile = element('div');
    zeile.className = 'aufgabe-einzug-vergleich';
    const beschriftung = element('span');
    const punkte = element('code');
    punkte.setAttribute('aria-hidden', 'true');
    zeile.append(beschriftung, punkte);
    return {
      zeile,
      zeige(anzahl, gemeinsam, aenderung) {
        beschriftung.textContent = `${name} · ${anzahl} Leerzeichen`;
        const markierung = element('span', '·'.repeat(anzahl - gemeinsam));
        markierung.className = aenderung;
        punkte.replaceChildren(anzahl ? '·'.repeat(gemeinsam) : '—', markierung);
      },
    };
  }

  function einzugEingabe(feld, zeilen) {
    const ansage = element('span');
    ansage.className = 'aufgabe-einzug-ansage';
    ansage.setAttribute('role', 'status');
    feld.append(ansage);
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
      backbus.markiereJava(code, zeile.text);
      const leerzeichen = document.createTextNode(' '.repeat(4 * zeile.start));
      code.prepend(leerzeichen);
      const vorher = einzugVergleich('Vorher');
      const jetzt = einzugVergleich('Jetzt');
      const vergleich = element('div');
      vergleich.className = 'aufgabe-einzug-diff';
      vergleich.hidden = true;
      vergleich.append(vorher.zeile, jetzt.zeile);
      const hinweis = element('p');
      hinweis.id = `aufgabe-zeile-hinweis-${nummer}`;
      hinweis.className = 'aufgabe-hinweis';
      hinweis.hidden = true;
      reihe.append(element('span', nummer), links, rechts, code, vergleich, hinweis);

      let tiefe = zeile.start;
      let hatteFehler = false;

      function zeigeHinweis(text, richtig = false) {
        hinweis.textContent = text;
        hinweis.hidden = !text;
        reihe.classList.toggle('aufgabe-richtig', richtig);
        for (const button of [links, rechts]) {
          if (text) button.setAttribute('aria-describedby', hinweis.id);
          else button.removeAttribute('aria-describedby');
        }
      }

      function pruefeZeile() {
        if (tiefe === zeile.soll) {
          delete reihe.dataset.korrektur;
          zeigeHinweis(hatteFehler ? 'Einrückung korrigiert.' : '', hatteFehler);
          return null;
        }
        hatteFehler = true;
        const richtung = tiefe < zeile.soll ? 'rechts' : 'links';
        reihe.dataset.korrektur = richtung;
        zeigeHinweis(einzugHinweis(zeile, richtung));
        return richtung === 'rechts' ? rechts : links;
      }

      function einruecken(stufe) {
        if (stufe < 0 && tiefe === 0) {
          const beiFehler = reihe.dataset.korrektur;
          const zusatz = beiFehler ? ' ' + einzugHinweis(zeile, beiFehler) : '';
          zeigeHinweis('Die Zeile steht schon ganz links.' + zusatz, hatteFehler && !beiFehler);
          return;
        }
        tiefe += stufe;
        const anzahl = 4 * tiefe;
        const ursprung = 4 * zeile.start;
        leerzeichen.data = ' '.repeat(anzahl);
        vergleich.hidden = anzahl === ursprung;
        if (!vergleich.hidden) {
          const gemeinsam = Math.min(ursprung, anzahl);
          vorher.zeige(ursprung, gemeinsam, 'aufgabe-einzug-entfernt');
          jetzt.zeige(anzahl, gemeinsam, 'aufgabe-einzug-hinzu');
        }
        ansage.textContent = `Zeile ${nummer}. Jetzt ${anzahl} Leerzeichen, ursprünglich ${ursprung}.`;
        if (hatteFehler) pruefeZeile();
        else if (!hinweis.hidden) zeigeHinweis('');
      }

      hinweis.setAttribute('aria-live', 'polite');
      links.addEventListener('click', () => einruecken(-1));
      rechts.addEventListener('click', () => einruecken(1));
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
      const fortschritt = beiRichtig?.();
      if (!host.contains(form)) return;
      const erfolg = element('section');
      erfolg.className = 'aufgabe-erfolg aufgabe-richtig';
      erfolg.id = 'aufgabe-erfolg';
      erfolg.append(element('h3', 'Richtig gelöst'), element('p', mission.erfolg));
      if (typeof fortschritt === 'string') erfolg.append(element('p', fortschritt));
      host.append(erfolg);
      weiter.setAttribute('aria-describedby', erfolg.id);

      if (mission.vorschau) {
        const vorschau = element('section');
        vorschau.className = 'aufgabe-vorschau';
        vorschau.append(element('h3', 'Dokumentation'), element('p', mission.vorschau));
        host.append(vorschau);
      }
      host.append(weiter);
      weiter.focus();
      backbus.sage('Richtig gelöst!', 'freude');
    });

    const auftrag = element('p', mission.auftrag);
    host.replaceChildren(titel, auftrag);
    if (mission.code) {
      const ausschnitt = element('pre');
      const code = element('code');
      backbus.markiereJava(code, mission.code);
      ausschnitt.append(code);
      host.append(ausschnitt);
    }
    host.append(form);
    host.hidden = false;
    titel.focus();
    backbus.sage(mission.auftrag, 'neutral');
  };
})();
