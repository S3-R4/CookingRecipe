const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { createContext, runInContext } = require('node:vm');

const pakete = [
  ['teigkueche.js', 'karten', 'struktur', 3, 2],
  ['vorratskammer.js', 'karten', 'namen', 3],
  ['rezeptbuch.js', 'karten', 'doku', 3],
  ['ofen-struktur.js', 'ofen', 'struktur', 17, 4],
  ['ofen-namen.js', 'ofen', 'namen', 17],
  ['ofen-doku.js', 'ofen', 'doku', 16],
];

function istText(wert) {
  return typeof wert === 'string' && wert.trim().length > 0;
}

function pruefeWahl(optionen, fundstelle) {
  assert(Array.isArray(optionen) && optionen.length === 3,
    `${fundstelle}: genau drei Optionen erwartet`);
  for (const [index, option] of optionen.entries()) {
    const stelle = `${fundstelle}, Option ${index + 1}`;
    assert(istText(option?.text), `${stelle}: nichtleerer Antworttext erwartet`);
    assert(typeof option.richtig === 'boolean', `${stelle}: richtig muss ein Boolean sein`);
    assert(istText(option.feedback), `${stelle}: nichtleeres Feedback erwartet`);
  }
  assert(new Set(optionen.map(option => option.text.trim())).size === 3,
    `${fundstelle}: drei unterschiedliche Antworttexte erwartet`);
  assert(new Set(optionen.map(option => option.feedback.trim())).size === 3,
    `${fundstelle}: eigenes Feedback pro Option erwartet`);
  assert(optionen.filter(option => option.richtig).length === 1,
    `${fundstelle}: genau eine richtige Option erwartet`);
}

function pruefeEinzug(zeilen, fundstelle) {
  assert(Array.isArray(zeilen), `${fundstelle}: zeilen muss ein Array sein`);
  for (const [index, zeile] of zeilen.entries()) {
    const stelle = `${fundstelle}, Zeile ${index + 1}`;
    assert(typeof zeile?.text === 'string', `${stelle}: text muss eine Zeichenkette sein`);
    for (const feld of ['start', 'soll']) {
      assert(Number.isInteger(zeile[feld]) && zeile[feld] >= 0,
        `${stelle}: ${feld} muss eine nichtnegative ganze Zahl sein`);
    }
    if (zeile.text.trim() === '') {
      assert(zeile.text === '' && zeile.start === 0 && zeile.soll === 0,
        `${stelle}: Leerzeilen brauchen leeren Text und Einrückungsstufe 0`);
    }
  }
  assert(zeilen.some(zeile => zeile.start !== zeile.soll),
    `${fundstelle}: mindestens eine Zeile muss korrigiert werden`);
}

function pruefePaket(backbus, [datei, bereich, thema, anzahl, einzugAnzahl]) {
  const missionen = backbus[bereich]?.[thema];
  assert(Array.isArray(missionen), `${datei}: Backbus.${bereich}.${thema} muss ein Array sein`);

  const praefix = bereich === 'ofen' ? `ofen-${thema}` : thema;
  for (let index = 0; index < anzahl; index += 1) {
    const id = `${praefix}-${String(index + 1).padStart(2, '0')}`;
    const fundstelle = `${datei}, ${id} (Position ${index + 1})`;
    const mission = missionen[index];
    assert(mission?.id === id,
      `${fundstelle}: erwartete ID fehlt, gefunden: ${mission?.id ?? 'kein Eintrag'}`);
    for (const feld of ['titel', 'auftrag', 'erfolg']) {
      assert(istText(mission[feld]), `${fundstelle}: ${feld} muss nichtleerer Text sein`);
    }
    for (const feld of ['code', 'vorschau']) {
      assert(!(feld in mission) || typeof mission[feld] === 'string',
        `${fundstelle}: ${feld} muss eine Zeichenkette sein`);
    }
    if (id === 'doku-03') {
      assert(istText(mission.vorschau), `${fundstelle}: nichtleere Javadoc-Vorschau erwartet`);
    }
    if (thema === 'namen') {
      assert(mission.typ === 'wahl', `${fundstelle}: Namensaufgaben müssen Wahlaufgaben sein`);
    }
    switch (mission.typ) {
      case 'wahl':
        pruefeWahl(mission.optionen, fundstelle);
        break;
      case 'einzug':
        pruefeEinzug(mission.zeilen, fundstelle);
        break;
      default:
        assert.fail(`${fundstelle}: unbekannter Aufgabentyp ${mission.typ}`);
    }
  }
  assert(missionen.length === anzahl,
    `${datei}: ${anzahl} Aufgaben erwartet, gefunden: ${missionen.length}`);
  if (einzugAnzahl !== undefined) {
    assert(missionen.filter(mission => mission.typ === 'einzug').length === einzugAnzahl,
      `${datei}: genau ${einzugAnzahl} Einrückungsaufgaben erwartet`);
  }
  return missionen.length;
}

try {
  const kontext = createContext();
  runInContext('globalThis.window = globalThis; window.Backbus = { karten: {}, ofen: {} };', kontext);
  for (const [datei] of pakete) {
    const pfad = join(__dirname, '..', 'inhalt', datei);
    try {
      runInContext(readFileSync(pfad, 'utf8'), kontext, { filename: pfad });
    } catch (fehler) {
      throw new Error(`${datei}: ${fehler.message}`);
    }
  }

  const summen = { karten: 0, ofen: 0 };
  for (const paket of pakete) {
    summen[paket[1]] += pruefePaket(kontext.Backbus, paket);
  }
  console.log(`Datenprüfung bestanden: ${summen.karten} Kartenmissionen und ${summen.ofen} Ofenaufgaben.`);
} catch (fehler) {
  console.error(`Datenprüfung fehlgeschlagen: ${fehler.message}`);
  process.exitCode = 1;
}
