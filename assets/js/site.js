/* Tisselia Social Lab : menu mobile, sommaire de la page de recherche, copie de l'adresse.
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

  /* Sommaire : ouvert sur grand écran, replié sur petit écran, section en cours signalée */
  var toc = doc.querySelector('.toc');

  if (toc) {
    var wide = window.matchMedia('(min-width: 66rem)');
    var syncToc = function () {
      toc.open = wide.matches;
    };

    syncToc();
    if (wide.addEventListener) {
      wide.addEventListener('change', syncToc);
    }

    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var targets = links
      .map(function (link) {
        return doc.getElementById(link.getAttribute('href').slice(1));
      })
      .filter(Boolean);

    /* Sur petit écran, le sommaire se replie avant d'aller à la section choisie */
    toc.addEventListener('click', function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link || wide.matches) {
        return;
      }
      var target = doc.getElementById(link.getAttribute('href').slice(1));
      if (!target) {
        return;
      }
      event.preventDefault();
      toc.open = false;
      target.scrollIntoView();
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', '#' + target.id);
      }
    });

    var ticking = false;
    var markCurrent = function () {
      ticking = false;
      var current = targets[0];
      for (var i = 0; i < targets.length; i += 1) {
        if (targets[i].getBoundingClientRect().top <= 140) {
          current = targets[i];
        }
      }
      links.forEach(function (link) {
        var active = current && link.getAttribute('href') === '#' + current.id;
        link.classList.toggle('is-active', Boolean(active));
        if (active) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(markCurrent);
        }
      },
      { passive: true }
    );
    markCurrent();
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
