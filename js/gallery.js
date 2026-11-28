/* Gallery: category filter + accessible lightbox (Bootstrap modal) */
(function () {
  'use strict';
  var buttons = document.querySelectorAll('[data-filter]');
  var cols = document.querySelectorAll('.gallery-col');
  var status = document.getElementById('filter-status');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter'), n = 0;
      buttons.forEach(function (x) {
        var on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', on);
      });
      cols.forEach(function (c) {
        var show = f === 'all' || c.getAttribute('data-cat') === f;
        c.hidden = !show; if (show) n++;
      });
      status.textContent = n + ' images shown';
    });
  });
  var modal = document.getElementById('lightbox');
  modal.addEventListener('show.bs.modal', function (ev) {
    var t = ev.relatedTarget;
    document.getElementById('lightbox-img').src = t.getAttribute('data-full');
    document.getElementById('lightbox-img').alt = t.getAttribute('data-caption');
    document.getElementById('lightbox-title').textContent = t.getAttribute('data-caption');
  });
})();
