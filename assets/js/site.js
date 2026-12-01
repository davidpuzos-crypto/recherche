/* Tisselia Social Lab : en-tête, menu mobile et boutons de copie.
   Le site reste entièrement lisible sans JavaScript. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  /* Défilement doux, activé une fois la page chargée pour ne pas ralentir l'arrivée sur une ancre */
  window.addEventListener('load', function () {
    root.classList.add('is-ready');
  });

  /* Un filet sous l'en-tête dès que la page défile */
  var header = doc.querySelector('.site-header');

  if (header) {
    var ticking = false;
    var markStuck = function () {
      ticking = false;
      header.classList.toggle('is-stuck', window.scrollY > 4);
    };

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(markStuck);
        }
      },
      { passive: true }
    );
    markStuck();
  }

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

    /* Un clic en dehors du menu le referme */
    doc.addEventListener('click', function (event) {
      if (nav.classList.contains('is-open') && !header.contains(event.target)) {
        setMenu(false);
      }
    });
  }

  /* Boutons « Copier » : l'adresse de contact, le lien d'une page */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-copy]'), function (button) {
    var status = doc.getElementById(button.getAttribute('aria-describedby'));
    var say = function (message) {
      if (status) {
        status.textContent = message;
      }
    };

    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      var done = function () {
        say(button.getAttribute('data-copy-done') || 'Adresse copiée.');
      };
      var fallback = function () {
        var source = doc.getElementById(button.getAttribute('data-copy-source'));
        if (source && window.getSelection) {
          var range = doc.createRange();
          range.selectNodeContents(source);
          var selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          say('Adresse sélectionnée, vous pouvez la copier.');
        } else {
          say('Copie impossible ici. Le lien à copier : ' + text);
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
