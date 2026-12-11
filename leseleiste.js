// Inhaltsverzeichnis links: am Desktop offen, am Handy zugeklappt; markiert den Abschnitt, der gerade gelesen wird.
(function () {
  var d = document.getElementById('leiste');
  if (!d) return;
  var breit = window.matchMedia('(min-width: 1000px)');
  function passe() { d.open = breit.matches; }
  passe();
  breit.addEventListener ? breit.addEventListener('change', passe) : breit.addListener(passe);
  var akt = d.querySelector('li.aktiv');
  if (akt && breit.matches) {
    var nav = d.querySelector('nav');
    nav.scrollTop = Math.max(0, akt.offsetTop - 120);
  }
  d.addEventListener('click', function (e) {
    if (e.target.closest('a') && !breit.matches) d.open = false;
  });
  var links = d.querySelectorAll('.leiste-ab a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { map[decodeURIComponent(a.hash.slice(1))] = a; });
  var ziele = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var sichtbar = new Set();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.isIntersecting ? sichtbar.add(e.target) : sichtbar.delete(e.target); });
    var bester = null;
    ziele.forEach(function (z) { if (z.getBoundingClientRect().top < window.innerHeight * 0.35) bester = z; });
    links.forEach(function (a) { a.classList.remove('jetzt'); });
    if (bester) map[bester.id].classList.add('jetzt');
  }, { rootMargin: '0px 0px -60% 0px' });
  ziele.forEach(function (z) { io.observe(z); });
})();
