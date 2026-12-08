window.Backbus.geloest = new Set();

window.Backbus.abschliessen = function (id) {
  window.Backbus.geloest.add(id);
};
