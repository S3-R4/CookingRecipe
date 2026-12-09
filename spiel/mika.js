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
          <svg class="mika-portrait" viewBox="0 0 48 52" shape-rendering="crispEdges">
            <path fill="#141c2b" d="M14 4h6V2h17v3h6v5h3v7h-3v21h-5v4h5v4h3v6H2v-6h3v-4h7v-5H8V24h3V10h3z" />
            <path fill="#382853" d="M12 17h30v20h-6v8H14v-9h-3V24h1z" />
            <path fill="#824d9d" d="M34 16h6v20h-3v6h-4V29h3z" />
            <path fill="#26746e" d="M13 41h9v-5h10v5h9v5h3v4H4v-3h4v-4h5z" />
            <path fill="#42a592" d="M8 46h8v4H5v-2h3zm29-2h4v6h-5v-4h1z" />
            <path fill="#efa17c" d="M13 20h23v5h3v6h-4v5h-5v4H19v-3h-5v-4h-3v-8h2z" />
            <path fill="#bf6a66" d="M30 33h5v3h-5v4h-9v-2h6v-2h3zm5-7h2v3h-2z" />
            <path fill="#59386f" d="M12 17h25v7h-4v4h-3v-6h-8v2h-5v-3h-5z" />
            <path fill="#2a3a50" d="M16 7h6V4h14v3h5v5h3v4H15v-5h1z" />
            <path fill="#527186" d="M18 8h6V6h9v2h-8v2h-7zm18 1h4v3h-4z" />
            <path fill="#182636" d="M7 16h35v4H7z" />
            <path fill="#65cdb1" d="M10 16h28v2H10zm27 14h2v4h-3v-2h1z" />
            <path fill="#f2a94f" d="M17 39h15v3h-6v3h-4v5h-5v-5h4v-3h-4z" />
            <path fill="#f9d180" d="M19 39h11v2h-6v3h-3v-3h-2z" />
            <g class="mika-mimik" data-ausdruck="neutral" fill="#292033">
              <path d="M14 26h3v4h-3zm9 0h3v4h-3zm-4 7h6v2h-6z" />
            </g>
            <g class="mika-mimik" data-ausdruck="hinweis" fill="#292033">
              <path d="M14 26h3v4h-3zm8-2h5v2h-5zm1 3h3v3h-3zm-4 6h4v4h-4z" />
            </g>
            <g class="mika-mimik" data-ausdruck="freude" fill="#292033">
              <path d="M13 27h1v-1h3v1h1v2h-2v-1h-1v1h-2zm9 0h1v-1h3v1h1v2h-2v-1h-1v1h-2zm-5 5h9v3h-2v2h-5v-2h-2z" />
              <path fill="#fff1dc" d="M18 32h7v2h-7z" />
            </g>
          </svg>
          <svg class="mika-herzen" viewBox="0 0 59 11" shape-rendering="crispEdges">
            <defs>
              <g id="mika-herz">
                <path fill="#130e16" d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v4h-1v1H9v1H8v1H7v1H6v1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1z" />
                <path fill="var(--herz-rechts, #861720)" d="M2 1h2v1h1v1h1V2h1V1h2v1h1v4H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V2h1z" />
                <path fill="var(--herz-links, #861720)" d="M2 1h2v1h1v1h1v7H5V9H4V8H3V7H2V6H1V2h1z" />
                <path class="mika-herz-glanz" fill="#fff5f0" d="M2 2h1v2H2z" />
              </g>
            </defs>
            <use href="#mika-herz" />
            <use href="#mika-herz" x="12" />
            <use href="#mika-herz" x="24" />
            <use href="#mika-herz" x="36" />
            <use href="#mika-herz" x="48" />
          </svg>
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
