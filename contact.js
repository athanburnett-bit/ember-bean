/* Contact form: client-side validation of name, email, address, tel (+ message) */
(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var rules = {
    name: /^[A-Za-z][A-Za-z .'\-]{1,59}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    address: /^(?=.*[A-Za-z])(?=.*[0-9A-Za-z]).{8,120}$/,
    tel: /^\+?[0-9][0-9 ()\-]{6,18}[0-9]$/
  };
  function check(el) {
    var v = el.value.trim(), ok = el.checkValidity() && v.length > 0;
    if (rules[el.name]) ok = ok && rules[el.name].test(v);
    el.classList.toggle('is-valid', ok);
    el.classList.toggle('is-invalid', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  var fields = form.querySelectorAll('input, textarea');
  fields.forEach(function (el) {
    el.addEventListener('blur', function () { check(el); });
    el.addEventListener('input', function () { if (el.classList.contains('is-invalid')) check(el); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var allOk = true, first = null;
    fields.forEach(function (el) { if (!check(el)) { allOk = false; first = first || el; } });
    if (!allOk) { status.className = 'mt-3 text-danger'; status.textContent = 'Please fix the highlighted fields.'; first.focus(); return; }
    status.className = 'mt-3 text-muted'; status.textContent = 'Sending...';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('bad response');
        status.className = 'mt-3 text-success'; status.textContent = 'Thank you! Your message has been sent.';
        form.reset(); fields.forEach(function (el) { el.classList.remove('is-valid'); });
      })
      .catch(function () { status.className = 'mt-3 text-danger'; status.textContent = 'Sorry, the message could not be sent. Please try again later.'; });
  });
})();
