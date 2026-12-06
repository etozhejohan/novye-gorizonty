/* =========================================================================
   Новые Горизонты · секция «О клубе» (владелец: about)
   Слева: надзаголовок, заголовок (раскрытие по словам), богатый текст.
   Справа: фото в высокой рамке со «стопкой» декоративных подложек,
   параллаксом и вращающимся круглым знаком «турклуб · с 2023 года ·».
   Ниже: стеклянные карточки преимуществ и строка цифр со счётчиками.
   Фон: мягкое сияние и топографические горизонтали (генерируются по зерну,
   каждая четвёртая линия «утолщённая», как на настоящей карте).
   data = content.sections.about
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var TAU = Math.PI * 2;

  function str(v) { return v == null ? '' : String(v).trim(); }
  function arr(v) { return Array.isArray(v) ? v : []; }

  /* ---------- Топографические горизонтали ---------- */
  var topoCache = {};
  /** Замкнутая гладкая кривая через точки (Catmull-Rom → кубические Безье). */
  function closedCurve(p) {
    var n = p.length, r = Math.round, out = 'M' + r(p[0][0]) + ' ' + r(p[0][1]);
    for (var i = 0; i < n; i++) {
      var a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
      out += 'C' + r(b[0] + (c[0] - a[0]) / 6) + ' ' + r(b[1] + (c[1] - a[1]) / 6) + ' ' +
        r(c[0] - (e[0] - b[0]) / 6) + ' ' + r(c[1] - (e[1] - b[1]) / 6) + ' ' + r(c[0]) + ' ' + r(c[1]);
    }
    return out + 'Z';
  }
  /** Семейство вложенных горизонталей вокруг вершины. Линии не пересекаются:
      форма общая, неровность растёт к краю медленнее шага между линиями. */
  function topoPaths(seed, o) {
    var key = seed + '|' + o.rings + '|' + o.step + '|' + o.cx + '|' + o.cy;
    if (topoCache[key]) return topoCache[key];
    var rnd = u.seeded(seed);
    var H = [[2, 0.085], [3, 0.06], [5, 0.034], [7, 0.016]].map(function (h) { return { k: h[0], a: h[1] * (0.6 + rnd() * 0.8), p: rnd() * TAU }; });
    var sx = 1 + rnd() * 0.3, sy = 0.8 + rnd() * 0.14, rot = rnd() * TAU, cr = Math.cos(rot), sr = Math.sin(rot);
    var dx = (rnd() - 0.5) * o.step * 0.4, dy = (rnd() - 0.5) * o.step * 0.4;
    var out = '';
    for (var i = 1; i <= o.rings; i++) {
      var R = o.step * (i + 0.35), s = 0.35 + 0.65 * i / o.rings, cx = o.cx + dx * i, cy = o.cy + dy * i, pts = [];
      for (var j = 0; j < 30; j++) {
        var t = j / 30 * TAU, f = 0;
        for (var h = 0; h < H.length; h++) f += H[h].a * Math.sin(H[h].k * t + H[h].p + i * 0.05);
        var rr = R * (1 + s * f), x = Math.cos(t) * rr * sx, y = Math.sin(t) * rr * sy;
        pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
      }
      out += '<path' + (i % 4 === 0 ? ' class="is-index"' : '') + ' d="' + closedCurve(pts) + '"/>';
    }
    return (topoCache[key] = out);
  }
  function topoSVG(mod, seed, o) {
    return '<svg class="about-topo about-topo--' + mod + '" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' + topoPaths(seed, o) + '</svg>';
  }

  /* ---------- Иллюстрация «ночь на озере» (когда фото нет или не загрузилось) ---------- */
  var sceneCache = '';
  function sceneSVG() {
    if (sceneCache) return sceneCache;
    var r = u.seeded(2023), stars = '', glints = '', trees = '';
    for (var i = 0; i < 54; i++) {
      stars += '<circle cx="' + Math.round(r() * 400) + '" cy="' + Math.round(r() * 250) + '" r="' + (r() < 0.14 ? 1.5 : 0.8) + '" opacity="' + (0.3 + r() * 0.65).toFixed(2) + '"/>';
    }
    for (var g = 0; g < 9; g++) {
      var gy = 388 + g * 11 + Math.round(r() * 4), gw = 70 - g * 5 + Math.round(r() * 14);
      glints += '<rect x="' + Math.round(262 - gw / 2 + (r() - 0.5) * 14) + '" y="' + gy + '" width="' + gw + '" height="2" rx="1" opacity="' + (0.75 - g * 0.07).toFixed(2) + '"/>';
    }
    var x = -6;
    while (x < 410) {
      var th = 14 + Math.round(r() * 22), tw = 7 + Math.round(r() * 6);
      trees += 'M' + x + ' 378L' + (x + tw / 2) + ' ' + (378 - th) + 'L' + (x + tw) + ' 378Z';
      x += tw - 2 + Math.round(r() * 6);
    }
    sceneCache = '<svg class="about-sc" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<linearGradient id="about-sc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sc-s1"/><stop offset=".5" class="sc-s2"/><stop offset=".76" class="sc-s3"/></linearGradient>' +
        '<linearGradient id="about-sc-aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="sc-a1"/><stop offset=".55" class="sc-a2"/><stop offset="1" class="sc-a3"/></linearGradient>' +
        '<radialGradient id="about-sc-sun" cx=".5" cy=".5" r=".5"><stop offset="0" class="sc-sun1"/><stop offset=".55" class="sc-sun2"/><stop offset="1" class="sc-sun3"/></radialGradient>' +
        '<linearGradient id="about-sc-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sc-l1"/><stop offset="1" class="sc-l2"/></linearGradient>' +
      '</defs>' +
      '<rect width="400" height="500" fill="url(#about-sc-sky)"/>' +
      '<g class="sc-stars">' + stars + '</g>' +
      '<path class="sc-aurora" d="M-30 168C60 96 140 210 232 132S370 96 440 58" stroke="url(#about-sc-aur)"/>' +
      '<path class="sc-aurora sc-aurora--2" d="M-30 210C90 150 170 236 262 176S380 150 440 120" stroke="url(#about-sc-aur)"/>' +
      '<circle cx="262" cy="338" r="70" fill="url(#about-sc-sun)"/>' +
      '<path class="sc-m1" d="M0 338L36 304L70 320L118 262L156 300L206 238L250 296L292 270L340 312L400 284V380H0Z"/>' +
      '<path class="sc-m2" d="M0 356L46 326L92 346L146 306L192 342L236 318L286 350L334 326L400 348V382H0Z"/>' +
      '<path class="sc-trees" d="' + trees + '"/>' +
      '<rect class="sc-lake" y="376" width="400" height="124" fill="url(#about-sc-lake)"/>' +
      '<g class="sc-glints">' + glints + '</g>' +
    '</svg>';
    return sceneCache;
  }

  /* ---------- Круглый знак ---------- */
  function markHTML(brand) {
    if (str(brand.logo)) {
      var src = NH.media.url(brand.logo);
      if (src) return '<img class="about-badge__img" src="' + u.esc(src) + '" alt="" loading="lazy" decoding="async">';
    }
    if (typeof NH.logo === 'function') {
      try { var m = NH.logo({ variant: 'mark', cls: 'about-badge__logo' }); if (m) return m; } catch (e) { /* запасной знак ниже */ }
    }
    return '<svg class="about-badge__logo" viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M6 34 17 19l7 9 5-6 13 12"/><path d="M10 40h28" opacity=".55"/><circle cx="33" cy="12" r="4"/></svg>';
  }
  function badgeHTML(c) {
    var brand = c.brand || {}, since = str(brand.since);
    var name = str(brand.name);
    var phrase = since ? 'турклуб · с ' + since + ' года · ' : 'турклуб · ' + (name ? name.toLowerCase() + ' · ' : '');
    var label = since ? 'Турклуб с ' + since + ' года' : (name ? 'Турклуб «' + name + '»' : 'Турклуб');
    var ring = phrase.length < 20 ? phrase + phrase + phrase : phrase + phrase;
    var R = 38, C = (TAU * R).toFixed(2);
    return '<div class="about-badge" role="img" aria-label="' + u.esc(label) + '" data-reveal="zoom" data-reveal-delay="420">' +
      '<svg class="about-badge__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
        '<defs><path id="about-badge-path" d="M50 50m-' + R + ' 0a' + R + ' ' + R + ' 0 1 1 ' + (R * 2) + ' 0a' + R + ' ' + R + ' 0 1 1 -' + (R * 2) + ' 0"/></defs>' +
        '<text><textPath href="#about-badge-path" xlink:href="#about-badge-path" textLength="' + C + '" lengthAdjust="spacing">' + u.esc(ring) + '</textPath></text>' +
      '</svg>' +
      '<span class="about-badge__mark" aria-hidden="true">' + markHTML(brand) + '</span>' +
    '</div>';
  }

  /* ---------- Фото ---------- */
  function visualHTML(data, c) {
    var ref = str(data.image), src = NH.media.url(ref), brand = c.brand || {};
    var alt = str(data.imageAlt) || (str(brand.name) ? 'Турклуб «' + str(brand.name) + '»' : 'Турклуб');
    var ph = NH.media.isPlaceholder(ref);
    var kind = NH.media.kind(ref);
    var media = '';
    if (src && kind === 'image') media = '<img class="about-frame__img" src="' + u.esc(src) + '" alt="' + u.esc(alt) + '" loading="lazy" decoding="async">';
    else if (src && kind === 'video') media = '<video class="about-frame__img" src="' + u.esc(src) + '" muted loop playsinline autoplay preload="metadata" aria-hidden="true"></video>';
    /* Слои глубины (.about-layer) двигает mount: от курсора и от прокрутки, с разной силой.
       Анимации появления (data-reveal) висят на вложенных элементах, чтобы их transform
       не спорил со сдвигом слоя. */
    return '<div class="about-visual">' +
      '<div class="about-deco" aria-hidden="true" data-reveal="fade">' +
        '<span class="about-layer about-layer--glow"><span class="about-glow"></span></span>' +
        '<span class="about-layer about-layer--back"><span class="about-plate about-plate--tilt"></span></span>' +
        '<span class="about-layer about-layer--line"><span class="about-plate about-plate--line"></span></span>' +
      '</div>' +
      '<div class="about-layer about-layer--frame">' +
        '<figure class="about-frame' + (media ? '' : ' is-empty') + '" data-reveal="clip">' +
          '<div class="about-frame__parallax" data-parallax="0.06">' + sceneSVG() + media + '</div>' +
          '<span class="about-frame__shade" aria-hidden="true"></span>' +
          '<span class="about-frame__shine" aria-hidden="true"></span>' +
          (ph ? NH.media.badge(ref) : '') +
        '</figure>' +
      '</div>' +
      '<div class="about-layer about-layer--badge">' + badgeHTML(c) + '</div>' +
    '</div>';
  }

  /** Колонки на десктопе: до 4 в ряд, 5–6 → по 3 (без «сирот»), дальше по 4. */
  function cols(n) { return n <= 4 ? n : (n <= 6 ? 3 : 4); }

  /* ---------- Преимущества ---------- */
  function featuresHTML(list) {
    if (!list.length) return '';
    var n = list.length;
    return '<ul class="about-features about-features--n' + Math.min(n, 9) + (n % 2 ? ' is-odd' : '') + '" style="--about-cols:' + cols(n) + '" data-reveal-stagger="90">' +
      list.map(function (f, i) {
        var title = str(f.title), text = str(f.text);
        return '<li class="about-feature-cell" data-reveal="up">' +
          '<div class="about-feature about-feature--c' + (i % 3) + '" data-spotlight data-tilt="5">' +
            '<span class="about-feature__icon">' + NH.icon(str(f.icon) || 'sparkles') + '</span>' +
            '<div class="about-feature__body">' +
              (title ? '<h3 class="about-feature__title">' + u.esc(title) + '</h3>' : '') +
              (text ? '<p class="about-feature__text">' + u.nl2br(text) + '</p>' : '') +
            '</div>' +
          '</div></li>';
      }).join('') + '</ul>';
  }

  /* ---------- Цифры ---------- */
  function affix(t, k) {
    if (!t) return '';
    var sym = t.length <= 2 && !/[a-zа-яё]/i.test(t);
    return '<span class="about-stat__affix about-stat__affix--' + k + (sym ? ' is-sym' : '') + '">' + u.esc(t) + '</span>';
  }
  function valueHTML(s) {
    var v = s.value, raw = str(v), pre = str(s.prefix), suf = str(s.suffix), num = null, core = '';
    if (typeof v === 'number' && isFinite(v)) num = v;
    else if (/^-?\d+(?:[.,]\d+)?$/.test(raw.replace(/[\s ]/g, ''))) num = parseFloat(raw.replace(/[\s ]/g, '').replace(',', '.'));
    if (num !== null && Math.round(num) === num) core = '<span class="about-stat__num" data-count="' + num + '" data-count-duration="1800">' + u.num(num) + '</span>';
    else if (num !== null) core = '<span class="about-stat__num">' + u.esc(String(num).replace('.', ',')) + '</span>';
    else if (raw) core = '<span class="about-stat__num">' + u.esc(raw) + '</span>';
    if (!core && !pre && !suf) return '';
    return '<span class="about-stat__value">' + affix(pre, 'pre') + core + affix(suf, 'suf') + '</span>';
  }
  function statsHTML(list) {
    if (!list.length) return '';
    var n = list.length, dc = cols(n), mc = n === 1 ? 1 : 2;
    return '<ul class="about-stats" style="--about-stat-cols:' + dc + '" data-reveal-stagger="110">' +
      list.map(function (s, i) {
        var cls = 'about-stat' + (i % dc === 0 ? ' is-dstart' : '') + (i < dc ? ' is-dtop' : '') + (i % mc === 0 ? ' is-mstart' : '') + (i < mc ? ' is-mtop' : '');
        var label = str(s.label);
        return '<li class="' + cls + '" data-reveal="up">' + valueHTML(s) +
          (label ? '<span class="about-stat__label">' + u.esc(label) + '</span>' : '') + '</li>';
      }).join('') + '</ul>';
  }

  NH.sections.about = {
    render: function (data, ctx) {
      data = data || {};
      var c = (ctx && ctx.content) || (NH.store && NH.store.content) || {};
      var eyebrow = str(data.eyebrow), title = str(data.title), text = u.rich(data.text || '');
      var feats = arr(data.features).filter(function (f) { return f && (str(f.title) || str(f.text)); });
      var stats = arr(data.stats).filter(function (s) { return s && (str(s.value) || str(s.label)); });
      var hTitle = title || str(data.menuTitle) || 'О клубе';
      var solo = !eyebrow && !title && !text;           // текста нет: фото по центру

      return '<div class="about-bg" aria-hidden="true">' +
          '<div class="about-bg__aurora"></div>' +
          topoSVG('a', 7, { rings: 13, step: 34, cx: 500, cy: 500 }) +
          topoSVG('b', 23, { rings: 15, step: 31, cx: 330, cy: 690 }) +
        '</div>' +
        '<div class="container about">' +
          '<div class="about-split' + (solo ? ' about-split--solo' : '') + '">' +
            '<div class="about-copy">' +
              (eyebrow ? '<p class="eyebrow about-eyebrow" data-reveal="up">' + u.esc(eyebrow) + '</p>' : '') +
              '<h2 id="about-title" class="title about-title' + (title ? '' : ' visually-hidden') + '"' + (title ? ' data-split="words"' : '') + '>' + u.esc(hTitle) + '</h2>' +
              (text ? '<div class="rich lead about-text" data-reveal="up" data-reveal-delay="140">' + text + '</div>' : '') +
            '</div>' +
            '<div class="about-media">' + visualHTML(data, c) + '</div>' +
          '</div>' +
          featuresHTML(feats) +
          statsHTML(stats) +
        '</div>';
    },

    mount: function (el) {
      var offs = [], live = false, dead = false;
      var visual = el.querySelector('.about-visual');
      var frame = el.querySelector('.about-frame'), img = frame && frame.querySelector('img.about-frame__img');

      /* ---- Глубина: слои рамки смещаются от курсора (мышь) и от прокрутки ---- */
      var depth = null;
      if (visual && NH.motion === 'full') {
        var hover = !u.isTouch();
        var cur = { x: 0, y: 0, s: 0 }, tgt = { x: 0, y: 0, s: 0 }, raf = 0, last = '';
        var tick = function () {
          raf = 0;
          if (dead) return;
          var k = 0.085, busy = false;
          ['x', 'y', 's'].forEach(function (p) {
            var dlt = tgt[p] - cur[p];
            if (Math.abs(dlt) > 0.0015) { cur[p] += dlt * k; busy = true; } else cur[p] = tgt[p];
          });
          var sig = cur.x.toFixed(3) + cur.y.toFixed(3) + cur.s.toFixed(3);
          if (sig !== last) {
            last = sig;
            visual.style.setProperty('--px', cur.x.toFixed(3));
            visual.style.setProperty('--py', cur.y.toFixed(3));
            visual.style.setProperty('--sy', cur.s.toFixed(3));
          }
          if (busy) raf = w.requestAnimationFrame(tick);
        };
        var kick = function () { if (!raf && !dead) raf = w.requestAnimationFrame(tick); };
        var readScroll = u.rafThrottle(function () {
          if (dead || !live) return;
          var r = visual.getBoundingClientRect(), vh = w.innerHeight || 1;
          // −1, когда рамка внизу экрана, 0 — по центру, +1 — вверху
          tgt.s = u.clamp(((vh / 2) - (r.top + r.height / 2)) / (vh / 2 + r.height / 2), -1, 1);
          kick();
        });
        offs.push(u.on(w, 'scroll', readScroll, { passive: true }));
        offs.push(u.on(w, 'resize', readScroll));
        if (hover) {
          var media = el.querySelector('.about-media') || visual;
          offs.push(u.on(media, 'pointermove', function (e) {
            if (e.pointerType && e.pointerType !== 'mouse') return;
            var r = visual.getBoundingClientRect();
            tgt.x = u.clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1.2, 1.2);
            tgt.y = u.clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1.2, 1.2);
            visual.classList.add('is-hover');
            kick();
          }));
          offs.push(u.on(media, 'pointerleave', function () { tgt.x = 0; tgt.y = 0; visual.classList.remove('is-hover'); kick(); }));
        }
        visual.classList.add('about-visual--depth');
        depth = { read: readScroll, stop: function () { if (raf) w.cancelAnimationFrame(raf); raf = 0; } };
        offs.push(function () {
          depth.stop();
          visual.classList.remove('about-visual--depth', 'is-hover');
          ['--px', '--py', '--sy'].forEach(function (p) { visual.style.removeProperty(p); });
        });
      }

      // анимации фона, знака и слоёв идут, только пока секция на экране
      function setLive(v) {
        live = v;
        el.classList.toggle('about-live', v);
        if (v && depth) depth.read();
      }
      if ('IntersectionObserver' in w) {
        var io = new IntersectionObserver(function (en) {
          en.forEach(function (e) { setLive(e.isIntersecting); });
        }, { rootMargin: '120px 0px' });
        io.observe(el);
        offs.push(function () { io.disconnect(); el.classList.remove('about-live'); });
      } else {
        setLive(true);
      }

      // блик по фото: когда рамка впервые появилась на экране и при наведении мыши
      if (frame && NH.motion === 'full') {
        var shineT = 0;
        var shine = function () {
          if (dead || frame.classList.contains('is-shine')) return;
          frame.classList.add('is-shine');
          clearTimeout(shineT);
          shineT = setTimeout(function () { frame.classList.remove('is-shine'); }, 1800);   // длительность блика
        };
        offs.push(u.inView(frame, function () { shineT = setTimeout(shine, 650); }, { rootMargin: '0px 0px -25% 0px' }));
        offs.push(u.on(frame, 'pointerenter', function (e) { if (e.pointerType === 'mouse') shine(); }));
        offs.push(function () { clearTimeout(shineT); frame.classList.remove('is-shine'); });
      }

      // фото: мягкое появление поверх иллюстрации; битая ссылка → остаётся иллюстрация
      if (frame && img) {
        if (!(img.complete && img.naturalWidth)) frame.classList.add('is-waiting');
        offs.push(u.on(img, 'load', function () { frame.classList.remove('is-waiting'); }));
        offs.push(u.on(img, 'error', function () { frame.classList.remove('is-waiting'); frame.classList.add('is-broken'); }));
      }
      return function cleanup() {
        dead = true;
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        offs = [];
      };
    }
  };
})(window, document, window.NH);
