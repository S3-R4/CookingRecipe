Backbus.karten.struktur = [
  {
    id: 'struktur-01',
    titel: 'Klammern lesen',
    auftrag: 'Welche Anweisung wird auch dann ausgeführt, wenn genugMehl den Wert false hat?',
    typ: 'wahl',
    code: [
      'if (genugMehl) {',
      '    System.out.println("Teig kneten");',
      '}',
      'System.out.println("Arbeitsfläche aufräumen");',
    ].join('\n'),
    optionen: [
      {
        text: 'Nur die Ausgabe „Teig kneten“.',
        richtig: false,
        feedback: 'Schau zwischen die geschweiften Klammern. Welche Ausgabe hängt von genugMehl ab?',
      },
      {
        text: 'Nur die Ausgabe „Arbeitsfläche aufräumen“.',
        richtig: true,
        feedback: 'Du hast die Blockgrenze gefunden.',
      },
      {
        text: 'Keine der beiden Ausgaben.',
        richtig: false,
        feedback: 'Lies nach der schließenden Klammer weiter. Welche Ausgabe steht dort?',
      },
    ],
    erfolg: 'Bei false überspringt Java den Block bis zur schließenden Klammer. Danach führt es die Ausgabe zum Aufräumen aus.',
  },
  {
    id: 'struktur-02',
    titel: 'Einrückung reparieren',
    auftrag: 'Rücke die Zeilen so ein, dass du die Blockgrenzen an der Einrückung erkennst. Die Küchenregel lautet vier Leerzeichen je Blockebene.',
    typ: 'einzug',
    zeilen: [
      { text: 'if (teigBereit) {', start: 0, soll: 0 },
      { text: 'System.out.println("Teig ausrollen");', start: 1, soll: 1 },
      { text: '}', start: 0, soll: 0 },
      { text: 'System.out.println("Blech bereitstellen");', start: 1, soll: 0 },
    ],
    erfolg: 'Die Ausgabe zum Blech steht hinter der schließenden Klammer. Auf derselben Höhe wie das if siehst du sofort, dass sie außerhalb des Blocks liegt.',
  },
  {
    id: 'struktur-03',
    titel: 'Zwei Arbeitsschritte gliedern',
    auftrag: 'Rücke Vorbereitung und Backen mit vier Leerzeichen je Blockebene ein. Die Leerzeile ist vorgegeben. ofenTemperatur gibt die Temperatur in Grad Celsius an.',
    typ: 'einzug',
    zeilen: [
      { text: 'if (teigBereit) {', start: 0, soll: 0 },
      { text: 'System.out.println("Teig ausrollen");', start: 0, soll: 1 },
      { text: 'System.out.println("Kekse ausstechen");', start: 0, soll: 1 },
      { text: '}', start: 0, soll: 0 },
      { text: '', start: 0, soll: 0 },
      { text: 'if (ofenTemperatur >= 180) {', start: 0, soll: 0 },
      { text: 'System.out.println("Blech in den Ofen schieben");', start: 0, soll: 1 },
      { text: '}', start: 0, soll: 0 },
    ],
    erfolg: 'Die beiden Ausgaben zur Vorbereitung stehen auf derselben Höhe. Die Leerzeile trennt Vorbereitung und Backen. Mit den Leerzeichen um >= erkennst du den Temperaturvergleich leichter.',
  },
];
