(() => {
  const typen = new Set('boolean byte char double float int long short void String'.split(' '));
  const schluesselwoerter = new Set(
    'if else switch case default for while do break continue return class new final static public private protected try catch throw'.split(' '),
  );
  const literale = new Set(['true', 'false', 'null']);
  const muster = new RegExp([
    String.raw`(?<kommentar>\/\/[^\r\n]*|\/\*[\s\S]*?(?:\*\/|$))`,
    String.raw`(?<text>"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*')`,
    String.raw`(?<zahl>\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[fFdDlL]?)`,
    String.raw`(?<name>[$_\p{ID_Start}][$\p{ID_Continue}]*)`,
    String.raw`(?<operator>[=+*/%<>!&|?:^-]+)`,
  ].join('|'), 'gu');

  window.Backbus.markiereJava = function (code, quelltext = code.textContent) {
    const teile = document.createDocumentFragment();
    let position = 0;
    for (const treffer of quelltext.matchAll(muster)) {
      const [wort] = treffer;
      const { name, kommentar, text, zahl, operator } = treffer.groups;
      let stil;
      if (kommentar) stil = 'kommentar';
      else if (text) stil = 'text';
      else if (zahl || literale.has(name)) stil = 'literal';
      else if (typen.has(name)) stil = 'typ';
      else if (schluesselwoerter.has(name)) stil = 'schluesselwort';
      else if (name && /^\s*\(/u.test(quelltext.slice(treffer.index + wort.length))) stil = 'methode';
      else if (operator) stil = 'operator';

      if (!stil) continue;
      teile.append(quelltext.slice(position, treffer.index));
      const token = document.createElement('span');
      token.className = `java-${stil}`;
      token.textContent = wort;
      teile.append(token);
      position = treffer.index + wort.length;
    }
    teile.append(quelltext.slice(position));
    code.replaceChildren(teile);
  };
})();
