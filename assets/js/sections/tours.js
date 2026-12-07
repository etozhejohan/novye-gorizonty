/* Карточки и страницы поездок получают данные из одного каталога NH.GUIDES. */
(function (NH) {
  'use strict';
  var u = NH.u, esc = u.esc;
  var seasons = { all: 'Все', winter: 'Зима', summer: 'Лето' };

  function countLabel(n) {
    return n + ' ' + u.plural(n, ['маршрут', 'маршрута', 'маршрутов']);
  }

  function fact(icon, title, value) {
    return '<div><dt>' + NH.icon(icon) + esc(title) + '</dt><dd>' + esc(value) + '</dd></div>';
  }

  // Сравниваем календарные дни в часовом поясе клуба, независимо от устройства гостя.
  function clubDay() {
    var parts = new Intl.DateTimeFormat('en', {
      timeZone: 'Asia/Novokuznetsk', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    var day = {};
    parts.forEach(function (p) { day[p.type] = p.value; });
    return [day.year, day.month, day.day].join('-');
  }

  function departure(guide, today) {
    var next = (guide.dates || []).filter(function (d) {
      return d[0] >= today && d[1];
    }).sort(function (a, b) { return a[0].localeCompare(b[0]); })[0];
    if (!next) return '';
    var price = String(guide.price || '').trim();
    var showPrice = /\d/.test(price) && price.length <= 55 && !/архив|прошл|ранее|историч/i.test(price);
    return fact('calendar', 'По плану', next[1]) + (showPrice ? fact('wallet', 'Цена', price) : '');
  }

  function card(guide, today) {
    var id = encodeURIComponent(guide.id);
    return '<li class="route-card" data-route-season="' + esc(guide.season) + '">' +
      '<div class="route-card__cover">' +
        '<img src="assets/img/photo/' + encodeURIComponent(guide.image) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="route-card__season">' + NH.icon(guide.season) + esc(seasons[guide.season]) + '</span>' +
        '<span class="route-card__place">' + NH.icon('map-pin') + esc(guide.place) + '</span>' +
      '</div>' +
      '<h3 id="route-name-' + id + '">' + esc(guide.title) + '</h3>' +
      '<p class="route-card__summary">' + esc(guide.summary) + '</p>' +
      '<dl class="route-card__facts">' +
        fact('mountain', 'Нагрузка', guide.effort) + fact('clock', 'Время', guide.duration) + departure(guide, today) +
      '</dl>' +
      '<a class="route-card__link" href="trip-' + id + '.html" aria-labelledby="route-open-' + id + ' route-name-' + id + '">' +
        '<span id="route-open-' + id + '">Открыть маршрут</span>' + NH.icon('arrow-right') +
      '</a></li>';
  }

  function render(data) {
    var guides = NH.GUIDES || [];
    var head = '<header class="section-head" data-reveal="up">' +
      (data.eyebrow ? '<span class="eyebrow">' + esc(data.eyebrow) + '</span>' : '') +
      '<h2 class="title" id="tours-title">' + esc(data.title || 'Маршруты') + '</h2>' +
      (data.subtitle ? '<p class="lead">' + esc(data.subtitle) + '</p>' : '') + '</header>';
    if (!guides.length) return '<div class="container">' + head + '<p>Описание маршрутов скоро появится.</p></div>';

    var today = clubDay();
    var filters = Object.keys(seasons).filter(function (key) {
      return key === 'all' || guides.some(function (g) { return g.season === key; });
    }).map(function (key) {
      return '<button type="button" data-route-filter="' + key + '" aria-pressed="' + (key === 'all') +
        '" aria-controls="route-list">' + NH.icon(key) + seasons[key] + '</button>';
    }).join('');

    return '<div class="container route-catalog">' + head +
      '<div class="route-bar"><div class="route-filters" role="group" aria-label="Сезон поездки">' + filters +
        '</div><span class="route-count" role="status" aria-atomic="true">' + countLabel(guides.length) + '</span></div>' +
      '<ul class="route-list" id="route-list" role="list">' +
        guides.map(function (g) { return card(g, today); }).join('') + '</ul></div>';
  }

  function mount(el) {
    var filters = el.querySelectorAll('[data-route-filter]');
    var cards = el.querySelectorAll('[data-route-season]');
    var count = el.querySelector('.route-count');
    return u.delegate(el, 'click', '[data-route-filter]', function (event, selected) {
      var season = selected.dataset.routeFilter, visible = 0;
      filters.forEach(function (button) { button.setAttribute('aria-pressed', button === selected); });
      cards.forEach(function (item) {
        item.hidden = season !== 'all' && item.dataset.routeSeason !== season;
        if (!item.hidden) visible++;
      });
      count.textContent = countLabel(visible);
    });
  }

  NH.sections.tours = { render: render, mount: mount };
})(window.NH);
