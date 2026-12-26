(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Footer year */
  $('#year').textContent = new Date().getFullYear();

  /* Mobile nav */
  var toggle = $('#navToggle');
  var nav = $('#mainNav');
  function setNav(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });

  /* Header shadow on scroll */
  var header = $('.site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 10); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Scroll reveal */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* Lightbox */
  var lb = $('#lightbox');
  var lbImg = $('#lbImg');
  var lbCap = $('#lbCap');
  var items = $$('.g-item');
  var idx = 0;
  function show(i) {
    idx = (i + items.length) % items.length;
    lbImg.src = items[idx].dataset.full;
    lbImg.alt = items[idx].dataset.alt;
    lbCap.textContent = items[idx].dataset.alt + '  (' + (idx + 1) + ' / ' + items.length + ')';
  }
  if (lb && typeof lb.showModal === 'function') {
    items.forEach(function (btn, i) {
      btn.setAttribute('aria-label', 'View larger: ' + btn.dataset.alt);
      btn.addEventListener('click', function () { show(i); lb.showModal(); });
    });
    $('#lbClose').addEventListener('click', function () { lb.close(); });
    $('#lbPrev').addEventListener('click', function () { show(idx - 1); });
    $('#lbNext').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* Contact form -> pre-filled email (no server needed on GitHub Pages) */
  var form = $('#contactForm');
  var note = $('#formNote');
  var original = note.innerHTML;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = false;
    ['name', 'phone', 'message'].forEach(function (id) {
      var el = document.getElementById(id);
      var empty = !el.value.trim();
      el.classList.toggle('invalid', empty);
      if (empty) bad = true;
    });
    if (bad) {
      note.className = 'form-note error';
      note.textContent = 'Please fill in your name, phone number and a short message.';
      return;
    }
    note.className = 'form-note';
    note.innerHTML = original;

    var v = function (id) { return document.getElementById(id).value.trim(); };
    var subject = 'Quote request from ' + v('name') + ' (' + v('service') + ')';
    var body = 'Name: ' + v('name') +
      '\nPhone: ' + v('phone') +
      '\nNeed: ' + v('service') +
      (v('vehicle') ? '\nVehicle: ' + v('vehicle') : '') +
      '\n\nMessage:\n' + v('message');
    window.location.href = 'mailto:noriegabt@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  $$('input, textarea', form).forEach(function (el) {
    el.addEventListener('input', function () { el.classList.remove('invalid'); });
  });
})();
