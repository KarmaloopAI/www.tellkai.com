// Cookie notice, shared by every page.
(function () {
  'use strict';

  // Keep in sync with the consent key read in _includes/head.html.
  var KEY = 'kai-cookie-v2';
  var banner = document.querySelector('[data-cookie-banner]');
  if (!banner) return;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(value) { try { localStorage.setItem(KEY, value); } catch (e) {} }

  // Google Consent Mode. The Google tag is on every page with analytics storage
  // denied (see _includes/head.html), and a returning visitor's saved choice is
  // applied there. This tells it when the choice changes on the page.
  document.addEventListener('kai:consent', function (event) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', {
      analytics_storage: event.detail === 'all' ? 'granted' : 'denied'
    });
  });

  if (!read()) banner.hidden = false;

  banner.addEventListener('click', function (event) {
    var button = event.target.closest('[data-cookie-choice]');
    if (!button) return;
    var choice = button.getAttribute('data-cookie-choice');
    save(choice);
    banner.hidden = true;
    // The consent listener above passes the choice on to the Google tag.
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
