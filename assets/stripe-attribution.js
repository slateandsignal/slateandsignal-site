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
  /* Label format: source__medium__campaign__content. A missing part reads "none", so the order never shifts. */
  function part(v) { return clean(v).replace(/_{2,}/g, '_').replace(/^_+|_+$/g, '').slice(0, 45) || 'none'; }
  /* An untagged visit from another site is labelled with that site's name only, never its full address. */
  function fromReferrer() {
    try {
      var host = new URL(document.referrer).hostname.replace(/^www\./, '');
      if (!host || /(^|\.)(slateandsignal\.studio|stripe\.com)$/.test(host)) return '';
      return part(host.replace(/\./g, '-')) + '__referral__none__none';
    } catch (_) { return ''; }
  }
  var p = new URLSearchParams(window.location.search);
  var ref = '';
  if (clean(p.get('utm_source'))) {
    ref = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(function (k) { return part(p.get(k)); }).join('__');
    save(ref); /* The most recent tagged visit wins. */
  } else {
    ref = load();
    if (!ref && (ref = fromReferrer())) save(ref); /* A referring site never replaces a saved campaign. */
  }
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
