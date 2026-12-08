Backbus.karten.doku = [
  {
    id: 'doku-01',
    titel: 'Den Grund erklären',
    auftrag: 'Für zwei Bleche wird Umluft eingeschaltet, damit beide Bleche gleichmäßig backen. Ein Kommentar mit // ist eine Notiz für Menschen, die den Code lesen. Welcher Kommentar gehört an die markierte Stelle und erklärt den Grund? Die Zeile mit der Backtemperatur erklärt sich durch ihren Namen.',
    typ: 'wahl',
    code: [
      'int backtemperaturGradCelsius = 170;',
      'boolean umluft = false;',
      'if (anzahlBleche == 2) {',
      '    // Hier fehlt der Grund.',
      '    umluft = true;',
      '}',
    ].join('\n'),
    optionen: [
      {
        text: '// Schaltet Umluft ein.',
        richtig: false,
        feedback: 'Du siehst schon an umluft = true, was passiert. Warum braucht das Rezept hier Umluft?',
      },
      {
        text: '// Mit Umluft backen beide Bleche gleichmäßig.',
        richtig: true,
        feedback: 'Du hast den Grund gefunden. Die Zuweisung allein verrät ihn dir nicht.',
      },
      {
        text: '// Die Kekse backen bei 170 Grad Celsius.',
        richtig: false,
        feedback: 'Du findest die Temperatur in der ersten Zeile. Welche Entscheidung steht direkt unter dem Kommentar?',
      },
    ],
    erfolg: 'Der Kommentar erklärt, warum das Rezept bei zwei Blechen Umluft vorsieht. Der Name backtemperaturGradCelsius nennt Zweck und Einheit bereits.',
  },
  {
    id: 'doku-02',
    titel: 'Einen alten Kommentar berichtigen',
    auftrag: 'Laut Rezept sollen die Kekse ab zehn Minuten Backzeit kontrolliert werden. Der Code setzt das bereits um. Welcher Kommentar berichtigt die alte Notiz?',
    typ: 'wahl',
    code: [
      '// Kekse erst nach mehr als zehn Minuten kontrollieren.',
      'if (backzeitMinuten >= 10) {',
      '    kekseKontrollieren = true;',
      '}',
    ].join('\n'),
    optionen: [
      {
        text: '// Kekse ab zehn Minuten Backzeit kontrollieren.',
        richtig: true,
        feedback: 'Du hast die Grenze richtig gelesen. Genau zehn Minuten zählen schon.',
      },
      {
        text: '// Kekse nur bei genau zehn Minuten Backzeit kontrollieren.',
        richtig: false,
        feedback: 'Setz gedanklich elf Minuten ein. Ist die Bedingung dann auch wahr?',
      },
      {
        text: '// Kekse bis einschließlich zehn Minuten Backzeit kontrollieren.',
        richtig: false,
        feedback: 'Setz gedanklich neun Minuten ein. Erfüllt neun die Bedingung >= 10?',
      },
    ],
    erfolg: 'Die Bedingung ist bei zehn Minuten und bei längerer Backzeit wahr. Der berichtigte Kommentar nennt dieselbe Grenze wie das Rezept.',
  },
  {
    id: 'doku-03',
    titel: 'Eine Methode mit Javadoc erklären',
    auftrag: 'Die Methode rechnet eine Backdauer von Minuten in Sekunden um. Ein Javadoc-Kommentar beginnt mit /** und endet mit */. Er beschreibt den Zweck der Methode. Nach @param stehen der genaue Name und die Bedeutung der Eingabe. Nach @return steht die Bedeutung des Ergebnisses. Welcher Kommentar passt über den Methodenkopf?',
    typ: 'wahl',
    code: [
      'int berechneBackzeitSekunden(int backzeitMinuten) {',
      '    return backzeitMinuten * 60;',
      '}',
    ].join('\n'),
    optionen: [
      {
        text: [
          '/** Rechnet die Backdauer in Sekunden um.',
          ' * @param minuten Backdauer in Minuten',
          ' * @return Backdauer in Sekunden',
          ' */',
        ].join('\n'),
        richtig: false,
        feedback: 'Vergleiche das Wort nach @param mit dem Namen in den Klammern des Methodenkopfs.',
      },
      {
        text: [
          '/** Rechnet die Backdauer in Minuten um.',
          ' * @param backzeitMinuten Backdauer in Sekunden',
          ' * @return Backdauer in Minuten',
          ' */',
        ].join('\n'),
        richtig: false,
        feedback: 'Rechne mit zwei Minuten. Welche Einheit hat das Ergebnis 120?',
      },
      {
        text: [
          '/** Rechnet die Backdauer in Sekunden um.',
          ' * @param backzeitMinuten Backdauer in Minuten',
          ' * @return Backdauer in Sekunden',
          ' */',
        ].join('\n'),
        richtig: true,
        feedback: 'Du hast den Parameternamen und die Einheiten für Eingabe und Ergebnis richtig zugeordnet.',
      },
    ],
    erfolg: 'Die Dokumentationsansicht zeigt die Methode mit ihrem Zweck, der Eingabe in Minuten und dem Ergebnis in Sekunden.',
    vorschau: [
      'int berechneBackzeitSekunden(int backzeitMinuten)',
      '',
      'Beschreibung: Rechnet die Backdauer in Sekunden um.',
      'Parameter: backzeitMinuten – Backdauer in Minuten',
      'Rückgabe: Backdauer in Sekunden',
    ].join('\n'),
  },
];
