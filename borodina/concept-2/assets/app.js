/* Концепция II «Хроника» — кинематографичный скролл, интерактивы */

(function () {
  'use strict';

  const nav = document.getElementById('nav');
  const btn = document.getElementById('menuBtn');

  /* --- Оверлей-меню --- */
  if (btn) btn.addEventListener('click', () => {
    document.body.classList.toggle('open');
    document.body.style.overflow = document.body.classList.contains('open') ? 'hidden' : '';
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { document.body.classList.remove('open'); document.body.style.overflow = ''; }
  });

  /* --- Шапка --- */
  let last = 0;
  function scrolled() {
    const y = window.scrollY;
    if (nav) {
      nav.classList.toggle('solid', y > 60);
      nav.classList.toggle('up', y > 520 && y > last && !document.body.classList.contains('open'));
    }
    last = y;
    parallax();
    railSync();
  }

  /* --- Параллакс --- */
  let pxs = [];
  function collect() {
    pxs = [...document.querySelectorAll('[data-px]')].map(el => ({ el, k: parseFloat(el.dataset.px) || .12 }));
  }
  function parallax() {
    const vh = innerHeight;
    for (const { el, k } of pxs) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -250 || r.top > vh + 250) continue;
      el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * k).toFixed(2)}px,0)`;
    }
  }

  /* --- Появления --- */
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      if (e.target.dataset.count !== undefined) count(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });

  function observe() {
    document.querySelectorAll('.rv, .mask, .imr, .scheme, [data-count]').forEach(el => io.observe(el));
  }

  function count(el) {
    const to = parseFloat(el.dataset.count), dec = el.dataset.dec | 0, suf = el.dataset.suf || '';
    const t0 = performance.now(), dur = 2100;
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + suf;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* --- Sticky-сторителлинг: смена кадра по шагам --- */
  function story() {
    document.querySelectorAll('.story').forEach(block => {
      const frames = block.querySelectorAll('.story-frame');
      const steps = block.querySelectorAll('.story-step');
      if (!frames.length) return;
      const so = new IntersectionObserver(es => {
        es.forEach(e => {
          if (!e.isIntersecting) return;
          const i = +e.target.dataset.step;
          frames.forEach((f, k) => f.classList.toggle('on', k === i));
          steps.forEach((s, k) => s.classList.toggle('on', k === i));
        });
      }, { threshold: .55 });
      steps.forEach(s => so.observe(s));
    });
  }

  /* --- Индикатор глав --- */
  const rail = document.getElementById('rail');
  let anchors = [];
  function railInit() {
    if (!rail) return;
    anchors = [...rail.querySelectorAll('a')].map(a => ({
      a, sec: document.querySelector(a.getAttribute('href'))
    })).filter(x => x.sec);
  }
  function railSync() {
    if (!anchors.length) return;
    const mid = window.scrollY + innerHeight * .4;
    let cur = anchors[0];
    for (const x of anchors) if (x.sec.offsetTop <= mid) cur = x;
    anchors.forEach(x => x.a.classList.toggle('on', x === cur));
  }

  /* --- Хронология: индикатор прокрутки --- */
  document.querySelectorAll('.tline').forEach(t => {
    const bar = t.parentElement.querySelector('.tline-hint .bar i');
    if (!bar) return;
    const sync = () => {
      const max = t.scrollWidth - t.clientWidth;
      const p = max > 0 ? t.scrollLeft / max : 0;
      bar.style.width = (18 + p * 82) + '%';
    };
    t.addEventListener('scroll', sync, { passive: true });
    sync();
    // прокрутка колесом по горизонтали
    t.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const max = t.scrollWidth - t.clientWidth;
        if ((t.scrollLeft > 0 && t.scrollLeft < max) || (e.deltaY > 0 && t.scrollLeft < max) || (e.deltaY < 0 && t.scrollLeft > 0)) {
          e.preventDefault();
          t.scrollLeft += e.deltaY;
        }
      }
    }, { passive: false });
  });

  /* --- Before / After --- */
  document.querySelectorAll('.ba').forEach(ba => {
    const after = ba.querySelector('.after'), handle = ba.querySelector('.handle');
    let drag = false;
    const set = x => {
      const r = ba.getBoundingClientRect();
      const p = Math.min(Math.max((x - r.left) / r.width, 0), 1) * 100;
      after.style.clipPath = `inset(0 0 0 ${p}%)`;
      handle.style.left = p + '%';
    };
    const down = e => { drag = true; set((e.touches ? e.touches[0] : e).clientX); };
    const move = e => { if (drag) set((e.touches ? e.touches[0] : e).clientX); };
    const up = () => drag = false;
    ba.addEventListener('mousedown', down); ba.addEventListener('touchstart', down, { passive: true });
    window.addEventListener('mousemove', move); window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('mouseup', up); window.addEventListener('touchend', up);
    ba.addEventListener('click', e => set(e.clientX));
  });

  /* --- Интерактивная карта производства --- */
  document.querySelectorAll('.pmap').forEach(map => {
    const btns = map.querySelectorAll('.pmap-zones button');
    const shots = map.querySelectorAll('.shot');
    const infoBox = map.querySelector('.pmap-info');
    const data = [...btns].map(b => JSON.parse(b.dataset.info));
    function show(i) {
      btns.forEach((b, k) => b.classList.toggle('on', k === i));
      shots.forEach((s, k) => s.classList.toggle('on', k === i));
      const d = data[i];
      infoBox.innerHTML =
        `<p class="caps" style="margin-bottom:14px">${d.zone}</p>
         <h3>${d.title}</h3>
         <p class="tiny" style="max-width:44ch">${d.text}</p>
         <div class="meta">${d.meta.map(m => `<div><b>${m[0]}</b><span class="caps">${m[1]}</span></div>`).join('')}</div>`;
    }
    btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
    show(0);
  });

  /* --- Формы (демо) --- */
  document.addEventListener('submit', e => {
    e.preventDefault();
    const b = e.target.querySelector('[type=submit]');
    if (!b) return;
    const old = b.innerHTML;
    b.innerHTML = '<span>Отправлено</span>';
    setTimeout(() => { b.innerHTML = old; e.target.reset(); }, 2600);
  });

  /* --- Старт --- */
  function init() {
    collect(); observe(); story(); railInit(); scrolled();
    document.querySelectorAll('.scene .mask, .scene .rv').forEach((el, i) =>
      setTimeout(() => el.classList.add('in'), 220 + i * 130));
  }
  addEventListener('scroll', scrolled, { passive: true });
  addEventListener('resize', () => { collect(); scrolled(); });
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', init) : init();
})();
