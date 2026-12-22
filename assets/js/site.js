/* Tisselia Social Lab : en-tête, menu, boutons de copie et animations.
   Le site reste entièrement lisible sans JavaScript, et immobile si le visiteur le demande. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var each = function (list, fn) {
    Array.prototype.forEach.call(list, fn);
  };
  var canObserve = 'IntersectionObserver' in window;

  /* Les animations sont-elles actives ? La classe est posée dans l'en-tête de la page. */
  var motion = function () {
    return root.classList.contains('motion');
  };

  /* Défilement doux, activé une fois la page chargée pour ne pas ralentir l'arrivée sur une ancre */
  window.addEventListener('load', function () {
    root.classList.add('is-ready');
  });

  /* ------------------------------------------------------------------------
     En-tête et menu
     ------------------------------------------------------------------------ */

  var header = doc.querySelector('.site-header');

  if (header) {
    var stuckTick = false;
    var markStuck = function () {
      stuckTick = false;
      header.classList.toggle('is-stuck', window.scrollY > 4);
    };

    window.addEventListener(
      'scroll',
      function () {
        if (!stuckTick) {
          stuckTick = true;
          window.requestAnimationFrame(markStuck);
        }
      },
      { passive: true }
    );
    markStuck();
  }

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

  /* ------------------------------------------------------------------------
     Boutons « Copier » : l'adresse de contact, le lien d'une page
     ------------------------------------------------------------------------ */

  each(doc.querySelectorAll('[data-copy]'), function (button) {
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

  /* ------------------------------------------------------------------------
     Animations : mise en pause et relance
     ------------------------------------------------------------------------ */

  var motionButtons = doc.querySelectorAll('[data-motion-toggle]');

  function paintMotionButtons() {
    var on = motion();
    each(motionButtons, function (button) {
      var label = button.querySelector('[data-motion-label]');
      button.hidden = false;
      button.setAttribute('data-state', on ? 'on' : 'off');
      if (label) {
        label.textContent = on ? 'Mettre les animations en pause' : 'Relancer les animations';
      }
    });
  }

  /* À l'arrêt, chaque élément animé prend sa forme définitive */
  function settle() {
    each(doc.querySelectorAll('[data-count]'), function (el) {
      el.textContent = el.getAttribute('data-count');
    });
    each(doc.querySelectorAll('[data-clock]'), function (el) {
      el.textContent = el.getAttribute('data-clock');
    });
    each(doc.querySelectorAll('.story'), function (story) {
      story.classList.remove('is-live');
      each(story.querySelectorAll('[data-step]'), function (el) {
        el.removeAttribute('data-step');
      });
      each(story.querySelectorAll('.is-current'), function (el) {
        el.classList.remove('is-current');
      });
    });
    each(doc.querySelectorAll('.flip.is-flipped'), function (el) {
      el.classList.remove('is-flipped');
    });
  }

  each(motionButtons, function (button) {
    button.addEventListener('click', function () {
      var on = !motion();
      try {
        window.localStorage.setItem('mouvement', on ? 'oui' : 'non');
      } catch (error) {
        /* Sans stockage, le choix vaut pour la page en cours */
      }
      if (on) {
        /* On repart d'une page neuve, pour que chaque animation reprenne à son début */
        root.classList.add('motion');
        window.location.reload();
        return;
      }
      root.classList.remove('motion');
      settle();
      paintMotionButtons();
    });
  });
  paintMotionButtons();

  if (!motion() || !canObserve) {
    return;
  }

  /* ------------------------------------------------------------------------
     Ce qui est hors de l'écran ne s'anime pas
     ------------------------------------------------------------------------ */

  var awayObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-away', !entry.isIntersecting);
      });
    },
    { rootMargin: '60px' }
  );

  each(doc.querySelectorAll('.wall, .frieze, .night, .story__figure, .situation, .card--tile .tile, .axis .tile, .shot__frame img'), function (el) {
    awayObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
     Au fil du défilement, les blocs se posent
     ------------------------------------------------------------------------ */

  var revealTargets = [
    '.section > .wrap > .eyebrow',
    '.section > .wrap > .section__title',
    '.split > *',
    '.cols > *',
    '.cards > *',
    '.triad__item',
    '.findings > .finding',
    '.stats > .stat',
    '.people > *',
    '.pubs > *',
    '.checklist > li',
    '.axis',
    '.figure',
    '.pair > *',
    '.statement',
    '.timeline',
    '.night__head',
    '.contact-card',
    '.dossier > *',
    '.shot'
  ].join(',');

  var revealObserver = new IntersectionObserver(
    function (entries) {
      var rank = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.style.setProperty('--d', rank);
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
        rank += 1;
      });
    },
    { rootMargin: '0px 0px -7% 0px', threshold: 0.04 }
  );

  var fold = window.innerHeight * 0.94;

  each(doc.querySelectorAll(revealTargets), function (el) {
    if (el.closest('.hero, .page-head, .story, .site-footer')) {
      return;
    }
    /* Ce qui est déjà à l'écran reste en place : rien ne clignote à l'arrivée */
    if (el.getBoundingClientRect().top < fold) {
      return;
    }
    el.setAttribute('data-r', '');
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
     Le mur de tuiles : une tuile se retourne au passage de la souris, et de temps à autre toute seule
     ------------------------------------------------------------------------ */

  each(doc.querySelectorAll('.wall'), function (wall) {
    var flips = wall.querySelectorAll('.flip');
    var last = null;

    each(flips, function (flip) {
      flip.addEventListener('pointerenter', function (event) {
        if (event.pointerType === 'mouse' && motion()) {
          flip.classList.toggle('is-flipped');
        }
      });
    });

    window.setInterval(function () {
      if (!motion() || doc.hidden || wall.classList.contains('is-away')) {
        return;
      }
      var width = window.innerWidth;
      var visible = Array.prototype.filter.call(flips, function (flip) {
        var box = flip.getBoundingClientRect();
        return box.width > 0 && box.left < width - box.width * 0.4 && flip !== last;
      });
      if (!visible.length) {
        return;
      }
      last = visible[Math.floor(Math.random() * visible.length)];
      last.classList.toggle('is-flipped');
    }, 2400);
  });

  /* ------------------------------------------------------------------------
     La nuit : l'heure avance jusqu'à 3 heures, les chiffres montent, les points s'allument
     ------------------------------------------------------------------------ */

  function countUp(el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    var start = null;
    var duration = 1500;

    function frame(now) {
      if (start === null) {
        start = now;
      }
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(end * eased));
      if (progress < 1 && motion()) {
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = String(end);
      }
    }

    el.textContent = '0';
    window.requestAnimationFrame(frame);
  }

  function runClock(el) {
    var steps = ['57', '58', '59', '00'];
    var hours = el.querySelector('[data-clock-h]');
    var minutes = el.querySelector('[data-clock-m]');
    var index = 0;

    if (!hours || !minutes) {
      return;
    }
    hours.textContent = '02';
    minutes.textContent = steps[0];

    var timer = window.setInterval(function () {
      index += 1;
      minutes.textContent = steps[index];
      if (index === steps.length - 1) {
        hours.textContent = '03';
        window.clearInterval(timer);
      }
    }, 330);
  }

  each(doc.querySelectorAll('.waffle'), function (waffle) {
    each(waffle.querySelectorAll('circle'), function (dot) {
      dot.style.setProperty('--d', Math.round(Math.random() * 1300));
    });
  });

  var numbersObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        var el = entry.target;
        numbersObserver.unobserve(el);
        if (el.hasAttribute('data-count')) {
          countUp(el);
        } else if (el.hasAttribute('data-clock-run')) {
          runClock(el);
        } else {
          el.classList.add('is-in');
          window.setTimeout(function () {
            el.classList.add('is-lit');
          }, 2200);
        }
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.2 }
  );

  each(doc.querySelectorAll('[data-count], [data-clock-run], .waffle'), function (el) {
    numbersObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
     Le schéma du tiers suit la lecture des trois constats
     ------------------------------------------------------------------------ */

  each(doc.querySelectorAll('.story'), function (story) {
    var figure = story.querySelector('[data-story-figure]');
    var steps = story.querySelectorAll('[data-story-step]');
    var active = false;
    var ticking = false;

    if (!figure || !steps.length) {
      return;
    }
    story.classList.add('is-live');

    function update() {
      ticking = false;
      if (!motion() || !story.classList.contains('is-live')) {
        return;
      }
      var narrow = window.innerWidth < 992;
      var line = window.innerHeight * (narrow ? 0.84 : 0.56);
      var current = 0;

      each(steps, function (step, index) {
        if (step.getBoundingClientRect().top < line) {
          current = index;
        }
      });
      /* Chaque constat peut désigner l'état du schéma qui l'illustre (data-story-step="2") */
      figure.setAttribute('data-step', steps[current].getAttribute('data-story-step') || String(current + 1));
      each(steps, function (step, index) {
        step.classList.toggle('is-current', index === current);
      });
    }

    new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          active = entry.isIntersecting;
          if (active) {
            update();
          }
        });
      },
      { rootMargin: '100px' }
    ).observe(story);

    /* Le carré de l'IA arrive quand le schéma est bien visible */
    new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            story.classList.add('is-seen');
            observer.disconnect();
          }
        });
      },
      { threshold: 0.55 }
    ).observe(figure);

    window.addEventListener(
      'scroll',
      function () {
        if (active && !ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', update);
    update();
  });
})();
