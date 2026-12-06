/* =========================================================================
   Новые Горизонты · секция «Контакты» (владелец: contacts)
   Слева: карточки (адрес, телефоны с копированием, режим работы, онлайн-запись,
   мессенджеры и соцсети) и нарисованная схема проезда с кнопками Яндекс Карт.
   Интерактивная карта (contacts.map.url) грузится только по нажатию.
   Справа: стеклянная карточка с формой заявки NH.lead.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  NH.sections = NH.sections || {};

  var SOC = {
    telegram: { icon: 'telegram', label: 'Telegram' },
    vk: { icon: 'vk', label: 'ВКонтакте' },
    max: { icon: 'max', label: 'MAX' },
    whatsapp: { icon: 'whatsapp', label: 'WhatsApp' },
    instagram: { icon: 'camera', label: 'Instagram*' },
    rutube: { icon: 'rutube', label: 'Rutube' },
    phone: { icon: 'phone', label: 'Телефон' },
    email: { icon: 'mail', label: 'Эл. почта' },
    link: { icon: 'link', label: 'Ссылка' }
  };

  function ic(n) { return NH.icon ? NH.icon(n) : ''; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function validEmail(e) { e = str(e); return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e) && e.indexOf('ваш-домен') < 0 ? e : ''; }

  function socialHref(s) {
    var url = str(s.url);
    if (!url) return '';
    if (s.type === 'phone' && !/^tel:/i.test(url)) return u.digits(url).length >= 10 ? u.phoneHref(url) : '';
    if (s.type === 'email' && !/^mailto:/i.test(url)) return validEmail(url) ? 'mailto:' + url : '';
    if (/^(www\.|t\.me\/|vk\.(com|ru)\/|rutube\.ru\/|max\.ru\/|wa\.me\/|instagram\.com\/)/i.test(url)) url = 'https://' + url;
    var h = u.safeHref(url);
    return h === '#' ? '' : h;
  }
  function socials(c) {
    var L = c.legal || {}, list = u.get(c, 'contacts.socials', []);
    return (Array.isArray(list) ? list : []).map(function (s) {
      if (!s) return null;
      var meta = SOC[s.type] || SOC.link, href = socialHref(s);
      if (!href) return null;
      var label = str(s.label) || meta.label;
      if (s.type === 'instagram' && L.metaDisclaimer !== false && label.indexOf('*') < 0) label += '*';
      return { type: SOC[s.type] ? s.type : 'link', icon: meta.icon, label: label, href: href, ext: /^https?:/i.test(href) };
    }).filter(Boolean);
  }
  function extAttr(ext) { return ext ? ' target="_blank" rel="noopener noreferrer"' : ''; }

  /* ---------- Карта ---------- */
  function mapLinks(ct) {
    var q = str(u.get(ct, 'map.query', '')) || str(ct.address);
    if (!q) return null;
    var e = encodeURIComponent(q);
    return {
      open: 'https://yandex.ru/maps/?text=' + e,
      route: 'https://yandex.ru/maps/?rtext=~' + e,
      widget: 'https://yandex.ru/map-widget/v1/?text=' + e + '&z=16'   // виджет Яндекс Карт по адресу (грузится только по нажатию)
    };
  }
  /** Адрес для iframe: из ссылки или вставленного кода <iframe>; ссылки Яндекс Карт переводим на виджет. */
  function embedUrl(raw) {
    raw = str(raw);
    if (!raw) return '';
    var m = /<iframe[^>]*\ssrc=["']([^"']+)["']/i.exec(raw);
    if (m) raw = m[1];
    raw = raw.replace(/&amp;/g, '&');
    if (/^\/\//.test(raw)) raw = 'https:' + raw;
    if (!/^https:\/\/[^\s"'<>]+$/i.test(raw)) return '';
    return raw.replace(/^(https:\/\/yandex\.[a-z]{2,3}\/)maps\/(?!-\/)[^?#]*\?/i, '$1map-widget/v1/?');
  }
  function providerName(url) {
    if (/yandex\./i.test(url)) return 'Яндекс Карты';
    if (/2gis\./i.test(url)) return '2ГИС';
    return 'внешнего картографического сервиса';
  }
  function streetLabel(ct) {
    var s = str(ct.street).split(',')[0].trim() || str(ct.address).replace(/^г\.\s*[^,]+,\s*/i, '').split(',')[0].trim();
    s = s.replace(/(^|\s)проспект(?=\s|$)/i, '$1пр.').replace(/(^|\s)улица(?=\s|$)/i, '$1ул.');
    return s.length > 30 ? s.slice(0, 29) + '…' : s;
  }

  var LAKE = 'M120 110C170 60 270 66 322 108C362 140 374 190 354 228C336 262 292 264 262 288C226 316 168 312 130 284C90 254 70 210 78 170C84 140 96 124 120 110Z';
  var PARK = 'M88 66C180 14 334 22 394 98C432 148 434 226 410 266C386 306 334 318 292 338C232 366 150 356 98 320C48 286 30 222 42 160C50 118 62 86 88 66Z';
  var AVE = 'M-20 360C200 340 420 330 820 280';
  var ROUTE = 'M830 278C700 296 560 316 412 329C408 300 404 272 400 252';
  var treesCache = '';
  function trees() {
    if (treesCache) return treesCache;
    var rnd = u.seeded(7), out = '', n = 0, guard = 0;
    while (n < 34 && guard++ < 600) {
      var x = 40 + rnd() * 380, y = 20 + rnd() * 340;
      var lx = (x - 222) / 158, ly = (y - 190) / 128;       // внутри озера: пропускаем
      var px = (x - 230) / 196, py = (y - 194) / 168;       // вне парка: пропускаем
      if (lx * lx + ly * ly < 1.05 || px * px + py * py > .92) continue;
      if (Math.abs(x - 400) < 30 && Math.abs(y - 236) < 40) continue; // место базы
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (2.6 + rnd() * 3.2).toFixed(1) + '"/>';
      n++;
    }
    return (treesCache = out);
  }

  function mapSVG(street, aria) {
    var waves = '';
    [[150, 142], [236, 128], [286, 168], [132, 214], [200, 246], [300, 222], [176, 176]].forEach(function (p, i) {
      waves += '<path style="animation-delay:-' + (i * .7).toFixed(1) + 's" d="M' + p[0] + ' ' + p[1] + 'q8 -5 16 0t16 0"/>';
    });
    return '<svg class="ct-map__svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + u.esc(aria) + '" focusable="false">' +
      '<defs>' +
        '<linearGradient id="ctm-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c172b"/><stop offset="1" stop-color="#070d1a"/></linearGradient>' +
        '<radialGradient id="ctm-glow" cx="50%" cy="54%" r="42%"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.17"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></radialGradient>' +
        '<linearGradient id="ctm-lake" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.46"/><stop offset=".55" style="stop-color:var(--accent-3);stop-opacity:.3"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:.2"/></linearGradient>' +
        '<linearGradient id="ctm-pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent-2)"/><stop offset="1" style="stop-color:var(--accent-3)"/></linearGradient>' +
        '<pattern id="ctm-blocks" width="48" height="40" patternUnits="userSpaceOnUse"><rect x="5" y="5" width="38" height="30" rx="5"/></pattern>' +
        '<radialGradient id="ctm-fade" cx="60%" cy="48%" r="62%"><stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
        '<mask id="ctm-mask"><rect x="-40" y="-40" width="880" height="530" fill="url(#ctm-fade)"/></mask>' +
        '<path id="ctm-ave-txt" d="M40 341C240 322 440 313 790 266"/>' +
      '</defs>' +
      '<rect class="m-bg" width="800" height="450" fill="url(#ctm-bg)"/>' +
      '<g class="m-l1">' +
        '<rect class="m-blocks" x="-40" y="-40" width="880" height="530" fill="url(#ctm-blocks)" mask="url(#ctm-mask)"/>' +
        '<g class="m-streets"><path d="M512 -20L498 470"/><path d="M640 -20L624 470"/><path d="M764 -20L748 470"/><path d="M436 132L830 110"/><path d="M444 214L830 192"/><path d="M-20 432C300 418 520 410 830 392"/><path d="M36 470C14 330 30 96 186 44C300 8 414 46 444 132"/></g>' +
        '<path class="m-ave-case" d="' + AVE + '"/><path class="m-ave" d="' + AVE + '"/><path class="m-ave-mid" d="' + AVE + '"/>' +
        '<path class="m-access" d="M400 244C403 276 407 304 411 330"/>' +
        (street ? '<text class="m-street-label"><textPath href="#ctm-ave-txt" startOffset="3%">' + u.esc(street) + '</textPath></text>' : '') +
      '</g>' +
      '<g class="m-l2">' +
        '<path class="m-park" d="' + PARK + '"/>' +
        '<g class="m-trees">' + trees() + '</g>' +
        '<path class="m-water" d="' + LAKE + '"/>' +
        '<path class="m-lake" d="' + LAKE + '" fill="url(#ctm-lake)"/>' +
        '<g class="m-waves">' + waves + '</g>' +
        '<text class="m-lake-label" x="224" y="198" text-anchor="middle">озеро Красное</text>' +
      '</g>' +
      '<rect class="m-glow" width="800" height="450" fill="url(#ctm-glow)"/>' +
      '<g class="m-l3">' +
        '<path class="m-route-bg" d="' + ROUTE + '"/>' +
        '<path class="m-route" pathLength="1" d="' + ROUTE + '"/>' +
        '<path class="m-route-flow" d="' + ROUTE + '"/>' +
        '<g transform="translate(400 244)"><g class="m-pin">' +
          '<ellipse class="m-pin__shadow" cx="0" cy="2" rx="11" ry="4"/>' +
          '<circle class="m-pulse" r="9"/><circle class="m-pulse m-pulse--2" r="9"/><circle class="m-pulse m-pulse--3" r="9"/>' +
          '<g class="m-pin__body"><path d="M0 0C-5 -11 -17 -19 -17 -32A17 17 0 1 1 17 -32C17 -19 5 -11 0 0Z" fill="url(#ctm-pin)"/><circle class="m-pin__dot" cx="0" cy="-32" r="7"/></g>' +
        '</g></g>' +
      '</g>' +
      '<g class="m-compass" transform="translate(752 54)"><circle r="19"/><path class="m-compass__n" d="M0 -13L5 0H-5Z"/><path class="m-compass__s" d="M0 13L5 0H-5Z"/><text y="-25" text-anchor="middle">С</text></g>' +
      '</svg>';
  }

  /* ---------- Фон секции: процедурные горизонтали ---------- */
  var topoCache = '';
  function closedCurve(p) {
    var n = p.length, f = function (v) { return v.toFixed(1); }, s = 'M' + f(p[0][0]) + ' ' + f(p[0][1]);
    for (var i = 0; i < n; i++) {
      var p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
      s += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return s + 'Z';
  }
  function topo() {
    if (topoCache) return topoCache;
    var rnd = u.seeded(42), ph = [rnd() * 6.283, rnd() * 6.283, rnd() * 6.283], out = '';
    for (var k = 0; k < 10; k++) {
      var base = 60 + k * 52, pts = [];
      for (var i = 0; i < 22; i++) {
        var a = i / 22 * 6.2832;
        var r = base * (1 + .17 * Math.sin(a * 2 + ph[0] + k * .24) + .09 * Math.sin(a * 3 + ph[1] - k * .19) + .04 * Math.sin(a * 5 + ph[2] + k * .31));
        pts.push([380 + Math.cos(a) * r * 1.5, 560 + Math.sin(a) * r]);
      }
      out += '<path d="' + closedCurve(pts) + '"/>';
    }
    return (topoCache = '<svg class="ct-topo" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + out + '</svg>');
  }

  /* ---------- Отрисовка ---------- */
  function render(data, ctx) {
    data = data || {};
    var c = (ctx && ctx.content) || {}, ct = c.contacts || {}, brand = c.brand || {};
    var phones = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (p) { return p && u.digits(p.number).length >= 10; });
    var soc = socials(c), booking = ct.booking || {}, bookHref = str(booking.url) ? u.safeHref(booking.url) : '';
    var email = validEmail(ct.email);
    var half = [], wide = [];

    if (str(ct.address) || str(ct.place)) {
      half.push('<article class="ct-card ct-card--addr" data-spotlight>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('map-pin') + '</span>' +
        '<div class="ct-card__body"><h3 class="ct-card__label">Адрес</h3>' +
        (str(ct.address) ? '<p class="ct-card__value">' + u.esc(ct.address) + '</p>' : '') +
        (str(ct.place) ? '<p class="ct-card__sub">' + u.esc(ct.place) + '</p>' : '') + '</div></article>');
    }
    if (phones.length) {
      half.push('<article class="ct-card ct-card--phone' + (phones.length === 1 ? ' ct-card--single' : '') + '" data-spotlight>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('phone') + '</span>' +
        '<div class="ct-card__body"><h3 class="ct-card__label">' + (phones.length > 1 ? 'Телефоны' : 'Телефон') + '</h3><ul class="ct-phones">' +
        phones.map(function (p) {
          var t = u.formatPhone(p.number);
          return '<li class="ct-phone"><span class="ct-phone__row"><a class="ct-phone__num" href="' + u.esc(u.phoneHref(p.number)) + '">' + u.esc(t) + '</a>' +
            '<button type="button" class="ct-copy" data-copy="' + u.esc(t) + '" aria-label="Скопировать номер ' + u.esc(t) + '" title="Скопировать номер">' + ic('copy') + ic('check') + '</button></span>' +
            (str(p.label) ? '<span class="ct-phone__who">' + u.esc(p.label) + '</span>' : '') + '</li>';
        }).join('') + '</ul></div></article>');
    }
    if (str(ct.hours)) {
      half.push('<article class="ct-card ct-card--hours" data-spotlight>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('clock') + '</span>' +
        '<div class="ct-card__body"><h3 class="ct-card__label">Режим работы</h3><p class="ct-card__value ct-card__value--sm">' + u.nl2br(ct.hours) + '</p></div></article>');
    }
    if (bookHref && bookHref !== '#') {
      half.push('<a class="ct-card ct-card--book" href="' + u.esc(bookHref) + '"' + extAttr(/^https?:/i.test(bookHref)) + '>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('calendar-check') + '</span>' +
        '<span class="ct-card__body"><span class="ct-card__label">Запись</span><span class="ct-card__value">' + u.esc(str(booking.label) || 'Онлайн-запись') + '</span></span>' +
        '<span class="ct-card__go" aria-hidden="true">' + ic('arrow-up-right') + '</span></a>');
    }
    if (email) {
      half.push('<article class="ct-card ct-card--mail" data-spotlight>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('mail') + '</span>' +
        '<div class="ct-card__body"><h3 class="ct-card__label">Эл. почта</h3><p class="ct-card__value"><a class="ct-link" href="mailto:' + u.esc(email) + '">' + u.esc(email) + '</a></p></div></article>');
    }
    // ячейки сетки несут появление (data-reveal), сами карточки: ховер-эффекты
    half = half.map(function (h, i) { return '<div class="ct-cell' + (i === half.length - 1 && half.length % 2 === 1 ? ' ct-cell--wide' : '') + '" data-reveal="up">' + h + '</div>'; });
    if (soc.length) {
      wide.push('<div class="ct-card ct-card--soc">' +
        '<div class="ct-card__body"><h3 class="ct-card__label">Мессенджеры и соцсети</h3><ul class="ct-socials">' +
        soc.map(function (s) {
          return '<li><a class="ct-social ct-social--' + s.type + '" href="' + u.esc(s.href) + '"' + extAttr(s.ext) + '>' +
            '<span class="ct-social__ic" aria-hidden="true">' + ic(s.icon) + '</span><span class="ct-social__txt">' + u.esc(s.label) + '</span></a></li>';
        }).join('') + '</ul></div></div>');
      wide = wide.map(function (h) { return '<div class="ct-cell ct-cell--wide" data-reveal="up">' + h + '</div>'; });
    }

    // Схема проезда
    var mapHTML = '', links = mapLinks(ct), live = '';
    if (data.showMap !== false && (links || live)) {
      var street = streetLabel(ct), addr = str(ct.address), prov = providerName(live);
      mapHTML = '<figure class="ct-map"' + (live ? ' data-src="' + u.esc(live) + '"' : '') + ' data-reveal="up">' +
        '<div class="ct-map__stage">' +
          mapSVG(street, 'Схема проезда: ' + (str(ct.place) || 'база клуба') + (addr ? ', ' + addr : '')) +
          '<span class="ct-map__chip" aria-hidden="true">' + ic('map') + 'Схема проезда</span>' +
          '<div class="ct-map__tag" aria-hidden="true"><span class="ct-map__tag-name">' + u.esc(str(ct.place) || str(brand.name) || 'Мы здесь') + '</span>' +
            (street ? '<span class="ct-map__tag-addr">' + u.esc(street) + '</span>' : '') + '</div>' +
          (live ? '<button type="button" class="ct-map__load" data-ct-live>' +
            '<span class="ct-map__load-ic" aria-hidden="true">' + ic('globe') + '</span>' +
            '<span class="ct-map__load-txt"><b>Загрузить <span class="ct-map__load-long">интерактивную </span>карту</b><small>' + u.esc(prov === 'Яндекс Карты' ? 'Яндекс Карты' : 'Внешний сервис карт') + ', по нажатию</small></span></button>' : '') +
        '</div>' +
        '<figcaption class="ct-map__bar"><div class="ct-map__btns">' +
          (links ? '<a class="btn btn--primary btn--sm" href="' + u.esc(links.route) + '" target="_blank" rel="noopener noreferrer">' + ic('route') + '<span>Построить маршрут</span></a>' +
                   '<a class="btn btn--glass btn--sm" href="' + u.esc(links.open) + '" target="_blank" rel="noopener noreferrer">' + ic('map') + '<span>Открыть в Яндекс Картах</span></a>' : '') +
          (live ? '<button type="button" class="btn btn--ghost btn--sm ct-map__live-btn" data-ct-live aria-pressed="false">' + ic('globe') + '<span>Интерактивная карта</span></button>' : '') +
        '</div>' +
        (live ? '<p class="ct-map__note">' + ic('info') + '<span>Интерактивная карта загружается с сервиса ' + u.esc(prov) + ' только после нажатия на кнопку. Сервис может использовать собственные файлы cookie.</span></p>' : '') +
        '</figcaption></figure>';
    }

    // Форма
    var title = str(data.formTitle) || 'Оставить заявку';
    var form = NH.lead && NH.lead.formHTML
      ? NH.lead.formHTML({ idPrefix: 'ct-lead' })
      : (phones.length ? '<p class="ct-form__fallback">Позвоните нам: <a href="' + u.esc(u.phoneHref(phones[0].number)) + '">' + u.esc(u.formatPhone(phones[0].number)) + '</a></p>' : '');

    var head = '<div class="section-head ct-head">' +
      (str(data.eyebrow) ? '<span class="eyebrow" data-reveal="up">' + u.esc(data.eyebrow) + '</span>' : '') +
      (str(data.title) ? '<h2 class="title" id="contacts-title" data-split="words">' + u.esc(data.title) + '</h2>' : '<h2 class="visually-hidden" id="contacts-title">Контакты</h2>') +
      (str(data.subtitle) ? '<p class="lead" data-reveal="up" data-reveal-delay="120">' + u.esc(data.subtitle) + '</p>' : '') +
      '</div>';

    var cards = half.concat(wide).join('');
    return '<div class="ct-bg" aria-hidden="true">' + topo() + '</div>' +
      '<div class="container">' + head +
      '<div class="ct-grid' + (mapHTML ? '' : ' ct-grid--nomap') + (cards ? '' : ' ct-grid--noinfo') + '">' +
        (cards ? '<div class="ct-info"><div class="ct-cards" data-reveal-stagger="80">' + cards + '</div></div>' : '') +
        (mapHTML ? '<div class="ct-mapcol">' + mapHTML + '</div>' : '') +
        '<div class="ct-formcol"><div class="ct-form" data-lead-host data-reveal="up" data-reveal-delay="120">' +
          '<span class="ct-form__orb" aria-hidden="true"></span>' +
          '<div class="ct-form__head"><div class="ct-form__row"><span class="ct-form__badge" aria-hidden="true">' + ic('send') + '</span>' +
          '<h3 class="ct-form__title">' + u.esc(title) + '</h3></div>' +
          (str(data.formText) ? '<p class="ct-form__text">' + u.esc(data.formText) + '</p>' : '') + '</div>' +
          form +
        '</div></div>' +
      '</div></div>';
  }

  /* ---------- Поведение ---------- */
  function mount(el, data, ctx) {
    var offs = [], timers = [];
    function add(f) { if (typeof f === 'function') offs.push(f); }

    // форма заявки
    var card = el.querySelector('.ct-form'), form = card && card.querySelector('form[data-lead-form]');
    if (form && NH.lead && NH.lead.bind) {
      add(NH.lead.bind(form, {
        onSuccess: function () { card.classList.add('is-sent'); },
        onReset: function () { card.classList.remove('is-sent'); }
      }));
      if (NH.lead.refresh) add(NH.on('content', function () { NH.lead.refresh(form); }));
    }
    if (card) {
      add(u.inView(card, function (en) { card.classList.toggle('is-live', !!en.isIntersecting); }, { once: false, both: true, rootMargin: '80px 0px' }));
    }

    // копирование номера
    add(u.delegate(el, 'click', '[data-copy]', function (e, btn) {
      e.preventDefault();
      var text = btn.getAttribute('data-copy') || '';
      Promise.resolve().then(function () { return u.copy(text); }).then(function () {
        btn.classList.add('is-copied');
        if (NH.toast) NH.toast('Номер скопирован', 'success', 2200);
        clearTimeout(btn.__ctT);
        btn.__ctT = setTimeout(function () { btn.classList.remove('is-copied'); }, 1800);
        timers.push(btn.__ctT);
      }, function () { if (NH.toast) NH.toast('Не удалось скопировать номер', 'error'); });
    }));

    // схема проезда
    var map = el.querySelector('.ct-map');
    if (map) {
      var stage = map.querySelector('.ct-map__stage');
      map.classList.add('is-armed');
      add(u.inView(map, function () { map.classList.add('is-inview'); }, { threshold: 0.2 }));
      add(u.inView(map, function (en) { map.classList.toggle('is-live', !!en.isIntersecting); }, { once: false, both: true, rootMargin: '60px 0px' }));
      if (NH.motion === 'full' && !u.isTouch() && stage) {
        var move = u.rafThrottle(function (e) {
          var r = stage.getBoundingClientRect(); if (!r.width) return;
          stage.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          stage.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        });
        add(u.on(stage, 'pointermove', move));
        add(u.on(stage, 'pointerleave', function () { stage.style.setProperty('--px', '0'); stage.style.setProperty('--py', '0'); }));
      }
      var barBtn = map.querySelector('.ct-map__live-btn');
      function setBar(on) {
        if (!barBtn) return;
        barBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        var label = barBtn.querySelector('span');
        if (label) label.textContent = on ? 'Вернуть схему' : 'Интерактивная карта';
      }
      add(u.delegate(map, 'click', '[data-ct-live]', function (e, btn) {
        e.preventDefault();
        if (NH.isPreview) { if (NH.toast) NH.toast('В предпросмотре интерактивная карта не загружается', 'info', 2600); return; }
        var cur = stage.querySelector('.ct-map__live');
        if (cur) {
          cur.parentNode.removeChild(cur);
          map.classList.remove('is-iframe');
          setBar(false);
          return;
        }
        var src = map.getAttribute('data-src') || '';
        if (!/^https:\/\//i.test(src)) return;
        // iframe создаётся только сейчас, по явному действию посетителя
        var box = d.createElement('div'); box.className = 'ct-map__live is-loading';
        box.innerHTML = '<span class="ct-map__spin" aria-hidden="true"></span>';
        var f = d.createElement('iframe');
        f.title = 'Интерактивная карта: ' + (str(u.get(ctx, 'content.contacts.address', '')) || 'как нас найти');
        f.setAttribute('allowfullscreen', '');
        f.setAttribute('loading', 'eager');
        f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        var done = function () { box.classList.remove('is-loading'); box.classList.add('is-loaded'); };
        f.addEventListener('load', done);
        timers.push(setTimeout(done, 9000));
        f.src = src;
        box.appendChild(f);
        stage.appendChild(box);
        map.classList.add('is-iframe');
        setBar(true);
        if (btn !== barBtn && barBtn) { try { barBtn.focus({ preventScroll: true }); } catch (er) { /* noop */ } }
      }));
    }

    return function cleanup() {
      offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      timers.forEach(clearTimeout);
      offs = []; timers = [];
    };
  }

  NH.sections.contacts = { render: render, mount: mount };
})(window, document, window.NH);
