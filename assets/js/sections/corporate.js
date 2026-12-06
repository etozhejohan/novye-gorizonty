/* =========================================================================
   Новые Горизонты · секция «Корпоративы» (corporate) · владелец: tours

   Две колонки. Слева: заголовок, вкладки сезонов (Зимой / Летом) и
   содержимое вкладки: длительность и размер группы, что входит, что можно
   добавить, ценовые пакеты (самый выгодный на человека подсвечен).
   Справа: большое фото в скруглённой рамке с параллаксом, плавающие
   стеклянные плашки и вращающаяся печать.
   Переключение вкладок: перекрёстное затухание панелей, фото и плашек;
   data-season секции меняет акцентный цвет (он плавно перетекает через
   зарегистрированное CSS-свойство --corp-acc).
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var ICON = { winter: 'snowflake', summer: 'sun', all: 'compass' };
  var lastTab = null; // выбранная вкладка переживает перерисовку в предпросмотре админки

  function ic(name, o) { return NH.icon ? NH.icon(name, o) : ''; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function esc(v) { return u.esc(str(v)); }
  function list(v) {
    if (typeof v === 'string') v = v.split(/\r?\n|;/);
    return Array.isArray(v) ? v.map(str).filter(Boolean) : [];
  }
  function seasonOf(tab) { var id = str(tab && tab.id); return id === 'winter' || id === 'summer' ? id : 'all'; }
  function tabsOf(data) { return (Array.isArray(data.tabs) ? data.tabs : []).filter(u.isObj); }
  function labelOf(t, i) { return str(t.label) || str(t.title) || 'Вариант ' + (i + 1); }
  function pricesOf(t) {
    return (Array.isArray(t.prices) ? t.prices : []).filter(function (p) { return u.isObj(p) && (str(p.label) || str(p.value)); });
  }

  function initialTab(tabs, ctx) {
    if (lastTab != null && lastTab < tabs.length) return lastTab;
    var s = ctx && ctx.season, idx = 0;
    tabs.some(function (t, i) { if (str(t.id) === s) { idx = i; return true; } return false; });
    return idx;
  }

  /** Самый выгодный пакет: минимальная цена; при равенстве или неразборчивых ценах последний. */
  function bestIdx(prices) {
    if (prices.length < 2) return -1;
    var best = -1, bv = Infinity, ok = true;
    prices.forEach(function (p, i) {
      var v = typeof p.value === 'number' ? p.value : NaN;
      if (isNaN(v)) {
        var m = /(\d[\d\s ]*)(?:[.,](\d+))?/.exec(String(p.value == null ? '' : p.value));
        v = m ? parseFloat(m[1].replace(/[\s ]+/g, '') + (m[2] ? '.' + m[2] : '')) : NaN;
      }
      if (isNaN(v)) ok = false;
      else if (v <= bv) { bv = v; best = i; }
    });
    return ok ? best : prices.length - 1;
  }

  /* ---------- Левая колонка ---------- */
  function headHTML(data) {
    var eb = str(data.eyebrow), title = str(data.title), text = str(data.text);
    return '<div class="corp-head">' +
      (eb ? '<span class="eyebrow" data-reveal="up">' + esc(eb) + '</span>' : '') +
      '<h2 class="title corp-title' + (title ? '' : ' visually-hidden') + '" id="corporate-title"' + (title ? ' data-split="words"' : '') + '>' + esc(title || 'Корпоративы') + '</h2>' +
      (text ? '<p class="lead corp-text" data-reveal="up" data-reveal-delay="120">' + esc(text) + '</p>' : '') +
    '</div>';
  }

  function tabsHTML(tabs, act) {
    if (tabs.length < 2) return '';
    return '<div class="corp-tabs-wrap" data-reveal="up"><div class="corp-tabs" role="tablist" aria-label="Сезон">' +
      tabs.map(function (t, i) {
        var on = i === act;
        return '<button type="button" class="corp-tab" role="tab" id="corp-tab-' + i + '" aria-controls="corp-panel-' + i + '"' +
          ' aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-corp-tab="' + i + '">' +
          ic(ICON[seasonOf(t)]) + '<span>' + esc(labelOf(t, i)) + '</span></button>';
      }).join('') +
      '<span class="corp-tabs__ind" aria-hidden="true"></span></div></div>';
  }

  /** 'от 4 500 ₽' → приставка и знак рубля мельче основной цифры. */
  function valueHTML(v) {
    var m = /^((?:от|до)\s+)?(.*?)(\s*₽)?$/i.exec(v) || [];
    if (!m[1] && !m[3]) return u.esc(v);
    return (m[1] ? '<small>' + u.esc(m[1].trim()) + '</small> ' : '') + u.esc(m[2] || '') + (m[3] ? '<small class="corp-rub">₽</small>' : '');
  }
  function pricesHTML(prices) {
    var b = bestIdx(prices);
    return '<div class="corp-block"><p class="corp-label">Стоимость</p><ul class="corp-prices' + (prices.length === 1 ? ' corp-prices--one' : '') + '">' +
      prices.map(function (p, i) {
        var v = str(u.price(p.value)), best = i === b;
        return '<li class="corp-price' + (best ? ' is-best' : '') + '" style="--i:' + i + '" data-tilt="6">' +
          (best ? '<span class="corp-price__best">' + ic('sparkles') + 'Выгоднее всего</span>' : '') +
          (str(p.label) ? '<span class="corp-price__label">' + esc(p.label) + '</span>' : '') +
          (v ? '<span class="corp-price__value"><span>' + valueHTML(v) + '</span></span>' : '') +
          (str(p.note) ? '<span class="corp-price__note">' + esc(p.note) + '</span>' : '') +
        '</li>';
      }).join('') + '</ul></div>';
  }

  function panelHTML(t, i, on, data, multi) {
    var blocks = [];
    if (str(t.title)) blocks.push('<h3 class="corp-ptitle">' + esc(t.title) + '</h3>');
    var pills = [];
    if (str(t.duration)) pills.push('<li class="corp-pill">' + ic('clock') + '<span><span class="visually-hidden">Длительность: </span>' + esc(t.duration) + '</span></li>');
    if (str(t.group)) pills.push('<li class="corp-pill">' + ic('users') + '<span><span class="visually-hidden">Группа: </span>' + esc(t.group) + '</span></li>');
    if (pills.length) blocks.push('<ul class="corp-pills">' + pills.join('') + '</ul>');
    var inc = list(t.includes);
    if (inc.length) {
      blocks.push('<div class="corp-block"><p class="corp-label">Что входит</p><ul class="corp-list">' +
        inc.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>');
    }
    var opts = list(t.options);
    if (opts.length) {
      blocks.push('<div class="corp-block"><p class="corp-label">Можно добавить</p><ul class="corp-opts">' +
        opts.map(function (s) { return '<li>' + ic('plus') + '<span>' + esc(s) + '</span></li>'; }).join('') + '</ul></div>');
    }
    var prices = pricesOf(t);
    if (prices.length) blocks.push(pricesHTML(prices));
    else if (str(data.priceNote)) blocks.push('<p class="corp-note">' + ic('info') + '<span>' + esc(data.priceNote) + '</span></p>');

    var a11y = multi ? ' role="tabpanel" id="corp-panel-' + i + '" aria-labelledby="corp-tab-' + i + '" tabindex="0"' : '';
    return '<div class="corp-panel' + (on ? ' is-active' : '') + '" data-season="' + seasonOf(t) + '"' + a11y + (on ? '' : ' aria-hidden="true" inert') + '>' +
      blocks.map(function (b, n) { return '<div class="corp-anim" style="--i:' + n + '">' + b + '</div>'; }).join('') +
    '</div>';
  }

  function footHTML(data, ctx) {
    var cta = u.isObj(data.cta) ? data.cta : {}, text = str(cta.text), h = '';
    if (text) {
      var raw = str(cta.href) || '#lead', isLead = raw === '#lead';
      var href = isLead ? '#lead' : u.safeHref(raw), ext = /^https?:/i.test(href);
      h += '<a class="btn btn--primary btn--lg corp-cta" href="' + u.esc(href) + '"' +
        (isLead ? ' data-lead="' + esc(str(cta.lead) || 'Корпоратив') + '"' : '') +
        (ext ? ' target="_blank" rel="noopener"' : '') + ' data-magnetic="0.25">' +
        '<span>' + esc(text) + '</span>' + ic(ext ? 'external' : 'arrow-right') + '</a>';
    }
    var c = (ctx && ctx.content) || (NH.store && NH.store.content) || {};
    var phones = u.get(c, 'contacts.phones', []);
    var ph = (Array.isArray(phones) ? phones : []).filter(function (p) { return p && u.digits(p.number).length >= 10; })[0];
    if (ph) {
      var num = u.formatPhone(ph.number);
      h += '<a class="btn btn--glass btn--lg corp-call" href="' + u.esc(u.phoneHref(ph.number)) + '" aria-label="Позвонить ' + esc(num) + '">' +
        ic('phone') + '<span>' + esc(num) + '</span></a>';
    }
    return h ? '<div class="corp-foot" data-reveal="up">' + h + '</div>' : '';
  }

  /* ---------- Правая колонка ---------- */
  function badgeHTML(pos, icon, val, label) {
    return '<div class="corp-badge corp-badge--' + pos + '"><span class="corp-badge__ic">' + ic(icon) + '</span>' +
      '<span class="corp-badge__txt"><b>' + esc(val) + '</b><small>' + label + '</small></span></div>';
  }
  function stampHTML(t, i) {
    var word = (labelOf(t, i) + ' · корпоратив · ').toUpperCase();
    return '<div class="corp-stamp"><svg viewBox="0 0 120 120" focusable="false">' +
      '<defs><path id="corp-ring-' + i + '" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/></defs>' +
      '<text><textPath href="#corp-ring-' + i + '" xlink:href="#corp-ring-' + i + '" textLength="282" lengthAdjust="spacing">' + u.esc(word + word) + '</textPath></text>' +
      '</svg><span class="corp-stamp__ic">' + ic(ICON[seasonOf(t)]) + '</span></div>';
  }
  function mediaHTML(tabs, act) {
    var figs = tabs.map(function (t, i) {
      var s = seasonOf(t), ref = str(t.image), kind = ref ? NH.media.kind(ref) : 'empty', url = ref ? NH.media.url(ref) : '';
      var inner;
      if (url && kind === 'image') {
        inner = '<div class="corp-par" data-parallax="0.08"><img src="' + u.esc(url) + '" alt="' + esc(t.title || labelOf(t, i)) + '" loading="lazy" decoding="async"></div>';
      } else if (url && kind === 'video') {
        inner = '<div class="corp-par" data-parallax="0.08"><video src="' + u.esc(url) + '" muted loop playsinline preload="metadata"' + (NH.motion === 'full' ? ' autoplay' : '') + ' aria-hidden="true"></video></div>';
      } else {
        inner = '<div class="corp-art" aria-hidden="true">' + ic(ICON[s]) + '</div>';
      }
      var ph = url ? NH.media.badge(ref) : '';
      return '<figure class="corp-fig' + (i === act ? ' is-active' : '') + '" data-season="' + s + '">' + inner + ph + '</figure>';
    }).join('');
    var stats = tabs.map(function (t, i) {
      var b = '';
      if (str(t.group)) b += badgeHTML('a', 'users', t.group, 'Группа');
      if (str(t.duration)) b += badgeHTML('b', 'clock', t.duration, 'Длительность');
      b += stampHTML(t, i);
      return '<div class="corp-stats' + (i === act ? ' is-active' : '') + '" aria-hidden="true">' + b + '</div>';
    }).join('');
    return '<div class="corp-media" data-reveal="zoom"><div class="corp-stage">' +
      '<div class="corp-glow" aria-hidden="true"></div>' +
      '<div class="corp-frame">' + figs + '<span class="corp-frame__sheen" aria-hidden="true"></span></div>' +
      stats + '</div></div>';
  }

  /* ---------- Регистрация секции ---------- */
  NH.sections.corporate = {
    render: function (data, ctx) {
      data = u.isObj(data) ? data : {};
      var tabs = tabsOf(data), act = tabs.length ? initialTab(tabs, ctx) : -1;
      var multi = tabs.length > 1;
      return '<div class="container"><div class="corp-grid' + (tabs.length ? '' : ' corp-grid--solo') + '">' +
        headHTML(data) +
        tabsHTML(tabs, act) +
        (tabs.length ? '<div class="corp-panels" data-reveal="up">' + tabs.map(function (t, i) { return panelHTML(t, i, i === act, data, multi); }).join('') + '</div>' : '') +
        footHTML(data, ctx) +
        (tabs.length ? mediaHTML(tabs, act) : '') +
      '</div></div>';
    },

    mount: function (el, data) {
      data = u.isObj(data) ? data : {};
      var T = tabsOf(data);
      var btns = u.qsa('[data-corp-tab]', el), panels = u.qsa('.corp-panel', el);
      var figs = u.qsa('.corp-fig', el), stats = u.qsa('.corp-stats', el);
      var tablist = el.querySelector('.corp-tabs'), ind = el.querySelector('.corp-tabs__ind');
      var offs = [], alive = true, cur = 0, hAnim = null;
      offs.push(function () { if (hAnim) { try { hAnim.cancel(); } catch (e) { /* noop */ } } });
      panels.forEach(function (p, i) { if (p.classList.contains('is-active')) cur = i; });
      el.setAttribute('data-season', T[cur] ? seasonOf(T[cur]) : 'winter');

      function moveInd() {
        var b = btns[cur];
        if (!ind || !b || !alive) return;
        ind.style.setProperty('--x', b.offsetLeft + 'px');
        ind.style.setProperty('--w', b.offsetWidth + 'px');
      }
      function setOn(nodes, i) { nodes.forEach(function (n, k) { n.classList.toggle('is-active', k === i); }); }
      function select(i, focus) {
        if (i === cur || i < 0 || i >= panels.length) return;
        cur = i; lastTab = i;
        var box = el.querySelector('.corp-panels'), h0 = box ? box.offsetHeight : 0;
        btns.forEach(function (b, k) { var on = k === i; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
        panels.forEach(function (p, k) {
          var on = k === i;
          p.classList.toggle('is-active', on);
          if (on) { p.removeAttribute('aria-hidden'); p.removeAttribute('inert'); }
          else { p.setAttribute('aria-hidden', 'true'); p.setAttribute('inert', ''); }
        });
        setOn(figs, i); setOn(stats, i);
        el.setAttribute('data-season', T[i] ? seasonOf(T[i]) : 'winter');
        moveInd();
        // высота блока панелей плавно перетекает к высоте новой панели
        var h1 = box ? box.offsetHeight : 0;
        if (box && h0 && h1 && Math.abs(h1 - h0) > 2 && box.animate && NH.motion !== 'off') {
          if (hAnim) { try { hAnim.cancel(); } catch (e) { /* noop */ } }
          hAnim = box.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' });
          hAnim.onfinish = function () { hAnim = null; };
        }
        if (focus && btns[i]) btns[i].focus();
      }

      btns.forEach(function (b) {
        offs.push(u.on(b, 'click', function () { select(+b.getAttribute('data-corp-tab')); }));
      });
      if (tablist) {
        offs.push(u.on(tablist, 'keydown', function (e) {
          var n = btns.length, i;
          if (e.key === 'ArrowRight') i = (cur + 1) % n;
          else if (e.key === 'ArrowLeft') i = (cur - 1 + n) % n;
          else if (e.key === 'Home') i = 0;
          else if (e.key === 'End') i = n - 1;
          else return;
          e.preventDefault();
          select(i, true);
        }));
        moveInd();
        var raf = w.requestAnimationFrame(function () { if (alive) tablist.classList.add('is-ready'); });
        offs.push(function () { w.cancelAnimationFrame(raf); });
        if ('ResizeObserver' in w) {
          var ro = new ResizeObserver(moveInd);
          ro.observe(tablist);
          offs.push(function () { ro.disconnect(); });
        }
        if (d.fonts && d.fonts.ready && d.fonts.ready.then) d.fonts.ready.then(moveInd, function () {});
      }

      /* Цены и списки появляются каскадом, когда панель впервые попала в кадр
         (до этого их прячет CSS только при работающем JS: html.motion-*). */
      var pnl = el.querySelector('.corp-panels');
      if (pnl) {
        if (NH.isPreview || NH.motion === 'off') pnl.classList.add('is-seen');
        else offs.push(u.inView(pnl, function () { pnl.classList.add('is-seen'); }, { threshold: 0.12 }));
      }

      /* Объём за курсором: рамка слегка поворачивается, плашки смещаются на разную глубину */
      var stage = el.querySelector('.corp-stage');
      if (stage && NH.motion === 'full' && !u.isTouch()) {
        var tx = 0, ty = 0, cx = 0, cy = 0, rafId = 0;
        var loop = function () {
          cx += (tx - cx) * 0.09; cy += (ty - cy) * 0.09;
          stage.style.setProperty('--px', cx.toFixed(3));
          stage.style.setProperty('--py', cy.toFixed(3));
          rafId = (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) ? w.requestAnimationFrame(loop) : 0;
        };
        var kick = function () { if (!rafId) rafId = w.requestAnimationFrame(loop); };
        offs.push(u.on(stage, 'pointermove', function (e) {
          var r = stage.getBoundingClientRect();
          if (!r.width || !r.height) return;
          tx = u.clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
          ty = u.clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
          kick();
        }));
        offs.push(u.on(stage, 'pointerleave', function () { tx = 0; ty = 0; kick(); }));
        offs.push(function () { if (rafId) w.cancelAnimationFrame(rafId); });
      }

      return function () {
        alive = false;
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      };
    }
  };
})(window, document, window.NH);
