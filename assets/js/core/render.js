/* =========================================================================
   Новые Горизонты · движок отрисовки, темы и SEO (владелец: ядро)

   Контракт модуля секции (регистрируется в своём файле):
     NH.sections.<id> = {
       render(data, ctx) -> string HTML (внутренности <section>),
       mount(el, data, ctx) -> необязательная функция очистки
     }
   data = content.sections[id] (для header/footer тоже content.sections.header/footer)
   ctx  = { id, content, nav, season, motion, root, link(hash), media, u, icon }
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  NH.sections = NH.sections || {};
  NH.pages = NH.pages || {};

  /* ---------- Темы оформления ---------- */
  NH.THEMES = {
    aurora: { label: 'Полярное сияние', accent: '#38e1ff', accent2: '#ff8a3d', accent3: '#9b7bff', bg: '#050912' },
    sunset: { label: 'Закат на Красном', accent: '#ffb547', accent2: '#ff5f6d', accent3: '#c86bff', bg: '#0b0710' },
    taiga: { label: 'Таёжный', accent: '#5ef2a7', accent2: '#ffd166', accent3: '#3ec7ff', bg: '#04100c' },
    ice: { label: 'Ледяной', accent: '#8fd6ff', accent2: '#c3a6ff', accent3: '#6ff7ff', bg: '#060b16' },
    ember: { label: 'Костёр', accent: '#ff7a45', accent2: '#ffd36b', accent3: '#ff4f8b', bg: '#0d0806' }
  };

  NH.motion = 'full';
  NH.theme = {
    apply: function (t) {
      t = t || {};
      var html = d.documentElement;
      var p = NH.THEMES[t.preset] || NH.THEMES.aurora;
      var a1 = t.accent || p.accent, a2 = t.accent2 || p.accent2, a3 = t.accent3 || p.accent3, bg = t.bg || p.bg;
      u.cssVar('--accent', a1); u.cssVar('--accent-rgb', u.hexToRgb(a1));
      u.cssVar('--accent-2', a2); u.cssVar('--accent-2-rgb', u.hexToRgb(a2));
      u.cssVar('--accent-3', a3); u.cssVar('--accent-3-rgb', u.hexToRgb(a3));
      u.cssVar('--bg', bg); u.cssVar('--bg-rgb', u.hexToRgb(bg));
      Object.keys(NH.THEMES).forEach(function (k) { html.classList.remove('theme-' + k); });
      html.classList.add('theme-' + (NH.THEMES[t.preset] ? t.preset : 'aurora'));
      var lvl = t.animations === 'off' || t.animations === 'soft' ? t.animations : 'full';
      if (u.reducedMotion()) lvl = 'off';
      NH.motion = lvl;
      html.classList.remove('motion-full', 'motion-soft', 'motion-off');
      html.classList.add('motion-' + lvl);
      html.classList.toggle('no-cursor', t.cursor === false || u.isTouch() || lvl === 'off');
      var meta = d.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', bg);
    }
  };

  /* ---------- SEO: заголовок, мета-теги, микроразметка ---------- */
  function setMeta(attr, key, val) {
    if (val == null) return;
    var m = d.head.querySelector('meta[' + attr + '="' + key + '"]');
    if (!m) { m = d.createElement('meta'); m.setAttribute(attr, key); d.head.appendChild(m); }
    m.setAttribute('content', val);
  }
  NH.seo = {
    apply: function (c, opts) {
      opts = opts || {};
      var seo = c.seo || {}, brand = c.brand || {};
      var title = opts.title ? opts.title + ' · ' + (brand.name || '') : (seo.title || brand.name || '');
      if (title) d.title = title;
      var desc = opts.description || seo.description || brand.slogan || '';
      setMeta('name', 'description', desc);
      if (seo.keywords) setMeta('name', 'keywords', seo.keywords);
      setMeta('property', 'og:title', title);
      setMeta('property', 'og:description', desc);
      setMeta('property', 'og:type', 'website');
      setMeta('property', 'og:locale', 'ru_RU');
      setMeta('property', 'og:site_name', brand.name || '');
      var site = (seo.siteUrl || '').replace(/\/+$/, '');
      if (seo.ogImage) setMeta('property', 'og:image', /^https?:/.test(seo.ogImage) ? seo.ogImage : (site ? site + '/' + seo.ogImage : seo.ogImage));
      if (c.integrations && c.integrations.yandexVerification) setMeta('name', 'yandex-verification', c.integrations.yandexVerification);
      if (site) {
        var link = d.head.querySelector('link[rel="canonical"]');
        if (!link) { link = d.createElement('link'); link.rel = 'canonical'; d.head.appendChild(link); }
        link.href = site + '/' + (NH.page === 'home' ? '' : (location.pathname.split('/').pop() || ''));
        setMeta('property', 'og:url', link.href);
      }
      
    },
    jsonld: function (c) {
      var ct = c.contacts || {}, brand = c.brand || {}, seo = c.seo || {};
      var phone = (ct.phones && ct.phones[0] && ct.phones[0].number) || '';
      var data = {
        '@context': 'https://schema.org',
        '@type': 'SportsActivityLocation',
        name: brand.name || '',
        description: seo.description || brand.slogan || '',
        telephone: phone,
        email: (c.legal && c.legal.email && c.legal.email.indexOf('@') > 0 && c.legal.email.indexOf('ваш-домен') < 0) ? c.legal.email : undefined,
        address: { '@type': 'PostalAddress', streetAddress: ct.street || '', addressLocality: ct.city || '', addressCountry: 'RU' },
        url: seo.siteUrl || undefined,
        sameAs: (ct.socials || []).filter(function (s) { return s.url && s.type !== 'instagram'; }).map(function (s) { return s.url; }),
        priceRange: seo.priceRange || undefined
      };
      var el = d.getElementById('nh-jsonld');
      if (!el) { el = d.createElement('script'); el.type = 'application/ld+json'; el.id = 'nh-jsonld'; d.head.appendChild(el); }
      el.textContent = JSON.stringify(data);
    }
  };

  /* ---------- Отрисовка ---------- */
  var cleanups = {}, sigs = {};
  var R = NH.render = {};

  /** Видимые секции главной в порядке из админки. */
  R.visible = function (c) {
    c = c || NH.store.content;
    var L = c.layout || {}, hidden = L.hidden || [];
    return (L.order || []).filter(function (id) { return hidden.indexOf(id) < 0 && c.sections && c.sections[id] && c.sections[id].enabled !== false; });
  };
  /** Пункты меню: видимые секции, у которых задан menuTitle. */
  R.nav = function (c) {
    c = c || NH.store.content;
    return R.visible(c).filter(function (id) { return c.sections[id].menuTitle && (NH.page !== 'home' || NH.sections[id]); })
      .map(function (id) { return { id: id, title: c.sections[id].menuTitle, href: R.link('#' + id) }; });
  };
  /** Ссылка на якорь главной с любой страницы. */
  R.link = function (hash) { return (NH.page === 'home' ? '' : NH.root + 'index.html') + hash; };

  R.ctx = function (id) {
    var c = NH.store.content;
    return { id: id, content: c, nav: R.nav(c), season: u.season(), motion: NH.motion, root: NH.root, link: R.link, media: NH.media, u: u, icon: NH.icon, page: NH.page, preview: NH.isPreview };
  };

  function globalsSig(c) { return JSON.stringify([c.brand, c.contacts, c.legal && { e: c.legal.entityType, n: c.legal.name, i: c.legal.inn, o: c.legal.ogrn, a: c.legal.address, m: c.legal.email, f: c.legal.footerNote, ag: c.legal.ageMark, d: c.legal.metaDisclaimer, no: c.legal.notOffer, k: c.legal.kpp, r: c.legal.rknNumber, dc: c.legal.docs }, c.layout, c.theme, c.newyear, c.integrations, c.payments, NH.motion]); }

  function mountInto(id, el, data, gsig, force) {
    var mod = NH.sections[id];
    if (!mod || !el) return false;
    var s = gsig + '|' + JSON.stringify(data || {});
    if (!force && sigs[id] === s) return false;
    sigs[id] = s;
    if (cleanups[id]) { try { cleanups[id](); } catch (e) { console.error('[NH] очистка секции "' + id + '"', e); } cleanups[id] = null; }
    try {
      var ctx = R.ctx(id);
      el.innerHTML = mod.render(data || {}, ctx) || '';
      el.classList.remove('nh-error');
      if (mod.mount) { var c = mod.mount(el, data || {}, ctx); if (typeof c === 'function') cleanups[id] = c; }
    } catch (e) {
      console.error('[NH] ошибка в секции "' + id + '"', e);
      el.innerHTML = ''; el.classList.add('nh-error');
    }
    return true;
  }

  /** Полная (инкрементальная) перерисовка: шапка, секции главной, подвал. */
  R.all = function (opts) {
    opts = opts || {};
    var c = NH.store.content; if (!c) return;
    NH.theme.apply(c.theme);
    var g = globalsSig(c), changed = [];
    var header = d.getElementById('nh-header'), footer = d.getElementById('nh-footer'), main = d.getElementById('main');
    if (mountInto('header', header, (c.sections || {}).header, g, opts.force)) changed.push(header);

    if (NH.page === 'home' && main) {
      var ids = R.visible(c).filter(function (id) { return NH.sections[id]; });
      // удалить исчезнувшие секции
      u.qsa(':scope > section[data-section]', main).forEach(function (sec) {
        var id = sec.getAttribute('data-section');
        if (ids.indexOf(id) < 0) { if (cleanups[id]) { try { cleanups[id](); } catch (e) { /* noop */ } cleanups[id] = null; } sigs[id] = null; sec.remove(); }
      });
      // создать/упорядочить и отрисовать
      ids.forEach(function (id, i) {
        var sec = main.querySelector(':scope > section[data-section="' + id + '"]');
        if (!sec) {
          sec = d.createElement('section');
          sec.id = id; sec.className = 'nh-section nh-section--' + id; sec.setAttribute('data-section', id);
          sec.setAttribute('aria-labelledby', id + '-title');
        }
        var at = main.querySelectorAll(':scope > section[data-section]')[i];
        if (at !== sec) main.insertBefore(sec, at || null);
        if (mountInto(id, sec, c.sections[id], g, opts.force)) changed.push(sec);
      });
    }
    if (mountInto('footer', footer, (c.sections || {}).footer, g, opts.force)) changed.push(footer);

    NH.seo.apply(c);
    if (NH.fx && NH.fx.refresh) changed.forEach(function (el) { try { NH.fx.refresh(el); } catch (e) { console.error('[NH] fx.refresh', e); } });
    NH.emit('rendered', { changed: changed });
  };

  /** Перерисовать одну секцию. */
  R.section = function (id, overrides) {
    var c = NH.store.content, el = id === 'header' ? d.getElementById('nh-header') : id === 'footer' ? d.getElementById('nh-footer') : d.querySelector('#main > section[data-section="' + id + '"]');
    var data = (c.sections || {})[id];
    if (overrides) data = Object.assign({}, data, overrides);
    if (mountInto(id, el, data, globalsSig(c), true) && NH.fx && NH.fx.refresh) NH.fx.refresh(el);
  };

  // Пересоздаём только два холста, зависящих от настройки в момент запуска.
  // Открытые вопросы, фильтры, диалоги и выбранный сезон остаются на месте.
  function motionChanged() {
    var c = NH.store && NH.store.content;
    if (!c) return;
    var before = NH.motion;
    NH.theme.apply(c.theme);
    if (before === NH.motion) return;
    var root = d.querySelector('#hero .hero[data-season]');
    var frame = d.activeElement && d.activeElement.closest('#hero,#cta');
    var focusIndex = frame ? u.qsa('a,button', frame).indexOf(d.activeElement) : -1;
    if (root) R.section('hero', { scene: root.getAttribute('data-season') });
    if (d.getElementById('cta')) R.section('cta');
    if (NH.ny) NH.ny.update(c);
    if (NH.fx) NH.fx.refresh(d.body);
    var focus = frame && u.qsa('a,button', frame)[focusIndex];
    if (focus) focus.focus({ preventScroll: true });
  }
  if (w.matchMedia) {
    var preference = w.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.addEventListener) preference.addEventListener('change', motionChanged);
    else if (preference.addListener) preference.addListener(motionChanged);
  }
})(window, document, window.NH);
