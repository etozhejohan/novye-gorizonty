/* =========================================================================
   Новые Горизонты · первый экран (владелец: hero)
   Фон (sections.hero.bg.type):
     'image' — фото с медленным наездом (Ken Burns), параллаксом от мыши и
               прокрутки и живыми эффектами поверх: сияние, снег зимой или
               тёплая пыль летом, свет за курсором;
     'scene' — анимированный пейзаж NH.HorizonScene;
     'video' — фоновое видео (без звука) с теми же эффектами.
   Контент: надзаголовок, крупный заголовок с градиентом и побуквенным
   появлением, лид с меняющимися словами, текст, две кнопки, чипы, карточка
   «Ближайший выезд» с обратным отсчётом, переключатель «Зима / Лето»,
   подсказка прокрутки. Появление синхронизировано с уходом прелоадера.
   Событие: NH.emit('hero:season', 'winter'|'summer') при смене сезона.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.sections) return;
  var u = NH.u;

  var IMG = 'assets/img/photo/';
  /* Точка фокуса встроенных иллюстраций на узком экране (если нет мобильной версии). */
  var FOCUS_M = {};
  FOCUS_M[IMG + 'hero.webp'] = '66% 50%';
  FOCUS_M[IMG + 'summer-hero.webp'] = '76% 50%';

  function str(v) { return v == null ? '' : String(v).trim(); }
  function esc(s) { return u.esc(s); }
  function icon(n, cls) { return NH.icon ? NH.icon(n, cls ? { cls: cls } : null) : ''; }
  function day0(dt) { return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function chars(s) { return Array.from ? Array.from(s) : String(s).split(''); }

  /* ---------- Данные ---------- */
  function initialSeason(data, ctx) {
    var s = str(data.scene);
    if (s === 'winter' || s === 'summer') return s;
    return (ctx && ctx.season === 'summer') ? 'summer' : 'winter';
  }

  function bgOf(data, motion) {
    var bg = u.isObj(data.bg) ? data.bg : {};
    var type = ['image', 'scene', 'video'].indexOf(bg.type) >= 0 ? bg.type : 'image';
    var o = { type: type, image: str(bg.image), imageMobile: str(bg.imageMobile), imageSummer: str(bg.imageSummer), video: str(bg.video) };
    if (type === 'video') {
      var ok = !!(o.video && NH.media.kind(o.video) === 'video' && NH.media.url(o.video));
      var hasImg = !!(o.image || o.imageSummer);
      // ссылка на Rutube/VK не годится для фона; в щадящем режиме вместо видео постер
      if (!ok) o.type = hasImg ? 'image' : 'scene';
      else if (motion !== 'full' && hasImg) o.type = 'image';
    }
    if (o.type === 'image' && !o.image && !o.imageSummer) o.type = 'scene';
    return o;
  }

  /** Фото для сезона: своё или фото другого сезона с цветовой тонировкой. */
  function photoFor(bg, s) {
    if (s === 'summer') return bg.imageSummer ? { ref: bg.imageSummer, mob: '', tint: '' } : { ref: bg.image, mob: bg.imageMobile, tint: 'warm' };
    return bg.image ? { ref: bg.image, mob: bg.imageMobile, tint: '' } : { ref: bg.imageSummer, mob: '', tint: 'cool' };
  }

  /** Ближайший опубликованный выезд, который ещё не начался (или стартует сегодня). */
  function nextTour(c) {
    var items = u.get(c, 'sections.tours.items', []);
    if (!Array.isArray(items)) return null;
    var t0 = day0(new Date()), best = null;
    items.forEach(function (it) {
      if (!u.isObj(it) || it.published === false || !str(it.title)) return;
      var s = u.parseDate(str(it.date));
      if (!s || day0(s) < t0) return;
      if (!best || s < best.s) best = { it: it, s: s };
    });
    return best;
  }
  function startAt(it, s) {
    var m = /(\d{1,2})[:.](\d{2})/.exec(str(it.time));
    var h = m ? +m[1] : 0, mi = m ? +m[2] : 0;
    if (h > 23 || mi > 59) { h = 0; mi = 0; }
    return new Date(s.getFullYear(), s.getMonth(), s.getDate(), h, mi, 0, 0);
  }
  function isNum(v) { return typeof v === 'number' ? isFinite(v) : /^\s*\d+(\.\d+)?\s*$/.test(str(v)); }

  /* ---------- Разметка ---------- */
  function photoHTML(ph, season, current) {
    var url = NH.media.url(ph.ref), murl = ph.mob ? NH.media.url(ph.mob) : '';
    if (!url) return '';
    var pos = !murl && FOCUS_M[ph.ref] ? ' style="--pos-m:' + FOCUS_M[ph.ref] + '"' : '';
    var img = '<img class="hero-photo__img" alt="" decoding="async" draggable="false"' +
      (current ? ' src="' + esc(url) + '" fetchpriority="high" data-critical' : ' data-src="' + esc(url) + '"') + '>';
    var media = murl
      ? '<picture class="hero-photo__pic"><source media="(max-width: 760px)" ' + (current ? 'srcset' : 'data-srcset') + '="' + esc(murl) + '">' + img + '</picture>'
      : img;
    return '<div class="hero-photo' + (current ? ' is-on' : '') + (ph.tint ? ' hero-photo--' + ph.tint : '') + (murl ? ' has-mobile' : '') + '" data-photo="' + season + '"' + pos + '>' + media + '</div>';
  }

  function bgHTML(bg, season, motion) {
    var full = motion === 'full';
    if (bg.type === 'scene') return '<canvas class="hero-scene" aria-hidden="true"></canvas>';
    var media = '';
    if (bg.type === 'video') {
      var poster = NH.media.url(bg.image || bg.imageSummer);
      media = '<video class="hero-video" src="' + esc(NH.media.url(bg.video)) + '"' + (poster ? ' poster="' + esc(poster) + '"' : '') +
        ' muted loop playsinline preload="auto"' + (full ? ' autoplay' : '') + ' aria-hidden="true" tabindex="-1" disablepictureinpicture></video>';
    } else {
      var other = season === 'winter' ? 'summer' : 'winter';
      media = photoHTML(photoFor(bg, season), season, true) + photoHTML(photoFor(bg, other), other, false);
    }
    return '<div class="hero-media"><div class="hero-stage">' + media + '</div></div>' +
      '<div class="hero-aura"></div>' +
      (full ? '<canvas class="hero-fx" aria-hidden="true"></canvas>' : '');
  }

  function titleHTML(t, full) {
    var words = t.split(/\s+/).filter(Boolean);
    if (!words.length) return '';
    var gi = words.length - 1;
    if (!full) return words.map(function (wd, i) { return i === gi ? '<span class="hero-grad">' + esc(wd) + '</span>' : esc(wd); }).join(' ');
    var ci = 0;
    var art = words.map(function (wd, i) {
      var inner = chars(wd).map(function (ch) { return '<span class="hero-ch" style="--i:' + (ci++) + '">' + esc(ch) + '</span>'; }).join('');
      return '<span class="hero-w' + (i === gi ? ' hero-w--grad' : '') + '">' + inner + '</span>';
    }).join(' ');
    return '<span class="visually-hidden">' + esc(t) + '</span><span class="hero-title__art" aria-hidden="true">' + art + '</span>';
  }
  function titleFit(t) {
    var words = t.split(/\s+/).filter(Boolean), longest = 0, total = t.length;
    words.forEach(function (wd) { longest = Math.max(longest, chars(wd).length); });
    var f = Math.min(1, 10 / Math.max(1, longest));
    if (total > 34) f *= .72; else if (total > 24) f *= .84;
    return Math.max(.42, f).toFixed(3);
  }

  function leadHTML(data, motion) {
    var lead = str(data.lead);
    var rot = (Array.isArray(data.rotating) ? data.rotating : []).map(str).filter(Boolean);
    if (!lead && !rot.length) return '';
    var rotHTML = '', sr = '';
    if (rot.length === 1 || (rot.length && motion === 'off')) {
        rotHTML = '<span class="hero-rot hero-rot--static"><span class="hero-rot__w is-on">' + esc(rot.length > 1 ? 'круглый год' : rot[0]) + '</span></span>';
    } else if (rot.length) {
      var split = motion === 'full';
      rotHTML = '<span class="hero-rot' + (split ? '' : ' hero-rot--fade') + '" aria-hidden="true">' + rot.map(function (r, i) {
        var inner = split
            ? r.split(/\s+/).map(function (word, k) { return '<span class="hero-rot__c" style="--i:' + (k * 3) + '">' + esc(word) + '</span>'; }).join(' ')
          : esc(r);
        return '<span class="hero-rot__w' + (i === 0 ? ' is-on' : '') + '">' + inner + '</span>';
      }).join('') + '</span>';
      sr = '<span class="visually-hidden">' + (lead ? ': ' : '') + esc(rot.join(', ')) + '</span>';
    }
    return '<p class="hero-lead hero-a" style="--d:620ms">' + (lead ? '<span class="hero-lead__static">' + esc(lead) + '</span> ' : '') + rotHTML + sr + '</p>';
  }

  function ctaHTML(c, cls, ic, ctx) {
    if (!u.isObj(c) || !str(c.text)) return '';
    var href = u.safeHref(str(c.href) || '#lead');
    if (href.charAt(0) === '#' && href !== '#lead' && ctx && ctx.link) href = ctx.link(href);
    var ext = /^https?:/i.test(href);
    return '<a class="btn btn--lg ' + cls + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + ' data-magnetic="0.28">' +
      '<span>' + esc(c.text) + '</span>' + (ic ? icon(ic) : '') + '</a>';
  }

  function chipsHTML(data) {
    var chips = (Array.isArray(data.chips) ? data.chips : []).filter(function (c) { return u.isObj(c) && str(c.text); });
    if (!chips.length) return '';
    return '<ul class="hero-chips hero-a" style="--d:1000ms">' + chips.map(function (c, i) {
      return '<li class="chip hero-chip" style="--ci:' + i + '">' + (str(c.icon) ? icon(str(c.icon)) : '') + '<span>' + esc(c.text) + '</span></li>';
    }).join('') + '</ul>';
  }

  function nextHTML(data, ctx) {
    if (data.showNext === false) return '';
    var nt = nextTour(ctx.content);
    if (!nt) return '';
    var it = nt.it;
    var toursOn = NH.render && NH.render.visible ? NH.render.visible(ctx.content).indexOf('tours') >= 0 : true;
    var when = u.dateRange(it.date, it.dateEnd);
    var t1 = /(\d{1,2}[:.]\d{2})/.exec(str(it.time));
    if (when && t1 && !str(it.dateEnd)) when += ', ' + t1[1].replace('.', ':');
    var price = isNum(it.price) && +it.price > 0 ? u.price(+it.price) : str(it.price);
    var note = str(it.priceNote);
    var season = it.season === 'summer' || it.season === 'winter' ? it.season : u.season(nt.s);
    var target = startAt(it, nt.s), tl = u.timeLeft(target);
    var pay = '';
    try { if (NH.pay && NH.pay.can && NH.pay.button && NH.pay.can(it, 'tour')) pay = NH.pay.button(it, 'tour', { cls: 'btn--sm hero-next__pay' }); } catch (e) { pay = ''; }
    var link = toursOn
      ? '<a class="hero-next__link" href="' + esc(ctx.link ? ctx.link('#tours') : '#tours') + '"><span>Все выезды</span>' + icon('arrow-right') + '</a>'
      : '<a class="hero-next__link" href="#lead" data-lead="' + esc(it.title) + '"><span>Записаться</span>' + icon('arrow-right') + '</a>';
    var timer = tl.total > 0
      ? '<div class="hero-timer" role="timer" data-target="' + (+target) + '">' +
          '<span class="visually-hidden">До старта ' + tl.d + ' ' + u.plural(tl.d, ['день', 'дня', 'дней']) + ' ' + tl.h + ' ' + u.plural(tl.h, ['час', 'часа', 'часов']) + '</span>' +
          '<span class="hero-timer__cell" aria-hidden="true"><b data-u="d">' + tl.d + '</b><small>' + u.plural(tl.d, ['день', 'дня', 'дней']) + '</small></span>' +
          '<span class="hero-timer__cell" aria-hidden="true"><b data-u="h">' + pad2(tl.h) + '</b><small>ч</small></span>' +
          '<span class="hero-timer__cell" aria-hidden="true"><b data-u="m">' + pad2(tl.m) + '</b><small>мин</small></span>' +
          '<span class="hero-timer__cell" aria-hidden="true"><b data-u="s">' + pad2(tl.s) + '</b><small>сек</small></span>' +
        '</div>'
      : '<div class="hero-timer is-now"><span class="hero-timer__now">' + icon('zap') + 'Старт сегодня</span></div>';
    var priceHTML = price
      ? '<div class="hero-next__price"><span class="price">' + esc(price) + '</span>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</div>'
      : (note ? '<div class="hero-next__price"><small class="hero-next__note">' + esc(note) + '</small></div>' : '');
    return '<aside class="hero-aside hero-a" style="--d:1240ms" aria-label="Ближайший выезд">' +
      '<div class="hero-next" data-season="' + season + '" data-spotlight>' +
        '<div class="hero-next__top">' +
          '<span class="hero-next__label"><i class="hero-next__pulse" aria-hidden="true"></i>Ближайший выезд</span>' +
          (when ? '<span class="hero-next__when">' + icon('calendar') + esc(when) + '</span>' : '') +
        '</div>' +
        '<p class="hero-next__title">' + esc(it.title) + '</p>' +
        '<div class="hero-next__row">' + timer + priceHTML + '</div>' +
        '<div class="hero-next__actions">' + pay + link + '</div>' +
      '</div>' +
    '</aside>';
  }

  function seasonSwitchHTML(season) {
    function b(s, ic, label) {
      return '<button type="button" class="hero-season__btn" data-set-season="' + s + '" aria-pressed="' + (s === season) + '">' + icon(ic) + '<span class="hero-season__txt">' + label + '</span></button>';
    }
    return '<div class="hero-season hero-a" style="--d:1120ms" role="group" aria-label="Сезон на первом экране">' +
      '<span class="hero-season__thumb" aria-hidden="true"></span>' + b('winter', 'snowflake', 'Зима') + b('summer', 'sun', 'Лето') + '</div>';
  }

  function scrollHTML(ctx) {
    var ids = NH.render && NH.render.visible ? NH.render.visible(ctx.content).filter(function (id) { return NH.sections[id]; }) : [];
    var i = ids.indexOf('hero'), next = i >= 0 ? ids[i + 1] : ids[0];
    if (!next || next === 'hero') return '';
    return '<a class="hero-scroll hero-a" style="--d:1180ms" href="#' + esc(next) + '" aria-label="Листайте к следующему разделу">' +
      '<span class="hero-scroll__mouse" aria-hidden="true"><i></i></span><span class="hero-scroll__txt" aria-hidden="true">Листайте</span></a>';
  }

  function badgesHTML(bg) {
    if (bg.type !== 'image' || !NH.media.badge) return '';
    var bw = NH.media.badge(photoFor(bg, 'winter').ref), bs = NH.media.badge(photoFor(bg, 'summer').ref);
    if (!bw && !bs) return '';
    return '<div class="hero-badges">' + (bw ? '<span class="hero-badge" data-for="winter">' + bw + '</span>' : '') + (bs ? '<span class="hero-badge" data-for="summer">' + bs + '</span>' : '') + '</div>';
  }

  /* =========================================================================
     Эффекты поверх фото/видео: сияние, снег / пыль, свет за курсором
     ========================================================================= */
  function Overlay(canvas, season, opts) {
    var FX = NH.HorizonFX;
    this.cv = canvas; this.ctx = canvas.getContext('2d');
    this.mob = u.isMobile();
    this.pal = FX.palettes();
    this.aur = new FX.Aurora({ count: 3, seed: 5, scale: .2, step: this.mob ? 2 : 1, top: .07 });
    this.fc = 0;
    this.parts = new FX.Particles({ kind: season === 'summer' ? 'dust' : 'snow', density: this.mob ? .75 : 1, max: this.mob ? 70 : 150, min: 24 });
    this.mix = season === 'summer' ? 1 : 0; this.target = this.mix;
    this.video = !!(opts && opts.video);
    this.lx = -1; this.ly = -1;
    this.W = 0; this.H = 0; this.dpr = 1;
    this.resize();
  }
  Overlay.prototype.resize = function () {
    var W = Math.round(this.cv.clientWidth), H = Math.round(this.cv.clientHeight);
    if (!W || !H || !this.ctx) return;
    // Мягкое сияние не требует полноразмерного буфера на экранах Retina.
    var dpr = Math.min(NH.HorizonFX.dprCap(1), this.mob ? 1 : 1.25, 1152 / W);
    if (W === this.W && H === this.H && dpr === this.dpr) return;
    this.W = W; this.H = H; this.dpr = dpr;
    this.cv.width = Math.round(W * dpr); this.cv.height = Math.round(H * dpr);
    this.aur.resize(W, H); this.parts.resize(W, H);
  };
  Overlay.prototype.setSeason = function (s) { this.target = s === 'summer' ? 1 : 0; this.parts.setKind(s === 'summer' ? 'dust' : 'snow'); };
  Overlay.prototype.render = function (dt, t, ptr, mx, my, rdt) {
    var x = this.ctx, W = this.W, H = this.H, FX = NH.HorizonFX;
    if (!x || !W) return;
    this.mix += (this.target - this.mix) * Math.min(1, (rdt || dt) * 2.2);
    if (Math.abs(this.target - this.mix) < .002) this.mix = this.target;
    var m = this.mix, PW = this.pal.winter, PS = this.pal.summer;
    var key = this.aur.key;
    this.aur.setColors([0, 1, 2].map(function (i) { return FX.mix(PW.aurora[i], PS.aurora[i], m); }));
    // сияние плывёт медленно: буфер перерисовывается раз в 3 кадра (и сразу при смене цвета)
    this.fc = (this.fc + 1) % 3;
    if (this.fc === 0 || key !== this.aur.key || !this.drawn) { this.aur.render(t, 1); this.drawn = true; }
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    x.clearRect(0, 0, W, H);
    // сияние в верхней части неба
    this.aur.draw(x, -mx * 12, -my * 8, W, H * .82, (this.video ? .4 : .62) * (1 - m) + .4 * m, 'lighter');
    // свет за курсором (на сенсорных экранах медленно блуждает сам)
    var tx = ptr.on ? ptr.x : W * (.66 + .16 * Math.sin(t * .11)), ty = ptr.on ? ptr.y : H * (.32 + .1 * Math.sin(t * .17 + 1));
    if (this.lx < 0) { this.lx = tx; this.ly = ty; }
    var k = Math.min(1, dt * (ptr.on ? 5 : 1.5));
    this.lx += (tx - this.lx) * k; this.ly += (ty - this.ly) * k;
    var R = Math.max(W, H) * (this.mob ? .5 : .3);
    x.globalCompositeOperation = 'lighter';
    if (m < 1) { x.globalAlpha = .2 * (1 - m); x.drawImage(FX.glow(PW.light), this.lx - R, this.ly - R, R * 2, R * 2); }
    if (m > 0) { x.globalAlpha = .24 * m; x.drawImage(FX.glow(PS.light), this.lx - R, this.ly - R, R * 2, R * 2); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    // снег / пыль с глубиной
    this.parts.update(dt, t, ptr);
    this.parts.draw(x, -mx * 28, -my * 18, t, 1);
  };

  /* =========================================================================
     Модуль секции
     ========================================================================= */
  NH.sections.hero = {
    render: function (data, ctx) {
      data = data || {};
      ctx = ctx || {};
      var motion = u.reducedMotion() ? 'off' : ctx.motion || NH.motion || 'full', full = motion === 'full';
      var season = initialSeason(data, ctx), bg = bgOf(data, motion);
      var brand = u.get(ctx.content, 'brand.name', '');
      var title = str(data.title) || str(brand);
      var demo = '<p class="demo-badge">Демонстрационная версия</p>';
      var eyebrow = str(data.eyebrow) ? '<p class="eyebrow hero-eyebrow hero-a" style="--d:80ms">' + esc(data.eyebrow) + '</p>' : '';
      var h1 = title ? '<h1 id="hero-title" class="hero-title' + (full ? '' : ' hero-a') + '" style="--fit:' + titleFit(title) + ';--d:200ms">' + titleHTML(title, full) + '</h1>' : '<h1 id="hero-title" class="visually-hidden">' + esc(brand) + '</h1>';
      var text = str(data.text) ? '<p class="hero-text hero-a" style="--d:760ms">' + u.nl2br(str(data.text)) + '</p>' : '';
      var ctas = ctaHTML(data.ctaPrimary, 'btn--primary hero-cta', 'arrow-right', ctx) + ctaHTML(data.ctaSecondary, 'btn--glass hero-cta hero-cta--2', '', ctx);
      var foot = scrollHTML(ctx) + seasonSwitchHTML(season);
      return '<div class="hero hero--' + bg.type + '" data-bg="' + bg.type + '" data-season="' + season + '">' +
        '<div class="hero-bg" aria-hidden="true">' + bgHTML(bg, season, motion) + '<div class="hero-scrim"></div></div>' +
        badgesHTML(bg) +
        '<div class="hero-inner container container--wide">' +
          '<div class="hero-content">' +
            demo + eyebrow + h1 + leadHTML(data, motion) + text +
            (ctas ? '<div class="hero-ctas hero-a" style="--d:880ms">' + ctas + '</div>' : '') +
            chipsHTML(data) +
          '</div>' +
          '<div class="hero-foot">' +
            '<div class="hero-foot__left">' + foot + '</div>' +
            nextHTML(data, ctx) +
          '</div>' +
        '</div>' +
      '</div>';
    },

    mount: function (el, data, ctx) {
      var root = el.querySelector('.hero');
      if (!root) return function () {};
      var motion = u.reducedMotion() ? 'off' : NH.motion || 'full', full = motion === 'full';
      var touch = u.isTouch();
      var bgType = root.getAttribute('data-bg');
      var alive = true, offs = [], timers = [], intervals = [];
      var S = { season: root.getAttribute('data-season') || 'winter', tx: 0, ty: 0, mx: 0, my: 0, sy: w.scrollY || 0, h: 1, top: 0, inView: true, raf: 0, last: 0, vars: '', swap: 0, ptr: { x: 0, y: 0, on: false, r: 140 } };
      var overlay = null, scene = null, video = root.querySelector('video.hero-video');
      function later(fn, ms) { var t = setTimeout(function () { if (alive) fn(); }, ms); timers.push(t); return t; }

      /* --- размеры --- */
      function measure() { var r = root.getBoundingClientRect(); S.h = r.height || w.innerHeight; S.top = r.top + (w.scrollY || 0); }
      function measureTitle() {
        u.qsa('.hero-w--grad', root).forEach(function (wd) {
          wd.style.setProperty('--tw', wd.offsetWidth + 'px');
          wd.style.setProperty('--th', wd.offsetHeight + 'px');
          u.qsa('.hero-ch', wd).forEach(function (ch) { ch.style.setProperty('--cx', ch.offsetLeft + 'px'); ch.style.setProperty('--cy', ch.offsetTop + 'px'); });
        });
      }
      measure(); measureTitle();
      if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (alive) { measureTitle(); measure(); } });
      offs.push(u.on(w, 'resize', u.debounce(function () { if (!alive) return; measure(); measureTitle(); if (overlay) overlay.resize(); }, 160)));

      /* --- фон --- */
      if (bgType === 'scene' && NH.HorizonScene) {
        var sc = root.querySelector('.hero-scene');
        if (sc) { try { scene = new NH.HorizonScene(sc, { season: S.season, interactive: !touch, quality: u.isMobile() ? .8 : 1, motion: motion }); scene.start(); } catch (e) { console.error('[NH] hero scene', e); scene = null; } }
      }
      if ((bgType === 'image' || bgType === 'video') && full && NH.HorizonFX) {
        var fc = root.querySelector('.hero-fx');
        if (fc && fc.getContext) { try { overlay = new Overlay(fc, S.season, { video: bgType === 'video' }); root.classList.add('has-fx'); } catch (e) { console.error('[NH] hero fx', e); overlay = null; } }
      }
      function playVideo() { if (!video || !full) return; video.muted = true; var p = video.play && video.play(); if (p && p.catch) p.catch(function () { /* автозапуск запрещён: остаётся постер */ }); }

      /* --- цикл кадра: параллакс + эффекты --- */
      function tick(now) {
        S.raf = 0;
        if (!alive) return;
        var dt = S.last ? Math.min(.05, (now - S.last) / 1000) : .016;
        S.last = now;
        var k = Math.min(1, dt * 3.2);
        S.mx += (S.tx - S.mx) * k; S.my += (S.ty - S.my) * k;
        var sp = u.clamp(((S.sy || 0) - S.top) / Math.max(1, S.h), 0, 1);
        var vars = S.mx.toFixed(3) + '|' + S.my.toFixed(3) + '|' + sp.toFixed(3);
        if (vars !== S.vars) {
          S.vars = vars;
          root.style.setProperty('--hx', S.mx.toFixed(3));
          root.style.setProperty('--hy', S.my.toFixed(3));
          root.style.setProperty('--hs', sp.toFixed(3));
        }
        if (scene) scene.setScroll(Math.max(0, S.sy - S.top));
        // переходы (смена сезона) идут по реальному времени, физика частиц по ограниченному шагу
        // Один слой частиц за раз. Параллакс остаётся плавным, сияние обновляем до 30 раз в секунду.
        var drawSky = overlay && !(NH.ny && NH.ny.isOn());
        if (drawSky && (!S.lastReal || now - S.lastReal >= 32)) {
          var rdt = S.lastReal ? Math.min(.25, (now - S.lastReal) / 1000) : .033;
          S.lastReal = now;
          overlay.render(Math.min(.06, rdt), now / 1000, S.ptr, S.mx, S.my, rdt);
        }
        var busy = drawSky || Math.abs(S.tx - S.mx) > .002 || Math.abs(S.ty - S.my) > .002;
        if (busy) schedule(); else { S.last = 0; S.lastReal = 0; }
      }
      function schedule() { if (full && alive && !S.raf && S.inView && !d.hidden) S.raf = w.requestAnimationFrame(tick); }
      function onVis() {
        var on = S.inView && !d.hidden;
        if (video) { if (on) playVideo(); else { try { video.pause(); } catch (e) { /* noop */ } } }
        if (scene) { if (on) scene.start(); else scene.stop(); }
        if (!on && S.raf) { w.cancelAnimationFrame(S.raf); S.raf = 0; S.last = 0; }
        schedule();
      }
      if ('IntersectionObserver' in w) {
        var io = new IntersectionObserver(function (en) { S.inView = en[0].isIntersecting; onVis(); }, { threshold: 0 });
        io.observe(root); offs.push(function () { io.disconnect(); });
      }
      offs.push(u.on(d, 'visibilitychange', onVis));
      offs.push(NH.on('ny', onVis));
      if (full) {
        offs.push(u.on(w, 'scroll', function () { S.sy = w.scrollY || 0; schedule(); }, { passive: true }));
        if (!touch) {
          offs.push(u.on(w, 'pointermove', function (e) {
            if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
            var iw = w.innerWidth || 1, ih = w.innerHeight || 1;
            S.tx = u.clamp((e.clientX / iw - .5) * 2, -1, 1);
            S.ty = u.clamp((e.clientY / ih - .5) * 2, -1, 1);
            S.ptr.x = e.clientX; S.ptr.y = e.clientY + (w.scrollY || 0) - S.top; S.ptr.on = true;
            schedule();
          }, { passive: true }));
          offs.push(u.on(d.documentElement, 'mouseleave', function () { S.ptr.on = false; S.tx = 0; S.ty = 0; schedule(); }));
        }
      }
      onVis();

      /* --- меняющиеся слова --- */
      var rotTimer = 0;
      function startRotator() {
        var box = root.querySelector('.hero-rot:not(.hero-rot--static)');
        if (!box || rotTimer) return;
        var words = u.qsa('.hero-rot__w', box);
        if (words.length < 2) return;
        var i = 0;
        rotTimer = setInterval(function () {
          if (!alive || !S.inView || d.hidden) return;
          var cur = words[i]; i = (i + 1) % words.length; var nx = words[i];
          cur.classList.remove('is-on'); cur.classList.add('is-out');
          nx.classList.remove('is-out'); nx.classList.add('is-on');
          later(function () { cur.classList.remove('is-out'); }, 900);
        }, motion === 'full' ? 3000 : 3600);
        intervals.push(rotTimer);
      }

      /* --- обратный отсчёт --- */
      var timerEl = root.querySelector('.hero-timer[data-target]');
      if (timerEl) {
        var target = +timerEl.getAttribute('data-target');
        var cells = {}, prev = {};
        ['d', 'h', 'm', 's'].forEach(function (k) { cells[k] = timerEl.querySelector('[data-u="' + k + '"]'); prev[k] = cells[k] ? cells[k].textContent : ''; });
        var tickTimer = function () {
          if (!alive || !S.inView || d.hidden) return;
          var tl = u.timeLeft(new Date(target));
          if (tl.total <= 0) {
            timerEl.classList.add('is-now');
            timerEl.innerHTML = '<span class="hero-timer__now">' + icon('zap') + 'Старт сегодня</span>';
            intervals.forEach(function (x) { if (x === tId) clearInterval(x); });
            return;
          }
          var vals = { d: String(tl.d), h: pad2(tl.h), m: pad2(tl.m), s: pad2(tl.s) };
          Object.keys(vals).forEach(function (k) {
            var c = cells[k]; if (!c || prev[k] === vals[k]) return;
            prev[k] = vals[k]; c.textContent = vals[k];
            if (full && c.animate) { try { c.animate([{ transform: 'translateY(-45%)', opacity: .15 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }); } catch (e) { /* noop */ } }
          });
          if (cells.d && cells.d.nextElementSibling) cells.d.nextElementSibling.textContent = u.plural(tl.d, ['день', 'дня', 'дней']);
        };
        var tId = setInterval(tickTimer, 1000);
        intervals.push(tId);
      }

      /* --- сезоны --- */
      function loadPhoto(ph) {
        var img = ph && ph.querySelector('img');
        if (!img) return Promise.resolve();
        var src = ph.querySelector('source[data-srcset]');
        if (src) { src.setAttribute('srcset', src.getAttribute('data-srcset')); src.removeAttribute('data-srcset'); }
        if (img.getAttribute('data-src')) { img.setAttribute('src', img.getAttribute('data-src')); img.removeAttribute('data-src'); }
        if (img.complete && img.naturalWidth) return Promise.resolve();
        return new Promise(function (res) {
          img.addEventListener('load', res, { once: true }); img.addEventListener('error', res, { once: true });
          setTimeout(res, 1800);
        });
      }
      var clipOK = !!(w.CSS && CSS.supports && CSS.supports('clip-path', 'circle(10px at 0 0)'));
      function swapPhoto(a, b, btn) {
        var A = root.querySelector('.hero-photo[data-photo="' + a + '"]'), B = root.querySelector('.hero-photo[data-photo="' + b + '"]');
        if (!A || !B) return;
        var token = ++S.swap;
        // завершить прошлую анимацию мгновенно
        u.qsa('.hero-photo', root).forEach(function (p) { p.classList.remove('is-enter', 'is-go'); p.classList.toggle('is-on', p === A); });
        root.classList.add('is-swapping');
        loadPhoto(B).then(function () {
          if (!alive || token !== S.swap) return;
          if (full && btn && clipOK) {
            var r = root.getBoundingClientRect(), br = btn.getBoundingClientRect();
            var cx = br.left + br.width / 2 - r.left, cy = br.top + br.height / 2 - r.top;
            var rr = Math.sqrt(Math.pow(Math.max(cx, r.width - cx), 2) + Math.pow(Math.max(cy, r.height - cy), 2)) + 60;
            B.style.setProperty('--rx', cx.toFixed(0) + 'px'); B.style.setProperty('--ry', cy.toFixed(0) + 'px'); B.style.setProperty('--rr', rr.toFixed(0) + 'px');
            B.classList.add('is-enter');
            void B.offsetWidth;
            B.classList.add('is-go');
            later(function () {
              if (token !== S.swap) return;
              A.classList.remove('is-on'); B.classList.remove('is-enter', 'is-go'); B.classList.add('is-on');
              root.classList.remove('is-swapping');
            }, 1300);
          } else {
            A.classList.remove('is-on'); B.classList.add('is-on');
            later(function () { if (token === S.swap) root.classList.remove('is-swapping'); }, 1100);
          }
        });
      }
      function setSeason(s, btn) {
        if ((s !== 'winter' && s !== 'summer') || s === S.season) return;
        var prevS = S.season; S.season = s;
        root.setAttribute('data-season', s);
        u.qsa('[data-set-season]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-season') === s)); });
        if (overlay) overlay.setSeason(s);
        if (scene) scene.setSeason(s);
        if (bgType === 'image') swapPhoto(prevS, s, btn);
        NH.emit('hero:season', s);
      }
      offs.push(u.delegate(root, 'click', '[data-set-season]', function (e, btn) { setSeason(btn.getAttribute('data-set-season'), btn); }));
      // фото второго сезона подгружается заранее, когда браузер свободен
      function preloadOther() {
        if (bgType !== 'image') return;
        var other = root.querySelector('.hero-photo:not(.is-on)');
        if (!other) return;
        var go = function () { if (alive) loadPhoto(other); };
        if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 3000 }); else go();
      }
      offs.push(u.on(root.querySelector('.hero-season') || root, 'pointerenter', function () { preloadOther(); }, { once: true }));

      /* --- появление --- */
      var introDone = false;
      function intro() {
        if (introDone || !alive) return;
        introDone = true;
        measureTitle();
        root.classList.add('is-in');
        later(startRotator, full ? 2200 : 1200);
        later(function () { root.classList.add('is-settled'); }, 2800);
        later(preloadOther, 2600);
      }
      if (NH.isPreview || motion === 'off') {
        root.classList.add('is-in', 'is-settled');
        startRotator();
      } else {
        root.classList.add('is-intro');
        var pre = NH.preloader;
        if (pre && pre.active && pre.active()) {
          offs.push(NH.on('preloader:exit', intro));
          later(intro, 4800);
        } else {
          w.requestAnimationFrame(function () { w.requestAnimationFrame(intro); });
        }
      }

      return function cleanup() {
        alive = false;
        if (S.raf) { w.cancelAnimationFrame(S.raf); S.raf = 0; }
        timers.forEach(clearTimeout); intervals.forEach(clearInterval);
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        if (scene) { try { scene.destroy(); } catch (e) { /* noop */ } }
        if (video) { try { video.pause(); } catch (e) { /* noop */ } }
      };
    }
  };
})(window, document, window.NH);
