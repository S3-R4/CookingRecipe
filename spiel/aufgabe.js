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

  function einzugEingabe(feld, zeilen) {
    const editor = element('div');
    editor.className = 'java-block aufgabe-editor';
    const ansage = element('span');
    ansage.className = 'aufgabe-einzug-ansage';
    ansage.setAttribute('role', 'status');
    feld.append(ansage, editor);
    const pruefungen = zeilen.flatMap((zeile, index) => {
      const reihe = element('div');
      reihe.className = 'aufgabe-zeile';
      editor.append(reihe);
      if (zeile.text === '') return [];

      const nummer = index + 1;
      const links = element('button');
      const rechts = element('button');
      links.type = rechts.type = 'button';
      links.dataset.symbol = 'links';
      rechts.dataset.symbol = 'weiter';
      links.setAttribute('aria-label', `Zeile ${nummer} eine Stufe ausrücken`);
      rechts.setAttribute('aria-label', `Zeile ${nummer} eine Stufe einrücken`);
      const code = element('code');
      code.className = 'aufgabe-einzug-code';
      backbus.markiereJava(code, zeile.text);
      const ursprung = 4 * zeile.start;
      const leerzeichen = document.createTextNode(' '.repeat(ursprung));
      const hinzu = element('span', '');
      hinzu.className = 'aufgabe-einzug-hinzu';
      code.prepend(leerzeichen, hinzu);
      const hinweis = element('p');
      hinweis.id = `aufgabe-zeile-hinweis-${nummer}`;
      hinweis.className = 'aufgabe-hinweis';
      hinweis.hidden = true;
      reihe.append(element('span', nummer), links, rechts, code, hinweis);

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
        leerzeichen.data = ' '.repeat(Math.min(ursprung, anzahl));
        hinzu.textContent = ' '.repeat(Math.max(0, anzahl - ursprung));
        code.style.setProperty('--einzug-aktuell', `${anzahl}ch`);
        code.style.setProperty('--einzug-entfernt', `${Math.max(0, ursprung - anzahl)}ch`);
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

  backbus.zeigeAufgabe = function (mission, beiErfolg, beiRichtig, beiVerlassen) {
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
    abgabe.className = 'knopf-primaer';
    abgabe.dataset.symbol = 'pruefen';
    const aktionen = element('div');
    aktionen.className = 'aktionsleiste';
    aktionen.append(abgabe);
    form.append(feld, aktionen);

    const weiter = element('button', 'Weiter');
    weiter.type = 'button';
    weiter.className = 'knopf-primaer';
    weiter.dataset.symbol = 'weiter';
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
      aktionen.before(erfolg);
      weiter.setAttribute('aria-describedby', erfolg.id);

      if (mission.vorschau) {
        const vorschau = element('section');
        vorschau.className = 'aufgabe-vorschau';
        vorschau.append(element('h3', 'Dokumentation'), element('p', mission.vorschau));
        aktionen.before(vorschau);
      }
      abgabe.replaceWith(weiter);
      weiter.focus();
      backbus.sage('Richtig gelöst!', 'freude');
    });

    const auftrag = element('p', mission.auftrag);
    host.replaceChildren(titel, auftrag);
    if (beiVerlassen) {
      const kopf = element('div');
      kopf.className = 'aufgabe-kopf';
      const zurKueche = element('button', 'Zur Küche');
      zurKueche.type = 'button';
      zurKueche.className = 'aufgabe-zur-kueche';
      zurKueche.dataset.symbol = 'links';
      zurKueche.addEventListener('click', () => {
        if (!host.hidden && host.contains(form)) beiVerlassen(geloest);
      }, { once: true });
      titel.replaceWith(kopf);
      kopf.append(titel, zurKueche);
    }
    if (mission.code) {
      const ausschnitt = element('pre');
      ausschnitt.className = 'java-block';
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
