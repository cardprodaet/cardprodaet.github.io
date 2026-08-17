/* Общая шапка, полноэкранное меню и подвал для всех страниц концепции I */

const NAV = [
  ['index.html',        'Главная'],
  ['about.html',        'О компании'],
  ['factory.html',      'Наш завод'],
  ['production.html',   'Производство'],
  ['quality.html',      'Контроль качества'],
  ['catalog.html',      'Каталог'],
  ['wholesale.html',    'Оптовикам'],
  ['stores.html',       'Магазины'],
  ['recipes.html',      'Рецепты'],
  ['blog.html',         'Журнал'],
  ['certificates.html', 'Сертификаты'],
  ['delivery.html',     'Доставка'],
  ['contacts.html',     'Контакты'],
];

const TOP = ['about.html', 'factory.html', 'production.html', 'catalog.html', 'recipes.html', 'contacts.html'];

const here = location.pathname.split('/').pop() || 'index.html';

const logo = `<a class="logo" href="index.html"><b>БОРОДИНА</b><i>Мясной дом · с 1998</i></a>`;

document.getElementById('site-header').innerHTML = `
<div class="progress" id="progress"></div>
<header class="hdr" id="hdr">
  ${logo}
  <nav class="nav">
    ${TOP.map(h => `<a href="${h}" class="${h === here ? 'active' : ''}">${NAV.find(n => n[0] === h)[1]}</a>`).join('')}
  </nav>
  <div class="hdr-right">
    <a class="hdr-phone" href="tel:+74955824264">+7 (495) 582-42-64</a>
    <button class="burger" id="burger" aria-label="Все разделы" type="button"><i></i><i></i></button>
  </div>
</header>
<div class="menu" id="menu">
  <div class="menu-list">
    ${NAV.map((n, i) => `<a href="${n[0]}" style="transition-delay:${0.05 * i + 0.15}s"><span>${String(i + 1).padStart(2, '0')}</span>${n[1]}</a>`).join('')}
  </div>
  <div class="menu-side">
    <div class="blk">
      <h5>Производственная площадка</h5>
      <p>141031, Московская область,<br>дер. Бородино, Осташковское шоссе, 59</p>
    </div>
    <div class="blk">
      <h5>Отдел продаж</h5>
      <a href="tel:+74955824264">+7 (495) 582-42-64</a><br>
      <a href="mailto:sales@meathouse.ru">sales@meathouse.ru</a>
    </div>
    <div class="blk">
      <h5>Сотрудничество</h5>
      <a href="wholesale.html">Оптовым покупателям</a><br>
      <a href="wholesale.html">HoReCa и рестораны</a><br>
      <a href="stores.html">Собственная розница</a>
    </div>
    <div class="blk">
      <h5>Соцсети</h5>
      <a href="#">Telegram</a> · <a href="#">VK</a> · <a href="#">Дзен</a>
    </div>
  </div>
</div>`;

document.getElementById('site-footer').innerHTML = `
<footer class="ftr">
  <div class="wrap">
    <div class="ftr-top">
      <div>
        ${logo}
        <p class="about">Полный цикл производства мясной гастрономии: от отбора сырья до упаковки и доставки. Собственный завод в Подмосковье, 27 лет непрерывного контроля качества.</p>
      </div>
      <div>
        <h5>Компания</h5>
        <ul>
          <li><a href="about.html">О компании</a></li>
          <li><a href="factory.html">Наш завод</a></li>
          <li><a href="production.html">Производство</a></li>
          <li><a href="quality.html">Контроль качества</a></li>
          <li><a href="certificates.html">Сертификаты</a></li>
          <li><a href="blog.html">Журнал</a></li>
        </ul>
      </div>
      <div>
        <h5>Продукция</h5>
        <ul>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="catalog.html">Деликатесы</a></li>
          <li><a href="catalog.html">Ветчины</a></li>
          <li><a href="catalog.html">Варёно-копчёные</a></li>
          <li><a href="recipes.html">Рецепты</a></li>
          <li><a href="delivery.html">Доставка</a></li>
        </ul>
      </div>
      <div>
        <h5>Контакты</h5>
        <ul>
          <li><a href="tel:+74955824264">+7 (495) 582-42-64</a></li>
          <li><a href="mailto:info@meathouse.ru">info@meathouse.ru</a></li>
          <li><a href="contacts.html">141031, Московская обл.,<br>дер. Бородино, Осташковское ш., 59</a></li>
          <li><a href="wholesale.html">Стать партнёром</a></li>
          <li><a href="stores.html">Где купить</a></li>
        </ul>
      </div>
    </div>
    <div class="ftr-bot">
      <span>© 2026 Мясной дом Бородина. Все права защищены.</span>
      <span>Политика конфиденциальности · Пользовательское соглашение</span>
      <span>Дизайн-концепция I «Графит»</span>
    </div>
  </div>
</footer>`;
