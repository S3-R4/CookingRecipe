(() => {
  const begleitung = document.querySelector('#begleitung');
  const status = document.createElement('div');
  status.className = 'mika-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  begleitung.append(status);

  const bezeichnungen = {
    neutral: 'Mika',
    hinweis: 'Mikas Hinweis',
    freude: 'Mika freut sich',
  };
  let figur;
  let bezeichnung;
  let meldung;

  window.Backbus.sage = function (text, stimmung = 'neutral') {
    if (!figur) {
      begleitung.insertAdjacentHTML('afterbegin', `
        <div class="mika-figur" aria-hidden="true">
          <span class="mika-schuerze"></span>
          <span class="mika-haar"></span>
          <span class="mika-gesicht"><span class="mika-mund"></span></span>
          <span class="mika-muetze"></span>
          <span class="mika-halstuch"></span>
        </div>
      `);
      figur = begleitung.querySelector('.mika-figur');
      const blase = document.createElement('div');
      blase.className = 'mika-blase';
      bezeichnung = document.createElement('strong');
      meldung = document.createElement('p');
      blase.append(bezeichnung, meldung);
      status.append(blase);
    }

    figur.dataset.stimmung = stimmung;
    bezeichnung.textContent = bezeichnungen[stimmung];
    meldung.textContent = text;
  };
})();
