// Home page interactions: channel thread and audience switch.
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function press(buttons, active) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === active)); });
  }

  var thread = document.querySelector('[data-thread]');
  if (thread) {
    var tabs = Array.prototype.slice.call(thread.querySelectorAll('[data-channel]'));
    var panels = thread.querySelectorAll('[data-panel]');
    var ledger = thread.querySelectorAll('.ledger');
    var current = 0;
    var timer = null;

    var show = function (n) {
      current = n;
      press(tabs, tabs[n]);
      panels.forEach(function (p) { p.hidden = Number(p.dataset.panel) !== n; });
      ledger.forEach(function (row) { row.dataset.on = String(Number(row.dataset.from) <= n); });
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        clearInterval(timer);
        show(Number(tab.dataset.channel));
      });
    });

    // Cycles through the channels until the visitor picks one.
    if (!reducedMotion) timer = setInterval(function () { show((current + 1) % tabs.length); }, 5600);
  }

  var audiences = document.querySelector('[data-audiences]');
  if (audiences) {
    var switches = Array.prototype.slice.call(audiences.querySelectorAll('[data-audience]'));
    switches.forEach(function (button) {
      button.addEventListener('click', function () {
        press(switches, button);
        audiences.querySelectorAll('[data-audience-panel]').forEach(function (panel) {
          panel.hidden = panel.dataset.audiencePanel !== button.dataset.audience;
        });
      });
    });
  }
})();
