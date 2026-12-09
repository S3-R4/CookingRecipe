(() => {
  const breite = 16;
  const tiefe = 10;
  const winkel = 0.25;
  const cos = Math.cos(winkel);
  const sin = Math.sin(winkel);
  const massstab = 44;
  const neigung = 0.58;
  const hoehe = Math.sqrt(1 - neigung ** 2);

  const richtungen = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
  };

  function projiziere([x, y, z]) {
    const entfernung = x * sin + z * cos;
    return [
      169 + (x * cos - z * sin) * massstab,
      116 + (entfernung * neigung - y * hoehe) * massstab,
      entfernung * hoehe + y * neigung,
    ];
  }

  window.Backbus.baueKueche = function (canvas, stationen, figur, beiStation) {
    const kontext = canvas.getContext('2d');
    kontext.scale(2, 2);
    const reduzierteBewegung = window.matchMedia('(prefers-reduced-motion: reduce)');
    const boden = kontext.createLinearGradient(0, 0, 960, 520);
    boden.addColorStop(0, '#eaf2ed');
    boden.addColorStop(1, '#c2d7cc');

    function flaeche(punkte, farbe) {
      kontext.beginPath();
      punkte.forEach(([x, y], i) => {
        if (i === 0) kontext.moveTo(x, y);
        else kontext.lineTo(x, y);
      });
      kontext.closePath();
      kontext.fillStyle = farbe;
      kontext.fill();
    }

    function ebene(x, z, b, t, farbe, y = 0) {
      flaeche([[x, y, z], [x + b, y, z], [x + b, y, z + t], [x, y, z + t]].map(projiziere), farbe);
    }

    function quader(flaechen, x, y, z, b, h, t, farben, transformiere = (punkt) => punkt) {
      const ecken = [
        [x, y, z], [x + b, y, z], [x + b, y, z + t], [x, y, z + t],
        [x, y + h, z], [x + b, y + h, z], [x + b, y + h, z + t], [x, y + h, z + t],
      ].map((punkt) => projiziere(transformiere(punkt)));
      const seiten = [
        [[4, 7, 6, 5], 0], [[3, 2, 6, 7], 1], [[1, 5, 6, 2], 2],
        [[0, 4, 5, 1], 1], [[0, 3, 7, 4], 2],
      ];

      for (const [indizes, farbindex] of seiten) {
        const punkte = indizes.map((i) => ecken[i]);
        const [[ax, ay], [bx, by], [cx, cy]] = punkte;
        if ((bx - ax) * (cy - ay) - (by - ay) * (cx - ax) < 0) {
          const distanz = punkte.reduce((summe, punkt) => summe + punkt[2], 0) / 4;
          flaechen.push({ punkte, farbe: farben[farbindex], distanz });
        }
      }
    }

    function zeichneFlaechen(flaechen) {
      flaechen.sort((a, b) => a.distanz - b.distanz);
      flaechen.forEach(({ punkte, farbe }) => flaeche(punkte, farbe));
    }

    const keramik = ['#fff0d3', '#e6c6a4', '#bc947a'];
    const wand = [];
    quader(wand, -.18, -.35, -.18, 16.36, .34, 10.36, ['#ab7054', '#93614d', '#754e43']);
    quader(wand, -.16, 0, -.16, 16.32, 1.65, .25, keramik);
    quader(wand, -.16, 0, .09, .25, 1.65, 9.91, keramik);
    const sockel = ['#a8c9b9', '#77a291', '#608e80'];
    quader(wand, .09, 0, .09, 15.91, .25, .08, sockel);
    quader(wand, .09, 0, .17, .08, .25, 9.83, sockel);
    for (let x = .35; x < breite; x += .8) {
      quader(wand, x, .94, .09, .025, .49, .006, ['#b9886c', '#c5a084', '#c5a084']);
    }
    quader(wand, .09, 1.44, .09, 15.91, .045, .052, sockel);

    const moebel = stationen.map((station, index) => {
      const flaechen = [];
      const { x, z, b, t } = station;
      const farben = [
        ['#ba7853', '#9c5b40', '#794632'],
        ['#9ec2b1', '#6a998b', '#4b776c'],
        ['#bda7c0', '#9a7f9e', '#79627e'],
        ['#687a73', '#4b605a', '#354840'],
      ][index];
      const arbeitsplatte = index === 3 ? ['#d4ddd1', '#a7b3a7', '#818e83'] : keramik;
      quader(flaechen, x - b / 2 + .08, 0, z - t / 2 + .05, b - .16, 1.02, t - .1, farben);
      quader(flaechen, x - b / 2, 1.02, z - t / 2, b, .18, t, arbeitsplatte);
      for (const seite of [-1, 1]) {
        quader(flaechen, x + seite * .52 - .16, .69, z + t / 2 - .05, .32, .075, .06, arbeitsplatte);
      }

      if (index === 0) {
        const schuessel = ['#f2ba6c', '#d88c49', '#b96c37'];
        quader(flaechen, x - .65, 1.20, z - .25, .65, .13, .57, schuessel);
        quader(flaechen, x - .74, 1.33, z - .32, .83, .14, .72, schuessel);
        quader(flaechen, x - .62, 1.47, z - .22, .58, .045, .51, keramik);
        quader(flaechen, x + .27, 1.20, z + .08, .71, .12, .17, farben);
      } else if (index === 1) {
        quader(flaechen, x - .93, 1.20, z - .35, 1.86, .13, .76, farben);
        for (const [dx, h, zutat] of [
          [-.7, .45, ['#f8db94', '#d8a85e', '#bb894b']],
          [-.14, .58, keramik],
          [.42, .38, ['#f0ad81', '#c67f62', '#ad6250']],
        ]) {
          quader(flaechen, x + dx, 1.33, z - .24, .38, h, .41, zutat);
          quader(flaechen, x + dx - .03, 1.33 + h, z - .27, .44, .08, .47, farben);
        }
      } else if (index === 2) {
        quader(flaechen, x - .72, 1.20, z - .34, 1.44, .13, .8, farben);
        for (const dx of [-.67, .02]) {
          quader(flaechen, x + dx, 1.33, z - .3, .65, .10, .72, keramik);
          for (let i = 0; i < 3; i++) {
            quader(flaechen, x + dx + .1, 1.43, z - .15 + i * .12, .42, .006, .023, farben);
          }
        }
      } else {
        const ofenfront = ['#485453', '#273938', '#192c2b'];
        quader(flaechen, x - 1.01, 1.20, z - .51, 2.02, .87, 1.06, farben);
        quader(flaechen, x - .82, 1.36, z + .55, 1.64, .48, .055, ofenfront);
        quader(flaechen, x - .45, 1.76, z + .61, .9, .075, .1, arbeitsplatte);
        quader(flaechen, x + .7, 1.91, z + .55, .13, .085, .04, ['#f9d98a', '#df9b53', '#b9783f']);
      }

      return { flaechen, distanz: projiziere([x, 0, z])[2] };
    });

    function kochfigur() {
      const { x, z, blick } = figur;
      const schritt = reduzierteBewegung.matches ? 0 : figur.schritt;
      const flaechen = [];
      const vorn = Math.cos(blick);
      const seitlich = Math.sin(blick);
      const drehen = ([dx, y, dz]) => [
        x + dx * vorn + dz * seitlich, y, z - dx * seitlich + dz * vorn,
      ];
      const koch = (...teile) => quader(flaechen, ...teile, drehen);
      const weiss = ['#fff9e9', '#f4e3c5', '#cab899'];
      const haut = ['#efb483', '#d89669', '#ac6a51'];
      const schuerze = ['#edaf54', '#df9242', '#b56835'];
      const hose = ['#425c57', '#2c4742', '#193631'];
      const wippen = Math.abs(Math.sin(schritt)) * .055;
      for (const links of [-1, 1]) {
        koch(links * .17 - .13, 0, Math.sin(schritt) * links * .13 - .13, .26, .32 + wippen, .3, hose);
        koch(links * .39 - .11, .38 + wippen, -.11, .22, .34, .25, haut);
      }
      koch(-.3, .27 + wippen, -.2, .6, .54, .4, weiss);
      koch(-.24, .33 + wippen, .2, .48, .43, .04, schuerze);
      koch(-.26, .8 + wippen, -.21, .52, .43, .44, haut);
      for (const links of [-1, 1]) {
        koch(links * .106 - .023, 1.035 + wippen, .23, .046, .055, .013, hose);
      }
      koch(-.29, 1.18 + wippen, -.24, .58, .17, .49, weiss);
      koch(-.33, 1.34 + wippen, -.28, .66, .21, .55, weiss);
      return { flaechen, distanz: projiziere([x, 0, z])[2] };
    }

    function zeichne(naheStation) {
      kontext.fillStyle = boden;
      kontext.fillRect(0, 0, 960, 540);
      zeichneFlaechen(wand);
      for (let z = .17; z < tiefe; z += 1) {
        for (let x = .17; x < breite; x += 1) {
          const farbe = (Math.floor(x) + Math.floor(z)) % 2 ? '#f0d7b6' : '#f8e6ca';
          ebene(x, z, Math.min(.98, breite - x), Math.min(.98, tiefe - z), farbe);
        }
      }
      for (const station of stationen) {
        const aktiv = station === naheStation;
        ebene(station.x - 1.17, station.z + .86, 2.34, .85, aktiv ? '#1f6055' : '#8bac9d', .012);
        ebene(station.x - 1.05, station.z + .96, 2.1, .65, aktiv ? '#4c9a82' : '#a9c5b7', .014);
      }
      ebene(5.15, 8.53, 5.7, .96, '#87a99b', .012);
      ebene(5.28, 8.64, 5.44, .74, '#b6ccbc', .014);

      const [x, y] = projiziere([figur.x, 0, figur.z]);
      kontext.beginPath();
      kontext.ellipse(x, y + 2, 19, 8, 0, 0, Math.PI * 2);
      kontext.fillStyle = '#62463a40';
      kontext.fill();

      [...moebel, kochfigur()].sort((a, b) => a.distanz - b.distanz)
        .forEach((objekt) => zeichneFlaechen(objekt.flaechen));

      kontext.font = '700 19px system-ui, sans-serif';
      kontext.textAlign = 'center';
      kontext.textBaseline = 'middle';
      for (const station of stationen) {
        const [sx, sy] = projiziere([station.x, station.schildHoehe, station.z]);
        const b = kontext.measureText(station.name).width + 34;
        kontext.beginPath();
        kontext.roundRect(sx - b / 2, sy - 16, b, 32, 10);
        kontext.fillStyle = station === naheStation ? '#214f45' : '#fff8e9';
        kontext.fill();
        kontext.fillStyle = station === naheStation ? '#fff8e9' : '#28534b';
        kontext.fillText(station.name, sx, sy);
      }
    }

    let letzteStation;
    function aktualisiere() {
      const naheStation = stationen.find(({ x, z, b, t }) =>
        Math.hypot(
          Math.max(0, Math.abs(figur.x - x) - b / 2),
          Math.max(0, Math.abs(figur.z - z) - t / 2),
        ) < 1.05);
      if (naheStation !== letzteStation) {
        letzteStation = naheStation;
        beiStation(naheStation);
      }
      zeichne(naheStation);
    }

    function hindernis(x, z) {
      const radius = .32;
      if (x < radius || x > breite - radius || z < radius || z > tiefe - radius) {
        return 'Wand im Weg. Lauf in eine andere Richtung.';
      }
      if (stationen.some((station) => Math.abs(x - station.x) < station.b / 2 + radius &&
        Math.abs(z - station.z) < station.t / 2 + radius)) {
        return 'Arbeitsfläche im Weg. Lauf darum herum.';
      }
      return '';
    }

    function bewege(tasten, sekunden) {
      let x = 0;
      let z = 0;
      for (const taste of tasten) {
        const [dx, dz] = richtungen[taste];
        x += dx;
        z += dz;
      }
      const laenge = Math.hypot(x, z);
      if (!laenge || !sekunden) return;

      const schritt = 4.7 * sekunden / laenge;
      const dx = x * schritt;
      const dz = z * schritt;
      figur.blick = Math.atan2(dx, dz);
      const vorherX = figur.x;
      const vorherZ = figur.z;
      const blockiertX = dx && hindernis(figur.x + dx, figur.z);
      if (!blockiertX) figur.x += dx;
      const blockiertZ = dz && hindernis(figur.x, figur.z + dz);
      if (!blockiertZ) figur.z += dz;
      const weg = Math.hypot(figur.x - vorherX, figur.z - vorherZ);
      figur.schritt += weg * 9;
      aktualisiere();
      return weg ? '' : blockiertX || blockiertZ;
    }

    aktualisiere();
    return {
      bewege,
      halteAn() {
        figur.schritt = 0;
        zeichne(letzteStation);
      },
    };
  };
})();
