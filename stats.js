/* Visit counter for Photo Desk (desk.forrestblais.com/g/_/hit).
   No cookies and nothing saved in your browser: Photo Desk counts a visitor once a day from a code it
   throws away the next day, so nobody can be followed from one day to the next. Do Not Track is respected. */
(function () {
  'use strict';
  var host = location.hostname;
  if (host !== 'forrestblais.com' && host !== 'www.forrestblais.com') return;   // not on local copies or previews
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.webdriver) return;
  var U = 'https://desk.forrestblais.com/g/_/hit';
  var pv = Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 6);
  window.PD_PV = pv;   // the contact form sends this with a message, so Photo Desk can show how the visitor got there
  function send(o) {
    o.pv = pv;
    var body = JSON.stringify(o);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(U, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) { /* fall through */ }
    try { fetch(U, { method: 'POST', body: body, mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' } }); } catch (e) { /* offline */ }
  }
  var q = new URLSearchParams(location.search);
  send({ e: 'view', p: location.pathname, r: document.referrer, s: q.get('utm_source') || q.get('ref') || '' });
  // Time actually looking at the page (paused while the tab is hidden), sent when they leave or switch away.
  var shown = 0, since = document.visibilityState === 'visible' ? Date.now() : 0;
  function leave() {
    if (since) { shown += Date.now() - since; since = 0; }
    send({ e: 'leave', secs: Math.round(shown / 1000) });
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') leave(); else since = Date.now();
  });
  window.addEventListener('pagehide', leave);
  // Links out (Instagram, Etsy, email): which ones get clicked.
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.href || '';
    if (/^(mailto|tel):/.test(h) || (a.host && a.host !== location.host)) send({ e: 'out', h: h.slice(0, 200) });
  }, true);
})();
