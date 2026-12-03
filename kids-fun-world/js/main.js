(function () {
  // yearly copyright
  document.querySelectorAll('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });

  // mobile menu
  var btn = document.querySelector('.menu-btn'), list = document.querySelector('nav ul');
  if (btn && list) {
    btn.addEventListener('click', function () { list.classList.toggle('open'); });
    list.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { list.classList.remove('open'); }); });
  }

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  } else { items.forEach(function (i) { i.classList.add('show'); }); }

  // screenshots: hide missing images; show a friendly note if none exist yet
  var shots = document.querySelectorAll('.shots img');
  if (shots.length) {
    var loaded = 0, done = 0;
    shots.forEach(function (img) {
      function fin(ok) {
        done++; if (ok) loaded++; else img.remove();
        if (done === shots.length && loaded === 0) {
          var n = document.getElementById('shots-empty'); if (n) n.hidden = false;
          var s = document.querySelector('.shots'); if (s) s.hidden = true;
        }
      }
      if (img.complete) fin(img.naturalWidth > 0);
      else { img.addEventListener('load', function () { fin(true); }); img.addEventListener('error', function () { fin(false); }); }
    });
  }
})();
