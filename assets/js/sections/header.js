/* =========================================================================
   Новые Горизонты · шапка сайта (владелец: header)

   • Фиксированная шапка: прозрачная над первым экраном (мягкий градиент сверху),
     после 40px прокрутки становится «стеклом» и чуть компактнее; прячется при
     прокрутке вниз (после 300px) и возвращается при прокрутке вверх.
     Корень получает классы: is-scrolled, is-hidden, is-menu-open, is-solid
     (не главная), is-tight / is-compact (не хватает ширины), is-in (появилась).
   • Центр (≥1080px): меню со скользящей «пилюлей» (наведение + активная секция
     по IntersectionObserver, только на главной).
   • Справа: телефон (≥1280px), кнопка новогоднего режима, кнопка записи, бургер.
   • Мобильное меню: полноэкранный слой с круговым раскрытием от бургера,
     ловушка фокуса, блокировка прокрутки, закрытие по Esc / ссылке / бургеру.
   • Кнопка «Наверх» с кольцом прогресса прокрутки (живёт в body, класс .nh-totop).
   mount() возвращает очистку: снимает все слушатели, наблюдатели и кнопку.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  var html = d.documentElement;
  NH.sections = NH.sections || {};

  var MENU_ID = 'nh-menu';
  var SCROLLED_AT = 40;      // px: шапка становится «стеклом»
  var HIDE_AFTER = 300;      // px: ниже этой отметки шапка может прятаться
  var SOC_ICON = { telegram: 'telegram', vk: 'vk', max: 'max', whatsapp: 'whatsapp', instagram: 'camera', rutube: 'rutube', phone: 'phone', email: 'mail', link: 'link' };
  var META_NOTE = '* Instagram принадлежит компании Meta Platforms Inc., деятельность которой признана экстремистской и запрещена на территории Российской Федерации.';
  var mqNav = w.matchMedia ? w.matchMedia('(min-width: 1080px)') : null;

  var readyFired = false;    // событие 'ready' уже было (прелоадер ушёл)
  NH.on('ready', function () { readyFired = true; });

  /* ---------- Вспомогательные ---------- */
  function ic(name, opts) { try { return NH.icon ? NH.icon(name, opts) : ''; } catch (e) { return ''; } }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function isExternal(href) { return /^https?:\/\//i.test(href); }
  function extAttrs(href) { return isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : ''; }
  function navSig(nav) { return JSON.stringify((nav || []).map(function (n) { return [n.id, n.title, n.href]; })); }
  function focusVisible(node) {
    if (!node) return false;
    try { return node.matches(':focus-visible'); } catch (e) { return true; }
  }

  function phonesOf(c) {
    var list = (c.contacts && Array.isArray(c.contacts.phones)) ? c.contacts.phones : [];
    return list.filter(function (p) { return p && u.digits(p.number).length >= 6; });
  }

  /** Ссылка из контента: якорь главной работает и с юр. страниц, #lead открывает форму. */
  function linkHref(href, ctx) {
    href = String(href || '').trim();
    if (!href) return '';
    if (href === '#lead') return href;
    if (href.charAt(0) === '#') return (ctx && ctx.link) ? ctx.link(href) : (NH.render && NH.render.link ? NH.render.link(href) : href);
    var s = u.safeHref(href);
    return s === '#' ? '' : s;
  }

  function socialHref(s) {
    var url = String(s.url || '').trim();
    if (!url) return '';
    if (s.type === 'phone' && !/^tel:/i.test(url)) url = u.phoneHref(url);
    else if (s.type === 'email' && !/^mailto:/i.test(url) && url.indexOf('@') > 0) url = 'mailto:' + url;
    else if (s.type === 'telegram' && /^@\w{3,}$/.test(url)) url = 'https://t.me/' + url.slice(1);
    url = u.safeHref(url);
    return url === '#' ? '' : url;
  }

  /* ---------- Логотип ---------- */
  function markSVG() {
    var g = u.uid('hdr-g');
    return '<svg class="hdr-mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + g + '" x1="6" y1="6" x2="38" y2="38" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-2)"/></linearGradient></defs>' +
      '<circle cx="22" cy="22" r="20.6" fill="none" stroke="url(#' + g + ')" stroke-width="1.4" opacity=".65"/>' +
      '<circle class="hdr-mark__sun" cx="27.4" cy="16.6" r="5.2" style="fill:var(--accent-2)"/>' +
      '<path d="M5.6 31.6 15.6 19l5.8 7.1 5.7-6.7 11.3 12.2Z" style="fill:var(--bg)"/>' +
      '<path d="M5.6 31.6 15.6 19l5.8 7.1 5.7-6.7 11.3 12.2" fill="none" stroke="url(#' + g + ')" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M10.5 35.6h23" stroke="currentColor" stroke-opacity=".42" stroke-width="1.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function logoInner(c) {
    var brand = c.brand || {};
    var name = String(brand.name || ''), desc = String(brand.descriptor || '');
    var src = brand.logo ? NH.media.url(brand.logo) : '';
    if (src) return '<img class="hdr-logo__img" src="' + u.esc(src) + '" alt="' + u.esc(name || 'Логотип') + '" decoding="async">';
    if (typeof NH.logo === 'function') {
      try {
        var s = NH.logo({ variant: 'full', cls: 'hdr-logo__art', name: name, descriptor: desc });
        if (s) return s;
      } catch (e) { /* запасной вариант ниже */ }
    }
    return markSVG() + '<span class="hdr-logo__text">' +
      (name ? '<span class="hdr-logo__name">' + u.esc(name) + '</span>' : '') +
      (desc ? '<span class="hdr-logo__desc">' + u.esc(desc) + '</span>' : '') +
      '</span>';
  }

  /* ---------- Мобильное меню ---------- */
  function menuHTML(c, nav, cta, ctx) {
    var contacts = c.contacts || {}, legal = c.legal || {};
    var phones = phonesOf(c).slice(0, 3);
    var socials = (Array.isArray(contacts.socials) ? contacts.socials : []).filter(function (s) { return s && socialHref(s); });
    var hasInsta = socials.some(function (s) { return s.type === 'instagram'; });
    var booking = contacts.booking || {};
    var bookHref = booking.url ? linkHref(booking.url, ctx) : '';
    var h = '<div class="hdr-menu" id="' + MENU_ID + '" inert>';

    // атмосфера: сияние, звёзды, слои гор
    h += '<div class="hdr-menu__bg" aria-hidden="true">' +
      '<span class="hdr-menu__aurora"></span><span class="hdr-menu__stars"></span>' +
      '<svg class="hdr-menu__ridges" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" focusable="false">' +
      '<path class="hdr-ridge hdr-ridge--3" d="M0 214 92 168l86 34 108-82 104 66 96-48 120 76 112-104 118 82 98-44 114 66 126-92 110 70 156-50V360H0Z"/>' +
      '<path class="hdr-ridge hdr-ridge--2" d="M0 262 120 214l96 30 122-58 112 62 104-34 124 52 118-70 120 54 110-30 116 46 132-58 166 52V360H0Z"/>' +
      '<path class="hdr-ridge hdr-ridge--1" d="M0 306 140 270l120 22 138-42 132 40 128-26 140 32 136-38 132 30 124-20 150 34 100-14V360H0Z"/>' +
      '</svg></div>';

    h += '<div class="hdr-menu__scroll"><div class="hdr-menu__inner">';

    if (nav.length) {
      h += '<nav class="hdr-menu__nav" aria-label="Разделы сайта"><ul class="hdr-menu__list">';
      nav.forEach(function (n, i) {
        h += '<li class="hdr-menu__item" style="--i:' + i + '">' +
          '<a class="hdr-menu__link" href="' + u.esc(n.href) + '" data-nav="' + u.esc(n.id) + '">' +
          '<span class="hdr-menu__num" aria-hidden="true">' + pad2(i + 1) + '</span>' +
          '<span class="hdr-menu__mask"><span class="hdr-menu__text">' + u.esc(n.title) + '</span></span>' +
          '<span class="hdr-menu__arrow" aria-hidden="true">' + ic('arrow-up-right') + '</span>' +
          '</a></li>';
      });
      h += '</ul></nav>';
    }

    h += '<div class="hdr-menu__aside" style="--i:' + nav.length + '">';
    if ((cta.text && cta.href) || bookHref) {
      h += '<div class="hdr-menu__actions">';
      if (cta.text && cta.href) h += '<a class="btn btn--primary btn--lg btn--block hdr-menu__cta" href="' + u.esc(cta.href) + '"' + extAttrs(cta.href) + cta.lead + '>' + u.esc(cta.text) + ic('arrow-right') + '</a>';
      if (bookHref) h += '<a class="hdr-menu__book" href="' + u.esc(bookHref) + '"' + extAttrs(bookHref) + '>' + ic('calendar-check') + '<span>' + u.esc(booking.label || 'Онлайн-запись') + '</span>' + ic('arrow-up-right', { cls: 'hdr-menu__book-go' }) + '</a>';
      h += '</div>';
    }
    if (phones.length || contacts.address) {
      h += '<div class="hdr-menu__contacts"><p class="hdr-menu__label">Связаться с нами</p>';
      phones.forEach(function (p) {
        h += '<p class="hdr-menu__tel"><a class="hdr-menu__phone" href="' + u.esc(u.phoneHref(p.number)) + '">' + ic('phone') + '<span>' + u.esc(u.formatPhone(p.number)) + '</span></a>' +
          (p.label ? '<span class="hdr-menu__who">' + u.esc(p.label) + '</span>' : '') + '</p>';
      });
      if (contacts.address) h += '<p class="hdr-menu__addr">' + ic('map-pin') + '<span>' + u.esc(contacts.address) + '</span></p>';
      h += '</div>';
    }
    if (socials.length) {
      h += '<ul class="hdr-menu__socials" aria-label="Мы в соцсетях">';
      socials.forEach(function (s) {
        var href = socialHref(s);
        var label = s.label || (s.type === 'instagram' ? 'Instagram*' : s.type === 'vk' ? 'ВКонтакте' : s.type === 'telegram' ? 'Telegram' : 'Ссылка');
        h += '<li><a class="hdr-soc hdr-soc--' + u.esc(s.type || 'link') + '" href="' + u.esc(href) + '"' + extAttrs(href) + '>' + ic(SOC_ICON[s.type] || 'link') + '<span>' + u.esc(label) + '</span></a></li>';
      });
      h += '</ul>';
    }
    if (hasInsta && legal.metaDisclaimer !== false) h += '<p class="hdr-menu__note">' + u.esc(META_NOTE) + '</p>';
    h += '</div>';

    h += '</div></div></div>';
    return h;
  }

  /* =======================================================================
     Модуль секции
     ======================================================================= */
  NH.sections.header = {
    render: function (data, ctx) {
      data = data || {}; ctx = ctx || {};
      var c = ctx.content || (NH.store && NH.store.content) || {};
      var brand = c.brand || {};
      var home = NH.page === 'home';
      var nav = Array.isArray(ctx.nav) ? ctx.nav : [];
      var phones = phonesOf(c);
      var ctaData = data.cta || {};
      var cta = {
        text: String(ctaData.text || '').trim(),
        href: linkHref(ctaData.href || '#lead', ctx),
        lead: ctaData.lead ? ' data-lead="' + u.esc(ctaData.lead) + '"' : ''
      };
      var nyOn = false;
      try { nyOn = !!(NH.ny && NH.ny.isOn && NH.ny.isOn()); } catch (e) { nyOn = false; }
      var name = String(brand.name || '');
      var h = '';

      h += '<div class="hdr-bar"><div class="hdr-inner"><span class="hdr-glass" aria-hidden="true"></span>';

      // логотип
      h += '<a class="site-logo hdr-logo" href="' + (home ? '#top' : u.esc(NH.root + 'index.html')) + '" aria-label="' + u.esc((name ? name + ', ' : '') + 'на главную') + '">' + logoInner(c) + '</a>';

      // меню (десктоп)
      if (nav.length) {
        h += '<nav class="hdr-nav" aria-label="Основное меню"><ul class="hdr-nav__list">';
        nav.forEach(function (n) {
          h += '<li><a class="hdr-nav__link" href="' + u.esc(n.href) + '" data-nav="' + u.esc(n.id) + '">' + u.esc(n.title) + '</a></li>';
        });
        h += '</ul><span class="hdr-nav__pill" aria-hidden="true"></span></nav>';
      } else {
        h += '<span class="hdr-nav hdr-nav--empty" aria-hidden="true"></span>';
      }

      // действия
      h += '<div class="hdr-actions">';
      if (data.showPhone !== false && phones[0]) {
        var num = u.formatPhone(phones[0].number);
        h += '<a class="hdr-phone" href="' + u.esc(u.phoneHref(phones[0].number)) + '" aria-label="' + u.esc('Позвонить: ' + num) + '">' +
          '<span class="hdr-phone__ic" aria-hidden="true">' + ic('phone') + '</span><span class="hdr-phone__num">' + u.esc(num) + '</span></a>';
      }
      if (c.newyear && c.newyear.showToggle) {
        h += '<span class="hdr-ny"><button type="button" class="ny-toggle" data-ny-toggle aria-pressed="' + (nyOn ? 'true' : 'false') + '" aria-label="Новогодний режим">' + ic('tree') + '</button></span>';
      }
      if (cta.text && cta.href) {
        h += '<a class="btn btn--primary btn--sm hdr-cta" href="' + u.esc(cta.href) + '"' + extAttrs(cta.href) + cta.lead + ' data-magnetic="0.1">' + u.esc(cta.text) + '</a>';
      }
      h += '<button type="button" class="hdr-burger" aria-controls="' + MENU_ID + '" aria-expanded="false" aria-label="Открыть меню">' +
        '<span class="hdr-burger__box" aria-hidden="true"><span class="hdr-burger__line"></span><span class="hdr-burger__line"></span></span></button>';
      h += '</div>';

      h += '</div></div>';
      h += menuHTML(c, nav, cta, ctx);
      return h;
    },

    mount: function (el, data, ctx) {
      if (!el) return function () {};
      var home = NH.page === 'home';
      var nav = (ctx && Array.isArray(ctx.nav)) ? ctx.nav : [];
      var navIds = nav.map(function (n) { return n.id; });
      var mySig = navSig(nav);
      function Q(s) { return el.querySelector(s); }
      var inner = Q('.hdr-inner'), logo = Q('.hdr-logo'), navEl = Q('nav.hdr-nav'), list = Q('.hdr-nav__list'),
        pill = Q('.hdr-nav__pill'), actions = Q('.hdr-actions'), burger = Q('.hdr-burger'), menu = Q('.hdr-menu');
      var linksDesk = u.qsa('.hdr-nav__link', el), linksMenu = u.qsa('.hdr-menu__link', el), linksAll = linksDesk.concat(linksMenu);

      var offs = [], destroyed = false;
      var st = { y: 0, anchor: 0, hidden: el.classList.contains('is-hidden'), menu: false, active: null, hover: null, hold: false, lock: null, top: false };
      var raf = 0, raf0 = 0, idleT = 0, inT = 0, afT = 0;
      var release = null, locked = false, maxScroll = 0, spy = null, ro = null, spyState = {}, inertEls = [];
      var topBtn = null, topBar = null;

      function on(t, e, f, o) { offs.push(u.on(t, e, f, o)); }
      function cls(name, v) { v = !!v; if (el.classList.contains(name) !== v) el.classList.toggle(name, v); }
      function curY() { return Math.max(0, w.pageYOffset || html.scrollTop || 0); }
      function behavior() { return NH.motion === 'off' ? 'auto' : 'smooth'; }

      /* ---- Состояние прокрутки ---- */
      function setHidden(v) { if (st.hidden === v) return; st.hidden = v; cls('is-hidden', v); }
      function keyboardFocusInside() {
        var a = d.activeElement;
        return !!(a && a !== d.body && el.contains(a) && focusVisible(a));
      }
      function measure() { maxScroll = Math.max(0, (html.scrollHeight || 0) - w.innerHeight); }

      function applyScroll() {
        raf = 0;
        if (destroyed) return;
        var y = curY();
        if (maxScroll > 0 && y > maxScroll) y = maxScroll;   // «резинка» iOS у нижнего края
        cls('is-scrolled', y > SCROLLED_AT);
        if (y < HIDE_AFTER || st.menu || st.hold || keyboardFocusInside()) { setHidden(false); st.anchor = y; }
        else if (st.hidden) {
          if (y > st.anchor) st.anchor = y;
          else if (st.anchor - y > 16) { setHidden(false); st.anchor = y; }
        } else {
          if (y < st.anchor) st.anchor = y;
          else if (y - st.anchor > 12) { setHidden(true); st.anchor = y; }
        }
        st.y = y;
        updateTop(y);
      }
      function req() { if (!raf && !destroyed) raf = w.requestAnimationFrame(applyScroll); }

      /* Удержание шапки на время плавной прокрутки по якорю */
      function armIdle(ms) { clearTimeout(idleT); idleT = setTimeout(releaseHold, ms); }
      function releaseHold() { st.hold = false; st.lock = null; st.anchor = st.y; computeActive(); }
      function hold(id) {
        st.hold = true;
        setHidden(false);
        if (id && navIds.indexOf(id) > -1) { st.lock = null; setActive(id); st.lock = id; }
        armIdle(1200);
      }
      function onScroll() { req(); if (st.hold) armIdle(180); }

      /* ---- Кнопка «Наверх» ---- */
      function updateTop(y) {
        if (!topBtn) return;
        var vis = y > w.innerHeight && !st.menu;
        if (vis !== st.top) { st.top = vis; topBtn.classList.toggle('is-visible', vis); }
        if (vis && topBar) {
          var p = maxScroll > 0 ? Math.min(1, y / maxScroll) : 0;
          topBar.style.strokeDashoffset = (100 - p * 100).toFixed(2);
        }
      }
      function createTop() {
        u.qsa('.nh-totop').forEach(function (x) { x.remove(); });   // страховка от «сирот»
        var g = u.uid('nh-totop-g');
        topBtn = d.createElement('button');
        topBtn.type = 'button';
        topBtn.className = 'nh-totop';
        topBtn.setAttribute('aria-label', 'Наверх');
        topBtn.innerHTML =
          '<svg class="nh-totop__ring" viewBox="0 0 52 52" aria-hidden="true" focusable="false">' +
          '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="nh-totop__s1"/><stop offset="1" class="nh-totop__s2"/></linearGradient></defs>' +
          '<circle class="nh-totop__track" cx="26" cy="26" r="24"/>' +
          '<circle class="nh-totop__bar" cx="26" cy="26" r="24" pathLength="100" stroke="url(#' + g + ')"/></svg>' +
          '<span class="nh-totop__icon" aria-hidden="true">' + ic('arrow-up') + '</span>';
        topBar = topBtn.querySelector('.nh-totop__bar');
        var y = curY();
        if (y > w.innerHeight) { st.top = true; topBtn.classList.add('is-visible'); }
        d.body.appendChild(topBtn);
        on(topBtn, 'click', function () {
          var kb = focusVisible(topBtn);
          hold(null);
          w.scrollTo({ top: 0, behavior: behavior() });
          if (kb && logo) { try { logo.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
        });
      }

      /* ---- Активная секция (scrollspy) ---- */
      function findLink(id) {
        for (var i = 0; i < linksDesk.length; i++) if (linksDesk[i].getAttribute('data-nav') === id) return linksDesk[i];
        return null;
      }
      function setActive(id) {
        if (st.lock || st.active === id) return;
        st.active = id;
        linksAll.forEach(function (a) {
          var is = id != null && a.getAttribute('data-nav') === id;
          a.classList.toggle('is-active', is);
          if (is) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
        placePill();
      }
      function computeActive() {
        if (st.lock) return;
        var act = null;
        for (var i = 0; i < navIds.length; i++) if (spyState[navIds[i]]) act = navIds[i];
        setActive(act);
      }
      function setupSpy() {
        if (spy) { spy.disconnect(); spy = null; }
        spyState = {};
        if (!home || !navIds.length || !('IntersectionObserver' in w)) { computeActive(); return; }
        var targets = [];
        navIds.forEach(function (id) {
          var t = d.getElementById(id);
          if (t && !el.contains(t)) targets.push(t);
        });
        if (!targets.length) { computeActive(); return; }
        spy = new IntersectionObserver(function (entries) {
          if (destroyed) return;
          entries.forEach(function (en) { spyState[en.target.id] = en.isIntersecting; });
          computeActive();
        }, { rootMargin: '-38% 0px -58% 0px', threshold: 0 });
        targets.forEach(function (t) { spy.observe(t); });
      }

      /* ---- «Пилюля» меню: «жидкий» перелёт, передний край тянется первым ---- */
      var pillX = null, pillW = null, pillAnim = null;
      function navShown() { return !!(navEl && navEl.offsetParent !== null); }
      function pillTr(x) { return 'translate3d(' + x.toFixed(1) + 'px,-50%,0)'; }
      function placePill(instant) {
        if (!pill) return;
        var target = st.hover || (st.active ? findLink(st.active) : null);
        if (!target || !navShown()) { pill.classList.remove('is-on'); return; }
        var x1 = target.offsetLeft, w1 = target.offsetWidth;
        var wasOn = pill.classList.contains('is-on');
        var jump = instant || !wasOn || NH.motion !== 'full' || typeof pill.animate !== 'function' || pillX == null;
        pill.classList.toggle('is-active', target.classList.contains('is-active'));
        pill.classList.add('is-on');
        if (!jump && pillX === x1 && pillW === w1) return;
        var x0 = pillX, w0 = pillW;
        if (pillAnim) {   // перелёт прерван: стартуем с текущего положения
          try {
            var cs = w.getComputedStyle(pill), m = new w.DOMMatrixReadOnly(cs.transform);
            x0 = m.m41; w0 = parseFloat(cs.width) || w0;
          } catch (e) { /* noop */ }
          try { pillAnim.cancel(); } catch (e) { /* noop */ }
          pillAnim = null;
        }
        pill.style.width = w1 + 'px';
        pill.style.transform = pillTr(x1);
        pillX = x1; pillW = w1;
        if (jump || x0 == null || (x0 === x1 && w0 === w1)) return;
        var l0 = x0, r0 = x0 + w0, r1 = x1 + w1, right = x1 > x0;
        var ml = right ? l0 + (x1 - l0) * 0.1 : l0 + (x1 - l0) * 0.94;
        var mr = right ? r0 + (r1 - r0) * 0.94 : r0 + (r1 - r0) * 0.1;
        try {
          pillAnim = pill.animate([
            { transform: pillTr(l0), width: w0 + 'px', easing: 'cubic-bezier(.45,0,.25,1)' },
            { transform: pillTr(ml), width: Math.max(w1, mr - ml) + 'px', offset: 0.45, easing: 'cubic-bezier(.2,.8,.2,1)' },
            { transform: pillTr(x1), width: w1 + 'px' }
          ], { duration: 640 });
          pillAnim.onfinish = function () { pillAnim = null; };
        } catch (e) { pillAnim = null; }
      }

      /* ---- Ширина: сначала прячем номер телефона, затем сворачиваем меню в бургер ---- */
      function fit() {
        if (destroyed || !inner) return;
        el.classList.remove('is-tight', 'is-compact');
        if ((mqNav && !mqNav.matches) || !navEl || !list) return;
        var cs = w.getComputedStyle(inner);
        // поля в «капсуле» и без неё разные: считаем по большему (поля в покое ≈ clamp(16px, 2.8vw, 40px))
        var pads = Math.max((parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0), 2 * u.clamp(w.innerWidth * 0.028, 16, 40));
        var avail = inner.clientWidth - pads;
        var gap = parseFloat(cs.columnGap) || 0;
        function need() { return (logo ? logo.offsetWidth : 0) + list.offsetWidth + (actions ? actions.offsetWidth : 0) + gap * 2 + 8; }
        if (need() <= avail) return;
        el.classList.add('is-tight');
        if (need() <= avail) return;
        el.classList.add('is-compact');
        st.hover = null;
      }

      /* ---- Мобильное меню ---- */
      function burgerShown() { return !!(burger && burger.offsetParent !== null); }
      function origin() {
        if (!burger || !menu) return;
        var r = burger.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dx = Math.max(cx, w.innerWidth - cx), dy = Math.max(cy, w.innerHeight - cy);
        menu.style.setProperty('--cx', Math.round(cx) + 'px');
        menu.style.setProperty('--cy', Math.round(cy) + 'px');
        menu.style.setProperty('--r', Math.ceil(Math.sqrt(dx * dx + dy * dy)) + 24 + 'px');
      }
      function setPageInert(v) {
        if (v) {
          inertEls = ['main', 'nh-footer'].map(function (id) { return d.getElementById(id); })
            .filter(function (x) { return x && !el.contains(x) && !x.hasAttribute('inert'); });
          inertEls.forEach(function (x) { x.setAttribute('inert', ''); });
        } else {
          inertEls.forEach(function (x) { x.removeAttribute('inert'); });
          inertEls = [];
        }
      }
      function openMenu() {
        if (st.menu || !menu || destroyed) return;
        st.menu = true;
        origin();
        void menu.offsetWidth;                // зафиксировать центр круга до анимации
        menu.removeAttribute('inert');
        setHidden(false);
        cls('is-menu-open', true);
        html.classList.add('nh-menu-open');
        if (burger) { burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Закрыть меню'); }
        u.lockScroll(true); locked = true;
        if (d.body.style.paddingRight) el.style.paddingRight = d.body.style.paddingRight;
        setPageInert(true);
        updateTop(st.y);
        var first = menu.querySelector('.hdr-menu__link') || menu.querySelector('a[href],button');
        if (first) first.setAttribute('autofocus', '');
        release = u.focusTrap(el);
        clearTimeout(afT);
        afT = setTimeout(function () { if (first) first.removeAttribute('autofocus'); }, 160);
      }
      function closeMenu() {
        if (!st.menu) return;
        st.menu = false;
        cls('is-menu-open', false);
        html.classList.remove('nh-menu-open');
        if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Открыть меню'); }
        if (menu) {
          menu.setAttribute('inert', '');
          u.qsa('[autofocus]', menu).forEach(function (x) { x.removeAttribute('autofocus'); });
        }
        clearTimeout(afT);
        setPageInert(false);
        var r = release; release = null;
        if (r) { try { r(); } catch (e) { /* noop */ } }   // фокус возвращается на бургер
        if (locked) { locked = false; u.lockScroll(false); }
        el.style.paddingRight = '';
        st.anchor = st.y;
        updateTop(st.y);
      }

      /* ---- Обработчики ---- */
      var onResize = u.rafThrottle(function () {
        if (destroyed) return;
        measure(); fit(); placePill(true);
        if (st.menu) { if (!burgerShown()) closeMenu(); else origin(); }
        req();
      });

      on(w, 'scroll', onScroll, { passive: true });
      on(w, 'resize', onResize);
      on(w, 'orientationchange', onResize);

      // клики по якорям (в любом месте страницы): шапка не прячется во время плавной прокрутки
      on(d, 'click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (href.length < 2 || href === '#lead' || a.hasAttribute('data-lead')) return;
        if (href === '#top') { hold(null); return; }
        var id = href.slice(1), t = null;
        try { t = d.getElementById(decodeURIComponent(id)); } catch (er) { t = null; }
        if (t) hold(t.id);
      }, true);

      on(d, 'keydown', function (e) {
        if (!st.menu || (e.key !== 'Escape' && e.key !== 'Esc')) return;
        if (NH.modal && NH.modal.top && NH.modal.top()) return;   // сначала закрывается модалка
        closeMenu();
      });

      on(el, 'focusin', function () { if (st.hidden) setHidden(false); });

      if (burger) on(burger, 'click', function () { if (st.menu) closeMenu(); else openMenu(); });

      if (menu) on(menu, 'click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (a && menu.contains(a)) closeMenu();
      });

      if (logo) on(logo, 'click', function (e) {
        if (st.menu) closeMenu();
        if (!home) return;
        e.preventDefault();
        w.scrollTo({ top: 0, behavior: behavior() });
        if (!NH.isPreview && w.location.hash && w.history && w.history.replaceState) {
          try { w.history.replaceState(null, '', w.location.pathname + w.location.search); } catch (er) { /* noop */ }
        }
      });

      if (navEl) {
        on(navEl, 'pointerover', function (e) {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          var a = e.target.closest && e.target.closest('.hdr-nav__link');
          if (a && a !== st.hover) { st.hover = a; placePill(); }
        });
        on(navEl, 'pointerleave', function () { if (st.hover) { st.hover = null; placePill(); } });
        on(navEl, 'focusin', function (e) {
          var a = e.target.closest && e.target.closest('.hdr-nav__link');
          if (a && focusVisible(a)) { st.hover = a; placePill(); }
        });
        on(navEl, 'focusout', function (e) {
          if (!e.relatedTarget || !navEl.contains(e.relatedTarget)) { st.hover = null; placePill(); }
        });
      }

      // после каждой отрисовки: секции могли появиться/смениться, пункты меню могли измениться
      offs.push(NH.on('rendered', function () {
        if (destroyed) return;
        if (NH.render && NH.render.nav && NH.store && NH.store.content) {
          var fresh = null;
          try { fresh = navSig(NH.render.nav(NH.store.content)); } catch (e) { fresh = null; }
          if (fresh !== null && fresh !== mySig) { NH.render.section('header'); return; }
        }
        setupSpy(); measure(); fit(); placePill(true); req();
      }));

      // появление шапки после ухода прелоадера
      function reveal() { cls('is-in', true); }
      if (!el.classList.contains('is-in')) {
        if (readyFired || NH.isPreview || NH.motion === 'off') reveal();
        else { offs.push(NH.on('ready', reveal)); inT = setTimeout(reveal, 4000); }
      }

      if ('ResizeObserver' in w) {
        ro = new ResizeObserver(function () { if (!destroyed) { measure(); req(); } });
        ro.observe(d.body);
      }
      if (d.fonts && d.fonts.ready && d.fonts.ready.then) {
        d.fonts.ready.then(function () { if (!destroyed) { fit(); placePill(true); } }, function () {});
      }

      /* ---- Старт ---- */
      cls('is-solid', !home);
      cls('is-menu-open', false);
      st.y = st.anchor = curY();
      cls('is-scrolled', st.y > SCROLLED_AT);
      if (st.hidden && st.y < HIDE_AFTER) setHidden(false);
      createTop();
      raf0 = w.requestAnimationFrame(function () {
        raf0 = 0;
        if (destroyed) return;
        measure(); fit(); setupSpy(); placePill(true); applyScroll();
      });

      return function cleanup() {
        if (st.menu) closeMenu();
        destroyed = true;
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        offs = [];
        if (spy) { spy.disconnect(); spy = null; }
        if (ro) { ro.disconnect(); ro = null; }
        if (raf) w.cancelAnimationFrame(raf);
        if (raf0) w.cancelAnimationFrame(raf0);
        raf = raf0 = 0;
        clearTimeout(idleT); clearTimeout(inT); clearTimeout(afT);
        if (pillAnim) { try { pillAnim.cancel(); } catch (e) { /* noop */ } pillAnim = null; }
        if (topBtn) { topBtn.remove(); topBtn = null; topBar = null; }
        html.classList.remove('nh-menu-open');
        el.style.paddingRight = '';
      };
    }
  };
})(window, document, window.NH);
