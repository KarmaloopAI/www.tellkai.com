// Cookie notice, shared by every page.
(function () {
  'use strict';

  var KEY = 'kai-cookie-v1';
  var banner = document.querySelector('[data-cookie-banner]');
  if (!banner) return;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(value) { try { localStorage.setItem(KEY, value); } catch (e) {} }

  // Analytics loader. Only called when the visitor accepts all cookies.
  // TODO: replace GA4_MEASUREMENT_ID with the real GA4 measurement ID (format G-XXXXXXXXXX)
  // and uncomment the snippet below when GA4 is added.
  var GA4_MEASUREMENT_ID = 'GA4_MEASUREMENT_ID';
  function loadAnalytics() {
    if (window.kaiAnalyticsLoaded) return;
    window.kaiAnalyticsLoaded = true;
    // TODO: uncomment when GA4 is ready. No analytics tag is injected until then.
    // var script = document.createElement('script');
    // script.async = true;
    // script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_MEASUREMENT_ID;
    // document.head.appendChild(script);
    // window.dataLayer = window.dataLayer || [];
    // function gtag() { window.dataLayer.push(arguments); }
    // window.gtag = gtag;
    // gtag('js', new Date());
    // gtag('config', GA4_MEASUREMENT_ID, { anonymize_ip: true });
  }

  // Wire the consent event to the analytics loader. Fires on page load for
  // returning visitors who already consented, and whenever consent changes.
  document.addEventListener('kai:consent', function (event) {
    if (event.detail === 'all') loadAnalytics();
  });
  if (read() === 'all') loadAnalytics();

  if (!read()) banner.hidden = false;

  banner.addEventListener('click', function (event) {
    var button = event.target.closest('[data-cookie-choice]');
    if (!button) return;
    var choice = button.getAttribute('data-cookie-choice');
    save(choice);
    banner.hidden = true;
    // Load analytics from a listener on this event, and only when the choice is "all".
    document.dispatchEvent(new CustomEvent('kai:consent', { detail: choice }));
  });

  document.querySelectorAll('[data-cookie-settings]').forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      banner.hidden = false;
      var first = banner.querySelector('button');
      if (first) first.focus();
    });
  });
})();
