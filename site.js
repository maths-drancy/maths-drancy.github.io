(function () {
  var TOUT = window.CATALOGUE || [], NOMS = { '6e': 'Sixième', '5e': 'Cinquième', '4e': 'Quatrième', '3e': 'Troisième' };
  // Rubriques dans l'ordre d'affichage ; « prevue » : affichée même vide (« À venir »)
  var RUB = [['calcul', 'Calcul', true], ['litteral', 'Calcul littéral', true], ['lettre', 'La lettre', true],
    ['vacances', 'Révisions de vacances'], ['fiche', 'Fiches de révision'], ['exercices', 'Exercices'], ['auto', 'Automatismes du brevet'], ['brevet', 'Brevets blancs'], ['eval', 'Évaluations passées'], ['autre', 'Autres documents']];
  var CORR = / – corrigé$/;
  var liste = document.getElementById('liste'), nav = document.getElementById('niveaux');
  function el(t, txt) { var e = document.createElement(t); if (txt) e.textContent = txt; return e; }
  function lien(href, txt) { var a = el('a', txt); a.href = href; return a; }
  function pdf(d) { return 'pdf/' + encodeURIComponent(d.fichier); }
  // Une ligne par document ; son corrigé (même titre suivi de « – corrigé ») est mis sur la même ligne
  function ligne(d, L) {
    var li = el('li'), c = L.filter(function (x) { return x.titre === d.titre + ' – corrigé'; })[0];
    li.appendChild(lien(pdf(d), d.titre));
    if (c) { var s = el('span'); s.className = 'corr'; s.appendChild(document.createTextNode(' · ')); s.appendChild(lien(pdf(c), 'corrigé')); li.appendChild(s); }
    return li;
  }
  function montrer() {
    var h = location.hash.slice(1), niv = NOMS[h] ? h : '6e'; nav.textContent = liste.textContent = '';
    Object.keys(NOMS).forEach(function (n) { var a = lien('#' + n, NOMS[n]); if (n === niv) a.setAttribute('aria-current', 'page'); nav.appendChild(a); });
    RUB.forEach(function (r) {
      var L = TOUT.filter(function (d) { return d.niv === niv && d.type === r[0]; });
      var seuls = L.filter(function (d) { return !CORR.test(d.titre) || !L.some(function (x) { return x.titre === d.titre.replace(CORR, ''); }); });
      if (!seuls.length && !r[2]) return;
      var s = el('section'); s.appendChild(el('h2', r[1]));
      if (seuls.length) { var u = el('ul'); seuls.forEach(function (d) { u.appendChild(ligne(d, L)); }); s.appendChild(u); }
      else { var p = el('p', 'À venir.'); p.className = 'rien'; s.appendChild(p); }
      liste.appendChild(s);
    });
  }
  addEventListener('hashchange', montrer); montrer();
})();
