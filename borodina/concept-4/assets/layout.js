/* Шапка, мега-меню, подвал, корзина-панель — концепция IV */

const CATS = {
  'Деликатесы': ['Сыровяленые', 'Хамон и прошутто', 'Ростбиф', 'Балык и карбонад'],
  'Колбасы':    ['Варёные', 'Варёно-копчёные', 'Полукопчёные', 'Сыровяленые'],
  'Ветчины':    ['Премиум', 'Классические', 'Из индейки', 'Для завтрака'],
  'Ещё':        ['Сосиски и сардельки', 'Нарезки', 'Наборы и подарки', 'Для гриля'],
};

const here = location.pathname.split('/').pop() || 'index.html';

document.getElementById('layout-top').innerHTML = `
<div class="strip">Доставка по Москве в день заказа при заказе до 14:00 · <a href="delivery.html">Условия</a></div>

<header class="hdr" id="hdr">
  <div class="hdr-in">
    <a class="logo" href="index.html"><b>БОРОДИНА</b><i>Мясной дом</i></a>

    <nav class="mainnav">
      <span class="has-mega" style="position:static">
        <a href="catalog.html" class="${here === 'catalog.html' ? 'on' : ''}">Каталог</a>
        <div class="mega">
          ${Object.entries(CATS).map(([h, items]) => `
            <div>
              <h5>${h}</h5>
              <ul>${items.map(i => `<li><a href="catalog.html">${i}</a></li>`).join('')}</ul>
            </div>`).join('')}
          <a class="mega-promo" href="lookbook.html">
            <img src="https://images.unsplash.com/photo-1695606452981-bd5e7dab4e6d?auto=format&fit=crop&w=800&q=85" alt="Подборка «Мясная доска»">
            <span>Подборка · Мясная доска →</span>
          </a>
        </div>
      </span>
      <a href="lookbook.html" class="${here === 'lookbook.html' ? 'on' : ''}">Подборки</a>
      <a href="catalog.html">Новинки</a>
      <a href="production.html" class="${here === 'production.html' ? 'on' : ''}">Производство</a>
      <a href="delivery.html" class="${here === 'delivery.html' ? 'on' : ''}">Доставка</a>
      <a href="catalog.html" class="hot">Наборы к столу</a>
    </nav>

    <div class="hdr-r">
      <button class="icobtn" aria-label="Поиск" type="button">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      </button>
      <button class="icobtn" id="favBtn" aria-label="Избранное" type="button">
        <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.6C19 15.4 12 20 12 20z"/></svg>
        <span class="badge" id="favBadge">0</span>
      </button>
      <button class="icobtn" id="cartBtn" aria-label="Корзина" type="button">
        <svg viewBox="0 0 24 24"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg>
        <span>Корзина</span>
        <span class="badge" id="cartBadge">0</span>
      </button>
      <button class="burger" id="burger" aria-label="Меню" type="button"><i></i><i></i><i></i></button>
    </div>
  </div>
</header>

<div class="scrim" id="scrim"></div>

<nav class="mnav" id="mnav">
  <a href="index.html">Главная</a>
  <a href="catalog.html">Каталог</a>
  <a href="lookbook.html">Подборки</a>
  <a href="production.html">Производство</a>
  <a href="delivery.html">Доставка</a>
  <a href="delivery.html#stores">Магазины</a>
  <a href="delivery.html#contacts">Контакты</a>
</nav>

<aside class="drawer" id="drawer">
  <div class="drawer-h">
    <span class="ovl">Корзина</span>
    <button id="cartClose" style="font-size:20px; line-height:1" type="button">×</button>
  </div>
  <div class="drawer-b" id="cartBody"></div>
  <div class="drawer-f">
    <div class="totals"><span class="mut">Товары</span><span id="sumGoods">0 ₽</span></div>
    <div class="totals"><span class="mut">Доставка</span><span id="sumShip">—</span></div>
    <div class="totals big"><span>Итого</span><span id="sumAll">0 ₽</span></div>
    <button class="btn wide" type="button"><span>Оформить заказ</span></button>
    <p class="xs" style="margin-top:12px; text-align:center">Бесплатная доставка от 5 000 ₽</p>
  </div>
</aside>

<div class="toast" id="toast"></div>`;

document.getElementById('layout-foot').innerHTML = `
<footer class="ftr">
  <div class="wrap">
    <div class="ftr-g">
      <div>
        <a class="logo" href="index.html"><b>БОРОДИНА</b><i>Мясной дом</i></a>
        <p class="sm" style="margin-top:16px; max-width:30ch">
          Собственный завод полного цикла в Подмосковье. Производим с 1998 года.
        </p>
        <p class="sm" style="margin-top:14px">
          <a href="tel:+74955824264" style="font-size:17px">+7 (495) 582-42-64</a><br>
          <span class="xs">Ежедневно 09:00 — 21:00</span>
        </p>
      </div>
      <div>
        <h5>Каталог</h5>
        <ul>
          <li><a href="catalog.html">Деликатесы</a></li>
          <li><a href="catalog.html">Колбасы</a></li>
          <li><a href="catalog.html">Ветчины</a></li>
          <li><a href="catalog.html">Сосиски</a></li>
          <li><a href="catalog.html">Нарезки</a></li>
          <li><a href="catalog.html">Наборы</a></li>
        </ul>
      </div>
      <div>
        <h5>Покупателю</h5>
        <ul>
          <li><a href="delivery.html">Доставка и оплата</a></li>
          <li><a href="delivery.html#stores">Магазины</a></li>
          <li><a href="delivery.html">Возврат</a></li>
          <li><a href="lookbook.html">Подборки</a></li>
          <li><a href="delivery.html">Бонусная программа</a></li>
        </ul>
      </div>
      <div>
        <h5>Компания</h5>
        <ul>
          <li><a href="production.html">Производство</a></li>
          <li><a href="production.html">Качество</a></li>
          <li><a href="production.html">Сертификаты</a></li>
          <li><a href="delivery.html#contacts">Контакты</a></li>
          <li><a href="delivery.html#contacts">Оптовикам</a></li>
        </ul>
      </div>
      <div>
        <h5>Рассылка</h5>
        <p class="sm">Новые позиции и подборки раз в месяц. Без спама.</p>
        <form class="sub"><input type="email" placeholder="Ваш e-mail" required><button class="btn sm" type="submit"><span>ОК</span></button></form>
        <div style="display:flex; gap:14px; margin-top:20px" class="xs">
          <a href="#">Telegram</a><a href="#">VK</a><a href="#">Дзен</a>
        </div>
      </div>
    </div>
    <div class="ftr-b">
      <span>© 2026 Мясной дом Бородина</span>
      <span>141031, Московская обл., дер. Бородино, Осташковское ш., 59</span>
      <span>Политика конфиденциальности</span>
      <span>Дизайн-концепция IV «Магазин»</span>
    </div>
  </div>
</footer>`;
