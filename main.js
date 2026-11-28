/* Site-wide behaviour: back-to-top + lazy loading of non-critical page scripts */
(function () {
  'use strict';
  var topBtn = document.getElementById('back-top');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
    }, { passive: true });
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
  }
  // Load a script only when its section approaches the viewport
  var lazy = document.querySelector('[data-lazy-script]');
  if (lazy) {
    var load = function () {
      var s = document.createElement('script');
      s.src = lazy.getAttribute('data-lazy-script');
      s.defer = true;
      document.body.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e, o) {
        if (e[0].isIntersecting) { load(); o.disconnect(); }
      }, { rootMargin: '200px' });
      io.observe(lazy);
    } else { load(); }
  }
  // Journal: dynamically reveal more articles
  var more = document.getElementById('load-more');
  if (more) {
    more.addEventListener('click', function () {
      document.querySelectorAll('[data-extra]').forEach(function (el) { el.hidden = false; });
      more.hidden = true;
    });
  }
})();
