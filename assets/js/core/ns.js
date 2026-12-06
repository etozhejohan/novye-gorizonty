/* =========================================================================
   Новые Горизонты · ядро: пространство имён NH, шина событий, утилиты NH.u,
   иконки NH.icon (данные в icons.js), медиа-ссылки NH.media.
   Классические скрипты без модулей: сайт открывается и с диска (file://).
   Владелец: ядро.
   ========================================================================= */
(function (w, d) {
  'use strict';
  var NH = w.NH = w.NH || {};
  NH.version = '1.0.0';

  /* ---------- Окружение ---------- */
  var html = d.documentElement;
  html.classList.remove('no-js');
  html.classList.add('js');
  NH.root = html.getAttribute('data-root') || '';          // префикс к корню сайта ('' на сайте, '../' в админке)
  NH.page = (d.body && d.body.getAttribute('data-page')) || 'home';
  NH.isPreview = false;
  NH.isFile = w.location.protocol === 'file:';
  if (NH.isPreview) html.classList.add('is-preview');

  /* ---------- Шина событий ---------- */
  var listeners = {};
  NH.on = function (evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); return function () { NH.off(evt, fn); }; };
  NH.off = function (evt, fn) { var a = listeners[evt]; if (!a) return; var i = a.indexOf(fn); if (i > -1) a.splice(i, 1); };
  NH.emit = function (evt, data) {
    (listeners[evt] || []).slice().forEach(function (fn) { try { fn(data); } catch (e) { console.error('[NH] handler "' + evt + '"', e); } });
  };

  /* ---------- Утилиты ---------- */
  var u = NH.u = {};
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };
  /** Экранирование любого текста из контента перед вставкой в HTML. */
  u.esc = function (s) { return s == null ? '' : String(s).replace(/[&<>"'`]/g, function (c) { return ESC[c]; }); };
  u.attr = u.esc;
  /** Текст с переносами строк → безопасный HTML с <br>. */
  u.nl2br = function (s) { return u.esc(s).replace(/\r?\n/g, '<br>'); };

  /** Санитайзер «богатого» текста из админки: разрешён небольшой набор тегов. */
  var RICH_TAGS = { P: 1, BR: 1, B: 1, STRONG: 1, I: 1, EM: 1, U: 1, S: 1, A: 1, UL: 1, OL: 1, LI: 1, H2: 1, H3: 1, H4: 1, BLOCKQUOTE: 1, SPAN: 1, MARK: 1, SMALL: 1, TABLE: 1, THEAD: 1, TBODY: 1, TR: 1, TH: 1, TD: 1, HR: 1 };
  var DROP_TAGS = { SCRIPT: 1, STYLE: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, LINK: 1, META: 1, TEMPLATE: 1, SVG: 1, MATH: 1, FORM: 1, INPUT: 1, BUTTON: 1, TEXTAREA: 1, SELECT: 1 };
  u.safeHref = function (href) {
    href = String(href || '').trim();
    if (/^(https?:|mailto:|tel:|#|\/|\.\/|\.\.\/)/i.test(href)) return href;
    if (/^[a-z0-9_\-./]+(\?[^"'<>]*)?(#[^"'<>]*)?$/i.test(href) && !/^[a-z]+:/i.test(href)) return href; // относительная ссылка
    return '#';
  };
  u.rich = function (input) {
    if (!input) return '';
    var tpl = d.createElement('template');
    tpl.innerHTML = String(input);
    (function clean(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (n) {
        if (n.nodeType === 8) { n.remove(); return; }
        if (n.nodeType !== 1) return;
        var tag = n.tagName;
        if (DROP_TAGS[tag]) { n.remove(); return; }
        if (!RICH_TAGS[tag]) { clean(n); while (n.firstChild) n.parentNode.insertBefore(n.firstChild, n); n.remove(); return; }
        Array.prototype.slice.call(n.attributes).forEach(function (a) {
          var name = a.name.toLowerCase();
          if (tag === 'A' && (name === 'href' || name === 'target' || name === 'title')) return;
          if ((tag === 'TD' || tag === 'TH') && (name === 'colspan' || name === 'rowspan')) return;
          n.removeAttribute(a.name);
        });
        if (tag === 'A') {
          n.setAttribute('href', u.safeHref(n.getAttribute('href')));
          if (n.getAttribute('target') === '_blank') n.setAttribute('rel', 'noopener noreferrer');
          else n.removeAttribute('target');
        }
        clean(n);
      });
    })(tpl.content);
    return tpl.innerHTML;
  };
  /** Текст без тегов (для meta description и т.п.). */
  u.stripTags = function (s) { var t = d.createElement('div'); t.innerHTML = u.rich(s); return (t.textContent || '').replace(/\s+/g, ' ').trim(); };

  /* DOM */
  u.qs = function (sel, root) { return (root || d).querySelector(sel); };
  u.qsa = function (sel, root) { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); };
  u.on = function (el, evt, fn, opts) { if (!el) return function () {}; el.addEventListener(evt, fn, opts); return function () { el.removeEventListener(evt, fn, opts); }; };
  /** Делегирование: u.delegate(root, 'click', '[data-lead]', function (e, el) {...}) */
  u.delegate = function (root, evt, sel, fn, opts) {
    return u.on(root, evt, function (e) { var el = e.target && e.target.closest ? e.target.closest(sel) : null; if (el && root.contains(el)) fn(e, el); }, opts);
  };
  u.el = function (tag, attrs, html) { var e = d.createElement(tag); if (attrs) Object.keys(attrs).forEach(function (k) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }); if (html != null) e.innerHTML = html; return e; };
  u.cssVar = function (name, val, el) { (el || html).style.setProperty(name, val); };

  /* Объекты */
  u.isObj = function (v) { return v !== null && typeof v === 'object' && !Array.isArray(v); };
  u.clone = function (v) { return v == null ? v : JSON.parse(JSON.stringify(v)); };
  /** Глубокое слияние: объекты сливаются рекурсивно, массивы и примитивы из src заменяют целиком. */
  u.deepMerge = function (target, src) {
    if (!u.isObj(src)) return src === undefined ? target : src;
    var out = u.isObj(target) ? target : {};
    Object.keys(src).forEach(function (k) {
      var sv = src[k];
      if (u.isObj(sv) && u.isObj(out[k])) out[k] = u.deepMerge(out[k], sv);
      else if (sv !== undefined) out[k] = u.isObj(sv) ? u.deepMerge({}, sv) : sv;
    });
    return out;
  };
  u.get = function (obj, path, fb) {
    if (!path) return obj;
    var parts = String(path).split('.'), cur = obj;
    for (var i = 0; i < parts.length; i++) { if (cur == null) return fb; cur = cur[parts[i]]; }
    return cur === undefined ? fb : cur;
  };
  u.set = function (obj, path, val) {
    var parts = String(path).split('.'), cur = obj;
    for (var i = 0; i < parts.length - 1; i++) { if (!u.isObj(cur[parts[i]]) && !Array.isArray(cur[parts[i]])) cur[parts[i]] = {}; cur = cur[parts[i]]; }
    cur[parts[parts.length - 1]] = val; return obj;
  };
  var uidN = 0;
  u.uid = function (p) { uidN++; return (p || 'nh') + '-' + Date.now().toString(36) + '-' + uidN.toString(36) + Math.random().toString(36).slice(2, 6); };

  /* Время и функции */
  u.debounce = function (fn, ms) { var t; return function () { var a = arguments, s = this; clearTimeout(t); t = setTimeout(function () { fn.apply(s, a); }, ms); }; };
  u.throttle = function (fn, ms) { var last = 0, t; return function () { var a = arguments, s = this, now = Date.now(); var left = ms - (now - last); clearTimeout(t); if (left <= 0) { last = now; fn.apply(s, a); } else t = setTimeout(function () { last = Date.now(); fn.apply(s, a); }, left); }; };
  /** Обёртка: вызывать не чаще раза за кадр. */
  u.rafThrottle = function (fn) { var q = false, a, s; return function () { a = arguments; s = this; if (q) return; q = true; w.requestAnimationFrame(function () { q = false; fn.apply(s, a); }); }; };
  u.clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  u.lerp = function (a, b, t) { return a + (b - a) * t; };
  u.mapRange = function (v, a, b, c, e) { return c + (e - c) * ((v - a) / (b - a)); };
  u.rand = function (a, b) { return a + Math.random() * (b - a); };
  /** Детерминированный ГПСЧ (mulberry32) для процедурной графики. */
  u.seeded = function (seed) { var t = seed >>> 0; return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ t >>> 15, 1 | t); r ^= r + Math.imul(r ^ r >>> 7, 61 | r); return ((r ^ r >>> 14) >>> 0) / 4294967296; }; };

  /* Окружение и доступность */
  u.reducedMotion = function () { return !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  u.isTouch = function () { return !!(w.matchMedia && w.matchMedia('(hover: none), (pointer: coarse)').matches); };
  u.isMobile = function () { return w.innerWidth < 768; };

  /* Форматирование (ru) */
  var MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  var MONTHS_NOM = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
  var MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  var WEEKDAYS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  var WEEKDAYS_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  u.months = { gen: MONTHS_GEN, nom: MONTHS_NOM, short: MONTHS_SHORT };
  u.weekdays = { full: WEEKDAYS, short: WEEKDAYS_SHORT };
  /** u.plural(5, ['день','дня','дней']) → 'дней' */
  u.plural = function (n, f) { n = Math.abs(n) % 100; var n1 = n % 10; if (n > 10 && n < 20) return f[2]; if (n1 > 1 && n1 < 5) return f[1]; if (n1 === 1) return f[0]; return f[2]; };
  /** Число с неразрывными пробелами: 7500 → '7 500' */
  u.num = function (n) { if (n === '' || n == null || isNaN(+n)) return String(n == null ? '' : n); return String(Math.round(+n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  /** Цена: число → '7 500 ₽', строка → как есть, пусто → '' */
  u.price = function (v, opts) {
    opts = opts || {};
    if (v === '' || v == null) return '';
    if (typeof v === 'number' || /^\s*\d+(\.\d+)?\s*$/.test(String(v))) return (opts.from ? 'от ' : '') + u.num(v) + ' ₽';
    return String(v);
  };
  /** Разбор даты 'YYYY-MM-DD' или ISO в локальную дату. */
  u.parseDate = function (s) {
    if (!s) return null; if (s instanceof Date) return s;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s));
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    var dt = new Date(s); return isNaN(dt) ? null : dt;
  };
  /** '13 декабря' (year: true → '13 декабря 2026') */
  u.date = function (s, opts) { var dt = u.parseDate(s); if (!dt) return ''; opts = opts || {}; return dt.getDate() + ' ' + MONTHS_GEN[dt.getMonth()] + (opts.year ? ' ' + dt.getFullYear() : ''); };
  /** Диапазон дат: '8–10 января', '30 января – 1 февраля' */
  u.dateRange = function (a, b) {
    var x = u.parseDate(a), y = u.parseDate(b);
    if (!x) return ''; if (!y || +x === +y) return u.date(x);
    if (x.getMonth() === y.getMonth() && x.getFullYear() === y.getFullYear()) return x.getDate() + '–' + y.getDate() + ' ' + MONTHS_GEN[x.getMonth()];
    return u.date(x) + ' – ' + u.date(y);
  };
  u.daysUntil = function (s) { var dt = u.parseDate(s); if (!dt) return null; var now = new Date(); var a = new Date(now.getFullYear(), now.getMonth(), now.getDate()); var b = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()); return Math.round((b - a) / 864e5); };
  u.timeLeft = function (s) { var dt = u.parseDate(s); var t = dt ? dt - new Date() : 0; if (t < 0) t = 0; return { total: t, d: Math.floor(t / 864e5), h: Math.floor(t / 36e5) % 24, m: Math.floor(t / 6e4) % 60, s: Math.floor(t / 1e3) % 60 }; };
  /** 'через 7 дней' / 'завтра' / 'сегодня' */
  u.relDays = function (s) { var n = u.daysUntil(s); if (n == null) return ''; if (n < 0) return 'прошло'; if (n === 0) return 'сегодня'; if (n === 1) return 'завтра'; if (n === 2) return 'послезавтра'; return 'через ' + n + ' ' + u.plural(n, ['день', 'дня', 'дней']); };
  /** Сезон по дате: ноябрь–март → 'winter', иначе 'summer'. */
  u.season = function (dt) { var m = (dt || new Date()).getMonth(); return (m >= 10 || m <= 2) ? 'winter' : 'summer'; };

  /* Телефон */
  u.digits = function (s) { return String(s || '').replace(/\D+/g, ''); };
  u.phoneHref = function (s) { var dg = u.digits(s); if (dg.length === 11 && dg[0] === '8') dg = '7' + dg.slice(1); if (dg.length === 10) dg = '7' + dg; return 'tel:+' + dg; };
  u.formatPhone = function (s) { var dg = u.digits(s); if (dg.length === 11 && (dg[0] === '7' || dg[0] === '8')) dg = dg.slice(1); if (dg.length !== 10) return String(s || ''); return '+7 (' + dg.slice(0, 3) + ') ' + dg.slice(3, 6) + '-' + dg.slice(6, 8) + '-' + dg.slice(8); };

  /* Цвет */
  u.hexToRgb = function (hex) { var h = String(hex || '').replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join(''); var n = parseInt(h, 16); if (isNaN(n) || h.length !== 6) return '56,225,255'; return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); };

  // Настройки демонстрации существуют только в памяти текущей страницы.
  function temporaryStorage() {
    var values = Object.create(null);
    return {
      get: function (key, fallback) { return key in values ? values[key] : fallback; },
      set: function (key, value) { values[key] = String(value); return true; },
      del: function (key) { delete values[key]; },
      getJSON: function (key, fallback) {
        try { return key in values ? JSON.parse(values[key]) : fallback; }
        catch (_) { return fallback; }
      },
      setJSON: function (key, value) { return this.set(key, JSON.stringify(value)); }
    };
  }
  u.ls = temporaryStorage();
  u.ss = temporaryStorage();

  /* Скрипты, наблюдатели */
  u.loadScript = function (src, attrs) { return new Promise(function (res, rej) { var s = d.createElement('script'); s.src = src; s.async = true; if (attrs) Object.keys(attrs).forEach(function (k) { s.setAttribute(k, attrs[k]); }); s.onload = res; s.onerror = rej; d.head.appendChild(s); }); };
  /** Вызов cb(entry) когда элемент виден; возвращает функцию отписки. once=true по умолчанию. */
  u.inView = function (el, cb, opts) {
    opts = opts || {};
    if (!('IntersectionObserver' in w)) { cb({ isIntersecting: true, target: el }); return function () {}; }
    var io = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting || opts.both) { cb(en); if (opts.once !== false && en.isIntersecting) io.unobserve(en.target); } }); }, { rootMargin: opts.rootMargin || '0px 0px -10% 0px', threshold: opts.threshold || 0 });
    io.observe(el); return function () { io.disconnect(); };
  };
  u.copy = function (text) {
    if (navigator.clipboard && w.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) { var t = d.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; d.body.appendChild(t); t.select(); try { d.execCommand('copy') ? res() : rej(); } catch (e) { rej(e); } t.remove(); });
  };

  /** Блокировка прокрутки страницы со счётчиком (модалки, меню, лайтбокс). */
  var lockCount = 0, lockY = 0;
  u.lockScroll = function (on) {
    if (on) { if (lockCount++ === 0) { lockY = w.scrollY; var sw = w.innerWidth - html.clientWidth; d.body.style.paddingRight = sw > 0 ? sw + 'px' : ''; html.classList.add('is-locked'); d.body.style.overflow = 'hidden'; } }
    else if (lockCount > 0 && --lockCount === 0) { html.classList.remove('is-locked'); d.body.style.overflow = ''; d.body.style.paddingRight = ''; }
  };
  /** Ловушка фокуса для диалогов. Возвращает функцию снятия. */
  u.focusTrap = function (el) {
    var prev = d.activeElement;
    var SEL = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])';
    function onKey(e) {
      if (e.key !== 'Tab') return;
      var f = u.qsa(SEL, el).filter(function (x) { return x.offsetParent !== null || x === d.activeElement; });
      if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    el.addEventListener('keydown', onKey);
    setTimeout(function () { var f = u.qs('[autofocus]', el) || u.qs(SEL, el); if (f) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } } }, 60);
    return function () { el.removeEventListener('keydown', onKey); if (prev && prev.focus) { try { prev.focus({ preventScroll: true }); } catch (e) { /* noop */ } } };
  };

  /* ---------- Иконки (данные регистрирует icons.js в NH.ICONS) ---------- */
  NH.ICONS = NH.ICONS || {};
  /** NH.icon('snowflake', { cls: 'extra', label: 'Зима' }) → строка <svg> */
  NH.icon = function (name, opts) {
    opts = opts || {};
    var ic = NH.ICONS[name];
    var cls = 'icon icon--' + u.esc(name) + (opts.cls ? ' ' + u.esc(opts.cls) : '');
    var a11y = opts.label ? ' role="img" aria-label="' + u.esc(opts.label) + '"' : ' aria-hidden="true" focusable="false"';
    if (!ic) return '<svg class="' + cls + '" viewBox="0 0 24 24"' + a11y + ' fill="currentColor"><circle cx="12" cy="12" r="4"/></svg>';
    var paint = ic.fill ? ' fill="currentColor"' : ' fill="none" stroke="currentColor" stroke-width="' + (ic.sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"';
    return '<svg class="' + cls + '" viewBox="' + (ic.vb || '0 0 24 24') + '"' + a11y + paint + '>' + ic.body + '</svg>';
  };

  /* ---------- Медиа-ссылки ----------
     Форматы ссылок в контенте:
       ''                         → пусто
       'assets/img/ph/...'        → встроенная заглушка (показывается метка «заглушка»)
       'uploads/2026/12/x.jpg'    → файл, загруженный на сервер
       'idb:<id>'                 → файл из IndexedDB (демо-режим без сервера)
       'https://...'              → внешняя ссылка
  */
  var idbUrls = {};
  NH.media = {
    url: function (ref) {
      if (!ref) return '';
      ref = String(ref);
      if (ref.indexOf('idb:') === 0) return idbUrls[ref.slice(4)] || '';
      if (/^(https?:|data:|blob:)/i.test(ref) || ref.charAt(0) === '/') return ref;
      return NH.root + ref;
    },
    isPlaceholder: function (ref) { return !ref || /^assets\/img\/(ph|photo)\//.test(String(ref)); },
    /** Иллюстрация, созданная ИИ (assets/img/photo/): показывается метка «Иллюстрация». */
    isIllustration: function (ref) { return !!ref && String(ref).indexOf('assets/img/photo/') === 0; },
    /** Текст метки для встроенного медиа: «Иллюстрация» | «Заглушка» | '' (своё фото). */
    phLabel: function (ref) { return NH.media.isIllustration(ref) ? 'Иллюстрация' : (NH.media.isPlaceholder(ref) ? 'Заглушка' : ''); },
    /** Готовая метка <span class="ph-badge"> или '' для своего фото. */
    badge: function (ref) { var t = NH.media.phLabel(ref); return t ? '<span class="ph-badge' + (NH.media.isIllustration(ref) ? ' ph-badge--ai' : '') + '">' + t + '</span>' : ''; },
    kind: function (ref) {
      if (!ref) return 'empty';
      var r = String(ref).toLowerCase();
      if (r.indexOf('idb:') === 0) return (idbUrls['type:' + ref.slice(4)] || 'image');
      if (/\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/.test(r)) return 'video';
      if (/(rutube\.ru|vk\.com\/video|vkvideo\.ru|vk\.ru\/video|youtube\.com|youtu\.be|dzen\.ru|platform\.twitter)/.test(r)) return 'embed';
      return 'image';
    },
    /** Находит в объекте все 'idb:' ссылки и готовит для них blob-URL. */
    preload: function (obj) {
      if (!NH.idb || !NH.idb.get) return Promise.resolve();
      var ids = {};
      (function walk(v) {
        if (typeof v === 'string') { if (v.indexOf('idb:') === 0) ids[v.slice(4)] = 1; }
        else if (Array.isArray(v)) v.forEach(walk);
        else if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { walk(v[k]); });
      })(obj);
      return Promise.all(Object.keys(ids).filter(function (id) { return !idbUrls[id]; }).map(function (id) {
        return NH.idb.get(id).then(function (rec) {
          if (rec && rec.blob) { idbUrls[id] = URL.createObjectURL(rec.blob); idbUrls['type:' + id] = /^video\//.test(rec.type || rec.blob.type) ? 'video' : 'image'; }
        }).catch(function () { /* нет файла */ });
      }));
    },
    /** Регистрирует blob-URL для только что загруженного в IndexedDB файла. */
    registerBlob: function (id, blob) { idbUrls[id] = URL.createObjectURL(blob); idbUrls['type:' + id] = /^video\//.test(blob.type) ? 'video' : 'image'; return idbUrls[id]; }
  };
})(window, document);
