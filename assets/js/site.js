// Cookie notice, shared by every page.
(function () {
  'use strict';

  var KEY = 'kai-cookie-v1';
  var banner = document.querySelector('[data-cookie-banner]');
  if (!banner) return;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(value) { try { localStorage.setItem(KEY, value); } catch (e) {} }

  // Analytics loader (Google Tag Manager). Only called when the visitor accepts
  // all cookies, so no analytics tag loads before consent.
  var GTM_CONTAINER_ID = 'GTM-WP3PK7CT';
  function loadAnalytics() {
    if (window.kaiAnalyticsLoaded) return;
    window.kaiAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    // Start event Tag Manager needs so its page view triggers fire.
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    gtag('js', new Date());
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_CONTAINER_ID;
    document.head.appendChild(script);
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
