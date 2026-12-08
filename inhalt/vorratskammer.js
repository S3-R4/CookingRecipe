Backbus.karten.namen = [
  {
    id: 'namen-01',
    titel: 'Schreibweisen erkennen',
    auftrag: 'In Java schreiben wir Klassennamen in UpperCamelCase wie Rezept. Variablen und Methoden beginnen klein und folgen lowerCamelCase wie backzeitMinuten und berechneBackzeit. Weitere Wortteile beginnen jeweils groß. Welche Zeile nennt in dieser Reihenfolge Klasse, Variable und Methode richtig?',
    typ: 'wahl',
    optionen: [
      {
        text: 'rezept, backzeitMinuten, berechneBackzeit',
        richtig: false,
        feedback: 'Schau auf den ersten Buchstaben von rezept. Wie beginnt ein Klassenname?',
      },
      {
        text: 'Rezept, backzeitMinuten, berechneBackzeit',
        richtig: true,
        feedback: 'Du hast den Großbuchstaben der Klasse und die Kleinbuchstaben am Anfang der anderen Namen erkannt.',
      },
      {
        text: 'Rezept, BackzeitMinuten, BerechneBackzeit',
        richtig: false,
        feedback: 'Schau auf die ersten Buchstaben von Variable und Methode. Wie beginnt lowerCamelCase?',
      },
    ],
    erfolg: 'Rezept beginnt groß. backzeitMinuten und berechneBackzeit beginnen klein. In den zusammengesetzten Namen markieren Großbuchstaben den Anfang der weiteren Wortteile.',
  },
  {
    id: 'namen-02',
    titel: 'Eine Größe benennen',
    auftrag: 'Ein Rezept speichert die Backdauer in Minuten als ganze Zahl. Für eigene Namen im Rezept ist Deutsch vereinbart. Welcher Variablenname verrät dir sowohl den Zweck als auch die Einheit?',
    typ: 'wahl',
    optionen: [
      {
        text: 'backzeitMinuten',
        richtig: true,
        feedback: 'Du kannst am Namen ablesen, wie lange gebacken wird und in welcher Einheit.',
      },
      {
        text: 'intZeit',
        richtig: false,
        feedback: 'int steht für den Zahlentyp. Woran würdest du erkennen, welche Zeit gemeint ist und wie sie gemessen wird?',
      },
      {
        text: 't',
        richtig: false,
        feedback: 'Was könntest du allein am Buchstaben t über die Dauer und ihre Einheit ablesen?',
      },
    ],
    erfolg: 'backzeitMinuten benennt die Backdauer und ihre Einheit. Den Zahlentyp siehst du in Java an der Deklaration.',
  },
  {
    id: 'namen-03',
    titel: 'Eine Methode vorhersagen',
    auftrag: 'Auf jedes Blech passen zwölf Kekse. Ein Parameter ist eine Eingabe für die Methode. Mit return gibt sie ihr Ergebnis zurück. Welcher Methodenkopf verwendet deutsche Namen und verrät dir, was eingegeben und berechnet wird?',
    typ: 'wahl',
    code: [
      '/* Hier steht der Methodenkopf. */ {',
      '    return anzahlBleche * 12;',
      '}',
    ].join('\n'),
    optionen: [
      {
        text: 'int berechneBlechanzahl(int anzahlBleche)',
        richtig: false,
        feedback: 'Verfolge die Rechnung hinter return. Zählst du nach der Multiplikation Bleche oder Kekse?',
      },
      {
        text: 'int calculateCookieCount(int anzahlBleche)',
        richtig: false,
        feedback: 'Die Rechnung passt zum Namen. In welcher Sprache sollen die Namen im Rezept stehen?',
      },
      {
        text: 'int berechneKeksanzahl(int anzahlBleche)',
        richtig: true,
        feedback: 'Du hast die Bleche als Eingabe und die Zahl der Kekse als Ergebnis erkannt.',
      },
    ],
    erfolg: 'anzahlBleche gibt die Zahl der Bleche an. return liefert zwölf Kekse je Blech als Gesamtzahl. berechneKeksanzahl beschreibt dieses Ergebnis.',
  },
];
