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
    ['ArrowLeft', '←', 'Links'], ['ArrowUp', '↑', 'Oben'],
    ['ArrowDown', '↓', 'Unten'], ['ArrowRight', '→', 'Rechts'],
  ];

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

  backbus.zeigeKarte = function () {
    const ansicht = document.getElementById('ansicht');
    const aufgabe = document.getElementById('aufgabe');
    aufgabe.replaceChildren();
    aufgabe.hidden = true;

    const karte = element('section', undefined, 'backbus-karte');
    karte.tabIndex = 0;
    karte.setAttribute('aria-labelledby', 'kueche-titel');
    karte.setAttribute('aria-describedby', 'kueche-steuerung');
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

    const canvas = element('canvas', 'Küche mit Teigküche, Vorratskammer, Rezeptbuch und Backofen.');
    canvas.width = 1920;
    canvas.height = 1080;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.addEventListener('click', () => karte.focus({ preventScroll: true }));

    const steuerung = element('p', 'Mit den Pfeiltasten laufen. An der Station die Eingabetaste drücken.');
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
    const aktionen = element('div', undefined, 'kueche-aktionen');
    stationInfo.append(stationTitel, status, aktionen);
    inhalt.append(canvas, leiste);
    karte.append(kopf, inhalt, stationInfo);

    let interaktion;
    let aktiv = true;
    function starteMission(mission) {
      if (!aktiv) return;
      beendeKarte();
      karte.remove();
      backbus.zeigeAufgabe(mission, () => {
        backbus.abschliessen(mission.id);
        backbus.zeigeKarte();
      });
    }

    function zeigeStation(station) {
      if (aktionen.contains(document.activeElement)) karte.focus({ preventScroll: true });
      aktionen.replaceChildren();
      interaktion = undefined;
      if (!station) {
        stationTitel.textContent = 'Zwischen den Stationen';
        status.textContent = 'Lauf zur farbigen Matte vor einer Station.';
        return;
      }

      stationTitel.textContent = station.name;
      if (!station.schluessel) {
        if (hatZutaten) {
          status.textContent = 'Alle Zutaten sind da.';
          interaktion = () => {
            beendeKarte();
            backbus.starteOfen();
          };
          aktionen.append(knopf('Zum Ofen', interaktion));
        } else {
          status.textContent = 'Gesperrt. Sammle zuerst Mehl, Butter und Zucker.';
        }
        return;
      }

      const missionen = backbus.karten[station.schluessel];
      const erledigt = missionen.filter((mission) => backbus.geloest.has(mission.id)).length;
      const verfuegbar = missionen.filter((mission) => zugaenglich.has(mission.id));
      if (!verfuegbar.length) {
        status.textContent = `Gesperrt. Schließe zuerst „${ersteOffeneMission.titel}“ ab.`;
        return;
      }

      status.textContent = `${erledigt} von ${missionen.length} Aufgaben abgeschlossen.`;
      const naechste = verfuegbar.find((mission) => !backbus.geloest.has(mission.id)) || verfuegbar[0];
      interaktion = () => starteMission(naechste);
      for (const [index, mission] of missionen.entries()) {
        const button = knopf(mission.titel, () => starteMission(mission));
        button.disabled = !zugaenglich.has(mission.id);
        const zustand = button.disabled ? 'Gesperrt' : backbus.geloest.has(mission.id) ? 'Abgeschlossen' : 'Spielbar';
        const sternzahl = index + 1;
        const details = element('span', `${sternzahl} ${sternzahl === 1 ? 'Stern' : 'Sterne'} · ${zustand}`);
        button.append(details);
        aktionen.append(button);
      }
    }

    zeigeStation();
    const kueche = backbus.baueKueche(canvas, stationen, figur, zeigeStation);
    const steuerereignisse = new AbortController();
    const optionen = { signal: steuerereignisse.signal };
    const tasten = new Set();
    const zeiger = new Map();
    const bewegung = () => new Set([...tasten, ...zeiger.values()]);
    let bild;
    let vorigesBild;

    function aktualisiere(zeit) {
      const sekunden = Math.max(0, Math.min((zeit - vorigesBild) / 1000, .04));
      vorigesBild = zeit;
      kueche.bewege(bewegung(), sekunden);
      bild = requestAnimationFrame(aktualisiere);
    }

    function beginneLaufen() {
      if (bild !== undefined) return;
      kueche.bewege(bewegung(), .045);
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
      if (pfeile.some(([taste]) => taste === event.key)) {
        event.preventDefault();
        if (event.repeat && !tasten.has(event.key)) return;
        tasten.add(event.key);
        beginneLaufen();
      } else if (event.key === 'Enter' && event.target === karte && !event.repeat) {
        event.preventDefault();
        interaktion?.();
      }
    });
    window.addEventListener('keyup', (event) => {
      tasten.delete(event.key);
      halteAn();
    }, optionen);
    window.addEventListener('blur', loeseTasten, optionen);
    karte.addEventListener('focusout', (event) => {
      if (!karte.contains(event.relatedTarget)) loeseTasten();
    });

    for (const [taste, symbol, name] of pfeile) {
      const button = knopf(symbol, (event) => {
        if (event.detail === 0) kueche.bewege([taste], .1);
      });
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
