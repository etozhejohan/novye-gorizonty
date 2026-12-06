/* =========================================================================
   Новые Горизонты · секция «Афиша» (tours) · владелец: tours

   Каждый выезд оформлен как билет: корешок с крупной датой, перфорация и
   линия отрыва. Вырезы на линии отрыва сделаны масками, поэтому сквозь них
   виден настоящий фон страницы; корешок и тело билета это два отдельных
   куска, и при наведении корешок чуть «надрывается».
   Ближайший выезд показан крупно, с живым обратным отсчётом на перекидных
   цифрах (Web Animations API). Остальные выезды стоят на горизонтальной
   ленте-таймлайне: мышью ленту можно тянуть (инерция и доводка до билета),
   есть кнопки, переход по месяцам и полоса прогресса; на сенсорных экранах
   работает нативный свайп со scroll-snap.
   Отсчёт ставится на паузу вне экрана и на скрытой вкладке, всё снимается
   в функции очистки.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;

  var SEASONS = { winter: ['snowflake', 'Зима'], summer: ['sun', 'Лето'], all: ['compass', 'Круглый год'] };
  var UNITS = [
    { k: 'd', f: ['день', 'дня', 'дней'] },
    { k: 'h', f: ['час', 'часа', 'часов'] },
    { k: 'm', f: ['минута', 'минуты', 'минут'] },
    { k: 's', f: ['секунда', 'секунды', 'секунд'] }
  ];
  var FACES = ['top', 'bot', 'ftop', 'fbot'];

  /* ---------- Мелкие помощники ---------- */
  function ic(name, o) { return NH.icon ? NH.icon(name, o) : ''; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function esc(v) { return u.esc(str(v)); }
  function list(v) {
    if (typeof v === 'string') v = v.split(/\r?\n|;/);
    return Array.isArray(v) ? v.map(str).filter(Boolean) : [];
  }
  function cap(s) { s = str(s); return s.charAt(0).toUpperCase() + s.slice(1); }
  function day0(dt) { return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- Даты и статусы ---------- */
  function startOf(it) { return u.parseDate(str(it.date)); }
  function endOf(it) {
    var s = startOf(it), e = u.parseDate(str(it.dateEnd));
    return s && e && day0(e) > day0(s) ? e : s;
  }
  /** 'soon' впереди · 'today' стартует сегодня · 'live' уже идёт · 'past' прошёл · 'tba' без даты */
  function statusOf(it, t0) {
    var s = startOf(it);
    if (!s) return 'tba';
    s = day0(s);
    var e = day0(endOf(it));
    if (e < t0) return 'past';
    if (+s === +t0) return 'today';
    if (s < t0) return 'live';
    return 'soon';
  }
  /** Момент старта: дата + первое время из поля «время» (09:00–16:30 → 09:00). */
  function startAt(it) {
    var s = startOf(it);
    if (!s) return null;
    var m = /(\d{1,2})[:.](\d{2})/.exec(str(it.time));
    var h = m ? +m[1] : 0, mi = m ? +m[2] : 0;
    if (h > 23 || mi > 59) { h = 0; mi = 0; }
    return new Date(s.getFullYear(), s.getMonth(), s.getDate(), h, mi, 0, 0);
  }
  function hasTime(it) { return /(\d{1,2})[:.](\d{2})/.test(str(it.time)); }
  function seasonOf(it) {
    var s = str(it.season);
    if (SEASONS[s]) return s;
    var dt = startOf(it);
    return dt ? u.season(dt) : 'all';
  }

  /** Опубликованные выезды: предстоящие по дате, затем без даты, затем прошедшие (если не скрыты). */
  function collect(data) {
    var t0 = day0(new Date());
    var all = [];
    (Array.isArray(data.items) ? data.items : []).forEach(function (it, i) {
      if (!u.isObj(it) || it.published === false) return;
      if (!str(it.title) && !str(it.date)) return;
      all.push({ it: it, i: i, st: statusOf(it, t0), s: startOf(it) });
    });
    var soon = all.filter(function (x) { return x.st !== 'past' && x.st !== 'tba'; })
      .sort(function (a, b) { return (a.s - b.s) || (a.i - b.i); });
    var tba = all.filter(function (x) { return x.st === 'tba'; });
    var past = data.hidePast ? [] : all.filter(function (x) { return x.st === 'past'; })
      .sort(function (a, b) { return (b.s - a.s) || (a.i - b.i); });
    return { upcoming: soon.concat(tba), past: past };
  }

  /* ---------- Разметка билета ---------- */
  /** Декоративный штрихкод, уникальный для выезда (детерминированный). */
  function barcode(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    var rnd = u.seeded(h >>> 0), x = 0, bars = '';
    var W = [0.9, 0.9, 1.5, 2.4, 3.2], G = [0.9, 1.3, 2.1];
    while (x < 96) {
      var bw = W[Math.floor(rnd() * W.length)];
      bars += '<rect x="' + x.toFixed(1) + '" width="' + bw + '" height="28"/>';
      x += bw + G[Math.floor(rnd() * G.length)];
    }
    return '<svg class="tours-barcode" viewBox="0 0 98 28" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + bars + '</svg>';
  }

  function stubHTML(x, tag) {
    var it = x.it, s = startOf(it), M = u.months, W = u.weekdays, inner, sr;
    if (!s) {
      inner = '<span class="tours-stub__tba">' + ic('calendar') + '<span>Дата уточняется</span></span>';
      sr = 'Дата уточняется';
    } else {
      var e = endOf(it), range = +day0(e) !== +day0(s);
      var same = range && s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear();
      var dayTxt = range ? s.getDate() + '–' + e.getDate() : String(s.getDate());
      var monTxt = !range || same ? M.gen[s.getMonth()] : M.short[s.getMonth()] + ' – ' + M.short[e.getMonth()];
      var wdTxt = range ? W.short[s.getDay()] + ' – ' + W.short[e.getDay()] : W.full[s.getDay()];
      var nowY = new Date().getFullYear();
      var yr = s.getFullYear() !== nowY ? s.getFullYear() : (e.getFullYear() !== nowY ? e.getFullYear() : '');
      sr = u.dateRange(s, range ? e : null) + ' ' + e.getFullYear() + ', ' +
        (range ? W.full[s.getDay()] + ' – ' + W.full[e.getDay()] : W.full[s.getDay()]);
      inner = '<span class="tours-stub__day" style="--chars:' + dayTxt.length + '">' + dayTxt + '</span>' +
        '<span class="tours-stub__cal"><span class="tours-stub__mon">' + monTxt + '</span>' +
        '<span class="tours-stub__wd">' + wdTxt + '</span>' +
        (yr ? '<span class="tours-stub__yr">' + yr + '</span>' : '') + '</span>';
    }
    return '<div class="tours-stub">' +
      (tag ? '<span class="tours-stub__tag">' + esc(tag) + '</span>' : '') +
      '<p class="tours-stub__date"><span class="visually-hidden">' + esc(sr) + '</span>' +
      '<span class="tours-stub__vis" aria-hidden="true">' + inner + '</span></p>' +
      barcode(str(it.id) + '|' + str(it.date) + '|' + x.i) +
      '</div>';
  }

  function relHTML(x) {
    var txt, cls = '', icon = 'calendar-check';
    if (x.st === 'tba') return '';
    if (x.st === 'past') { txt = 'Состоялся'; cls = ' is-past'; icon = 'check'; }
    else if (x.st === 'live') { txt = 'Идёт сейчас'; cls = ' is-hot'; icon = 'route'; }
    else {
      txt = u.relDays(x.it.date);
      if (x.st === 'today' || txt === 'завтра' || txt === 'послезавтра') cls = ' is-hot';
    }
    return txt ? '<span class="tours-rel' + cls + '">' + ic(icon) + '<span>' + esc(cap(txt)) + '</span></span>' : '';
  }
  function spotsHTML(it, st) {
    var s = str(it.spots);
    return s && st !== 'past' ? '<span class="tours-spots"><i aria-hidden="true"></i>' + esc(s) + '</span>' : '';
  }
  function metaHTML(it) {
    var rows = [];
    if (str(it.place)) rows.push(['map-pin', 'Место', esc(it.place)]);
    if (str(it.time)) rows.push(['clock', 'Время', esc(it.time)]);
    if (str(it.duration)) rows.push(['timer', 'Продолжительность', esc(it.duration)]);
    if (str(it.age)) rows.push(['user', '', 'Возраст ' + esc(it.age)]);
    if (!rows.length) return '';
    return '<ul class="tours-meta">' + rows.map(function (r) {
      return '<li>' + ic(r[0]) + '<span>' + (r[1] ? '<span class="visually-hidden">' + r[1] + ': </span>' : '') + r[2] + '</span></li>';
    }).join('') + '</ul>';
  }
  function incHTML(it) {
    var a = list(it.includes);
    return a.length ? '<ul class="tours-inc" aria-label="Что включено">' + a.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' : '';
  }
  function noteHTML(it) {
    var n = str(it.note);
    return n ? '<p class="tours-note">' + ic('sparkles') + '<span>' + esc(n) + '</span></p>' : '';
  }
  function priceHTML(it) {
    var p = str(u.price(it.price)), note = str(it.priceNote);
    if (p) return '<p class="tours-price"><span class="tours-price__val">' + esc(p) + '</span>' + (note ? '<span class="tours-price__note">' + esc(note) + '</span>' : '') + '</p>';
    if (note) return '<p class="tours-price tours-price--ask">' + esc(note) + '</p>';
    return '';
  }
  /** Кнопка «Оплатить онлайн» (модуль оплаты NH.pay); любые сбои модуля не ломают афишу. */
  function payHTML(x, big) {
    if (x.st === 'past' || !NH.pay || typeof NH.pay.can !== 'function' || typeof NH.pay.button !== 'function') return '';
    try {
      if (!NH.pay.can(x.it, 'tour')) return '';
      return str(NH.pay.button(x.it, 'tour', { cls: (big ? 'btn--lg' : 'btn--sm') + ' tours-pay' }));
    } catch (e) { return ''; }
  }
  function ctaHTML(x, big) {
    if (x.st === 'past') return '';
    var it = x.it, title = str(it.title) || 'Выезд', sz = big ? ' btn--lg' : ' btn--sm';
    var s = startOf(it), when = s ? ', ' + u.dateRange(s, endOf(it)) : '';
    var pay = payHTML(x, big);
    var kind = pay ? ' btn--glass' : ' btn--primary';           // при онлайн-оплате главная кнопка это оплата
    var mag = big && !pay ? ' data-magnetic="0.25"' : '';
    var lead = ' href="#contacts"' + (str(it.date) ? ' data-lead-date="' + esc(it.date) + '"' : '');
    var raw = str(it.bookUrl), href = raw ? u.safeHref(raw) : '#', btns, ask = '';
    if (raw && href !== '#') {
      var ext = /^https?:/i.test(href);
      btns = '<a class="btn' + kind + sz + ' tours-book" href="' + u.esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') +
          ' aria-label="Контакты: ' + esc(title + when) + (ext ? ' (откроется в новой вкладке)' : '') + '"' + mag + '>' +
          '<span>' + (pay ? 'Контакты' : 'Контакты') + '</span>' + ic('external') + '</a>';
      if (!pay) btns += '<a class="btn btn--glass' + sz + '"' + lead + ' aria-label="Заявка: ' + esc(title + when) + '">Заявка</a>';
      else if (big) ask = '<a class="tours-ask"' + lead + '>' + ic('message') + '<span>Посмотреть контакты</span></a>';
    } else {
      btns = '<a class="btn' + kind + sz + ' tours-book"' + lead + ' aria-label="Контакты: ' + esc(title + when) + '"' + mag + '>' +
        '<span>Контакты</span>' + ic('arrow-right') + '</a>';
    }
    return '<div class="tours-cta' + (pay ? ' tours-cta--pay' : '') + '">' + pay + btns + '</div>' + ask;
  }

  /* ---------- Обратный отсчёт ---------- */
  function padD(n) { return n < 10 ? '0' + n : String(n); }
  function partsOf(ms) {
    return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
  }
  function srText(t) {
    var out = [];
    if (t.d) out.push(t.d + ' ' + u.plural(t.d, UNITS[0].f));
    if (t.h || t.d) out.push(t.h + ' ' + u.plural(t.h, UNITS[1].f));
    out.push(t.m + ' ' + u.plural(t.m, UNITS[2].f));
    return 'До выезда ' + out.join(' ');
  }
  function flipHTML(v) {
    return FACES.map(function (f) { return '<span class="tf tf--' + f + '"><span>' + v + '</span></span>'; }).join('');
  }
  function statePanel(icon, title, text) {
    return '<div class="tours-cd tours-cd--state"><span class="tours-cd__icon">' + ic(icon) + '</span>' +
      '<p class="tours-cd__state"><b>' + title + '</b>' + (text ? '<span>' + text + '</span>' : '') + '</p></div>';
  }
  function countdownHTML(x) {
    var it = x.it, at = startAt(it);
    if (x.st === 'tba' || !at) return statePanel('calendar', 'Дата скоро появится', 'Следите за обновлениями афиши');
    if (x.st === 'live') return statePanel('route', 'Выезд уже в пути', 'Ближайшие даты смотрите в афише');
    var left = at - Date.now();
    if (left <= 0) return statePanel('flag', 'Выезд сегодня', hasTime(it) ? 'Старт в ' + pad2(at.getHours()) + ':' + pad2(at.getMinutes()) : '');
    var t = partsOf(left);
    var cells = UNITS.map(function (U, i) {
      var v = U.k === 'd' ? padD(t.d) : pad2(t[U.k]);
      return (i ? '<span class="tours-cd__sep" aria-hidden="true">:</span>' : '') +
        '<span class="tours-cd__unit"><span class="tours-flip" data-u="' + U.k + '">' + flipHTML(v) + '</span>' +
        '<span class="tours-cd__lbl" data-l="' + U.k + '">' + u.plural(t[U.k], U.f) + '</span></span>';
    }).join('');
    var when = hasTime(it) ? 'Старт ' + u.date(at) + ' в ' + pad2(at.getHours()) + ':' + pad2(at.getMinutes()) : 'Старт ' + u.date(at);
    return '<div class="tours-cd" data-cd data-target="' + (+at) + '" role="timer" aria-live="off">' +
      '<p class="tours-cd__title"><i class="tours-cd__pulse" aria-hidden="true"></i><span data-cd-title>До выезда</span><span class="tours-cd__when">' + esc(when) + '</span></p>' +
      '<div class="tours-cd__row" aria-hidden="true">' + cells + '</div>' +
      '<p class="visually-hidden" data-cd-sr>' + esc(srText(t)) + '</p>' +
      '</div>';
  }

  /* ---------- Крупный билет ближайшего выезда ---------- */
  function mediaHTML(it) {
    var ref = str(it.image);
    if (!ref || !NH.media) return '';
    var kind = NH.media.kind(ref), url = NH.media.url(ref);
    if (!url || (kind !== 'image' && kind !== 'video')) return '';
    var ph = NH.media.badge(ref);
    if (kind === 'video') {
      return '<div class="tours-visual__media"><video src="' + u.esc(url) + '" muted loop playsinline preload="metadata"' +
        (NH.motion === 'full' ? ' autoplay' : '') + ' aria-hidden="true"></video></div>' + ph;
    }
    return '<div class="tours-visual__media"><img src="' + u.esc(url) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async"></div>' + ph;
  }
  function featureHTML(x) {
    var it = x.it, season = seasonOf(it), S = SEASONS[season];
    var tag = x.st === 'live' ? 'Сейчас в пути' : x.st === 'tba' ? 'Скоро' : 'Ближайший выезд';
    var media = mediaHTML(it);
    return '<article class="tours-ticket tours-ticket--feature" data-season="' + season + '" aria-labelledby="tours-feature-title">' +
      stubHTML(x, tag) +
      '<div class="tours-body" data-spotlight>' +
        '<div class="tours-fgrid">' +
          '<div class="tours-finfo">' +
            '<div class="tours-top">' + relHTML(x) + spotsHTML(it, x.st) + '</div>' +
            '<h3 class="tours-title tours-title--xl" id="tours-feature-title">' + esc(it.title || 'Выезд') + '</h3>' +
            metaHTML(it) + incHTML(it) + noteHTML(it) +
            '<div class="tours-foot">' + priceHTML(it) + ctaHTML(x, true) + '</div>' +
          '</div>' +
          '<div class="tours-visual' + (media ? '' : ' tours-visual--art') + '">' +
            (media || '<div class="tours-visual__art" aria-hidden="true">' + ic(S[0]) + '</div>') +
            '<span class="tours-season">' + ic(S[0]) + S[1] + '</span>' +
            countdownHTML(x) +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /* ---------- Лента остальных выездов ---------- */
  function ticketHTML(x, n, group) {
    var it = x.it, id = 'tours-t' + n, season = seasonOf(it);
    return '<li class="tours-slot' + (x.st === 'past' ? ' is-past' : '') + '" data-season="' + season + '" data-gi="' + x.gi + '" data-reveal="up">' +
      '<div class="tours-node" aria-hidden="true"><i class="tours-node__dot"></i>' +
        (group ? '<span class="tours-node__label">' + esc(group.label) + '</span>' : '') + '</div>' +
      '<article class="tours-ticket" aria-labelledby="' + id + '" data-tilt="4">' +
        stubHTML(x, '') +
        '<div class="tours-body" data-spotlight>' +
          '<div class="tours-top">' + relHTML(x) + spotsHTML(it, x.st) + '</div>' +
          '<h4 class="tours-title" id="' + id + '">' + esc(it.title || 'Выезд') + '</h4>' +
          metaHTML(it) + incHTML(it) + noteHTML(it) +
          '<div class="tours-foot">' + priceHTML(it) + ctaHTML(x, false) + '</div>' +
        '</div>' +
      '</article></li>';
  }
  /** Группы по месяцам (для подписей на линии и кнопок перехода). */
  function groupsOf(rest) {
    var groups = [], lastKey = null, lastYear = new Date().getFullYear();
    rest.forEach(function (x, n) {
      var key, label;
      if (x.st === 'past') { key = 'past'; label = 'Прошедшие'; }
      else if (!x.s) { key = 'tba'; label = 'Дата уточняется'; }
      else {
        key = 'm' + (x.s.getFullYear() * 100 + x.s.getMonth());
        label = cap(u.months.nom[x.s.getMonth()]) + (x.s.getFullYear() !== lastYear ? ' ' + x.s.getFullYear() : '');
      }
      if (key !== lastKey) {
        if (x.s && x.st !== 'past') lastYear = x.s.getFullYear();
        groups.push({ key: key, label: label, first: n });
        lastKey = key;
      }
      x.gi = groups.length - 1;
    });
    return groups;
  }
  function timelineHTML(rest, hasFeat) {
    var groups = groupsOf(rest);
    var allPast = rest.every(function (x) { return x.st === 'past'; });
    var slots = rest.map(function (x, n) { return ticketHTML(x, n, groups[x.gi].first === n ? groups[x.gi] : null); }).join('');
    var chips = groups.length > 1
      ? '<div class="tours-months" role="group" aria-label="Переход по месяцам">' + groups.map(function (g, i) {
          return '<button type="button" class="tours-month' + (i ? '' : ' is-active') + '" data-tl-group="' + i + '" data-first="' + g.first + '">' + esc(g.label) + '</button>';
        }).join('') + '</div>'
      : '';
    return '<div class="tours-tl">' +
      '<div class="container"><div class="tours-tl__bar" data-reveal="up">' +
        '<h3 class="tours-tl__title">' + (allPast ? 'Прошедшие выезды' : hasFeat ? 'Следующие выезды' : 'Выезды') +
          '<span class="tours-tl__count">' + rest.length + '</span></h3>' +
        chips +
        '<div class="tours-nav">' +
          '<button type="button" class="tours-nav__btn" data-tl-prev aria-label="Предыдущие выезды" disabled>' + ic('arrow-left') + '</button>' +
          '<button type="button" class="tours-nav__btn" data-tl-next aria-label="Следующие выезды">' + ic('arrow-right') + '</button>' +
        '</div>' +
      '</div></div>' +
      '<div class="tours-track" tabindex="0" role="region" aria-label="Лента выездов, листается по горизонтали" data-cursor="Листайте">' +
        '<ol class="tours-list" data-reveal-stagger="90">' + slots + '</ol>' +
      '</div>' +
      '<div class="container"><div class="tours-progress" aria-hidden="true"><i></i></div></div>' +
    '</div>';
  }

  /* ---------- Заголовок и пустое состояние ---------- */
  function headHTML(data) {
    var eb = str(data.eyebrow), title = str(data.title), sub = str(data.subtitle);
    return '<div class="section-head section-head--split tours-head">' +
      '<div class="tours-head__main">' +
        (eb ? '<span class="eyebrow" data-reveal="up">' + esc(eb) + '</span>' : '') +
        '<h2 class="title' + (title ? '' : ' visually-hidden') + '" id="tours-title"' + (title ? ' data-split="words"' : '') + '>' + esc(title || 'Афиша') + '</h2>' +
      '</div>' +
      (sub ? '<p class="lead tours-head__lead" data-reveal="up" data-reveal-delay="120">' + esc(sub) + '</p>' : '') +
    '</div>';
  }
  function emptyHTML(ctx) {
    var c = (ctx && ctx.content) || (NH.store && NH.store.content) || {};
    var socials = u.get(c, 'contacts.socials', []);
    var tg = null;
    (Array.isArray(socials) ? socials : []).some(function (s) {
      if (s && s.type === 'telegram' && str(s.url) && u.safeHref(str(s.url)) !== '#') { tg = s; return true; }
      return false;
    });
    var btn = tg
      ? '<a class="btn btn--primary" href="' + u.esc(u.safeHref(str(tg.url))) + '" target="_blank" rel="noopener" data-magnetic="0.25">' + ic('telegram') + '<span>' + esc(tg.label || 'Telegram-канал') + '</span></a>'
      : '<a class="btn btn--primary" href="#contacts">Посмотреть контакты' + ic('arrow-right') + '</a>';
    return '<div class="tours-empty" data-reveal="up">' +
      '<span class="tours-empty__icon" aria-hidden="true">' + ic('ticket') + '</span>' +
      '<h3 class="tours-empty__title">Новые выезды скоро появятся</h3>' +
      '<p class="tours-empty__text">' + (tg
        ? 'Анонсы и открытие записи публикуем в Telegram-канале клуба. Подпишитесь, чтобы не пропустить.'
        : 'Проверьте другие категории маршрутов.') + '</p>' +
      btn + '</div>';
  }

  /* ---------- Живой отсчёт ---------- */
  function mountCountdown(root) {
    var target = +root.getAttribute('data-target');
    if (!target) return null;
    var flips = {}, lbls = {}, shown = {}, anims = {};
    UNITS.forEach(function (U) {
      var f = root.querySelector('.tours-flip[data-u="' + U.k + '"]');
      flips[U.k] = f;
      lbls[U.k] = root.querySelector('[data-l="' + U.k + '"]');
      var cur = f && f.querySelector('.tf--top > span');
      shown[U.k] = cur ? cur.textContent : '';
    });
    var sr = root.querySelector('[data-cd-sr]'), title = root.querySelector('[data-cd-title]');
    var tid = 0, inView = false, srMin = -1, done = false, io = null;

    function faces(f) {
      var o = {};
      FACES.forEach(function (p) { o[p] = f.querySelector('.tf--' + p + ' > span'); });
      return o;
    }
    function stopAnim(k) {
      (anims[k] || []).forEach(function (a) { try { a.cancel(); } catch (e) { /* noop */ } });
      anims[k] = null;
    }
    function flip(k, txt) {
      var f = flips[k];
      if (!f || shown[k] === txt) return;
      var old = shown[k], F = faces(f);
      shown[k] = txt;
      stopAnim(k);
      if (!F.top || !F.bot || !F.ftop || !F.fbot) return;
      var ftop = F.ftop.parentNode, fbot = F.fbot.parentNode;
      if (NH.motion !== 'full' || !ftop.animate || d.hidden) {
        F.top.textContent = F.bot.textContent = F.ftop.textContent = F.fbot.textContent = txt;
        return;
      }
      F.top.textContent = txt; F.fbot.textContent = txt;
      F.ftop.textContent = old; F.bot.textContent = old;
      var a1 = ftop.animate(
        [{ transform: 'rotateX(0deg)', filter: 'brightness(1)' }, { transform: 'rotateX(-90deg)', filter: 'brightness(.5)' }],
        { duration: 250, easing: 'cubic-bezier(.55,.05,.9,.45)', fill: 'forwards' });
      var a2 = fbot.animate(
        [{ transform: 'rotateX(90deg)', filter: 'brightness(.5)' }, { transform: 'rotateX(0deg)', filter: 'brightness(1)' }],
        { duration: 420, delay: 250, easing: 'cubic-bezier(.34,1.45,.64,1)', fill: 'both' });
      anims[k] = [a1, a2];
      a2.onfinish = function () {
        F.bot.textContent = txt; F.ftop.textContent = txt;
        a1.cancel(); a2.cancel();
        anims[k] = null;
      };
    }
    function paint() {
      var left = target - Date.now();
      if (left <= 0) { finish(); return -1; }
      var t = partsOf(left);
      UNITS.forEach(function (U) {
        flip(U.k, U.k === 'd' ? padD(t.d) : pad2(t[U.k]));
        var l = lbls[U.k], lt = u.plural(t[U.k], U.f);
        if (l && l.textContent !== lt) l.textContent = lt;
      });
      var mins = Math.floor(left / 6e4);
      if (sr && mins !== srMin) { srMin = mins; sr.textContent = srText(t); }
      return left;
    }
    function loop() {
      tid = 0;
      var left = paint();
      if (left < 0) return;
      tid = setTimeout(loop, (left % 1000) + 20);   // к следующей смене секунды
    }
    function start() { if (!tid && !done && inView && !d.hidden) loop(); }
    function stop() { if (tid) { clearTimeout(tid); tid = 0; } }
    function finish() {
      if (done) return;
      done = true; stop();
      UNITS.forEach(function (U) { flip(U.k, '00'); });
      root.classList.add('is-done');
      if (title) title.textContent = 'Выезд стартовал';
    }

    if ('IntersectionObserver' in w) {
      io = new IntersectionObserver(function (entries) {
        inView = entries[entries.length - 1].isIntersecting;
        if (inView) start(); else stop();
      }, { rootMargin: '160px 0px' });
      io.observe(root);
    } else { inView = true; start(); }
    var offVis = u.on(d, 'visibilitychange', function () { if (d.hidden) stop(); else start(); });

    return function () {
      stop();
      if (io) io.disconnect();
      offVis();
      UNITS.forEach(function (U) { stopAnim(U.k); });
    };
  }

  /* ---------- Лента: перетаскивание, кнопки, месяцы, прогресс ---------- */
  function mountTimeline(tl) {
    var track = tl.querySelector('.tours-track'), listEl = tl.querySelector('.tours-list');
    if (!track || !listEl) return null;
    var slots = u.qsa('.tours-slot', listEl);
    var prev = tl.querySelector('[data-tl-prev]'), next = tl.querySelector('[data-tl-next]');
    var thumb = tl.querySelector('.tours-progress i');
    var chips = u.qsa('[data-tl-group]', tl);
    var offs = [], pos = [], mom = 0, drag = null, justDragged = false, jdTimer = 0, activeG = -1;

    function smooth() { return NH.motion === 'off' ? 'auto' : 'smooth'; }
    function maxX() { return Math.max(0, track.scrollWidth - track.clientWidth); }
    function measure() {
      var padL = parseFloat(w.getComputedStyle(listEl).paddingLeft) || 0;
      pos = slots.map(function (s) { return s.offsetLeft - padL; });
    }
    /** Индекс билета, который сейчас стоит у левого края. */
    function leftIdx(x) {
      var best = 0;
      for (var i = 0; i < pos.length; i++) if (pos[i] <= x + 8) best = i;
      return best;
    }
    function go(x) {
      stopMomentum();
      try { track.scrollTo({ left: u.clamp(x, 0, maxX()), behavior: smooth() }); }
      catch (e) { track.scrollLeft = u.clamp(x, 0, maxX()); }
    }
    var sync = u.rafThrottle(function () {
      var max = maxX(), x = track.scrollLeft;
      tl.classList.toggle('is-scrollable', max > 4);
      tl.classList.toggle('at-start', x <= 4);
      tl.classList.toggle('at-end', x >= max - 4);
      if (prev) prev.disabled = x <= 4;
      if (next) next.disabled = x >= max - 4;
      if (thumb && thumb.parentNode) {
        var W = thumb.parentNode.clientWidth, ratio = track.clientWidth / Math.max(1, track.scrollWidth);
        var tw = Math.max(48, Math.min(W, W * ratio));
        thumb.style.width = tw + 'px';
        thumb.style.transform = 'translateX(' + ((W - tw) * (max ? x / max : 0)).toFixed(1) + 'px)';
      }
      if (chips.length && slots.length) {
        // у правого края активен месяц последнего билета, который уже нельзя прокрутить к началу
        var idx = 0;
        for (var i = 0; i < pos.length; i++) if (Math.min(pos[i], max) <= x + 8) idx = i;
        var g = +slots[idx].getAttribute('data-gi') || 0;
        if (g !== activeG) {
          activeG = g;
          chips.forEach(function (c, k) {
            c.classList.toggle('is-active', k === g);
            if (k === g) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
          });
        }
      }
    });

    /* инерция после броска и доводка до ближайшего билета */
    function stopMomentum() { if (mom) { w.cancelAnimationFrame(mom); mom = 0; } }
    function settle() {
      var x = track.scrollLeft, max = maxX(), best = null, bd = Infinity;
      pos.concat([max]).forEach(function (p) {
        p = Math.min(p, max);
        var dd = Math.abs(p - x);
        if (dd < bd) { bd = dd; best = p; }
      });
      if (best != null && bd > 1) go(best);
    }
    function momentum(v) {
      if (NH.motion === 'off' || Math.abs(v) < 0.05) { settle(); return; }
      var last = 0;
      mom = w.requestAnimationFrame(function step(now) {
        var dt = last ? Math.min(40, now - last) : 16;
        last = now;
        var before = track.scrollLeft;
        track.scrollLeft = before + v * dt;
        v *= Math.pow(0.9945, dt);
        if (Math.abs(v) < 0.04 || Math.abs(track.scrollLeft - before) < 0.1) { mom = 0; settle(); return; }
        mom = w.requestAnimationFrame(step);
      });
    }

    offs.push(u.on(track, 'pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0 || maxX() <= 0) return;
      stopMomentum();
      drag = { id: e.pointerId, x0: e.clientX, s0: track.scrollLeft, lx: e.clientX, lt: w.performance.now(), v: 0, on: false };
    }));
    offs.push(u.on(track, 'pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x0;
      if (!drag.on) {
        if (Math.abs(dx) < 6) return;
        drag.on = true;
        tl.classList.add('is-dragging');
        try { track.setPointerCapture(e.pointerId); } catch (er) { /* noop */ }
        var sel = w.getSelection && w.getSelection();
        if (sel && sel.removeAllRanges) sel.removeAllRanges();
      }
      track.scrollLeft = drag.s0 - dx;
      var now = w.performance.now(), dt = now - drag.lt;
      if (dt > 0) drag.v = 0.7 * ((drag.lx - e.clientX) / dt) + 0.3 * drag.v;
      drag.lx = e.clientX; drag.lt = now;
    }));
    function endDrag(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      var dd = drag;
      drag = null;
      if (!dd.on) return;
      tl.classList.remove('is-dragging');
      try { track.releasePointerCapture(dd.id); } catch (er) { /* noop */ }
      justDragged = true;
      clearTimeout(jdTimer);
      jdTimer = setTimeout(function () { justDragged = false; }, 80);
      momentum(w.performance.now() - dd.lt > 90 ? 0 : u.clamp(dd.v, -4, 4));
    }
    offs.push(u.on(track, 'pointerup', endDrag));
    offs.push(u.on(track, 'pointercancel', endDrag));
    // после перетаскивания клик по ссылке внутри билета не срабатывает
    offs.push(u.on(track, 'click', function (e) { if (justDragged) { e.preventDefault(); e.stopPropagation(); } }, true));
    offs.push(u.on(track, 'dragstart', function (e) { e.preventDefault(); }));
    offs.push(u.on(track, 'wheel', stopMomentum, { passive: true }));
    offs.push(u.on(track, 'scroll', sync, { passive: true }));

    offs.push(u.on(prev, 'click', function () {
      var x = track.scrollLeft, i = leftIdx(x);
      go(pos[x - pos[i] > 8 ? i : Math.max(0, i - 1)] || 0);
    }));
    offs.push(u.on(next, 'click', function () {
      var i = leftIdx(track.scrollLeft);
      go(pos[Math.min(pos.length - 1, i + 1)] || 0);
    }));
    chips.forEach(function (c) {
      offs.push(u.on(c, 'click', function () { go(pos[+c.getAttribute('data-first')] || 0); }));
    });

    var ro = null, offResize = null;
    var remeasure = function () { measure(); sync(); };
    if ('ResizeObserver' in w) { ro = new ResizeObserver(remeasure); ro.observe(track); ro.observe(listEl); }
    else offResize = u.on(w, 'resize', u.debounce(remeasure, 120));
    remeasure();

    return function () {
      stopMomentum();
      clearTimeout(jdTimer);
      if (ro) ro.disconnect();
      if (offResize) offResize();
      offs.forEach(function (f) { f(); });
    };
  }

  /* ---------- Регистрация секции ---------- */
  NH.sections.tours = {
    render: function (data, ctx) {
      data = u.isObj(data) ? data : {};
      var c = collect(data), feat = c.upcoming[0] || null;
      var rest = c.upcoming.slice(1).concat(c.past);
      return '<div class="container">' + headHTML(data) +
        (feat ? '<div class="tours-feature" data-reveal="up">' + featureHTML(feat) + '</div>' : emptyHTML(ctx)) +
        '</div>' +
        (rest.length ? timelineHTML(rest, !!feat) : '');
    },
    mount: function (el, data, ctx) {
      var offs = [];
      var cd = el.querySelector('[data-cd]');
      if (cd) offs.push(mountCountdown(cd));
      var tl = el.querySelector('.tours-tl');
      if (tl) offs.push(mountTimeline(tl));
      // Кнопки оплаты зависят от content.payments, а движок перерисовывает секцию только
      // при изменении sections.tours: в предпросмотре админки перерисуемся сами.
      var paySig = function (c) { try { return JSON.stringify((c || {}).payments || null); } catch (e) { return ''; } };
      var sig0 = paySig((ctx && ctx.content) || (NH.store && NH.store.content)), payT = 0;
      if (NH.on && NH.render && NH.render.section) {
        offs.push(NH.on('preview', function (c) {
          if (paySig(c) === sig0) return;
          sig0 = paySig(c);
          clearTimeout(payT);
          payT = setTimeout(function () { if (el.isConnected) NH.render.section('tours'); }, 0);
        }));
        offs.push(function () { clearTimeout(payT); });
      }
      return function () {
        offs.forEach(function (f) { if (typeof f === 'function') { try { f(); } catch (e) { /* noop */ } } });
      };
    }
  };
})(window, document, window.NH);
