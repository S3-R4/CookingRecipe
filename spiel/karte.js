(() => {
  const backbus = window.Backbus;
  const routen = [
    { schluessel: 'struktur', name: 'Teigküche', zutat: 'Mehl', x: 2.3 },
    { schluessel: 'namen', name: 'Vorratskammer', zutat: 'Butter', x: 6.1 },
    { schluessel: 'doku', name: 'Rezeptbuch', zutat: 'Zucker', x: 9.9 },
    { name: 'Backofen', x: 13.7 },
  ];
  const stationen = routen.map((route, index) => ({
    ...route, z: 2.25, b: 2.65, t: 1.4, schildHoehe: index === 3 ? 2.65 : 2.4,
  }));
  const figur = { x: 5.5, z: 7.65, blick: 0.3, schritt: 0 };
  const pfeile = [
    ['ArrowUp', 'oben', 'Oben'], ['ArrowLeft', 'links', 'Links'],
    ['ArrowDown', 'unten', 'Unten'], ['ArrowRight', 'weiter', 'Rechts'],
  ];
  const lauftasten = new Map([
    ...pfeile.map(([taste]) => [taste.toLowerCase(), taste]),
    ['w', 'ArrowUp'], ['a', 'ArrowLeft'], ['s', 'ArrowDown'], ['d', 'ArrowRight'],
  ]);

  function element(tag, text, klasse) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (klasse) node.className = klasse;
    return node;
  }

  function knopf(text, aktion) {
    const button = element('button', text);
    button.type = 'button';
    button.addEventListener('click', aktion);
    return button;
  }

  backbus.zeigeKarte = function (abschluss) {
    const ansicht = document.getElementById('ansicht');
    const aufgabe = document.getElementById('aufgabe');
    aufgabe.replaceChildren();
    aufgabe.hidden = true;

    const karte = element('section', undefined, 'backbus-karte');
    karte.tabIndex = 0;
    karte.setAttribute('aria-labelledby', 'kueche-titel');
    karte.setAttribute('aria-describedby', 'kueche-steuerung');
    karte.setAttribute('aria-keyshortcuts', 'Enter Space');
    const titel = element('h2', 'Backbus-Küche');
    titel.id = 'kueche-titel';

    const zugaenglich = new Set();
    const grundzutaten = [];
    let ersteOffeneMission;
    let streusel = 0;
    let schokostueckchen = 0;
    for (const { schluessel, zutat } of stationen.filter((station) => station.schluessel)) {
      const missionen = backbus.karten[schluessel];
      for (const mission of missionen) {
        if (ersteOffeneMission) break;
        zugaenglich.add(mission.id);
        if (!backbus.geloest.has(mission.id)) ersteOffeneMission = mission;
      }
      if (backbus.geloest.has(missionen[1].id)) streusel++;
      if (backbus.geloest.has(missionen[2].id)) {
        grundzutaten.push(zutat);
        schokostueckchen++;
      }
    }
    const hatZutaten = grundzutaten.length === routen.length - 1;
    const vorrat = [...grundzutaten];
    if (streusel) vorrat.push(`${streusel}× Streusel`);
    if (schokostueckchen) vorrat.push(`${schokostueckchen}× Schokostückchen`);

    const inhalt = element('div', undefined, 'kueche-rahmen');
    const kopf = element('div', undefined, 'kueche-kopf');
    kopf.append(titel, element('p', `Vorrat: ${vorrat.join(', ') || 'leer'}`, 'kueche-vorrat'));

    const canvas = element('canvas', 'Ein geparkter Küchenbus mit Teigküche, Vorratskammer, Rezeptbuch und Backofen.');
    canvas.width = 1920;
    canvas.height = 1080;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.addEventListener('click', () => karte.focus({ preventScroll: true }));

    const steuerung = element('p', 'Mit WASD oder den Pfeiltasten laufen. An der Station Enter oder die Leertaste drücken.');
    steuerung.id = 'kueche-steuerung';
    const leiste = element('div', undefined, 'kueche-leiste');
    const richtungsknoepfe = element('div', undefined, 'kueche-richtungen');
    richtungsknoepfe.setAttribute('role', 'group');
    richtungsknoepfe.setAttribute('aria-label', 'Laufrichtung');
    leiste.append(steuerung, richtungsknoepfe);

    const stationInfo = element('div', undefined, 'kueche-station');
    const stationTitel = element('h3');
    const status = element('p');
    status.setAttribute('role', 'status');
    const rueckmeldung = element('p', '', 'kueche-rueckmeldung');
    rueckmeldung.setAttribute('role', 'status');
    const aktionen = element('div', undefined, 'kueche-aktionen');
    stationInfo.append(stationTitel, status, aktionen, rueckmeldung);
    inhalt.append(canvas, leiste);
    karte.append(kopf);
    if (abschluss) {
      const { mission, wiederholt, belohnung } = abschluss;
      const fortschritt = wiederholt
        ? `„${mission.titel}“ erneut gelöst.`
        : [
          `„${mission.titel}“ abgeschlossen.`,
          belohnung,
          ersteOffeneMission
            ? `„${ersteOffeneMission.titel}“ ist jetzt verfügbar.`
            : 'Der Backofen ist jetzt offen.',
        ].filter(Boolean).join(' ');
      const meldung = element('p', fortschritt, 'kueche-fortschritt');
      meldung.id = 'kueche-fortschritt';
      karte.setAttribute('aria-describedby', 'kueche-fortschritt kueche-steuerung');
      karte.append(meldung);
    }
    karte.append(inhalt, stationInfo);

    let interaktion;
    let aktiv = true;
    function melde(text) {
      if (text !== rueckmeldung.textContent) rueckmeldung.textContent = text;
    }

    function starteMission(mission, station) {
      if (!aktiv) return;
      beendeKarte();
      karte.remove();
      function schliesseMissionAb() {
        const wiederholt = backbus.geloest.has(mission.id);
        const index = backbus.karten[station.schluessel].indexOf(mission);
        const belohnung = ['', 'Du hast Streusel gesammelt.', `Du hast ${station.zutat} und Schokostückchen gesammelt.`][index];
        backbus.abschliessen(mission.id);
        backbus.zeigeKarte({ mission, wiederholt, belohnung });
      }
      backbus.zeigeAufgabe(mission, schliesseMissionAb, undefined, (geloest) => {
        if (geloest) schliesseMissionAb();
        else backbus.zeigeKarte();
      });
    }

    function zeigeStation(station) {
      if (aktionen.contains(document.activeElement)) karte.focus({ preventScroll: true });
      aktionen.replaceChildren();
      melde('');
      if (!station) {
        stationTitel.textContent = 'Zwischen den Stationen';
        status.textContent = 'Lauf zur farbigen Matte vor einer Station.';
        interaktion = () => melde('Keine Station in Reichweite. Lauf näher an eine Matte heran.');
        return;
      }

      stationTitel.textContent = station.name;
      if (!station.schluessel) {
        const fehlen = stationen.flatMap(({ zutat }) => zutat && !grundzutaten.includes(zutat) ? [zutat] : []);
        status.textContent = hatZutaten
          ? 'Alle Zutaten sind da. Öffne den Backofen mit Enter oder der Leertaste.'
          : `Gesperrt. Im Vorrat fehlen noch ${fehlen.join(', ')}.`;
        interaktion = () => {
          if (!hatZutaten) {
            melde(`Der Backofen bleibt zu. Sammle zuerst ${fehlen.join(', ')} an den Stationen.`);
            return;
          }
          beendeKarte();
          backbus.starteOfen();
        };
        const ofenKnopf = knopf('Zum Ofen', interaktion);
        ofenKnopf.dataset.symbol = hatZutaten ? 'weiter' : 'gesperrt';
        ofenKnopf.className = 'knopf-primaer kueche-ofenknopf';
        if (!hatZutaten) ofenKnopf.setAttribute('aria-disabled', 'true');
        aktionen.append(ofenKnopf);
        return;
      }

      const missionen = backbus.karten[station.schluessel];
      const erledigt = missionen.filter((mission) => backbus.geloest.has(mission.id)).length;
      const verfuegbar = missionen.filter((mission) => zugaenglich.has(mission.id));
      const sperrgrund = ersteOffeneMission
        ? `Schließe zuerst „${ersteOffeneMission.titel}“ ab.`
        : '';
      const naechste = verfuegbar.find((mission) => !backbus.geloest.has(mission.id)) || verfuegbar[0];
      interaktion = () => {
        if (naechste) starteMission(naechste, station);
        else melde(`Diese Station ist noch gesperrt. ${sperrgrund}`);
      };
      if (!naechste) {
        status.textContent = `Gesperrt. ${sperrgrund}`;
        return;
      }
      const aktion = backbus.geloest.has(naechste.id) ? 'wiederholen' : 'starten';
      status.textContent = `${erledigt} von ${missionen.length} Aufgaben abgeschlossen. Enter oder Leertaste: „${naechste.titel}“ ${aktion}.`;
      for (const [index, mission] of missionen.entries()) {
        const gesperrt = !zugaenglich.has(mission.id);
        const geschafft = backbus.geloest.has(mission.id);
        const button = knopf(undefined, () => {
          if (gesperrt) melde(`„${mission.titel}“ ist noch gesperrt. ${sperrgrund}`);
          else starteMission(mission, station);
        });
        button.dataset.symbol = gesperrt ? 'gesperrt' : geschafft ? 'wiederholen' : 'start';
        if (mission === naechste) button.className = 'knopf-primaer';
        if (gesperrt) button.setAttribute('aria-disabled', 'true');
        const zustand = gesperrt ? 'Gesperrt' : geschafft ? 'Abgeschlossen' : 'Spielbar';
        const sternzahl = index + 1;
        const text = element('span', mission.titel);
        text.append(element('small', `${sternzahl} ${sternzahl === 1 ? 'Stern' : 'Sterne'} · ${zustand}`));
        button.append(text);
        aktionen.append(button);
      }
    }

    zeigeStation();
    const kueche = backbus.baueKueche(canvas, stationen, figur, zeigeStation);
    const steuerereignisse = new AbortController();
    const optionen = { signal: steuerereignisse.signal };
    const tasten = new Set();
    const zeiger = new Map();
    const bewegung = () => new Set([...Array.from(tasten, (taste) => lauftasten.get(taste)), ...zeiger.values()]);
    let bild;
    let vorigesBild;
    let letztesHindernis;

    function bewege(tasten, sekunden) {
      const hindernis = kueche.bewege(tasten, sekunden);
      if (hindernis === undefined) return;
      if (hindernis) melde(hindernis);
      else if (letztesHindernis === rueckmeldung.textContent) melde('');
      letztesHindernis = hindernis;
    }

    function aktualisiere(zeit) {
      const sekunden = Math.max(0, Math.min((zeit - vorigesBild) / 1000, .04));
      vorigesBild = zeit;
      bewege(bewegung(), sekunden);
      bild = requestAnimationFrame(aktualisiere);
    }

    function beginneLaufen() {
      if (bild !== undefined) return;
      bewege(bewegung(), .045);
      vorigesBild = performance.now();
      bild = requestAnimationFrame(aktualisiere);
    }

    function halteAn() {
      if (bewegung().size || bild === undefined) return;
      cancelAnimationFrame(bild);
      bild = undefined;
      kueche.halteAn();
    }

    function loeseTasten() {
      tasten.clear();
      zeiger.clear();
      halteAn();
    }

    function beendeKarte() {
      aktiv = false;
      loeseTasten();
      steuerereignisse.abort();
    }

    karte.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const taste = event.key.toLowerCase();
      if (lauftasten.has(taste)) {
        event.preventDefault();
        if (event.repeat && !tasten.has(taste)) return;
        tasten.add(taste);
        beginneLaufen();
      } else if ((taste === 'enter' || taste === ' ') && event.target === karte) {
        event.preventDefault();
        if (!event.repeat) interaktion();
      }
    });
    window.addEventListener('keyup', (event) => {
      tasten.delete(event.key.toLowerCase());
      halteAn();
    }, optionen);
    window.addEventListener('blur', loeseTasten, optionen);
    karte.addEventListener('focusout', (event) => {
      if (!karte.contains(event.relatedTarget)) loeseTasten();
    });

    for (const [taste, symbol, name] of pfeile) {
      const button = knopf(undefined, (event) => {
        if (event.detail === 0) bewege([taste], .1);
      });
      button.dataset.symbol = symbol;
      button.setAttribute('aria-label', `Nach ${name.toLowerCase()} laufen`);
      button.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        karte.focus({ preventScroll: true });
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        zeiger.set(event.pointerId, taste);
        beginneLaufen();
      });
      button.addEventListener('lostpointercapture', (event) => {
        zeiger.delete(event.pointerId);
        halteAn();
      });
      richtungsknoepfe.append(button);
    }

    ansicht.replaceChildren(karte);
    karte.focus();
    backbus.sage(
      ersteOffeneMission ? 'Lauf zur nächsten Station und probiere die Aufgabe aus.' : 'Alle Zutaten sind da. Lauf zum Backofen, wenn du bereit bist.',
      'neutral',
    );
  };
})();
