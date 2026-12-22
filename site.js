(function () {
  var TOUT = window.CATALOGUE || [];
  // Onglets : les thèmes ; sous-onglets : les classes. « prevu » : thème affiché même sans document (« À venir »).
  var THEMES = [['calcul', 'Calcul', true], ['decimaux', 'Nombres décimaux'], ['litteral', 'Calcul littéral', true], ['reperage', 'Repérage', true], ['lecons', 'Leçons', true],
    ['vacances', 'Révisions de vacances'], ['fiche', 'Fiches de révision'], ['exercices', 'Exercices'], ['auto', 'Automatismes du brevet'], ['brevet', 'Brevets blancs'], ['eval', 'Évaluations passées'], ['autre', 'Autres documents']];
  var CLASSES = [['6e', '6e'], ['5e', '5e'], ['4e', '4e'], ['3e', '3e']];
  var CORR = / – corrigé$/;
  var navT = document.getElementById('themes'), navC = document.getElementById('classes'), liste = document.getElementById('liste');
  function el(t, txt) { var e = document.createElement(t); if (txt) e.textContent = txt; return e; }
  function lien(href, txt) { var a = el('a', txt); a.href = href; return a; }
  function pdf(d) { return 'pdf/' + encodeURIComponent(d.fichier); }
  function docs(th, c) { return TOUT.filter(function (d) { return d.type === th && (!c || d.niv === c); }); }
  // Une ligne par feuille ; son corrigé (même titre suivi de « – corrigé ») est mis sur la même ligne
  function ligne(d, L) {
    var li = el('li'), c = L.filter(function (x) { return x.titre === d.titre + ' – corrigé'; })[0];
    li.appendChild(lien(pdf(d), d.titre));
    if (c) { var s = el('span'); s.className = 'corr'; s.appendChild(document.createTextNode(' · ')); s.appendChild(lien(pdf(c), 'corrigé')); li.appendChild(s); }
    return li;
  }
  function montrer() {
    var h = location.hash.slice(1).split('-'), vus = THEMES.filter(function (t) { return t[2] || docs(t[0]).length; });
    var th = vus.filter(function (t) { return t[0] === h[0]; })[0] || vus[0];
    var avec = CLASSES.filter(function (c) { return docs(th[0], c[0]).length; });
    var cl = CLASSES.filter(function (c) { return c[0] === h[1]; })[0] || avec[0] || CLASSES[0];
    navT.textContent = navC.textContent = liste.textContent = '';
    vus.forEach(function (t) { var a = lien('#' + t[0], t[1]); if (t === th) a.setAttribute('aria-current', 'page'); navT.appendChild(a); });
    CLASSES.forEach(function (c) { var a = lien('#' + th[0] + '-' + c[0], c[1]); if (c === cl) a.setAttribute('aria-current', 'page'); navC.appendChild(a); });
    var L = docs(th[0], cl[0]), seuls = L.filter(function (d) { return !CORR.test(d.titre) || !L.some(function (x) { return x.titre === d.titre.replace(CORR, ''); }); });
    if (seuls.length) { var u = el('ul'); seuls.forEach(function (d) { u.appendChild(ligne(d, L)); }); liste.appendChild(u); }
    else { var p = el('p', 'À venir.'); p.className = 'rien'; liste.appendChild(p); }
  }
  addEventListener('hashchange', montrer); montrer();
})();
