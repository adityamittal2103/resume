/* ==========================================================================
   Aditya Mittal — portfolio interactions
   Plain JavaScript, no dependencies. The page works without it: this file
   only adds the entrance, the active-section marker, the menu, scroll
   reveals and a few conveniences.
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;

  /* 1. Entrance ------------------------------------------------------------
     Wait for the display fonts so the name does not reflow mid-animation.
     Give up after 1.5s so a slow network never hides the page. */
  function markReady() {
    root.classList.add('is-ready');
  }

  if (document.fonts && document.fonts.load) {
    Promise.race([
      Promise.all([
        document.fonts.load('330 100px "Newsreader"', 'ADITYA MITTAL.'),
        document.fonts.load('500 16px "Schibsted Grotesk"'),
        document.fonts.load('13px "Fragment Mono"')
      ]),
      new Promise(function (resolve) { setTimeout(resolve, 1500); })
    ]).then(markReady, markReady);
  } else {
    markReady();
  }

  /* 2. Header hairline once the page has scrolled ------------------------- */
  var header = document.getElementById('site-header');
  var ticking = false;

  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
  updateHeader();

  /* 3. Mark the section currently in view in both navigations ------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));

  function setCurrent(id) {
    navLinks.forEach(function (link) {
      if (id && link.hash === '#' + id) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    // A section counts as current when it crosses a band in the middle of the screen.
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setCurrent(entry.target.id);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main > section').forEach(function (section) {
      spy.observe(section);
    });
  }

  /* 4. Menu (phones and tablets): a native <dialog> ------------------------
     showModal() traps focus, Escape closes it, and focus returns to the
     button afterwards. */
  var menu = document.getElementById('menu');
  var menuButton = document.querySelector('[data-menu-open]');

  if (menu && menuButton && typeof menu.showModal === 'function') {
    menuButton.addEventListener('click', function () {
      menu.showModal();
      menuButton.setAttribute('aria-expanded', 'true');
    });

    menu.addEventListener('close', function () {
      menuButton.setAttribute('aria-expanded', 'false');
    });

    menu.querySelectorAll('[data-menu-close], [data-menu-link]').forEach(function (el) {
      el.addEventListener('click', function () {
        menu.close();
      });
    });

    // If the window grows to desktop width, the inline nav takes over.
    window.matchMedia('(min-width: 64em)').addEventListener('change', function (event) {
      if (event.matches && menu.open) {
        menu.close();
      }
    });
  }

  /* 5. Back-to-top button: visible once the hero has gone ----------------- */
  var toTop = document.querySelector('.back-to-top');
  var hero = document.getElementById('top');

  if (toTop && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      toTop.classList.toggle('is-visible', !entries[0].isIntersecting);
    }).observe(hero);
  }

  /* 6. Scroll reveals ------------------------------------------------------- */
  var revealables = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    root.classList.add('has-reveal');   /* CSS only hides content once this runs */

    var revealer = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

    revealables.forEach(function (el) {
      revealer.observe(el);
    });
  } else {
    revealables.forEach(function (el) {
      el.classList.add('is-revealed');
    });
  }

  /* 7. Education timeline: mark today --------------------------------------
     CSS positions the marker from --now (0 = start of the axis, 1 = end). */
  var timeline = document.querySelector('.timeline');

  if (timeline) {
    var start = Number(timeline.getAttribute('data-start'));
    var end = Number(timeline.getAttribute('data-end'));
    var today = new Date();
    var position = (today.getFullYear() + today.getMonth() / 12 - start) / (end - start);

    if (position > 0 && position < 1) {
      timeline.style.setProperty('--now', position.toFixed(4));
      timeline.classList.add('has-now');

      var nowLabel = timeline.querySelector('.timeline__now');
      if (nowLabel) {
        nowLabel.textContent = 'Now, ' + today.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
      }
    }
  }

  /* 8. Copy the email address ---------------------------------------------- */
  var copyButton = document.querySelector('[data-copy]');
  var copyStatus = document.querySelector('.copy-status');

  if (copyButton && navigator.clipboard && window.isSecureContext) {
    copyButton.hidden = false;

    copyButton.addEventListener('click', function () {
      navigator.clipboard.writeText(copyButton.getAttribute('data-copy')).then(function () {
        copyButton.textContent = 'Copied';
        copyStatus.textContent = 'Email address copied';
        window.setTimeout(function () {
          copyButton.textContent = 'Copy email';
          copyStatus.textContent = '';
        }, 2400);
      }, function () {
        copyStatus.textContent = 'Could not copy. Select the address to copy it.';
      });
    });
  }

  /* 9. Show the layout grid -------------------------------------------------- */
  var gridToggle = document.querySelector('[data-grid-toggle]');

  if (gridToggle) {
    gridToggle.hidden = false;

    gridToggle.addEventListener('click', function () {
      var on = root.classList.toggle('show-grid');
      gridToggle.textContent = on ? 'Hide grid' : 'Show grid';
    });
  }
})();
