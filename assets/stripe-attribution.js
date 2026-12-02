/* Slate & Signal: carry a campaign/post label into Stripe Checkout. No payment or personal details are read. */
(function () {
  'use strict';
  var KEY = 'ss-stripe-ref';
  var DAYS = 30; /* A tagged visit stays attributed for 30 days, so a reader who returns later to buy is still counted. */
  function clean(v) { return String(v || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60); }
  function save(ref) {
    var rec = JSON.stringify({ ref: ref, exp: Date.now() + DAYS * 864e5 });
    try { localStorage.setItem(KEY, rec); } catch (_) {}
    try { sessionStorage.setItem(KEY, ref); } catch (_) { /* Current-page tracking still works when storage is unavailable. */ }
  }
  function load() {
    try {
      var rec = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (rec && rec.ref && rec.exp > Date.now()) return rec.ref;
      if (rec) localStorage.removeItem(KEY);
    } catch (_) {}
    try { return sessionStorage.getItem(KEY) || ''; } catch (_) { return ''; }
  }
  var p = new URLSearchParams(window.location.search);
  var src = clean(p.get('utm_source')), content = clean(p.get('utm_content'));
  var ref = src ? src + (content ? '_' + content : '') : '';
  if (ref) save(ref); else ref = load(); /* The most recent tagged visit wins. */
  if (!/^[a-z0-9_-]{1,200}$/.test(ref)) return;
  var links = document.querySelectorAll('a[href^="https://buy.stripe.com/"]');
  for (var i = 0; i < links.length; i++) {
    try {
      var u = new URL(links[i].href);
      if (!u.searchParams.has('client_reference_id')) {
        u.searchParams.set('client_reference_id', ref);
        links[i].href = u.toString();
      }
    } catch (_) {}
  }
})();
