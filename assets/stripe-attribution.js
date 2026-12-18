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
  function part(v) { return clean(v).replace(/_{2,}/g, '_').replace(/^_+|_+$/g, '').slice(0, 38) || 'none'; }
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
  var valid = function (v) { return /^[a-z0-9_-]{1,200}$/.test(v); };
  if (ref && !valid(ref)) ref = '';
  function apply(value) {
    if (!valid(value)) return;
    var links = document.querySelectorAll('a[href^="https://buy.stripe.com/"]');
    for (var i = 0; i < links.length; i++) {
      try {
        var u = new URL(links[i].href);
        var current = u.searchParams.get('client_reference_id');
        if (current && !links[i].ssRef) continue; /* A label written into the page by hand is left alone. */
        links[i].ssRef = true;
        u.searchParams.set('client_reference_id', value);
        links[i].href = u.toString();
      } catch (_) {}
    }
  }
  apply(ref);
  /* When Analytics is running, add its anonymous visit numbers so a sale can be matched to the visit:
     __g-<visitor>-<visitor>-<session>. Visitors who opted out, or who block Analytics, keep the plain label. */
  if (typeof window.gtag !== 'function') return;
  var ID = 'G-656HKKYWBH', visitor = '', session = '';
  function join() {
    if (!/^\d+\.\d+$/.test(visitor) || !/^\d+$/.test(session)) return;
    var full = (ref || 'none__none__none__none') + '__g-' + visitor.replace('.', '-') + '-' + session;
    if (valid(full)) apply(full);
  }
  window.gtag('get', ID, 'client_id', function (v) { visitor = String(v || ''); join(); });
  window.gtag('get', ID, 'session_id', function (v) { session = String(v || ''); join(); });
})();
