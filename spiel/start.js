(() => {
  const backbus = window.Backbus;
  const ansicht = document.getElementById('ansicht');

  backbus.beendeSpiel = function () {
    const aufgabe = document.getElementById('aufgabe');
    aufgabe.replaceChildren();
    aufgabe.hidden = true;
    ansicht.innerHTML = `
      <h2 tabindex="-1">Alle Herzen verloren</h2>
      <button type="button">Neu starten</button>
    `;
    ansicht.querySelector('h2').focus();
    backbus.sage('Komm, wir versuchen’s noch mal.', 'enttaeuscht');
    ansicht.querySelector('button').addEventListener('click', () => window.location.reload(), { once: true });
  };

  ansicht.innerHTML = `
    <div class="start-strasse" aria-hidden="true">
      <div class="start-bus-spur">
        <div class="start-bus">
          <span class="start-bus-rad"></span>
          <span class="start-bus-rad"></span>
        </div>
      </div>
    </div>
    <h2>Deine erste Java-Methode</h2>
    <p>Eine Methode bündelt Anweisungen. Diese Methode verdoppelt eine Zahl.</p>
    <pre class="java-block"><code>int verdopple(int menge) {
    return menge * 2;
}</code></pre>
    <p>Beim Aufruf <code>verdopple(3)</code> bekommt die Variable <code>menge</code>
      den Wert <strong>3</strong>. Die Methode rechnet <code>3 * 2</code> und
      gibt mit <code>return</code> die <strong>6</strong> zurück.</p>
    <div class="aktionsleiste">
      <button class="knopf-primaer" data-symbol="weiter" type="button">In die Küche</button>
    </div>
  `;
  backbus.markiereJava(ansicht.querySelector('pre code'));
  ansicht.querySelector('button').addEventListener('click', () => backbus.zeigeKarte());
  backbus.sage('Willkommen im Backbus! Schau dir das Beispiel an. In der Küche findest du deine erste Station.', 'neutral');
})();
