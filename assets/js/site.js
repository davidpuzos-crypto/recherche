/* Tisselia Social Lab : menu mobile et copie de l'adresse.
   Le site reste entièrement lisible sans JavaScript. */
(function () {
  'use strict';

  var doc = document;

  /* Défilement doux, activé une fois la page chargée pour ne pas ralentir l'arrivée sur une ancre */
  window.addEventListener('load', function () {
    doc.documentElement.classList.add('is-ready');
  });

  /* Menu sur petit écran */
  var toggle = doc.querySelector('.nav-toggle');
  var nav = doc.getElementById('menu');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* Copier l'adresse de contact */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-copy]'), function (button) {
    var status = doc.getElementById(button.getAttribute('aria-describedby'));

    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      var done = function () {
        if (status) {
          status.textContent = 'Adresse copiée.';
        }
      };
      var fallback = function () {
        var source = doc.getElementById(button.getAttribute('data-copy-source'));
        if (source && window.getSelection) {
          var range = doc.createRange();
          range.selectNodeContents(source);
          var selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
        if (status) {
          status.textContent = 'Adresse sélectionnée, vous pouvez la copier.';
        }
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  });
})();
