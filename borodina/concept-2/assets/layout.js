/* Общая навигация и подвал — концепция II */

const NAV = [
  ['index.html#start',       'Начало',            'Гл. 01'],
  ['index.html#philosophy',  'Философия',         'Гл. 02'],
  ['index.html#history',     'История',           'Гл. 03'],
  ['factory.html',           'Завод',             'Гл. 04'],
  ['index.html#production',  'Производство',      'Гл. 05'],
  ['factory.html#lab',       'Лаборатория',       'Гл. 06'],
  ['index.html#quality',     'Качество',          'Гл. 07'],
  ['index.html#products',    'Продукция',         'Гл. 08'],
  ['index.html#recipes',     'Рецепты',           'Гл. 09'],
  ['index.html#stores',      'Магазины',          'Гл. 10'],
  ['index.html#wholesale',   'Оптовикам',         'Гл. 11'],
  ['index.html#contacts',    'Контакты',          'Гл. 12'],
];

const mark = `<a class="mark" href="index.html"><b>БОРОДИНА</b><i>Мясной дом</i></a>`;

document.getElementById('site-nav').innerHTML = `
<nav class="nav" id="nav">
  ${mark}
  <div class="nav-r">
    <span class="tiny">Собственный завод · Подмосковье</span>
    <button class="menu-btn" id="menuBtn" type="button">Оглавление<span class="bars"><i></i><i></i></span></button>
  </div>
</nav>
<div class="overlay">
  <div class="overlay-l">
    ${NAV.map((n, i) => `<a href="${n[0]}" style="transition-delay:${.04 * i + .12}s"><em>${n[2]}</em>${n[1]}</a>`).join('')}
  </div>
  <div class="overlay-r">
    <img src="https://images.unsplash.com/photo-1529241160658-a8a2a0d86620?auto=format&fit=crop&w=1400&q=85" alt="Камера созревания">
    <div class="overlay-meta">
      <p class="caps">Мясной дом Бородина</p>
      <p class="tiny" style="max-width:34ch; margin-top:10px">141031, Московская область, деревня Бородино, Осташковское шоссе, 59</p>
      <p class="tiny" style="margin-top:10px"><a href="tel:+74955824264" style="color:var(--copper)">+7 (495) 582-42-64</a></p>
    </div>
  </div>
</div>`;

document.getElementById('site-foot').innerHTML = `
<footer class="foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        ${mark}
        <p class="tiny" style="max-width:36ch; margin-top:22px">
          Производство полного цикла: отбор сырья, разделка, созревание, термообработка,
          упаковка и доставка — под одной крышей и одним контролем.
        </p>
      </div>
      <div>
        <h5>Хроника</h5>
        <ul>
          <li><a href="index.html#philosophy">Философия</a></li>
          <li><a href="index.html#history">История</a></li>
          <li><a href="factory.html">Завод</a></li>
          <li><a href="index.html#production">Производство</a></li>
          <li><a href="factory.html#lab">Лаборатория</a></li>
        </ul>
      </div>
      <div>
        <h5>Продукция</h5>
        <ul>
          <li><a href="index.html#products">Каталог</a></li>
          <li><a href="index.html#recipes">Рецепты</a></li>
          <li><a href="index.html#stores">Магазины</a></li>
          <li><a href="index.html#wholesale">Оптовикам</a></li>
          <li><a href="index.html#quality">Контроль качества</a></li>
        </ul>
      </div>
      <div>
        <h5>Связь</h5>
        <ul>
          <li><a href="tel:+74955824264">+7 (495) 582-42-64</a></li>
          <li><a href="mailto:info@meathouse.ru">info@meathouse.ru</a></li>
          <li><a href="index.html#contacts">Московская обл., дер. Бородино,<br>Осташковское шоссе, 59</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bot">
      <span>© 2026 Мясной дом Бородина</span>
      <span>Политика конфиденциальности</span>
      <span>Дизайн-концепция II «Хроника»</span>
    </div>
  </div>
</footer>`;
