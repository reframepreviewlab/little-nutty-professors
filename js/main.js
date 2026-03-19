/* ============================================================
   LITTLE NUTTY PROFESSORS — main.js
   Minimal JS: header scroll, mobile menu, active nav, year
============================================================ */

(function () {
  'use strict';

  const header    = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navList   = document.getElementById('navList');

  // ─────────────────────────────────────────────
  // 1. Sticky header — add .scrolled class
  // ─────────────────────────────────────────────
  function updateHeader () {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ─────────────────────────────────────────────
  // 2. Mobile menu toggle
  // ─────────────────────────────────────────────
  function openMenu () {
    navList.classList.add('open');
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu () {
    navList.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    navList.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close on nav link click
  navList.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (navList.classList.contains('open') && !header.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navList.classList.contains('open')) {
      closeMenu();
    }
  });

  // ─────────────────────────────────────────────
  // 3. Active nav link on scroll
  // ─────────────────────────────────────────────
  var sections  = document.querySelectorAll('section[id]');
  var navLinks  = document.querySelectorAll('.nav__link');
  var OFFSET    = 100;

  function updateActiveLink () {
    var scrollY = window.scrollY + OFFSET;

    sections.forEach(function (section) {
      var top    = section.offsetTop;
      var height = section.offsetHeight;
      var id     = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + id;
          link.classList.toggle('nav__link--active', active);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ─────────────────────────────────────────────
  // 4. Auto-update copyright year
  // ─────────────────────────────────────────────
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

}());
