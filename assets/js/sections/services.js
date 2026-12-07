/* =========================================================================
   Новые Горизонты · секция «Приключения» (услуги) · владелец: services
   NH.sections.services = { render(data, ctx), mount(el, data, ctx) }

   - переключатель сезонов: role=tablist, стрелки/Home/End, «жидкая» плашка
   - смена сезона: карточки уходят и появляются со сдвигом, высота меняется
     плавно (без прыжка страницы), цвет фонового сияния перетекает
   - карточки: объём (data-tilt), подсветка, зум фото; раскладка без «дыр»:
     последний ряд всегда заполнен (выделенные карточки занимают 2 колонки)
   - широкие карточки (выделенные, растянутые на ряд) перестраиваются через
     container queries и показывают краткий состав программы
   - телефон (<760px): карусель со scroll-snap, выглядывающей следующей
     карточкой и точками прогресса
   - «Подробнее»: модальное окно с фото, составом программы, ценой,
     «Посмотреть контакты» и «Оплатить онлайн» (если NH.pay.can(item,'service'))
   - кнопки оплаты рисует NH.pay.button; все вызовы NH.pay защищены
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  NH.sections = NH.sections || {};

  var SEASON_TITLES = { winter: 'Зима', summer: 'Лето', all: 'Круглый год' };
  var SEASON_ICONS = { winter: 'snowflake', summer: 'sun', all: 'compass' };
  var LINK_LABELS = { tours: 'Сравнить маршруты', corporate: 'Программы для команд', contacts: 'Контакты и запись' };
  // Несколько форматов могут вести на одну программу. Детали маршрута берём
  // из общего каталога, чтобы на карточке и на странице поездки они совпадали.
  var routes = {
    'moto-peshchery': 'peshchery', 'moto-makarak': 'makarak', 'moto-zubya': 'zubya',
    'sup-rent': 'krasnoe', 'sup-sunset': 'krasnoe', 'sup-bridges': 'tom', 'raft-multi': 'rafting'
  };
  var tips = {
    'moto-rent': ['Первый заезд', 'Если вы впервые на доске с мотором, обсудите с инструктором короткий заезд на ровном участке. Узнайте, где проходит обучение и выдаёт ли клуб шлем вашего размера.'],
    'moto-peshchery': ['Дорога к скалам', 'Уточните, какую часть пути группа проходит пешком. Для остановок у скал пригодятся тёплый слой и запасные варежки.'],
    'moto-makarak': ['Время на снегу', 'Сравните общее время поездки и время на доске. Если едете компанией, уточните, сколько досок будет у группы и где можно согреться между заездами.'],
    'moto-zubya': ['Зимний выезд в горы', 'До покупки билетов согласуйте с клубом точку сбора, обратную дорогу и запас времени на случай непогоды. От формата ночёвки зависит вес рюкзака.'],
    'moto-corp': ['Если у всех разный опыт', 'Посчитайте, сколько человек хочет кататься и сколько предпочитает остаться у места сбора. Обсудите очередность заездов, тёплое укрытие и общий трансфер.'],
    'sup-rent': ['Первая прогулка', 'На озере можно начать недалеко от берега. При выборе времени учитывайте ветер. Заранее уточните, как подобрать спасательный жилет и где оставить сухие вещи.'],
    'sup-sunset': ['Вечер у воды', 'После заката на берегу быстро холодает. Возьмите сухую одежду и тёплую кофту, уточните время возвращения на берег и как добраться домой.'],
    'sup-bridges': ['Чем река отличается от озера', 'На Томи на темп влияют течение и ветер. Спросите, нужен ли опыт на сапборде, где заканчивается маршрут и как вернуться к месту старта.'],
    'raft-big': ['Одна лодка на компанию', 'Перед записью назовите число взрослых и детей. Сверьте вместимость рафта, возрастные ограничения, размеры жилетов и способ возвращения с финиша.'],
    'raft-multi': ['Несколько дней на воде', 'Обсудите ночёвки, питание и распределение общего снаряжения. Для сухой одежды и спальника понадобится защита от воды. Уточните, выдаёт ли клуб гермомешки.'],
    'raft-corp': ['Как собрать команду', 'Согласуйте с клубом состав группы, время на воде и место общего финиша. Узнайте, как организовать трансфер и какую программу выбрать при плохой погоде.'],
    tours: ['Как сравнить поездки', 'Сначала решите, сколько времени готовы провести в дороге и нужна ли ночёвка. Затем сравните нагрузку и список снаряжения для каждого варианта.'],
    quest: ['Для разновозрастной группы', 'Сообщите организатору возраст участников и сколько времени все готовы идти пешком. Уточните длину маршрута, сложность заданий и запасной план на случай дождя.']
  };

  function routeLink(it, cls, label) {
    if (!it.guide) return '';
    return '<a class="btn ' + cls + '" href="trip-' + esc(it.guide.id) + '.html" aria-label="' +
      esc(label + ' — ' + it.guide.title) + '">' + esc(label) + ico('arrow-right') + '</a>';
  }

  function rentalLink(cls) {
    return '<a class="btn ' + cls + '" href="https://dikidi.net/ru/record/1976881?st_m=2&amp;ss_s=21238366" target="_blank" rel="noopener noreferrer">Прокат в DIKIDI' + ico('external') + '</a>';
  }
  var MQ_CAROUSEL = '(max-width: 759.98px)';
  var NBSP = ' ';

  /* Длительности анимаций смены сезона (совпадают с services.css) */
  var OUT_MS = 340, OUT_MS_M = 260, OUT_STAG = 30, IN_MS = 780, IN_STAG = 70;

  /* Память модуля между перерисовками (предпросмотр в админке) */
  var memo = { season: null, def: null, sigs: null, modal: null, paySig: null };

  /* ---------- помощники ---------- */
  function str(v) { return v == null ? '' : String(v).trim(); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function esc(s) { return u.esc(s); }
  function ico(name) { return typeof NH.icon === 'function' ? NH.icon(name || 'compass') : ''; }
  function motion() { return NH.motion === 'off' || NH.motion === 'soft' ? NH.motion : 'full'; }
  function isCarousel() { return w.matchMedia ? w.matchMedia(MQ_CAROUSEL).matches : w.innerWidth < 760; }
  function mediaUrl(ref) { return NH.media && NH.media.url ? NH.media.url(ref) : ''; }
  function isPh(ref) { return NH.media && NH.media.isPlaceholder ? NH.media.isPlaceholder(ref) : !ref; }
  function programs(n) { return n + ' ' + u.plural(n, ['программа', 'программы', 'программ']); }
  function go(hash) {
    if (NH.scrollTo) { NH.scrollTo(hash); return; }
    var t = null; try { t = d.querySelector(hash); } catch (e) { /* noop */ }
    if (t) t.scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------- модель данных (устойчива к пустым и кривым данным) ---------- */
  function normItem(raw, i) {
    raw = u.isObj(raw) ? raw : {};
    var guide = arr(NH.GUIDES).find(function (g) { return g.id === routes[raw.id]; });
    var price = raw.price == null ? '' : raw.price;
    if (typeof price === 'string') price = price.trim();
    return {
      i: i,
      raw: raw,                          // исходный объект: его получает модуль оплаты
      rawId: str(raw.id),
      id: str(raw.id) || ('svc-' + i),
      season: str(raw.season),
      icon: str(raw.icon) || 'compass',
      title: str(raw.title),
      guide: guide,
      text: guide && raw.id !== 'sup-rent' ? str(guide.summary) || str(raw.text) : str(raw.text),
      price: price,
      priceFrom: !!raw.priceFrom,
      priceNote: str(raw.priceNote),
      duration: str(raw.duration),
      age: str(raw.age),
      tags: arr(raw.tags).concat(guide && raw.id !== 'sup-rent' ? [guide.effort, guide.duration] : []).map(str).filter(Boolean),
      includes: arr(raw.includes).map(str).filter(Boolean),
      image: str(raw.image),
      featured: !!raw.featured,
      link: str(raw.link)
    };
  }

  function model(data) {
    data = u.isObj(data) ? data : {};
    var seasons = [], known = {};
    arr(data.seasons).forEach(function (s) {
      if (!u.isObj(s)) return;
      var id = str(s.id);
      if (!id || known[id]) return;
      known[id] = true;
      seasons.push({ id: id, n: seasons.length, title: str(s.title) || SEASON_TITLES[id] || id, icon: str(s.icon) || SEASON_ICONS[id] || 'compass', count: 0 });
    });
    // услуги с неизвестным сезоном не теряются: попадают в «Круглый год» (или в первый сезон)
    var fallback = known.all ? 'all' : (seasons[0] ? seasons[0].id : '');
    var items = [], groups = {};
    seasons.forEach(function (s) { groups[s.id] = []; });
    arr(data.items).forEach(function (raw, i) {
      var it = normItem(raw, i);
      if (!it.title && !NH.isPreview) return;      // на сайте карточку без названия не показываем
      it.group = known[it.season] ? it.season : fallback;
      it.k = items.length;
      items.push(it);
      (groups[it.group] = groups[it.group] || []).push(it);
    });
    seasons.forEach(function (s) { s.count = groups[s.id].length; });
    return { data: data, seasons: seasons, items: items, groups: groups, tabs: seasons.length > 1 && items.length > 0 };
  }

  function seasonById(m, id) {
    for (var i = 0; i < m.seasons.length; i++) if (m.seasons[i].id === id) return m.seasons[i];
    return null;
  }

  /* ---------- онлайн-оплата (модуль NH.pay пишет другой агент: всё под защитой) ---------- */
  function canPay(it) {
    if (!it || !it.rawId || !NH.pay || typeof NH.pay.can !== 'function' || typeof NH.pay.button !== 'function') return false;
    try { return !!NH.pay.can(it.raw, 'service'); } catch (e) { return false; }
  }
  function payButton(it, cls, label) {
    var html = '';
    try { html = NH.pay.button(it.raw, 'service', { cls: cls, label: label }); } catch (e) { html = ''; }
    return typeof html === 'string' ? html : '';
  }
  function paymentsSig(c) {
    try { return JSON.stringify((c && c.payments) || null); } catch (e) { return ''; }
  }

  /** Какой сезон открыть: выбор посетителя → правка в админке → настройка → по дате. */
  function pickActive(m) {
    var sigs = arr(m.data.items).map(function (x) { try { return JSON.stringify(x); } catch (e) { return ''; } });
    var prev = memo.sigs;
    memo.sigs = sigs;
    if (!m.seasons.length) return '';
    if (!m.tabs) return m.seasons.length === 1 ? m.seasons[0].id : '';
    var def = str(m.data.defaultSeason) || 'auto';
    var chosen = null, i, j;
    // предпросмотр: показываем сезон карточки, которую сейчас редактируют
    if (NH.isPreview && prev) {
      for (i = 0; i < sigs.length && !chosen; i++) {
        if (sigs[i] === prev[i]) continue;
        for (j = 0; j < m.items.length; j++) if (m.items[j].i === i) { chosen = m.items[j].group; break; }
        break;
      }
    }
    if (!chosen && memo.season && memo.def === def && seasonById(m, memo.season)) chosen = memo.season;
    if (!chosen) {
      var want = def === 'auto' ? u.season() : def;
      chosen = seasonById(m, want) ? want : m.seasons[0].id;
      if (!m.groups[chosen].length) {
        for (i = 0; i < m.seasons.length; i++) if (m.seasons[i].count) { chosen = m.seasons[i].id; break; }
      }
    }
    memo.def = def;
    memo.season = chosen;
    return chosen;
  }

  /**
   * Ширина карточек в ряду так, чтобы не оставалось пустых ячеек.
   * U: единиц в ряду, nU/fU: ширина обычной/выделенной карточки.
   * Незаполненный ряд растягивается: поровну, если делится, иначе за счёт
   * выделенной (или последней) карточки.
   */
  function spans(list, U, nU, fU) {
    var out = [], row = [], used = 0;
    function close() {
      var left = U - used;
      if (left > 0 && row.length) {
        var k = row.length, eq = U / k, even = eq === Math.floor(eq), q;
        for (q = 0; even && q < k; q++) if (out[row[q]] > eq) even = false;
        if (even) row.forEach(function (x) { out[x] = eq; });
        else {
          var t = row[row.length - 1];
          for (q = row.length - 1; q >= 0; q--) if (list[row[q]].featured) { t = row[q]; break; }
          out[t] += left;
        }
      }
      row = []; used = 0;
    }
    list.forEach(function (it, x) {
      var s = it.featured ? fU : nU;
      if (used + s > U) close();
      out[x] = s; row.push(x); used += s;
      if (used >= U) close();
    });
    if (row.length) close();
    return out;
  }

  /* ---------- разметка ---------- */
  function titleHTML(t) {
    var i = t.lastIndexOf(' ');
    if (i < 1) return esc(t);
    return esc(t.slice(0, i)) + ' <span class="svc-hl">' + esc(t.slice(i + 1)) + '</span>';
  }

  function headHTML(dd) {
    var eyebrow = str(dd.eyebrow), title = str(dd.title), sub = str(dd.subtitle);
    var main = (eyebrow ? '<p class="eyebrow" data-reveal="up">' + esc(eyebrow) + '</p>' : '') +
      (title ? '<h2 class="title svc-title" id="services-title" data-split="words">' + titleHTML(title) + '</h2>'
        : '<h2 class="visually-hidden" id="services-title">Услуги</h2>');
    return '<div class="section-head' + (sub ? ' section-head--split' : '') + ' svc-head">' +
      '<div class="svc-head__main">' + main + '</div>' +
      (sub ? '<p class="lead svc-head__sub" data-reveal="up" data-reveal-delay="160">' + esc(sub) + '</p>' : '') +
    '</div>';
  }

  function ambientHTML(m, active) {
    var marks = m.seasons.map(function (s) {
      return '<span class="svc-ambient__mark' + (s.id === active ? ' is-active' : '') + '" data-group="' + esc(s.id) + '">' + ico(s.icon) + '</span>';
    }).join('');
    return '<div class="svc-ambient" aria-hidden="true">' +
      '<span class="svc-ambient__orb svc-ambient__orb--a"><span class="svc-ambient__glow"></span></span>' +
      '<span class="svc-ambient__orb svc-ambient__orb--b"><span class="svc-ambient__glow"></span></span>' +
      (marks ? '<span class="svc-ambient__marks">' + marks + '</span>' : '') +
    '</div>';
  }

  function tabsHTML(m, active) {
    return '<div class="svc-switch" role="tablist" aria-label="Сезон">' +
      '<span class="svc-switch__pill" aria-hidden="true"></span>' +
      m.seasons.map(function (s) {
        var on = s.id === active;
        return '<button type="button" class="svc-tab' + (on ? ' is-active' : '') + '" role="tab" id="svc-tab-' + s.n + '"' +
          ' aria-controls="svc-panel" aria-selected="' + (on ? 'true' : 'false') + '" tabindex="' + (on ? '0' : '-1') + '"' +
          ' data-svc-tab="' + s.n + '" data-season="' + esc(s.id) + '">' +
          '<span class="svc-tab__icon">' + ico(s.icon) + '</span>' +
          '<span class="svc-tab__label">' + esc(s.title) + '</span>' +
          '<span class="svc-tab__count" aria-hidden="true">' + s.count + '</span>' +
          '<span class="visually-hidden">, ' + programs(s.count) + '</span>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  /** Цена: число → «7 500 ₽» (через NH.u.price), строка как есть, пусто → только примечание. */
  function priceHTML(it, mod) {
    var p = u.price(it.price, { from: it.priceFrom }), note = it.priceNote;
    mod = mod || '';
    if (p) {
      var mm = /^(от )?(.+?) ₽$/.exec(p);
      var val = mm
        ? (mm[1] ? '<span class="svc-price__from">от</span>' + NBSP : '') + '<span class="svc-price__num">' + esc(mm[2]) + '</span>' + NBSP + '<span class="svc-price__cur">₽</span>'
        : '<span class="svc-price__num">' + esc(p) + '</span>';
      return '<div class="svc-price' + (mm ? '' : ' svc-price--text') + mod + '"><span class="svc-price__value">' + val + '</span>' +
        (note ? '<span class="svc-price__note">' + esc(note) + '</span>' : '') + '</div>';
    }
    if (note) return '<div class="svc-price svc-price--note' + mod + '"><span class="svc-price__value">' + esc(note) + '</span></div>';
    return '';
  }

  function metaHTML(it) {
    var out = '';
    if (it.duration) out += '<li class="svc-meta__item">' + ico('clock') + '<span class="visually-hidden">Длительность: </span>' + esc(it.duration) + '</li>';
    if (it.age) out += '<li class="svc-meta__item">' + ico('user') + '<span class="visually-hidden">Возраст: </span>' + esc(it.age) + '</li>';
    return out ? '<ul class="svc-meta" role="list">' + out + '</ul>' : '';
  }

  function tagsHTML(it) {
    var seen = {};
    function key(s) { return s.toLowerCase().replace(/\s+/g, ' '); }
    if (it.duration) seen[key(it.duration)] = 1;
    if (it.age) seen[key(it.age)] = 1;     // «15+» уже есть в строке с возрастом
    var out = '';
    it.tags.forEach(function (t) { var k = key(t); if (seen[k]) return; seen[k] = 1; out += '<li class="chip svc-chip">' + esc(t) + '</li>'; });
    return out ? '<ul class="svc-card__chips" role="list">' + out + '</ul>' : '';
  }

  function mediaBadge(ref) {
    return mediaUrl(ref) && isPh(ref) && NH.media && NH.media.badge ? NH.media.badge(ref) : '';
  }

  function visualHTML(it, title) {
    var url = mediaUrl(it.image);
    return '<div class="svc-card__visual" data-svc-open="' + it.k + '" data-cursor="Подробнее">' +
      '<span class="svc-art" aria-hidden="true">' + ico(it.icon) + '</span>' +
      (url ? '<img src="' + esc(url) + '" alt="' + esc(title) + '" loading="lazy" decoding="async">' : '') +
      mediaBadge(it.image) +
      (it.featured ? '<span class="svc-badge">' + ico('sparkles') + '<span>Рекомендуем</span></span>' : '') +
      '<span class="svc-card__open" aria-hidden="true">' + ico('arrow-up-right') + '</span>' +
    '</div>';
  }

  /** Короткий состав программы: виден только на широких карточках (container query в CSS). */
  function cardIncludesHTML(it) {
    if (!it.includes.length) return '';
    var max = 5, list = it.includes.slice(0, it.includes.length > max ? max - 1 : max);
    var rest = it.includes.length - list.length;
    return '<ul class="svc-card__incl" role="list">' +
      list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') +
      (rest > 0 ? '<li class="svc-card__incl-more">и ещё ' + rest + '</li>' : '') +
    '</ul>';
  }

  function cardHTML(it, lg, md, on) {
    var key = 'svc-c' + it.k, title = it.title || 'Без названия', pay = canPay(it);
    var actions = pay
      ? payButton(it, 'btn--sm svc-card__pay', 'Оплатить') +
        '<a class="btn btn--glass btn--sm" href="#contacts" data-svc-link="" aria-label="Контакты: ' + esc(title) + '">Контакты</a>'
      : (routeLink(it, 'btn--primary btn--sm', it.id === 'sup-rent' ? 'Прогулка' : 'Маршрут') ||
          (it.id === 'moto-rent' ? rentalLink('btn--primary btn--sm') : '') ||
          '<a class="btn btn--primary btn--sm" href="#contacts" aria-label="Как записаться — ' + esc(title) + '">Как записаться</a>') +
        '<button type="button" class="btn btn--glass btn--sm" data-svc-open="' + it.k + '" aria-haspopup="dialog" aria-label="Подробнее — ' + esc(title) + '">Подробнее</button>';
    return '<li class="svc-item' + (it.featured ? ' svc-item--featured' : '') + '" data-group="' + esc(it.group) + '" style="--lg:' + lg + ';--md:' + md + '"' + (on ? ' data-reveal="up"' : ' hidden') + '>' +
      '<article class="svc-card' + (it.featured ? ' svc-card--featured' : '') + (pay ? ' svc-card--pay' : '') + '" data-tilt="6" data-spotlight aria-labelledby="' + key + '-t">' +
        visualHTML(it, title) +
        '<div class="svc-card__body">' +
          '<span class="svc-card__icon" aria-hidden="true">' + ico(it.icon) + '</span>' +
          '<div class="svc-card__main">' +
            '<h3 class="svc-card__title" id="' + key + '-t"><button type="button" class="svc-card__link" data-svc-open="' + it.k + '" aria-haspopup="dialog">' + esc(title) + '</button></h3>' +
            metaHTML(it) +
            (it.text ? '<p class="svc-card__text">' + esc(it.text) + '</p>' : '') +
            tagsHTML(it) +
          '</div>' +
          '<div class="svc-card__side">' +
            cardIncludesHTML(it) +
            '<div class="svc-card__foot">' + priceHTML(it) +
              '<div class="svc-card__actions">' + actions + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>' +
    '</li>';
  }

  function emptyHTML(m, gid, on) {
    var s = gid == null ? null : seasonById(m, gid);
    var others = s ? m.seasons.filter(function (x) { return x.id !== s.id && x.count > 0; }) : [];
    var title = s ? 'Скоро здесь появятся новые программы' : 'Программы скоро появятся';
    var text = s ? 'Мы готовим маршруты на этот сезон. Выберите другой сезон.'
      : 'Мы обновляем список приключений. Откройте раздел «Контакты» или переключите сезон.';
    return '<li class="svc-item svc-item--empty" data-group="' + esc(gid || '') + '"' + (on ? ' data-reveal="up"' : ' hidden') + '>' +
      '<div class="svc-empty">' +
        '<div class="svc-empty__art" aria-hidden="true">' +
          '<span class="svc-empty__orbit"></span><span class="svc-empty__orbit svc-empty__orbit--2"></span>' +
          '<span class="svc-empty__icon">' + ico(s ? s.icon : 'compass') + '</span>' +
        '</div>' +
        '<h3 class="svc-empty__title">' + title + '</h3>' +
        '<p class="svc-empty__text">' + text + '</p>' +
        '<div class="btn-row svc-empty__actions">' +
          '<a class="btn btn--primary btn--sm" href="#contacts">Посмотреть контакты</a>' +
          others.map(function (o) {
            return '<button type="button" class="btn btn--glass btn--sm svc-empty__go" data-svc-go="' + o.n + '" data-season="' + esc(o.id) + '">' + ico(o.icon) + esc(o.title) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</li>';
  }

  function gridHTML(m, active) {
    var html = '';
    var groups = m.tabs ? m.seasons.map(function (s) { return s.id; }) : [null];
    groups.forEach(function (gid) {
      var list = gid == null ? m.items : (m.groups[gid] || []);
      var on = gid == null || gid === active;
      var lg = spans(list, 6, 2, 4), md = spans(list, 2, 1, 2);
      list.forEach(function (it, j) { html += cardHTML(it, lg[j], md[j], on); });
      if (!list.length) html += emptyHTML(m, gid, on);
    });
    return '<ul class="svc-grid" role="list" data-reveal-stagger="90">' + html + '</ul>';
  }

  /* ---------- подробности (модальное окно) ---------- */
  function factHTML(icon, label, value) {
    return '<div class="svc-fact"><dt>' + ico(icon) + '<span>' + esc(label) + '</span></dt><dd>' + esc(value) + '</dd></div>';
  }

  function linkHTML(it, ctx) {
    var href = it.link;
    if (!href) return '';
    if (href.charAt(0) === '#') {
      var id = href.slice(1);
      if (!/^[A-Za-z][\w-]*$/.test(id) || !d.getElementById(id)) return '';
      var sec = ctx && ctx.content && ctx.content.sections && ctx.content.sections[id];
      var name = sec && str(sec.menuTitle || sec.title);
      var label = LINK_LABELS[id] || (name ? 'Раздел «' + name + '»' : 'Подробнее на странице');
      return '<a class="btn btn--ghost btn--block svc-modal__link" href="#' + esc(id) + '" data-svc-link>' + esc(label) + ico('arrow-right') + '</a>';
    }
    var safe = u.safeHref(href);
    if (safe === '#') return '';
    return '<a class="btn btn--ghost btn--block svc-modal__link" href="' + esc(safe) + '" target="_blank" rel="noopener noreferrer">Подробнее о программе' + ico('external') + '</a>';
  }

  function contactHTML(ctx) {
    var c = (ctx && ctx.content && ctx.content.contacts) || {};
    var ph = arr(c.phones).filter(function (p) { return p && p.number; })[0];
    var out = '';
    if (ph) {
      out += '<a class="svc-modal__contact" href="' + esc(u.phoneHref(ph.number)) + '">' + ico('phone') +
        '<span>' + esc(u.formatPhone(ph.number)) + (ph.label ? '<small>' + esc(ph.label) + '</small>' : '') + '</span></a>';
    }
    out += '<a class="svc-modal__contact" href="https://t.me/new_gorizons" target="_blank" rel="noopener noreferrer">' +
      ico('message') + '<span>Спросить в Telegram</span></a>';
    return '<div class="svc-modal__contacts"><p class="svc-modal__contacts-title">Связаться с клубом</p>' + out + '</div>';
  }

  function payNoteHTML(ctx) {
    var p = (ctx && ctx.content && ctx.content.payments) || {};
    var text = str(p.text), methods = arr(p.methods).map(str).filter(Boolean);
    if (!text && !methods.length) return '';
    return '<div class="svc-paynote">' +
      (text ? '<p class="svc-paynote__text">' + ico('shield-check') + '<span>' + esc(text) + '</span></p>' : '') +
      (methods.length ? '<ul class="svc-paynote__methods" role="list" aria-label="Способы оплаты">' +
        methods.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
    '</div>';
  }

  function detailHTML(it, m, ctx, still) {
    var s = seasonById(m, it.group), title = it.title || 'Без названия', url = mediaUrl(it.image);
    var pay = canPay(it), tip = tips[it.id];
    var advice = tip ? '<h3 class="svc-modal__sub">' + esc(tip[0]) + '</h3><p class="svc-modal__text">' + esc(tip[1]) + '</p>' : '';
    var rental = it.id === 'moto-rent';
    var route = rental ? rentalLink('btn--primary btn--block') :
      routeLink(it, 'btn--primary btn--block', it.id === 'sup-rent' ? 'Прогулка на озере' : 'Открыть маршрут');
    var facts = (it.duration ? factHTML('clock', 'Длительность', it.duration) : '') +
      (it.age ? factHTML('user', 'Возраст', it.age) : '') +
      (s ? factHTML(s.icon, 'Сезон', s.title) : '');
    var includes = it.includes.length
      ? '<h3 class="svc-modal__sub">Что входит</h3><ul class="svc-includes" role="list">' +
        it.includes.map(function (x, i) { return '<li style="--i:' + i + '">' + esc(x) + '</li>'; }).join('') + '</ul>'
      : '';
    var tags = it.tags.length
      ? '<ul class="chip-row svc-modal__tags" role="list">' + it.tags.map(function (t) { return '<li class="chip">' + esc(t) + '</li>'; }).join('') + '</ul>'
      : '';
    var flags = (s ? '<span class="svc-flag">' + ico(s.icon) + esc(s.title) + '</span>' : '') +
      (it.featured ? '<span class="svc-flag svc-flag--accent">' + ico('sparkles') + 'Рекомендуем</span>' : '');
    var ctas = pay
      ? payButton(it, 'btn--block svc-modal__pay', 'Оплатить онлайн') +
        '<a class="btn btn--glass btn--block svc-modal__cta" href="#contacts" data-svc-link="">' + ico('message') + 'Посмотреть контакты</a>' +
        payNoteHTML(ctx)
      : route + '<a class="btn ' + (route ? 'btn--glass' : 'btn--primary') + ' btn--block svc-modal__cta" href="#contacts" data-svc-link>Как записаться' + ico('arrow-right') + '</a>';
    var bar = pay
      ? '<a class="btn btn--glass btn--sm svc-modal__bar-lead" href="#contacts" data-svc-link="" aria-label="Посмотреть контакты">' + ico('message') + '<span>Контакты</span></a>' +
        payButton(it, 'btn--sm svc-modal__bar-cta', 'Оплатить')
      : (rental ? rentalLink('btn--primary btn--sm') : routeLink(it, 'btn--primary btn--sm', 'Маршрут')) +
        '<a class="btn ' + (route ? 'btn--glass' : 'btn--primary') + ' btn--sm svc-modal__bar-cta" href="#contacts" data-svc-link>Как записаться</a>';
    return '<article class="svc-modal' + (still ? ' svc-modal--still' : '') + (pay ? ' svc-modal--pay' : '') + '"' + (s ? ' data-season="' + esc(s.id) + '"' : '') + '>' +
      '<div class="svc-modal__hero">' +
        '<span class="svc-art" aria-hidden="true">' + ico(it.icon) + '</span>' +
        (url ? '<img src="' + esc(url) + '" alt="' + esc(title) + '" decoding="async">' : '') +
        mediaBadge(it.image) +
        (flags ? '<div class="svc-modal__flags">' + flags + '</div>' : '') +
      '</div>' +
      '<div class="svc-modal__content">' +
        '<header class="svc-modal__head"><span class="svc-modal__icon" aria-hidden="true">' + ico(it.icon) + '</span>' +
          '<h2 class="svc-modal__title">' + esc(title) + '</h2></header>' +
        tags +
        '<div class="svc-modal__grid">' +
          '<div class="svc-modal__main">' +
            (it.text ? '<p class="svc-modal__text">' + u.nl2br(it.text) + '</p>' : '') + advice + includes +
          '</div>' +
          '<aside class="svc-modal__aside" aria-label="Запись на программу">' +
            (facts ? '<dl class="svc-facts">' + facts + '</dl>' : '') +
            priceHTML(it, ' svc-price--lg') +
            '<div class="svc-modal__ctas">' + ctas + '</div>' +
            (linkHTML(it, ctx) || (!it.guide ? '<a class="btn btn--ghost btn--block svc-modal__link" href="#tours" data-svc-link>Сравнить маршруты' + ico('arrow-right') + '</a>' : '')) +
            contactHTML(ctx) +
          '</aside>' +
        '</div>' +
      '</div>' +
      '<div class="svc-modal__bar">' + priceHTML(it, ' svc-price--bar') +
        '<div class="svc-modal__bar-actions">' + bar + '</div>' +
      '</div>' +
    '</article>';
  }

  /** Плавное появление фото после загрузки и запасная картинка, если файл не открылся. */
  function markImg(img, ok) {
    var box = img.closest && img.closest('.svc-card__visual, .svc-modal__hero');
    if (!box) return;
    if (ok) img.classList.add('is-loaded'); else box.classList.add('is-broken');
  }
  function checkImages(root) {
    u.qsa('img', root).forEach(function (img) { if (img.complete) markImg(img, img.naturalWidth > 0); });
  }
  function watchImages(root) {
    var a = u.on(root, 'load', function (e) { if (e.target && e.target.tagName === 'IMG') markImg(e.target, true); }, true);
    var b = u.on(root, 'error', function (e) { if (e.target && e.target.tagName === 'IMG') markImg(e.target, false); }, true);
    checkImages(root);
    return function () { a(); b(); };
  }

  /** Запасной путь, если модуль оплаты не загрузился: вместо оплаты открываем заявку. */
  function payFallback(e, btn) {
    if (NH.pay && typeof NH.pay.open === 'function') return false;   // оплату откроет NH.pay (делегирование)
    e.preventDefault();
    var card = btn.closest && btn.closest('[aria-labelledby]');
    var t = card ? d.getElementById(card.getAttribute('aria-labelledby')) : null;
    var interest = t ? str(t.textContent) : '';
    if (NH.lead && NH.lead.open) NH.lead.open({ interest: interest }); else go('#contacts');
    return true;
  }

  function bindDetail(body, close) {
    watchImages(body);
    body.addEventListener('click', function (e) {
      var p = e.target && e.target.closest ? e.target.closest('[data-pay]') : null;
      if (p && body.contains(p)) {
        if (!(NH.pay && typeof NH.pay.open === 'function')) {
          e.preventDefault();
          var t = u.qs('.svc-modal__title', body);
          close();
          if (NH.lead && NH.lead.open) NH.lead.open({ interest: t ? str(t.textContent) : '' }); else go('#contacts');
        }
        return;                          // окно оплаты откроется поверх подробностей
      }
      var a = e.target && e.target.closest ? e.target.closest('[data-svc-link],[data-lead]') : null;
      if (!a || !body.contains(a)) return;
      if (a.hasAttribute('data-svc-link')) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        var destination = d.getElementById(a.hash.slice(1));
        close();
        // Общий обработчик якорей прокрутит страницу и обновит адрес.
        // После закрытия переносим клавиатурный фокус в выбранный раздел.
        if (destination) {
          if (!destination.hasAttribute('tabindex')) destination.tabIndex = -1;
          destination.focus({ preventScroll: true });
        }
      } else if (NH.lead && NH.lead.open) {
        close();                         // форму заявки откроет модуль lead (делегированный обработчик)
      } else {
        e.preventDefault();
        close();
        go('#contacts');
      }
    });
  }

  function openDetails(m, k, ctx) {
    var it = m.items[k];
    if (!it || !NH.modal || !NH.modal.open) return;
    var api = NH.modal.open({
      html: detailHTML(it, m, ctx, false),
      className: 'svc-detail',
      size: 'lg',
      label: it.title || 'Подробнее о программе',
      onOpen: function (body, close) { bindDetail(body, close); },
      onClose: function () { if (memo.modal && memo.modal.api === api) memo.modal = null; }
    });
    memo.modal = { api: api, id: it.id };
  }

  /* ---------- секция ---------- */
  function render(data, ctx) {
    var m = model(data);
    var active = pickActive(m);
    var activeSeason = seasonById(m, active);
    memo.paySig = paymentsSig(ctx && ctx.content);
    return ambientHTML(m, active) +
      '<div class="container svc-wrap">' +
        headHTML(m.data) +
        (m.tabs ? '<div class="svc-bar" data-reveal="up" data-reveal-delay="120">' + tabsHTML(m, active) + '</div>' : '') +
        '<div class="svc-stage">' +
          '<div class="svc-stage__inner"' + (m.tabs && activeSeason ? ' id="svc-panel" role="tabpanel" tabindex="0" aria-labelledby="svc-tab-' + activeSeason.n + '"' : '') + '>' +
            gridHTML(m, active) +
            '<div class="svc-dots" role="group" aria-label="Навигация по карточкам" hidden></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function mount(el, data, ctx) {
    var m = model(data);
    var offs = [], timers = [], ro = null, dead = false;
    var tablist = u.qs('.svc-switch', el), pill = u.qs('.svc-switch__pill', el);
    var tabs = u.qsa('.svc-tab', el);
    var stage = u.qs('.svc-stage', el), inner = u.qs('.svc-stage__inner', el);
    var grid = u.qs('.svc-grid', el), dotsEl = u.qs('.svc-dots', el);
    var marks = u.qsa('.svc-ambient__mark', el);
    var nodes = grid ? u.qsa('.svc-item', grid) : [];
    var activeTab = null, current = '', live = !('IntersectionObserver' in w), stripped = false;
    var leaving = [], entering = [], dotIdx = -1, padCache = null, pillL = null, pillW = null;

    tabs.forEach(function (t) { if (t.getAttribute('aria-selected') === 'true') activeTab = t; });
    if (activeTab) current = (m.seasons[+activeTab.getAttribute('data-svc-tab')] || {}).id || '';
    else if (m.seasons.length === 1) current = m.seasons[0].id;
    if (current) el.setAttribute('data-season', current); else el.removeAttribute('data-season');
    el.classList.add('svc-fade');

    function later(fn, ms) {
      var id = setTimeout(function () { var i = timers.indexOf(id); if (i > -1) timers.splice(i, 1); if (!dead) fn(); }, ms);
      timers.push(id);
    }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    /* --- плашка активного сезона --- */
    function placePill(animate) {
      if (!pill || !activeTab) return;
      var l = activeTab.offsetLeft, wd = activeTab.offsetWidth;
      if (!wd) return;
      if (animate && motion() === 'full' && pill.animate && pillL != null && (l !== pillL || wd !== pillW)) {
        // «жидкий» переход: плашка сначала тянется к новой вкладке, потом догоняет её хвостом
        var mid = l > pillL ? { l: pillL, w: l + wd - pillL } : { l: l, w: pillL + pillW - l };
        try {
          pill.animate([
            { left: pillL + 'px', width: pillW + 'px', easing: 'cubic-bezier(.3,0,.2,1)' },
            { left: mid.l + 'px', width: mid.w + 'px', offset: 0.4, easing: 'cubic-bezier(.16,1,.3,1)' },
            { left: l + 'px', width: wd + 'px' }
          ], { duration: 640 });
        } catch (e) { /* старые браузеры: сработает CSS-переход */ }
      }
      pill.style.left = l + 'px';
      pill.style.width = wd + 'px';
      pill.style.top = activeTab.offsetTop + 'px';
      pill.style.height = activeTab.offsetHeight + 'px';
      pillL = l; pillW = wd;
    }

    /* --- точки карусели (телефон) --- */
    function shownCards() {
      return nodes.filter(function (n) { return !n.hidden && !n.classList.contains('is-leaving') && !n.classList.contains('svc-item--empty'); });
    }
    function updateDots() {
      if (!dotsEl || dotsEl.hidden || !grid || !isCarousel()) return;
      var list = shownCards();
      if (!list.length) return;
      if (padCache == null) padCache = parseFloat(w.getComputedStyle(grid).paddingLeft) || 0;
      var x = grid.scrollLeft, best = 0, bd = Infinity, i;
      if (x + grid.clientWidth >= grid.scrollWidth - 4) best = list.length - 1;
      else for (i = 0; i < list.length; i++) { var dd = Math.abs(list[i].offsetLeft - padCache - x); if (dd < bd) { bd = dd; best = i; } }
      if (best === dotIdx) return;
      dotIdx = best;
      u.qsa('.svc-dot', dotsEl).forEach(function (b, j) { if (j === best) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }
    function refreshDots() {
      if (!dotsEl) return;
      var list = shownCards(), html = '';
      if (list.length < 2) { dotsEl.innerHTML = ''; dotsEl.hidden = true; return; }
      for (var i = 0; i < list.length; i++) html += '<button type="button" class="svc-dot" data-svc-dot="' + i + '" aria-label="Карточка ' + (i + 1) + ' из ' + list.length + '"></button>';
      dotsEl.innerHTML = html;
      dotsEl.hidden = false;
      dotIdx = -1;
      updateDots();
    }

    /* --- смена сезона --- */
    function nodesOf(id) { return nodes.filter(function (n) { return n.getAttribute('data-group') === id; }); }
    function stripReveal() {
      // после первого переключения анимацией карточек управляет секция, а не fx
      if (stripped) return;
      stripped = true;
      if (grid) grid.removeAttribute('data-reveal-stagger');
      nodes.forEach(function (n) {
        n.removeAttribute('data-reveal'); n.removeAttribute('data-reveal-delay');
        var s = n.style;
        s.transitionDelay = s.animationDelay = s.opacity = s.transform = s.filter = s.visibility = s.clipPath = '';
        if (!n.hidden) n.classList.add('is-shown');
      });
    }
    function unfreeze(n) { var s = n.style; s.position = s.left = s.top = s.width = s.height = s.gridColumn = s.margin = ''; }
    function settle(n, show) {
      n.classList.remove('is-leaving', 'is-entering');
      n.style.removeProperty('--svc-d');
      unfreeze(n);
      n.hidden = !show;
      n.classList.toggle('is-shown', !!show);
    }
    function leave(n, i) {
      n.classList.remove('is-entering', 'is-shown');
      n.style.setProperty('--svc-d', Math.min(i, 6) * OUT_STAG + 'ms');
      n.classList.add('is-leaving');
    }
    function enter(n, i, stag) {
      n.classList.remove('is-leaving', 'is-shown');
      unfreeze(n);
      n.hidden = false;
      n.style.setProperty('--svc-d', Math.min(i, 6) * stag + 'ms');
      n.classList.add('is-entering');
    }
    function finishEnter() {
      entering.forEach(function (n) { n.classList.remove('is-entering'); n.classList.add('is-shown'); n.style.removeProperty('--svc-d'); });
      entering = [];
      if (stage) stage.style.height = '';
      el.classList.remove('svc-switching');
    }
    function swap(instant) {
      if (!grid) return;
      stripReveal();
      clearTimers();
      leaving.forEach(function (n) { settle(n, false); });
      leaving = [];
      finishEnter();
      var inc = nodesOf(current);
      var out = nodes.filter(function (n) { return !n.hidden && inc.indexOf(n) < 0; });
      var mo = motion();
      if (instant || mo === 'off' || !live || !stage || !inner) {
        out.forEach(function (n) { settle(n, false); });
        inc.forEach(function (n) { settle(n, true); });
        if (stage) stage.style.height = '';
        el.classList.remove('svc-switching');
        grid.scrollLeft = 0;
        refreshDots();
        return;
      }
      var stag = mo === 'full' ? IN_STAG : 0;
      el.classList.add('svc-switching');
      stage.style.height = stage.offsetHeight + 'px';       // фиксируем высоту: страница не прыгает
      if (!isCarousel()) {
        // FLIP: уходящие карточки замораживаются на своих местах, новые сразу встают в сетку
        var boxes = out.map(function (n) { return [n.offsetLeft, n.offsetTop, n.offsetWidth, n.offsetHeight]; });
        out.forEach(function (n, i) {
          var s = n.style, b = boxes[i];
          s.position = 'absolute'; s.left = b[0] + 'px'; s.top = b[1] + 'px'; s.width = b[2] + 'px'; s.height = b[3] + 'px'; s.gridColumn = 'auto'; s.margin = '0';
          leave(n, i);
        });
        leaving = out;
        inc.forEach(function (n, i) { enter(n, i, stag); });
        entering = inc;
        refreshDots();
        stage.style.height = inner.offsetHeight + 'px';      // плавно к новой высоте
        later(function () { leaving.forEach(function (n) { settle(n, false); }); leaving = []; }, OUT_MS + Math.min(out.length, 6) * OUT_STAG + 60);
        later(finishEnter, IN_MS + Math.min(Math.max(inc.length - 1, 0), 6) * stag + 60);
      } else {
        out.forEach(function (n, i) { leave(n, i); });
        leaving = out;
        later(function () {
          leaving.forEach(function (n) { settle(n, false); });
          leaving = [];
          grid.scrollLeft = 0;
          inc.forEach(function (n, i) { enter(n, i, stag); });
          entering = inc;
          refreshDots();
          stage.style.height = inner.offsetHeight + 'px';
          later(finishEnter, IN_MS + Math.min(Math.max(inc.length - 1, 0), 3) * stag + 60);
        }, OUT_MS_M + Math.min(Math.max(out.length - 1, 0), 2) * OUT_STAG);
      }
    }

    function setSeason(id, opts) {
      opts = opts || {};
      var s = seasonById(m, id);
      if (!m.tabs || !s) return;
      var same = id === current;
      if (!same) {
        current = id;
        memo.season = id;
        tabs.forEach(function (t) {
          var on = t.getAttribute('data-svc-tab') === String(s.n);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          t.classList.toggle('is-active', on);
          if (on) activeTab = t;
        });
        if (inner && activeTab) inner.setAttribute('aria-labelledby', activeTab.id);
        el.setAttribute('data-season', id);
        marks.forEach(function (mk) { mk.classList.toggle('is-active', mk.getAttribute('data-group') === id); });
        placePill(true);
        swap(false);
      }
      if (opts.focus && activeTab) { try { activeTab.focus({ preventScroll: true }); } catch (e) { activeTab.focus(); } }
    }

    /* --- события --- */
    offs.push(watchImages(el));
    offs.push(u.delegate(el, 'click', '[data-svc-tab]', function (e, t) {
      var s = m.seasons[+t.getAttribute('data-svc-tab')];
      if (s) setSeason(s.id);
    }));
    offs.push(u.delegate(el, 'click', '[data-svc-go]', function (e, b) {
      var s = m.seasons[+b.getAttribute('data-svc-go')];
      if (s) setSeason(s.id, { focus: true });
    }));
    offs.push(u.delegate(el, 'click', '[data-svc-open]', function (e, t) {
      e.preventDefault();
      openDetails(m, +t.getAttribute('data-svc-open'), ctx);
    }));
    offs.push(u.delegate(el, 'click', '[data-lead]', function (e) {
      if (NH.lead && NH.lead.open) return;             // форма заявки откроется модулем lead
      e.preventDefault();
      go('#contacts');
    }));
    offs.push(u.delegate(el, 'click', '[data-pay]', function (e, b) { payFallback(e, b); }));

    /* --- фото внутри карточки слегка смещается за курсором (только мышь, полная анимация) --- */
    if (grid && motion() === 'full' && w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var pCard = null, px = 0, py = 0, pRaf = 0;
      var pReset = function (c) { if (c) { c.style.removeProperty('--svc-x'); c.style.removeProperty('--svc-y'); } };
      var pApply = function () {
        pRaf = 0;
        if (pCard && !dead) { pCard.style.setProperty('--svc-x', px.toFixed(3)); pCard.style.setProperty('--svc-y', py.toFixed(3)); }
      };
      offs.push(u.on(grid, 'pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        var c = e.target && e.target.closest ? e.target.closest('.svc-card') : null;
        if (c !== pCard) { pReset(pCard); pCard = c; }
        if (!c) return;
        var r = c.getBoundingClientRect();
        if (!r.width || !r.height) return;
        px = u.clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
        py = u.clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
        if (!pRaf) pRaf = w.requestAnimationFrame(pApply);
      }, { passive: true }));
      offs.push(u.on(grid, 'pointerleave', function () { pReset(pCard); pCard = null; }));
      offs.push(function () { if (pRaf) w.cancelAnimationFrame(pRaf); pRaf = 0; });
    }

    /* --- предпросмотр: настройки оплаты не входят в данные секции, следим за ними сами --- */
    if (NH.isPreview && NH.on) {
      offs.push(NH.on('preview', function (c) {
        if (dead || paymentsSig(c || (NH.store && NH.store.content)) === memo.paySig) return;
        later(function () { if (NH.render && NH.render.section) NH.render.section('services'); }, 0);
      }));
    }
    offs.push(u.delegate(el, 'click', '[data-svc-dot]', function (e, b) {
      var n = shownCards()[+b.getAttribute('data-svc-dot')];
      if (!n || !grid) return;
      if (padCache == null) padCache = parseFloat(w.getComputedStyle(grid).paddingLeft) || 0;
      var left = n.offsetLeft - padCache;
      if (grid.scrollTo) grid.scrollTo({ left: left, behavior: motion() === 'off' ? 'auto' : 'smooth' });
      else grid.scrollLeft = left;
    }));
    if (tablist) offs.push(u.on(tablist, 'keydown', function (e) {
      var cur = tabs.indexOf(d.activeElement), n = tabs.length, j = -1;
      if (cur < 0 || !n) return;
      if (e.key === 'ArrowRight' || e.key === 'Right') j = (cur + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'Left') j = (cur - 1 + n) % n;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = n - 1;
      else return;
      e.preventDefault();
      var s = m.seasons[+tabs[j].getAttribute('data-svc-tab')];
      if (s) setSeason(s.id, { focus: true });
    }));
    if (grid) offs.push(u.on(grid, 'scroll', u.rafThrottle(function () { if (!dead) updateDots(); }), { passive: true }));

    offs.push(u.inView(el, function (en) {
      live = !!en.isIntersecting;
      el.classList.toggle('svc-live', live);
    }, { once: false, both: true, rootMargin: '160px 0px 160px 0px' }));

    var onResize = u.rafThrottle(function () { if (dead) return; padCache = null; placePill(false); updateDots(); });
    if ('ResizeObserver' in w) {
      ro = new w.ResizeObserver(onResize);
      [tablist, grid].concat(tabs).forEach(function (x) { if (x) ro.observe(x); });
    } else {
      offs.push(u.on(w, 'resize', onResize));
    }
    if (d.fonts && d.fonts.ready && d.fonts.ready.then) d.fonts.ready.then(function () { if (!dead) placePill(false); });

    placePill(false);
    if (tablist) w.requestAnimationFrame(function () { if (!dead) tablist.classList.add('is-ready'); });
    refreshDots();

    // предпросмотр: открытое окно «Подробнее» обновляется вместе с данными
    var open = memo.modal;
    if (open && open.api && open.api.el) {
      if (d.contains(open.api.el) && !open.api.el.classList.contains('is-closing')) {
        var fresh = null;
        m.items.forEach(function (x) { if (!fresh && x.id === open.id) fresh = x; });
        if (fresh) { open.api.body.innerHTML = detailHTML(fresh, m, ctx, true); checkImages(open.api.body); }
        else open.api.close();
      } else memo.modal = null;
    }

    return function cleanup() {
      dead = true;
      clearTimers();
      if (ro) { ro.disconnect(); ro = null; }
      offs.forEach(function (off) { try { off(); } catch (e) { /* noop */ } });
      offs = [];
    };
  }

  NH.sections.services = { render: render, mount: mount };
})(window, document, window.NH);
