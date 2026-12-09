(() => {
  const backbus = window.Backbus;
  const begleitung = document.querySelector('#begleitung');
  const status = document.createElement('div');
  status.className = 'mika-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-atomic', 'true');

  const herzen = document.createElement('div');
  herzen.className = 'mika-herzen';
  const anzeige = document.createElement('div');
  anzeige.className = 'mika-herzsymbole';
  anzeige.setAttribute('aria-hidden', 'true');
  const herztext = document.createElement('span');
  herztext.className = 'mika-herztext';
  herztext.setAttribute('role', 'status');
  herzen.append(anzeige, herztext);

  const begleittext = document.createElement('div');
  begleittext.append(status, herzen);
  begleitung.insertAdjacentHTML('afterbegin', `
    <div class="mika-figur" aria-hidden="true">
      <span class="mika-schuerze"></span>
      <span class="mika-haar"></span>
      <span class="mika-gesicht"><span class="mika-brauen"></span><span class="mika-mund"></span></span>
      <span class="mika-muetze"></span>
      <span class="mika-halstuch"></span>
    </div>
  `);
  begleitung.append(begleittext);
  const figur = begleitung.querySelector('.mika-figur');
  const blase = document.createElement('div');
  blase.className = 'mika-blase';
  const bezeichnung = document.createElement('strong');
  const meldung = document.createElement('p');
  blase.append(bezeichnung, meldung);
  status.append(blase);

  const bezeichnungen = {
    neutral: 'Mika',
    hinweis: 'Mikas Hinweis',
    freude: 'Mika freut sich',
    begeistert: 'Mika jubelt',
    enttaeuscht: 'Mika ist enttäuscht',
    genervt: 'Mika wird ungeduldig',
    wuetend: 'Mika ist sauer',
  };
  const lob = [
    ['freude', 'Gut gemacht! Das war richtig.'],
    ['freude', 'Jawohl, schon wieder richtig! Das läuft.'],
    ['begeistert', 'Wow, du bist richtig in Fahrt! Genau so geht’s!'],
    ['begeistert', 'Fantastisch, deine Serie geht weiter! Darauf kannst du stolz sein.'],
  ];
  const daneben = [
    ['enttaeuscht', 'Och, schade! Schau dir den Hinweis an und versuch’s noch mal.'],
    ['genervt', 'Hmm, schon wieder daneben. Lies den Hinweis, bevor du noch mal prüfst.'],
    ['wuetend', 'Mensch, jetzt brodelt’s bei mir! Geh den Code in Ruhe Schritt für Schritt durch.'],
    ['wuetend', 'Uff, mir platzt fast die Kochmütze! Kurz durchatmen und dann den Hinweis ausprobieren.'],
  ];
  const maximaleHerzen = 5;
  let halbeHerzen = 2 * maximaleHerzen;
  let serie = 0;
  let letzteAntwort;
  const herzsymbole = Array.from({ length: maximaleHerzen }, () => {
    const herz = document.createElement('span');
    herz.className = 'mika-herz';
    anzeige.append(herz);
    return herz;
  });

  function zeigeHerzen() {
    herzsymbole.forEach((herz, index) => {
      const fuellung = halbeHerzen - 2 * index;
      herz.dataset.fuellung = fuellung >= 2 ? 'voll' : fuellung === 1 ? 'halb' : 'leer';
    });
    const text = `${(halbeHerzen / 2).toLocaleString('de-DE')} von ${maximaleHerzen} Herzen.`;
    if (herztext.textContent !== text) herztext.textContent = text;
  }

  backbus.sage = function (text, stimmung = 'neutral') {
    figur.dataset.stimmung = stimmung;
    bezeichnung.textContent = bezeichnungen[stimmung];
    meldung.textContent = text;
  };

  backbus.mikaWartetAufAntwort = function () {
    if (figur.dataset.stimmung !== 'neutral') return;
    backbus.sage('Ich bin gespannt auf deine Lösung.');
  };

  backbus.mikaReagiert = function (richtig) {
    halbeHerzen = Math.max(0, Math.min(2 * maximaleHerzen, halbeHerzen + (richtig ? 1 : -1)));
    zeigeHerzen();

    serie = richtig === letzteAntwort ? serie + 1 : 1;
    letzteAntwort = richtig;
    const reaktionen = richtig ? lob : daneben;
    const [stimmung, text] = reaktionen[Math.min(serie, reaktionen.length) - 1];
    backbus.sage(text, stimmung);
    return halbeHerzen > 0;
  };

  zeigeHerzen();
})();
