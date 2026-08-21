/* ============================================================
   INSPIRO — RO / EN LANGUAGE SWITCH
   Romanian is the source language written in the HTML.
   English lives in data-en / data-en-html / data-en-placeholder.
   ============================================================ */
(function () {
  'use strict';
  var KEY = 'inspiro.lang';

  function apply(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'ro';

    document.querySelectorAll('[data-en],[data-en-html],[data-en-placeholder],[data-en-aria]').forEach(function (el) {
      if (el.hasAttribute('data-en-html')) {
        if (el.dataset.roHtml === undefined) el.dataset.roHtml = el.innerHTML;
        el.innerHTML = en ? el.getAttribute('data-en-html') : el.dataset.roHtml;
      } else if (el.hasAttribute('data-en')) {
        if (el.dataset.ro === undefined) el.dataset.ro = el.textContent;
        el.textContent = en ? el.getAttribute('data-en') : el.dataset.ro;
      }
      if (el.hasAttribute('data-en-placeholder')) {
        if (el.dataset.roPlaceholder === undefined) el.dataset.roPlaceholder = el.placeholder || '';
        el.placeholder = en ? el.getAttribute('data-en-placeholder') : el.dataset.roPlaceholder;
      }
      if (el.hasAttribute('data-en-aria')) {
        if (el.dataset.roAria === undefined) el.dataset.roAria = el.getAttribute('aria-label') || '';
        el.setAttribute('aria-label', en ? el.getAttribute('data-en-aria') : el.dataset.roAria);
      }
    });

    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  var saved = 'ro';
  try { saved = localStorage.getItem(KEY) || 'ro'; } catch (e) {}

  /* fade the copy out, swap it, fade it back in */
  function transition(lang) {
    if (document.documentElement.lang === (lang === 'en' ? 'en' : 'ro')) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return apply(lang);
    document.body.classList.add('lang-switching');
    setTimeout(function () {
      apply(lang);
      requestAnimationFrame(function () {
        document.body.classList.remove('lang-switching');
      });
    }, 220);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (!b) return;
    e.preventDefault();
    transition(b.getAttribute('data-lang'));
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(saved); });
  } else {
    apply(saved);
  }

  window.inspiroSetLang = apply;
})();
