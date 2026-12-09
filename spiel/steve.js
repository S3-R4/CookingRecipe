(() => {
  const backbus = window.Backbus;
  const begleitung = document.querySelector('#begleitung');
  const status = document.createElement('div');
  status.className = 'steve-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-atomic', 'true');

  const herzen = document.createElement('div');
  herzen.className = 'steve-herzen';
  const anzeige = document.createElement('div');
  anzeige.className = 'steve-herzsymbole';
  anzeige.setAttribute('aria-hidden', 'true');
  const herztext = document.createElement('span');
  herztext.className = 'steve-herztext';
  herztext.setAttribute('role', 'status');
  herzen.append(anzeige, herztext);

  const begleittext = document.createElement('div');
  begleittext.append(status, herzen);
  begleitung.insertAdjacentHTML('afterbegin', `
    <div class="steve-figur" aria-hidden="true">
      <span class="steve-schuerze"></span>
      <span class="steve-haar"></span>
      <span class="steve-gesicht">
        <span class="steve-augen"></span>
        <span class="steve-brauen"></span>
        <span class="steve-nase"></span>
        <span class="steve-bart"></span>
        <span class="steve-mund"></span>
      </span>
      <span class="steve-muetze"></span>
      <span class="steve-schuerzenlatz"></span>
    </div>
  `);
  begleitung.append(begleittext);
  const figur = begleitung.querySelector('.steve-figur');
  const blase = document.createElement('div');
  blase.className = 'steve-blase';
  const bezeichnung = document.createElement('strong');
  const meldung = document.createElement('p');
  blase.append(bezeichnung, meldung);
  status.append(blase);

  const bezeichnungen = {
    neutral: 'Steve',
    hinweis: 'Steves Hinweis',
    freude: 'Steve freut sich',
    begeistert: 'Steve jubelt',
    enttaeuscht: 'Steve ist enttäuscht',
    genervt: 'Steve wird ungeduldig',
    wuetend: 'Steve ist sauer',
  };
  const lob = [
    ['freude', 'Sauber gelöst! Das Rezept geht auf.'],
    ['freude', 'Schon wieder richtig! Du bringst hier Schwung rein.'],
    ['begeistert', 'Stark! Du legst eine richtig gute Serie hin.'],
    ['begeistert', 'So gehört das! Deine Serie verdient einen Extrakeks.'],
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
    herz.className = 'steve-herz';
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

  backbus.steveWartetAufAntwort = function () {
    if (figur.dataset.stimmung !== 'neutral') return;
    backbus.sage('Ich bin gespannt auf deine Lösung.');
  };

  backbus.steveReagiert = function (richtig) {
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
