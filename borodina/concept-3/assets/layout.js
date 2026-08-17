/* Навигация, меню и подвал — концепция III «Ателье» */

const PAGES = [
  ['index.html',       'Главная'],
  ['company.html',     'Компания'],
  ['factory.html',     'Завод'],
  ['technology.html',  'Технология'],
  ['standards.html',   'Стандарты качества'],
  ['catalog.html',     'Каталог'],
  ['wholesale.html',   'Оптовикам'],
  ['retail.html',      'Розница'],
  ['recipes.html',     'Рецепты'],
  ['news.html',        'Новости'],
  ['careers.html',     'Карьера'],
  ['certificates.html','Сертификаты'],
  ['partners.html',    'Партнёры'],
  ['logistics.html',   'Логистика'],
  ['contacts.html',    'Контакты'],
];

const TOP = ['company.html', 'factory.html', 'technology.html', 'catalog.html', 'recipes.html', 'contacts.html'];
const here = location.pathname.split('/').pop() || 'index.html';
const name = h => PAGES.find(p => p[0] === h)[1];

const brand = `<a class="brand" href="index.html"><b>БОРОДИНА</b><i>Мясной дом</i></a>`;

document.getElementById('nav-root').innerHTML = `
<div class="prog" id="prog"></div>
<nav class="nav" id="nav">
  ${brand}
  <div class="nav-links">
    ${TOP.map(h => `<a href="${h}" class="${h === here ? 'on' : ''}">${name(h)}</a>`).join('')}
  </div>
  <div class="nav-r">
    <a class="pill-btn" href="wholesale.html"><span>Оптовикам</span></a>
    <button class="burger" id="burger" aria-label="Все разделы" type="button"><i></i><i></i></button>
  </div>
</nav>

<div class="sheet" id="sheet">
  <div class="sheet-l">
    ${PAGES.map((p, i) => `<a href="${p[0]}" style="transition-delay:${.035 * i + .18}s"><em>${String(i + 1).padStart(2, '0')}</em>${p[1]}</a>`).join('')}
  </div>
  <div class="sheet-r">
    <img src="https://images.unsplash.com/photo-1592686092916-672fa9e86866?auto=format&fit=crop&w=1400&q=85" alt="Деликатесная нарезка">
    <div class="sheet-meta">
      <p class="caps">Производственная площадка</p>
      <p class="note" style="max-width:32ch; margin-top:10px">141031, Московская область, деревня Бородино, Осташковское шоссе, 59</p>
      <p class="note" style="margin-top:12px"><a href="tel:+74955824264" style="color:var(--bronze-l)">+7 (495) 582-42-64</a></p>
    </div>
  </div>
</div>`;

document.getElementById('foot-root').innerHTML = `
<footer class="foot">
  <div class="wrap">
    <div class="foot-g">
      <div>
        ${brand}
        <p class="note" style="max-width:36ch; margin-top:22px">
          Мясная гастрономия высшего стандарта. Собственный завод полного цикла в Подмосковье:
          от отбора сырья до упаковки и доставки — под одним контролем.
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:26px">
          <span class="chip">ISO 22000</span><span class="chip">ХАССП</span><span class="chip">С 1998 года</span>
        </div>
      </div>
      <div>
        <h5>Компания</h5>
        <ul>
          <li><a href="company.html">О компании</a></li>
          <li><a href="factory.html">Завод</a></li>
          <li><a href="technology.html">Технология</a></li>
          <li><a href="standards.html">Стандарты качества</a></li>
          <li><a href="certificates.html">Сертификаты</a></li>
          <li><a href="careers.html">Карьера</a></li>
        </ul>
      </div>
      <div>
        <h5>Продукция</h5>
        <ul>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="recipes.html">Рецепты</a></li>
          <li><a href="retail.html">Фирменная розница</a></li>
          <li><a href="wholesale.html">Оптовикам</a></li>
          <li><a href="partners.html">Партнёры</a></li>
          <li><a href="logistics.html">Логистика</a></li>
        </ul>
      </div>
      <div>
        <h5>Контакты</h5>
        <ul>
          <li><a href="tel:+74955824264">+7 (495) 582-42-64</a></li>
          <li><a href="mailto:info@meathouse.ru">info@meathouse.ru</a></li>
          <li><a href="contacts.html">141031, Московская обл.,<br>дер. Бородино, Осташковское ш., 59</a></li>
          <li><a href="news.html">Новости и пресса</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-b">
      <span>© 2026 Мясной дом Бородина</span>
      <span>Политика конфиденциальности · Оферта</span>
      <span>Дизайн-концепция III «Ателье»</span>
    </div>
  </div>
</footer>`;
