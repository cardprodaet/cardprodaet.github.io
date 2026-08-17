/* Товары, корзина, избранное, фильтры, слайдер — концепция IV */

const IMG = u => `https://images.unsplash.com/photo-${u}?auto=format&fit=crop&w=900&q=85`;

const PRODUCTS = [
  { id:'hamon',   name:'Хамон выдержанный',        cat:'delic', price:1890, old:0,    unit:'за 100 г', tag:'Выдержка 14 мес.',
    a:'1542901031-ec5eeb518e83', b:'1785502108364-45ab36883459', note:'Сыровяленый окорок, ручная нарезка' },
  { id:'salami',  name:'Салями «Резерв»',          cat:'delic', price:1640, old:1890, unit:'за 1 кг',  tag:'',
    a:'1529241160658-a8a2a0d86620', b:'1592686092916-672fa9e86866', note:'Благородная плесень, выдержка 90 суток' },
  { id:'prosc',   name:'Прошутто крудо',           cat:'delic', price:2240, old:0,    unit:'за 1 кг',  tag:'18 месяцев',
    a:'1614473491229-17bf47b9e487', b:'1640703935633-ca20bef6c38f', note:'Тонкая нарезка, подача без обработки' },
  { id:'rost',    name:'Ростбиф «Классический»',   cat:'delic', price:1480, old:0,    unit:'за 1 кг',  tag:'Новинка',
    a:'1606677661991-446cea8ee182', b:'1686994562893-001a18e5bc43', note:'Запечённая мраморная говядина' },
  { id:'vetch',   name:'Ветчина «Премиум»',        cat:'vet',   price:790,  old:0,    unit:'за 1 кг',  tag:'',
    a:'1592686092916-672fa9e86866', b:'1625604086816-4bfaf603e842', note:'Из цельного мышечного сырья' },
  { id:'vetch2',  name:'Ветчина «Деревенская»',    cat:'vet',   price:690,  old:840,  unit:'за 1 кг',  tag:'',
    a:'1625604086816-4bfaf603e842', b:'1628268909376-e8c44bb3153f', note:'Крупный кусок, буковый дым' },
  { id:'indeika', name:'Ветчина из индейки',       cat:'vet',   price:740,  old:0,    unit:'за 1 кг',  tag:'4 % жира',
    a:'1628268909376-e8c44bb3153f', b:'1691480241974-92481cef09ff', note:'Диетическая линейка' },
  { id:'doktor',  name:'Колбаса «Докторская»',     cat:'kolb',  price:620,  old:0,    unit:'за 1 кг',  tag:'ГОСТ',
    a:'1602470521007-20293bd1fd31', b:'1551028150-64b9f398f678', note:'ГОСТ 33673-2015, высший сорт' },
  { id:'moloch',  name:'Колбаса «Молочная»',       cat:'kolb',  price:580,  old:0,    unit:'за 1 кг',  tag:'',
    a:'1551028150-64b9f398f678', b:'1602470521007-20293bd1fd31', note:'Натуральная оболочка' },
  { id:'borod',   name:'Колбаса «Бородинская»',    cat:'kolb',  price:890,  old:0,    unit:'за 1 кг',  tag:'Хит',
    a:'1700486338138-5cc21dae205a', b:'1460122109654-7e46ab4fc9b9', note:'Варёно-копчёная, фирменная рецептура' },
  { id:'serv',    name:'Сервелат «Финский»',       cat:'kolb',  price:940,  old:0,    unit:'за 1 кг',  tag:'',
    a:'1690983322840-3bde693e178d', b:'1700486338138-5cc21dae205a', note:'Варёно-копчёный, крупный шпик' },
  { id:'krak',    name:'Колбаса «Краковская»',     cat:'kolb',  price:860,  old:0,    unit:'за 1 кг',  tag:'',
    a:'1766589152317-2bafe6f2923c', b:'1770222341238-15b5665fa1ce', note:'Полукопчёная, натуральная черева' },
  { id:'ohot',    name:'Колбаски «Охотничьи»',     cat:'kolb',  price:980,  old:0,    unit:'за 1 кг',  tag:'Для гриля',
    a:'1502333052765-1424f32cf5ca', b:'1766589152317-2bafe6f2923c', note:'Полукопчёные, подсушенные' },
  { id:'sos',     name:'Сосиски «Молочные»',       cat:'sos',   price:420,  old:0,    unit:'за 1 кг',  tag:'',
    a:'1624772398061-bbfa87ec6b5a', b:'1691480241974-92481cef09ff', note:'Натуральная оболочка, без сои' },
  { id:'sard',    name:'Сардельки «Домашние»',     cat:'sos',   price:460,  old:520,  unit:'за 1 кг',  tag:'',
    a:'1770222341238-15b5665fa1ce', b:'1598577789978-b87168a57b69', note:'С кусочками шпика, для гриля' },
  { id:'assort',  name:'Ассорти деликатесов',      cat:'nar',   price:740,  old:0,    unit:'180 г',    tag:'Готово к подаче',
    a:'1460122109654-7e46ab4fc9b9', b:'1695606452981-bd5e7dab4e6d', note:'Четыре сорта, MAP-упаковка' },
  { id:'board',   name:'Набор «Мясная доска»',     cat:'nar',   price:2480, old:2900, unit:'на 4 персоны', tag:'Набор',
    a:'1695606452981-bd5e7dab4e6d', b:'1680457142833-9de226488fbb', note:'Пять позиций, хлеб и горчица' },
  { id:'breakf',  name:'Набор «Завтрак»',          cat:'nar',   price:1180, old:0,    unit:'на 2 персоны', tag:'Набор',
    a:'1691480241974-92481cef09ff', b:'1621800972136-9a699eefadbf', note:'Ветчина, сосиски, нарезка' },
];

const CAT_NAMES = { delic:'Деликатесы', vet:'Ветчины', kolb:'Колбасы', sos:'Сосиски', nar:'Нарезки и наборы' };
const fmt = n => n.toLocaleString('ru-RU') + ' ₽';

/* ---------- Хранилище ---------- */
const store = {
  cart: JSON.parse(localStorage.getItem('brd_cart') || '{}'),
  fav:  JSON.parse(localStorage.getItem('brd_fav')  || '[]'),
  save(){ localStorage.setItem('brd_cart', JSON.stringify(this.cart)); localStorage.setItem('brd_fav', JSON.stringify(this.fav)); },
};

/* ---------- Разметка карточки ---------- */
function cardHTML(p, delay = 0) {
  const isFav = store.fav.includes(p.id);
  return `
  <article class="card rv${delay ? ' dl' + delay : ''}" data-cat="${p.cat}" data-id="${p.id}">
    <a class="ph" href="product.html?id=${p.id}">
      <img class="base" src="${IMG(p.a)}" alt="${p.name}" loading="lazy">
      <img class="alt"  src="${IMG(p.b)}" alt="" loading="lazy">
    </a>
    <div class="flags">${p.tag ? `<span class="flag ${p.tag === 'Хит' ? 'wine' : p.tag === 'Новинка' ? 'dark' : ''}">${p.tag}</span>` : ''}${p.old ? '<span class="flag wine">−' + Math.round((1 - p.price / p.old) * 100) + ' %</span>' : ''}</div>
    <button class="fav${isFav ? ' on' : ''}" data-fav="${p.id}" aria-label="В избранное" type="button">
      <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.6C19 15.4 12 20 12 20z"/></svg>
    </button>
    <button class="quick" data-add="${p.id}" type="button">В корзину</button>
    <div class="card-b">
      <h3>${p.name}</h3>
      <div class="pr"><b>${fmt(p.price)}</b>${p.old ? `<s>${fmt(p.old)}</s>` : ''}<span class="xs">${p.unit}</span></div>
      <div class="meta">${p.note}</div>
    </div>
  </article>`;
}

/* ---------- Инициализация ---------- */
(function () {
  'use strict';

  const $ = s => document.querySelector(s);
  const toast = msg => {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200);
  };

  /* Рендер сеток товаров */
  document.querySelectorAll('[data-grid]').forEach(grid => {
    const mode = grid.dataset.grid;
    let list = PRODUCTS;
    if (mode === 'new')  list = PRODUCTS.filter(p => ['rost', 'hamon', 'board', 'breakf', 'assort'].includes(p.id));
    if (mode === 'hits') list = PRODUCTS.filter(p => ['borod', 'doktor', 'vetch', 'sos'].includes(p.id));
    if (mode === 'sale') list = PRODUCTS.filter(p => p.old);
    const limit = +grid.dataset.limit || list.length;
    grid.innerHTML = list.slice(0, limit).map((p, i) => cardHTML(p, (i % 4) + 1)).join('');
  });

  /* Корзина */
  function cartCount() { return Object.values(store.cart).reduce((a, b) => a + b, 0); }
  function cartSum() { return Object.entries(store.cart).reduce((s, [id, q]) => s + (PRODUCTS.find(p => p.id === id)?.price || 0) * q, 0); }

  function renderCart() {
    const body = $('#cartBody'); if (!body) return;
    const ids = Object.keys(store.cart);
    body.innerHTML = ids.length ? ids.map(id => {
      const p = PRODUCTS.find(x => x.id === id); if (!p) return '';
      const q = store.cart[id];
      return `<div class="citem">
        <img src="${IMG(p.a)}" alt="">
        <div>
          <h4>${p.name}</h4>
          <div class="xs">${p.unit}</div>
          <div class="qty">
            <button data-q="-" data-id="${id}" type="button">−</button><span>${q}</span><button data-q="+" data-id="${id}" type="button">+</button>
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-size:14px">${fmt(p.price * q)}</div>
          <button class="rm" data-rm="${id}" style="margin-top:10px" type="button">Удалить</button>
        </div>
      </div>`;
    }).join('') : `<p class="mut sm" style="padding:40px 0; text-align:center">Корзина пуста.<br>Загляните в <a href="catalog.html" style="text-decoration:underline">каталог</a>.</p>`;

    const sum = cartSum();
    const ship = sum === 0 ? '—' : sum >= 5000 ? 'бесплатно' : '490 ₽';
    $('#sumGoods').textContent = fmt(sum);
    $('#sumShip').textContent = ship;
    $('#sumAll').textContent = fmt(sum + (sum > 0 && sum < 5000 ? 490 : 0));

    const b = $('#cartBadge');
    b.textContent = cartCount(); b.classList.toggle('on', cartCount() > 0);
    const f = $('#favBadge');
    f.textContent = store.fav.length; f.classList.toggle('on', store.fav.length > 0);
  }

  /* Действия */
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      const id = add.dataset.add;
      store.cart[id] = (store.cart[id] || 0) + 1;
      store.save(); renderCart();
      toast(PRODUCTS.find(p => p.id === id).name + ' — в корзине');
      return;
    }
    const fav = e.target.closest('[data-fav]');
    if (fav) {
      e.preventDefault();
      const id = fav.dataset.fav;
      const i = store.fav.indexOf(id);
      i > -1 ? store.fav.splice(i, 1) : store.fav.push(id);
      document.querySelectorAll(`[data-fav="${id}"]`).forEach(el => el.classList.toggle('on', i === -1));
      store.save(); renderCart();
      toast(i > -1 ? 'Удалено из избранного' : 'Добавлено в избранное');
      return;
    }
    const q = e.target.closest('[data-q]');
    if (q) {
      const id = q.dataset.id;
      store.cart[id] += q.dataset.q === '+' ? 1 : -1;
      if (store.cart[id] < 1) delete store.cart[id];
      store.save(); renderCart();
      return;
    }
    const rm = e.target.closest('[data-rm]');
    if (rm) { delete store.cart[rm.dataset.rm]; store.save(); renderCart(); return; }

    if (e.target.closest('#cartBtn')) { document.body.classList.add('cart'); return; }
    if (e.target.closest('#cartClose') || e.target.closest('#scrim')) {
      document.body.classList.remove('cart', 'nav-open'); return;
    }
    if (e.target.closest('#burger')) { document.body.classList.toggle('nav-open'); return; }
    if (e.target.closest('#favBtn')) { toast(store.fav.length ? `В избранном: ${store.fav.length}` : 'Избранное пусто'); return; }

    const acc = e.target.closest('.acc-h');
    if (acc) {
      const item = acc.parentElement, c = item.querySelector('.acc-c'), open = item.classList.contains('open');
      item.parentElement.querySelectorAll('.acc-i.open').forEach(o => { o.classList.remove('open'); o.querySelector('.acc-c').style.maxHeight = 0; });
      if (!open) { item.classList.add('open'); c.style.maxHeight = c.scrollHeight + 'px'; }
      return;
    }
    const opt = e.target.closest('.opt button');
    if (opt) { opt.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('on')); opt.classList.add('on'); }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.body.classList.remove('cart', 'nav-open');
  });

  /* Фильтры каталога */
  document.addEventListener('click', e => {
    const f = e.target.closest('.chipf[data-f]');
    if (!f) return;
    f.closest('.toolbar').querySelectorAll('.chipf').forEach(x => x.classList.remove('on'));
    f.classList.add('on');
    const v = f.dataset.f;
    let shown = 0;
    document.querySelectorAll('.card[data-cat]').forEach(c => {
      const ok = v === 'all' || c.dataset.cat === v;
      c.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    const cnt = document.getElementById('cnt');
    if (cnt) cnt.textContent = shown;
  });

  /* Сортировка */
  const sort = document.getElementById('sort');
  if (sort) sort.addEventListener('change', () => {
    const grid = document.querySelector('[data-grid]');
    const cards = [...grid.children];
    const val = sort.value;
    cards.sort((x, y) => {
      const a = PRODUCTS.find(p => p.id === x.dataset.id), b = PRODUCTS.find(p => p.id === y.dataset.id);
      if (val === 'asc')  return a.price - b.price;
      if (val === 'desc') return b.price - a.price;
      return 0;
    });
    cards.forEach(c => grid.appendChild(c));
  });

  /* Слайдер hero */
  const slides = document.querySelectorAll('.hero-sl');
  const dots = document.querySelectorAll('.hero-dots button');
  if (slides.length) {
    let i = 0, timer;
    const go = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === i));
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
    };
    const play = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 6500); };
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); play(); }));
    go(0); play();
  }

  /* Шапка при скролле */
  const hdr = document.getElementById('hdr');
  addEventListener('scroll', () => hdr && hdr.classList.toggle('stuck', scrollY > 12), { passive: true });

  /* Появления */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .1, rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  /* Формы */
  document.addEventListener('submit', e => { e.preventDefault(); toast('Готово, спасибо'); e.target.reset(); });

  renderCart();
})();
