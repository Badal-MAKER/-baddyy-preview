/* VitolStyle — общий скрипт для всех страниц (vanilla JS) */
(function () {
  'use strict';

  /* ---------- Active menu by page (body[data-page]) ---------- */
  var page = document.body.getAttribute('data-page');
  if (page) {
    document.querySelectorAll('.nav__link, .mobile-nav a').forEach(function (a) {
      var on = a.getAttribute('data-page-link') === page;
      a.classList.toggle('active', on);
      if (on) { a.setAttribute('aria-current', 'page'); }
      else { a.removeAttribute('aria-current'); }
    });
  }

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('header--scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile nav (burger) ---------- */
  var hamburger = document.getElementById('hamburger');
  var mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('active');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var btns = group.querySelectorAll('.tab-btn');
    var panels = group.querySelectorAll('.tab-panel');
    btns.forEach(function (btn, i) {
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', btn.classList.contains('active') ? 'true' : 'false');
      btn.setAttribute('tabindex', btn.classList.contains('active') ? '0' : '-1');
      var p = panels[i];
      if (p) {
        p.setAttribute('role', 'tabpanel');
        btn.id = btn.id || 'tab-btn-' + i;
        p.setAttribute('aria-labelledby', btn.id);
      }
      btn.addEventListener('click', function () {
        btns.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
          b.setAttribute('tabindex', '-1');
        });
        panels.forEach(function (pl) { pl.classList.remove('active'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        btn.setAttribute('tabindex', '0');
        var t = group.querySelector(btn.getAttribute('data-target'));
        if (t) { t.classList.add('active'); }
      });
    });
  });

  /* ---------- Accordion ---------- */
  document.querySelectorAll('.accordion-item').forEach(function (item) {
    var accHeader = item.querySelector('.accordion-header');
    var body = item.querySelector('.accordion-body');
    if (!accHeader || !body) { return; }
    accHeader.setAttribute('aria-expanded', 'false');
    accHeader.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      var parent = item.parentElement;
      if (parent) {
        parent.querySelectorAll('.accordion-item.open').forEach(function (sib) {
          if (sib !== item) {
            sib.classList.remove('open');
            var sb = sib.querySelector('.accordion-body');
            var sh = sib.querySelector('.accordion-header');
            if (sb) { sb.style.maxHeight = '0'; }
            if (sh) { sh.setAttribute('aria-expanded', 'false'); }
          }
        });
      }
      item.classList.toggle('open', !isOpen);
      accHeader.setAttribute('aria-expanded', String(!isOpen));
      body.style.maxHeight = isOpen ? '0' : body.scrollHeight + 'px';
    });
  });

  /* ---------- Count-up ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var el = entry.target;
        var target = parseFloat(el.getAttribute('data-count')) || 0;
        var decAttr = el.getAttribute('data-decimals');
        var dec = decAttr !== null ? parseInt(decAttr, 10) : (target % 1 !== 0 ? 1 : 0);
        var suf = el.getAttribute('data-suffix') || '';
        var dur = 2000;
        var start = performance.now();
        var anim = function (now) {
          var p = Math.min((now - start) / dur, 1);
          var e = 1 - Math.pow(1 - p, 4);
          el.textContent = (target * e).toFixed(dec) + suf;
          if (p < 1) { requestAnimationFrame(anim); }
        };
        requestAnimationFrame(anim);
        cObs.unobserve(el);
      });
    }, { threshold: .5 });
    counters.forEach(function (c) { cObs.observe(c); });
  }

  /* ---------- Filter chips ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var chips = group.querySelectorAll('.filter-chip');
    var targetSel = group.getAttribute('data-filter-target');
    var container = targetSel ? document.querySelector(targetSel) : null;
    if (!container) { return; }
    var items = container.querySelectorAll('[data-category]');
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.classList.contains('active') ? 'true' : 'false');
      chip.addEventListener('click', function () {
        chips.forEach(function (c) {
          c.classList.remove('active');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('active');
        chip.setAttribute('aria-pressed', 'true');
        var filter = chip.getAttribute('data-filter');
        items.forEach(function (item) {
          var match = filter === 'all' || item.getAttribute('data-category') === filter;
          item.style.display = match ? '' : 'none';
          if (match) {
            item.style.animation = 'none';
            void item.offsetHeight;
            item.style.animation = 'fadeInUp 0.4s cubic-bezier(0.22,1,0.36,1)';
          }
        });
      });
    });
  });

  /* ---------- Form validation ---------- */
  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    form.setAttribute('novalidate', 'novalidate');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        var g = field.closest('.form-group');
        if (g) { g.classList.remove('error'); }
        if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
          valid = false;
          if (g) { g.classList.add('error'); }
          field.style.borderColor = 'var(--crimson)';
        } else {
          field.style.borderColor = '';
        }
      });
      if (valid) {
        var btn = form.querySelector('button[type="submit"]');
        var orig = btn.textContent;
        btn.textContent = '✓ Отправлено';
        btn.style.background = 'linear-gradient(90deg,#22c55e,#16a34a)';
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = orig;
          btn.style.background = '';
          btn.disabled = false;
          form.reset();
        }, 3000);
      }
    });
  });

  /* ---------- Smooth in-page anchors (guarded, only real targets) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href.length < 2) { return; }
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  console.log('%c⚡ VitolStyle loaded', 'color:#7b5cd6;font-size:14px;font-weight:bold;');
})();
