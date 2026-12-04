// Cookie notice, shared by every page.
(function () {
  'use strict';

  var KEY = 'kai-cookie';
  var banner = document.querySelector('[data-cookie-banner]');
  if (!banner) return;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(value) { try { localStorage.setItem(KEY, value); } catch (e) {} }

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
      banner.querySelector('button').focus();
    });
  });
})();
