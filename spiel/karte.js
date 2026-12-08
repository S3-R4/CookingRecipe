(function () {
  const backbus = window.Backbus;
  const routen = [
    ['struktur', 'Teigküche', 'Mehl'],
    ['namen', 'Vorratskammer', 'Butter'],
    ['doku', 'Rezeptbuch', 'Zucker'],
  ];
  let busStation;

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  backbus.zeigeKarte = function () {
    const ansicht = document.getElementById('ansicht');
    document.getElementById('aufgabe').replaceChildren();

    const karte = element('div');
    karte.className = 'backbus-karte';
    const titel = element('h2', 'Backbus-Karte');
    titel.tabIndex = -1;

    const grundzutaten = [];
    let streusel = 0;
    let schokostueckchen = 0;
    for (const [schluessel, , zutat] of routen) {
      const [, zweite, dritte] = backbus.karten[schluessel];
      if (backbus.geloest.has(zweite.id)) streusel++;
      if (backbus.geloest.has(dritte.id)) {
        grundzutaten.push(zutat);
        schokostueckchen++;
      }
    }
    const vorrat = [...grundzutaten];
    if (streusel) vorrat.push(`${streusel}× Streusel`);
    if (schokostueckchen) vorrat.push(`${schokostueckchen}× Schokostückchen`);
    karte.append(titel, element('p', `Vorrat: ${vorrat.join(', ') || 'leer'}`));

    const fahrplan = element('div');
    fahrplan.className = 'karte-fahrplan';
    const bus = element('span', '🚌');
    bus.className = 'karte-bus';
    bus.setAttribute('aria-hidden', 'true');
    fahrplan.append(bus);
    karte.append(fahrplan);

    let ersteOffeneMission;
    let unterwegs = false;
    for (const [schluessel, name] of routen) {
      const liste = element('ol');
      liste.setAttribute('role', 'list');
      fahrplan.append(element('h3', name), liste);

      backbus.karten[schluessel].forEach((mission, index) => {
        const station = element('li');
        const knopf = element('button', mission.titel);
        knopf.type = 'button';
        const erledigt = backbus.geloest.has(mission.id);
        knopf.disabled = Boolean(ersteOffeneMission);
        const zustand = ersteOffeneMission
          ? `Gesperrt. Schließe zuerst „${ersteOffeneMission.titel}“ ab.`
          : erledigt ? 'Abgeschlossen. Erneut spielbar.' : 'Spielbar.';
        const beschreibung = element('p', `${index + 1} von 3 Sternen. ${zustand}`);
        beschreibung.id = `karte-status-${mission.id}`;
        knopf.setAttribute('aria-describedby', beschreibung.id);
        station.append(knopf, beschreibung);
        liste.append(station);
        if (mission.id === busStation) station.append(bus);
        if (!erledigt && !ersteOffeneMission) ersteOffeneMission = mission;

        knopf.addEventListener('click', () => {
          if (unterwegs) return;
          unterwegs = true;
          karte.querySelectorAll('button').forEach((button) => { button.disabled = true; });

          let abgeschlossen = false;
          function ankommen() {
            if (!ansicht.contains(karte)) return;
            busStation = mission.id;
            karte.replaceChildren();
            backbus.zeigeAufgabe(mission, () => {
              if (abgeschlossen || !ansicht.contains(karte)) return;
              abgeschlossen = true;
              backbus.abschliessen(mission.id);
              backbus.zeigeKarte();
            });
          }

          const abfahrt = bus.getBoundingClientRect().top;
          station.append(bus);
          const strecke = abfahrt - bus.getBoundingClientRect().top;
          if (!strecke || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            ankommen();
            return;
          }
          bus.animate([{ transform: `translateY(${strecke}px)` }, { transform: 'none' }], 300)
            .addEventListener('finish', ankommen);
        });
      });
    }

    if (grundzutaten.length === routen.length) {
      const ofen = element('button', 'Zum Ofen');
      ofen.type = 'button';
      ofen.addEventListener('click', () => backbus.starteOfen());
      karte.append(ofen);
    }

    ansicht.replaceChildren(karte);
    titel.focus();
  };
})();
