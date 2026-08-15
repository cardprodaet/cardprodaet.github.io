/* Скролл-эффекты, параллакс, меню, интерактив */

(function () {
  'use strict';

  const hdr = document.getElementById('hdr');
  const menu = document.getElementById('menu');
  const burger = document.getElementById('burger');
  const progress = document.getElementById('progress');

  /* --- Меню --- */
  if (burger) {
    burger.addEventListener('click', () => {
      document.body.classList.toggle('menu-open');
      document.body.style.overflow = document.body.classList.contains('menu-open') ? 'hidden' : '';
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    }
  });

  /* --- Шапка + прогресс --- */
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    if (hdr) {
      hdr.classList.toggle('scrolled', y > 40);
      hdr.classList.toggle('hide', y > 460 && y > lastY && !document.body.classList.contains('menu-open'));
    }
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    lastY = y;
    parallax(y);
  }

  /* --- Параллакс --- */
  const pxNodes = [];
  function collectParallax() {
    pxNodes.length = 0;
    document.querySelectorAll('[data-px]').forEach(el => {
      pxNodes.push({ el: el, k: parseFloat(el.dataset.px) || 0.15 });
    });
  }
  function parallax(y) {
    const vh = window.innerHeight;
    for (const n of pxNodes) {
      const r = n.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const off = (r.top + r.height / 2 - vh / 2) * n.k;
      n.el.style.transform = 'translate3d(0,' + off.toFixed(2) + 'px,0)';
    }
  }

  /* --- Появление при скролле --- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
        if (en.target.dataset.count !== undefined) runCount(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  function observeAll() {
    document.querySelectorAll('.reveal, .mask-up, .img-reveal, [data-count]').forEach(el => io.observe(el));
  }

  /* --- Счётчики --- */
  function runCount(el) {
    const target = parseFloat(el.dataset.count);
    const dec = (el.dataset.dec | 0);
    const suf = el.dataset.suf || '';
    const dur = 1900;
    const t0 = performance.now();
    function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + suf;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* --- Аккордеон --- */
  document.addEventListener('click', e => {
    const h = e.target.closest('.acc-h');
    if (!h) return;
    const item = h.parentElement;
    const c = item.querySelector('.acc-c');
    const open = item.classList.contains('open');
    item.parentElement.querySelectorAll('.acc-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.acc-c').style.maxHeight = 0;
    });
    if (!open) {
      item.classList.add('open');
      c.style.maxHeight = c.scrollHeight + 'px';
    }
  });

  /* --- Фильтр каталога --- */
  document.addEventListener('click', e => {
    const t = e.target.closest('.tab[data-filter]');
    if (!t) return;
    const group = t.closest('.tabs');
    group.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    const f = t.dataset.filter;
    document.querySelectorAll('[data-cat]').forEach(card => {
      const show = f === 'all' || card.dataset.cat === f;
      card.style.transition = 'opacity .5s var(--ease), transform .5s var(--ease)';
      card.style.opacity = show ? '1' : '0';
      card.style.transform = show ? 'none' : 'translateY(12px)';
      setTimeout(() => { card.style.display = show ? '' : 'none'; }, show ? 0 : 260);
    });
  });

  /* --- Формы (демо) --- */
  document.addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('[type=submit]');
    if (btn) {
      const old = btn.innerHTML;
      btn.innerHTML = '<span>Заявка отправлена</span>';
      setTimeout(() => { btn.innerHTML = old; e.target.reset(); }, 2600);
    }
  });

  /* --- Старт --- */
  function init() {
    collectParallax();
    observeAll();
    onScroll();
    // первый экран показываем сразу
    document.querySelectorAll('.hero .mask-up, .hero .reveal, .page-hero .mask-up, .page-hero .reveal')
      .forEach((el, i) => setTimeout(() => el.classList.add('in'), 180 + i * 110));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { collectParallax(); onScroll(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
