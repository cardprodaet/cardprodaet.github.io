/* Микровзаимодействия, скролл-эффекты, курсор — концепция III */

(function () {
  'use strict';

  /* ---------- Прелоадер ---------- */
  const pre = document.getElementById('pre');
  if (pre) {
    const bar = pre.querySelector('.pre-bar i');
    const num = pre.querySelector('.pre-num');
    let p = 0;
    const t = setInterval(() => {
      p = Math.min(p + Math.random() * 18 + 6, 100);
      if (bar) bar.style.width = p + '%';
      if (num) num.textContent = String(Math.round(p)).padStart(3, '0');
      if (p >= 100) {
        clearInterval(t);
        setTimeout(() => { pre.classList.add('done'); document.body.classList.remove('lock'); }, 460);
      }
    }, 190);
  }

  /* ---------- Курсор ---------- */
  const cur = document.querySelector('.cur');
  const dot = document.querySelector('.cur-d');
  if (cur && dot && matchMedia('(hover:hover)').matches) {
    let mx = innerWidth / 2, my = innerHeight / 2, dx = mx, dy = my;
    addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cur.style.transform = `translate3d(${mx}px,${my}px,0)`;
    }, { passive: true });
    (function loop() {
      dx += (mx - dx) * .14; dy += (my - dy) * .14;
      dot.style.transform = `translate3d(${dx.toFixed(2)}px,${dy.toFixed(2)}px,0)`;
      requestAnimationFrame(loop);
    })();
    const hot = 'a, button, .card, .vid, .rail-item, .glass, .acc-h, input, select, textarea';
    document.addEventListener('mouseover', e => { if (e.target.closest(hot)) dot.classList.add('grow'); });
    document.addEventListener('mouseout', e => { if (e.target.closest(hot)) dot.classList.remove('grow'); });
  }

  /* ---------- Меню ---------- */
  const burger = document.getElementById('burger');
  if (burger) burger.addEventListener('click', () => {
    document.body.classList.toggle('menu');
    document.body.style.overflow = document.body.classList.contains('menu') ? 'hidden' : '';
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { document.body.classList.remove('menu'); document.body.style.overflow = ''; }
  });

  /* ---------- Шапка и прогресс ---------- */
  const nav = document.getElementById('nav');
  const prog = document.getElementById('prog');
  let last = 0;
  function onScroll() {
    const y = scrollY;
    if (nav) {
      nav.classList.toggle('solid', y > 50);
      nav.classList.toggle('hide', y > 560 && y > last && !document.body.classList.contains('menu'));
    }
    if (prog) {
      const h = document.documentElement.scrollHeight - innerHeight;
      prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    last = y;
    parallax();
  }

  /* ---------- Параллакс ---------- */
  let px = [];
  const collect = () => px = [...document.querySelectorAll('[data-px]')].map(el => ({ el, k: parseFloat(el.dataset.px) || .12 }));
  function parallax() {
    const vh = innerHeight;
    for (const { el, k } of px) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -240 || r.top > vh + 240) continue;
      el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * k).toFixed(2)}px,0)`;
    }
  }

  /* ---------- Появления и счётчики ---------- */
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      if (e.target.dataset.count !== undefined) run(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -7% 0px' });

  const observe = () => document.querySelectorAll('.rv, .mk, .ir, [data-count]').forEach(el => io.observe(el));

  function run(el) {
    const to = parseFloat(el.dataset.count), dec = el.dataset.dec | 0, suf = el.dataset.suf || '';
    const t0 = performance.now(), dur = 2000;
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + suf;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------- Магнитные кнопки ---------- */
  document.querySelectorAll('.btn, .pill-btn, .play').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * .18;
      const y = (e.clientY - r.top - r.height / 2) * .3;
      el.style.transform = `translate(${x}px,${y}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  /* ---------- Аккордеон ---------- */
  document.addEventListener('click', e => {
    const h = e.target.closest('.acc-h');
    if (!h) return;
    const item = h.parentElement, c = item.querySelector('.acc-c'), open = item.classList.contains('open');
    item.parentElement.querySelectorAll('.acc-i.open').forEach(o => {
      o.classList.remove('open'); o.querySelector('.acc-c').style.maxHeight = 0;
    });
    if (!open) { item.classList.add('open'); c.style.maxHeight = c.scrollHeight + 'px'; }
  });

  /* ---------- Горизонтальные ленты ---------- */
  document.querySelectorAll('.rail').forEach(rail => {
    const bar = rail.parentElement.querySelector('.rail-bar .track i');
    const sync = () => {
      if (!bar) return;
      const max = rail.scrollWidth - rail.clientWidth;
      bar.style.width = (20 + (max > 0 ? rail.scrollLeft / max : 0) * 80) + '%';
    };
    rail.addEventListener('scroll', sync, { passive: true });
    rail.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = rail.scrollWidth - rail.clientWidth;
      if ((e.deltaY > 0 && rail.scrollLeft < max) || (e.deltaY < 0 && rail.scrollLeft > 0)) {
        e.preventDefault(); rail.scrollLeft += e.deltaY;
      }
    }, { passive: false });
    sync();
  });

  /* ---------- Фильтр каталога ---------- */
  document.addEventListener('click', e => {
    const t = e.target.closest('.tab[data-filter]');
    if (!t) return;
    t.closest('.tabs').querySelectorAll('.tab').forEach(x => x.classList.remove('on'));
    t.classList.add('on');
    const f = t.dataset.filter;
    document.querySelectorAll('[data-cat]').forEach(c => {
      const show = f === 'all' || c.dataset.cat === f;
      c.style.transition = 'opacity .5s var(--e), transform .5s var(--e)';
      c.style.opacity = show ? '1' : '0';
      c.style.transform = show ? 'none' : 'translateY(10px)';
      setTimeout(() => { c.style.display = show ? '' : 'none'; }, show ? 0 : 250);
    });
  });

  /* ---------- Формы ---------- */
  document.addEventListener('submit', e => {
    e.preventDefault();
    const b = e.target.querySelector('[type=submit]');
    if (!b) return;
    const old = b.innerHTML;
    b.innerHTML = '<span>Заявка отправлена</span>';
    setTimeout(() => { b.innerHTML = old; e.target.reset(); }, 2600);
  });

  /* ---------- Старт ---------- */
  function init() {
    collect(); observe(); onScroll();
    document.querySelectorAll('.hero .mk, .hero .rv, .page-hero .mk, .page-hero .rv')
      .forEach((el, i) => setTimeout(() => el.classList.add('in'), 900 + i * 120));
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { collect(); onScroll(); });
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', init) : init();
})();
