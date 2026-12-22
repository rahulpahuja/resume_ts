/*
 * Analytics consent gate. Google Analytics and Microsoft Clarity load only after
 * the visitor clicks Accept. No choice or Decline = nothing is loaded.
 *
 * Page config via data attributes on the <script> tag:
 *   data-ga="G-XXXX"       Google Analytics measurement ID (optional)
 *   data-clarity="id"      Microsoft Clarity project ID (optional)
 *   data-ab="2d"           ab_variant sent with GA (optional)
 *
 * Any element with [data-consent-settings] reopens the banner.
 */
(function () {
  'use strict';
  var script = document.currentScript;
  if (!script) return;
  var GA = script.getAttribute('data-ga');
  var CLARITY = script.getAttribute('data-clarity');
  var AB = script.getAttribute('data-ab');
  var KEY = 'analytics-consent';
  var loaded = false;

  // gtag stub: calls queue in dataLayer and are only sent if gtag.js is loaded after Accept.
  if (GA) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    if (AB) window.gtag('set', 'user_properties', { ab_variant: AB });
    window.gtag('config', GA, AB ? { ab_variant: AB } : {});
  }

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      return v && (v.status === 'granted' || v.status === 'denied') ? v.status : null;
    } catch (e) { return null; }
  }
  function write(status) {
    try { localStorage.setItem(KEY, JSON.stringify({ status: status, ts: new Date().toISOString() })); } catch (e) {}
  }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    if (GA) {
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
      var g = document.createElement('script');
      g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA);
      document.head.appendChild(g);
    }
    if (CLARITY) {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, 'clarity', 'script', CLARITY);
      window.clarity('consent');
    }
  }

  function clearCookies() {
    var host = location.hostname.split('.');
    var domains = ['', location.hostname];
    if (host.length > 1) domains.push('.' + host.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_clck|_clsk|CLID|ANONCHK|MR|MUID|SM|SRM_B)/.test(n)) return;
      domains.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  function decide(status) {
    var prev = read();
    write(status);
    removeBanner();
    if (status === 'granted') {
      loadAnalytics();
    } else if (prev === 'granted' || loaded) {
      clearCookies();
      location.reload(); // drop the already-loaded third-party scripts
    }
  }

  var banner;
  function removeBanner() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }

  function showBanner() {
    if (banner) return;
    var current = read();
    banner = document.createElement('div');
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Analytics consent');
    banner.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:2147483647;' +
      'background:#111;color:#f2f2f2;border:1px solid #333;border-radius:12px;padding:16px 18px;' +
      'font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.4)';
    var p = document.createElement('p');
    p.style.cssText = 'margin:0 0 12px;color:inherit';
    p.appendChild(document.createTextNode('May I use analytics (Google Analytics and Microsoft Clarity, including session replay) to understand how this site is used? Nothing loads unless you accept. '));
    var a = document.createElement('a');
    a.href = '/privacy/';
    a.textContent = 'Privacy Policy';
    a.style.cssText = 'color:#8ab4ff';
    p.appendChild(a);
    if (current) p.appendChild(document.createTextNode(' Current choice: ' + (current === 'granted' ? 'accepted' : 'declined') + '.'));
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap';
    function btn(label, status) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.style.cssText = 'flex:1 1 140px;padding:10px 14px;border-radius:8px;border:1px solid #666;background:#222;color:#fff;font:inherit;font-weight:600;cursor:pointer';
      b.addEventListener('click', function () { decide(status); });
      return b;
    }
    row.appendChild(btn('Decline', 'denied'));
    row.appendChild(btn('Accept', 'granted'));
    banner.appendChild(p);
    banner.appendChild(row);
    document.body.appendChild(banner);
  }

  window.openConsent = showBanner;

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-consent-settings]');
    if (t) { e.preventDefault(); showBanner(); }
  });

  function init() {
    var s = read();
    if (s === 'granted') loadAnalytics();
    else {
      // gtag can rewrite its cookie while the page unloads after withdrawal; sweep again.
      if (s === 'denied') clearCookies();
      if (s === null) showBanner();
    }
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
