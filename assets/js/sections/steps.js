/* =========================================================================
   Новые Горизонты · секция «Как это работает» (steps) · владелец: steps

   Нумерованные узлы-«вершины» соединены SVG-маршрутом, который
   прорисовывается при прокрутке (stroke-dashoffset ← прогресс секции, rAF):
   на десктопе это горный хребет слева направо к «вершине» (последний шаг),
   на мобильных тропа сверху вниз. Узел загорается, когда линия до него дошла.
   motion 'soft' | 'off' и предпросмотр: маршрут сразу нарисован целиком.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;

  /* Высота узла: 0 у подножия, 1 на вершине. Маршрут набирает высоту к финалу. */
  var ELEV = {
    1: [1],
    2: [0.2, 1],
    3: [0.14, 0.64, 1],
    4: [0.1, 0.68, 0.36, 1],
    5: [0.08, 0.6, 0.3, 0.8, 1],
    6: [0.08, 0.54, 0.26, 0.76, 0.5, 1]
  };
  function elevations(n) {
    if (ELEV[n]) return ELEV[n];
    var out = [];
    for (var i = 0; i < n; i++) out.push(i === n - 1 ? 1 : u.clamp(0.1 + 0.72 * (i / (n - 1)) + (i % 2 ? 0.14 : -0.06), 0.06, 0.9));
    return out;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function f1(v) { return Math.round(v * 10) / 10; }

  /* Цвет узла по положению на маршруте: лёд → сияние → закат (из переменных темы) */
  var MIX = !!(w.CSS && w.CSS.supports && w.CSS.supports('color', 'color-mix(in oklab, red 50%, blue)'));
  function tone(t) {
    if (!MIX) return t < 0.34 ? 'var(--accent)' : t < 0.8 ? 'var(--accent-3)' : 'var(--accent-2)';
    if (t <= 0.5) return 'color-mix(in oklab, var(--accent-3) ' + Math.round(t * 200) + '%, var(--accent))';
    return 'color-mix(in oklab, var(--accent-2) ' + Math.round((t - 0.5) * 200) + '%, var(--accent-3))';
  }

  /** Сглаженный путь через точки (Catmull-Rom → кубические Безье). k: больше = острее изгибы. */
  function spline(p, closed, k) {
    var n = p.length, segs = [];
    k = k || 6;
    if (!n) return { m: '', segs: segs, d: '' };
    var m = 'M' + f1(p[0].x) + ' ' + f1(p[0].y);
    var last = closed ? n : n - 1;
    for (var i = 0; i < last; i++) {
      var p0 = p[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], p1 = p[i], p2 = p[(i + 1) % n];
      var p3 = p[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
      segs.push('C' + f1(p1.x + (p2.x - p0.x) / k) + ' ' + f1(p1.y + (p2.y - p0.y) / k) + ' ' +
        f1(p2.x - (p3.x - p1.x) / k) + ' ' + f1(p2.y - (p3.y - p1.y) / k) + ' ' + f1(p2.x) + ' ' + f1(p2.y));
    }
    return { m: m, segs: segs, d: m + segs.join('') + (closed ? 'Z' : '') };
  }

  /* Топографические изолинии для фона (статичны, считаются один раз) */
  var topoCache = '';
  function topo() {
    if (topoCache) return topoCache;
    var rnd = u.seeded(2023), out = '';
    [{ cx: 210, cy: 610, rings: 9, r0: 38, dr: 46, sx: 1.35, sy: 0.8 }, { cx: 1270, cy: 110, rings: 8, r0: 30, dr: 44, sx: 1.25, sy: 0.85 }].forEach(function (h) {
      var a1 = rnd() * 6.28, a2 = rnd() * 6.28, a3 = rnd() * 6.28;
      for (var k = 0; k < h.rings; k++) {
        var R = h.r0 + k * h.dr, pts = [];
        for (var j = 0; j < 28; j++) {
          var t = j / 28 * Math.PI * 2;
          var r = R * (1 + 0.14 * Math.sin(2 * t + a1 + k * 0.22) + 0.08 * Math.sin(3 * t + a2 - k * 0.17) + 0.04 * Math.sin(5 * t + a3 + k * 0.3));
          pts.push({ x: h.cx + Math.cos(t) * r * h.sx, y: h.cy + Math.sin(t) * r * h.sy });
        }
        out += '<path d="' + spline(pts, true, 6).d + '"/>';
      }
    });
    topoCache = '<svg class="steps-topo" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + out + '</svg>';
    return topoCache;
  }

  function cleanItems(data) {
    return (Array.isArray(data.items) ? data.items : []).filter(function (it) { return it && (String(it.title || '').trim() || String(it.text || '').trim()); });
  }

  function itemHTML(it, i, n, elev) {
    var t = n > 1 ? i / (n - 1) : 1, last = i === n - 1;
    var style = '--i:' + i + ';--elev:' + elev[i] + ';--c:' + tone(t);
    return '<li class="steps-item' + (last ? ' steps-item--summit' : '') + '" style="' + style + '">' +
      '<div class="steps-peak" aria-hidden="true">' +
        '<span class="steps-drop"></span>' +
        '<span class="steps-node"><span class="steps-node__halo"></span><span class="steps-node__num">' + pad(i + 1) + '</span></span>' +
        (last && n > 1 ? '<span class="steps-flag">' + NH.icon('flag') + '</span>' : '') +
      '</div>' +
      '<div class="steps-reveal" data-reveal="up">' +
        '<div class="steps-card">' +
          '<span class="steps-ghost" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '<div class="steps-card__head">' +
            '<span class="steps-badge">' + NH.icon(it.icon || 'sparkles') + '</span>' +
            (it.title ? '<h3 class="steps-card__title">' + u.esc(it.title) + '</h3>' : '') +
          '</div>' +
          (it.text ? '<p class="steps-card__text">' + u.nl2br(it.text) + '</p>' : '') +
        '</div>' +
      '</div>' +
    '</li>';
  }

  /* ---------- Геометрия маршрута ---------- */

  /** Хребет: от подножия слева через все узлы к вершине и спуск вправо (спуск только у заливки). */
  function ridge(pts, top, bottom, W, rnd) {
    var out = [], nodeIdx = [], band = bottom - top, first = pts[0];
    var startY = Math.min(bottom - 8, first.y + band * 0.42);
    out.push({ x: 0, y: startY });
    if (first.x > 90) out.push({ x: first.x * 0.52, y: u.clamp(u.lerp(startY, first.y, 0.5) + (rnd() - 0.2) * band * 0.14, top + 8, bottom - 8) });
    for (var i = 0; i < pts.length; i++) {
      nodeIdx.push(out.length);
      out.push(pts[i]);
      if (i < pts.length - 1) {
        var a = pts[i], b = pts[i + 1];
        [0.34, 0.67].forEach(function (t) {
          var y = u.lerp(a.y, b.y, t) + (rnd() - 0.5) * band * 0.24;
          out.push({ x: u.lerp(a.x, b.x, t), y: u.clamp(y, top + 8, bottom - 8) });
        });
      }
    }
    var L = pts[pts.length - 1], tail = [];
    if (W - L.x > 24) {
      tail.push({ x: u.lerp(L.x, W, 0.5), y: u.clamp(u.lerp(L.y, bottom, 0.42) - rnd() * band * 0.1, top + 8, bottom - 4) });
      tail.push({ x: W, y: u.lerp(L.y, bottom, 0.68) });
    }
    return { pts: out, nodeIdx: nodeIdx, tail: tail };
  }

  /** Тропа: сверху вниз через узлы с мягкими S-изгибами. */
  function trail(pts) {
    var out = [], nodeIdx = [], dir = 1, first = pts[0];
    out.push({ x: first.x, y: Math.max(0, first.y - 46) });
    for (var i = 0; i < pts.length; i++) {
      nodeIdx.push(out.length);
      out.push(pts[i]);
      if (i < pts.length - 1) {
        var a = pts[i], b = pts[i + 1], amp = Math.min(13, Math.abs(b.y - a.y) * 0.08);
        out.push({ x: u.lerp(a.x, b.x, 0.33) + amp * dir, y: u.lerp(a.y, b.y, 0.33) });
        out.push({ x: u.lerp(a.x, b.x, 0.67) - amp * dir, y: u.lerp(a.y, b.y, 0.67) });
        dir = -dir;
      }
    }
    return { pts: out, nodeIdx: nodeIdx, tail: [] };
  }

  /** Координаты элемента относительно корня без учёта transform (анимации появления не сбивают маршрут). */
  function offsetIn(node, root) {
    var x = 0, y = 0, n = node;
    while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x: x, y: y };
  }

  NH.sections.steps = {
    render: function (data, ctx) {
      data = data || {};
      var items = cleanItems(data), n = items.length;
      var head = '<div class="section-head section-head--center steps-head">' +
        (data.eyebrow ? '<span class="eyebrow" data-reveal="up">' + u.esc(data.eyebrow) + '</span>' : '') +
        (String(data.title || '').trim()
          ? '<h2 class="title steps-title" id="steps-title" data-split="words">' + u.esc(data.title) + '</h2>'
          : '<h2 class="visually-hidden" id="steps-title">Как это работает</h2>') +
        (data.subtitle ? '<p class="lead steps-lead" data-reveal="up" data-reveal-delay="120">' + u.esc(data.subtitle) + '</p>' : '') +
      '</div>';
      var bg = '<div class="steps-bg" aria-hidden="true">' + topo() + '</div>';
      if (!n) {
        return bg + '<div class="container">' + head +
          (ctx && ctx.preview ? '<div class="empty-state">' + NH.icon('route') + '<p>Добавьте шаги в админ-панели, и здесь появится маршрут.</p></div>' : '') +
        '</div>';
      }
      var elev = elevations(n), id = u.uid('stp');
      var svg = '<svg class="steps-svg" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="' + id + '-g" class="steps-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">' +
            '<stop offset="0" class="steps-stop-1"/><stop offset=".5" class="steps-stop-2"/><stop offset="1" class="steps-stop-3"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + id + '-f" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" class="steps-fill-1"/><stop offset="1" class="steps-fill-2"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + id + '-mg" class="steps-mgrad" gradientUnits="userSpaceOnUse" x1="-200" y1="0" x2="-20" y2="0">' +
            '<stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<mask id="' + id + '-c" class="steps-mask" maskUnits="userSpaceOnUse" x="-20" y="-20" width="0" height="0"><rect class="steps-clip" x="-20" y="-20" width="0" height="0" fill="url(#' + id + '-mg)"/></mask>' +
        '</defs>' +
        '<path class="steps-area" fill="url(#' + id + '-f)" mask="url(#' + id + '-c)" d="M0 0"/>' +
        '<path class="steps-rail" d="M0 0"/>' +
        '<path class="steps-glow steps-glow--wide" stroke="url(#' + id + '-g)" d="M0 0"/>' +
        '<path class="steps-glow" stroke="url(#' + id + '-g)" d="M0 0"/>' +
        '<path class="steps-line" stroke="url(#' + id + '-g)" d="M0 0"/>' +
        '<path class="steps-scratch" d="M0 0"/>' +
        '<g class="steps-tip is-hidden"><circle class="steps-tip__halo" r="15"/><circle class="steps-tip__dot" r="4.5"/></g>' +
      '</svg>';
      return bg + '<div class="container">' + head +
        '<div class="steps-track' + (n > 6 ? ' steps-track--stack' : '') + '" style="--n:' + n + '">' + svg +
          '<ol class="steps-list" data-reveal-stagger="120">' +
            items.map(function (it, i) { return itemHTML(it, i, n, elev); }).join('') +
          '</ol>' +
        '</div>' +
      '</div>';
    },

    mount: function (el, data, ctx) {
      var track = el.querySelector('.steps-track');
      if (!track) return function () {};
      var svg = track.querySelector('.steps-svg');
      var items = u.qsa('.steps-item', track);
      var nodes = items.map(function (li) { return li.querySelector('.steps-node'); });
      var peak = items[0] && items[0].querySelector('.steps-peak');
      var line = svg.querySelector('.steps-line'), rail = svg.querySelector('.steps-rail'), area = svg.querySelector('.steps-area');
      var scratch = svg.querySelector('.steps-scratch'), clip = svg.querySelector('.steps-clip'), tip = svg.querySelector('.steps-tip');
      var grad = svg.querySelector('.steps-grad'), mgrad = svg.querySelector('.steps-mgrad'), mask = svg.querySelector('.steps-mask');
      var strokes = u.qsa('.steps-glow', svg).concat([line]);
      var live = ctx.motion === 'full' && !ctx.preview && !u.reducedMotion();
      var geo = null, cur = live ? 0 : 1, target = cur, raf = 0, lastT = 0, inView = !('IntersectionObserver' in w), dead = false;
      var lit = items.map(function () { return null; });

      if (live) track.classList.add('is-live');

      function build() {
        var W = track.clientWidth, H = track.clientHeight;
        if (!W || !H || !nodes.length) return false;
        var vertical = (w.getComputedStyle(track).getPropertyValue('--steps-vertical') || '').trim() === '1';
        var pts = nodes.map(function (nd) { var o = offsetIn(nd, track); return { x: o.x + nd.offsetWidth / 2, y: o.y + nd.offsetHeight / 2 }; });
        var rnd = u.seeded(41 + pts.length * 7);
        var route;
        if (vertical || !peak) route = trail(pts);
        else { var top = offsetIn(peak, track).y; route = ridge(pts, top, top + peak.offsetHeight, W, rnd); route.bottom = top + peak.offsetHeight; }
        var all = route.pts.concat(route.tail), sp = spline(all, false, vertical ? 6 : 6.5);
        var lastIdx = route.nodeIdx[route.nodeIdx.length - 1];
        var dLine = sp.m + sp.segs.slice(0, lastIdx).join('');
        if (lastIdx === 0) dLine = sp.m + 'L' + f1(pts[0].x + 0.1) + ' ' + f1(pts[0].y);
        try {
          svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
          grad.setAttribute('x2', vertical ? 0 : W);
          grad.setAttribute('y2', vertical ? H : 0);
          line.setAttribute('d', dLine); rail.setAttribute('d', dLine);
          strokes.forEach(function (s) { s.setAttribute('d', dLine); });
          var len = line.getTotalLength();
          var nodeLen = route.nodeIdx.map(function (k) {
            if (!k) return 0;
            scratch.setAttribute('d', sp.m + sp.segs.slice(0, k).join(''));
            return scratch.getTotalLength();
          });
          scratch.setAttribute('d', 'M0 0');
          if (!vertical && route.bottom) {
            area.setAttribute('d', sp.d + 'L' + W + ' ' + f1(route.bottom) + 'L0 ' + f1(route.bottom) + 'Z');
            [mask, clip].forEach(function (r) { r.setAttribute('width', W + 40); r.setAttribute('height', H + 40); });
          } else {
            area.setAttribute('d', 'M0 0');
          }
          strokes.forEach(function (s) { s.setAttribute('stroke-dasharray', f1(len + 2) + ' ' + f1(len + 2)); });
          var keyY = [all[0].y].concat(route.nodeIdx.map(function (k) { return all[k].y; }));
          var keyL = [0].concat(nodeLen);
          geo = { len: len, nodeLen: nodeLen, vertical: vertical, W: W, summitX: pts[pts.length - 1].x, keyY: keyY, keyL: keyL };
        } catch (e) { geo = null; return false; }
        return true;
      }

      /** Длина маршрута, на которой он проходит высоту y (кусочно-линейно по узлам). */
      function lenAtY(y) {
        var ys = geo.keyY, ls = geo.keyL;
        if (y <= ys[0]) return 0;
        for (var k = 1; k < ys.length; k++) {
          if (y <= ys[k]) return u.lerp(ls[k - 1], ls[k], (y - ys[k - 1]) / Math.max(1, ys[k] - ys[k - 1]));
        }
        return geo.len;
      }

      function measure() {
        if (!geo) return cur;
        var r = track.getBoundingClientRect(), vh = w.innerHeight || d.documentElement.clientHeight;
        if (geo.vertical) return u.clamp(lenAtY(vh * 0.64 - r.top) / geo.len, 0, 1);
        return u.clamp((vh * 0.92 - (r.top + r.height * 0.5)) / (vh * 0.44), 0, 1);
      }

      function paint(p) {
        if (!geo) return;
        var drawn = geo.len * p, off = f1(geo.len + 2 - drawn);
        for (var i = 0; i < strokes.length; i++) strokes[i].setAttribute('stroke-dashoffset', off);
        var pt = null;
        try { pt = line.getPointAtLength(Math.min(geo.len, drawn)); } catch (e) { /* noop */ }
        if (pt) tip.setAttribute('transform', 'translate(' + f1(pt.x) + ' ' + f1(pt.y) + ')');
        tip.classList.toggle('is-hidden', !live || p < 0.004 || p > 0.997);
        if (!geo.vertical && pt) {
          // мягкий край заливки под хребтом следует за кончиком линии
          var edgeX = pt.x + 24 + (geo.W - geo.summitX + 200) * Math.pow(p, 3);
          mgrad.setAttribute('x1', f1(edgeX - 170)); mgrad.setAttribute('x2', f1(edgeX));
        }
        for (var k = 0; k < items.length; k++) {
          var on = drawn >= geo.nodeLen[k] - 1.5;
          if (on !== lit[k]) { lit[k] = on; items[k].classList.toggle('is-lit', on); }
        }
      }

      function frame(now) {
        raf = 0;
        if (dead) return;
        var dt = lastT ? Math.min(64, now - lastT) : 16.7;
        lastT = now;
        target = measure();
        cur += (target - cur) * (1 - Math.pow(0.86, dt / 16.7));
        if (Math.abs(target - cur) < 0.0006) cur = target;
        paint(cur);
        if (cur !== target) raf = w.requestAnimationFrame(frame); else lastT = 0;
      }
      function kick() { if (!raf && !dead && live && geo && inView) raf = w.requestAnimationFrame(frame); }

      var relayout = u.rafThrottle(function () {
        if (dead || !build()) return;
        if (live) { cur = u.clamp(cur, 0, 1); target = measure(); }
        paint(cur);
        kick();
      });

      if (build()) {
        if (live) cur = target = measure();
        paint(cur);
      }

      var io = null, ro = null;
      if ('IntersectionObserver' in w) {
        io = new IntersectionObserver(function (en) {
          inView = en[en.length - 1].isIntersecting;
          if (inView) kick();
        }, { rootMargin: '160px 0px 160px 0px' });
        io.observe(track);
      }
      if ('ResizeObserver' in w) { ro = new ResizeObserver(function () { relayout(); }); ro.observe(track); }
      var offScroll = live ? u.on(w, 'scroll', kick, { passive: true }) : function () {};
      var offResize = u.on(w, 'resize', relayout);
      if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (!dead) relayout(); }).catch(function () {});

      return function cleanup() {
        dead = true;
        if (raf) w.cancelAnimationFrame(raf);
        raf = 0;
        offScroll(); offResize();
        if (io) io.disconnect();
        if (ro) ro.disconnect();
      };
    }
  };
})(window, document, window.NH);
