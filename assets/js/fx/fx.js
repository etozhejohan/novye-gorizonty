/* =========================================================================
   Новые Горизонты · эффекты (fx.js) · владелец: fx
   Декларативные атрибуты (CONTRACT §5.1), обрабатываются NH.fx.refresh(root):
     data-reveal="up|down|left|right|zoom|fade|blur|flip|clip" (+ data-reveal-delay)
     data-reveal-stagger="80"   у родителя: лесенка для [data-reveal] внутри
     data-split="words|chars"   разбивка текста (aria-label + aria-hidden кусочки)
     data-count="1400" (+ data-count-prefix / -suffix / -duration / -from)
     data-tilt="8" (+ data-tilt-glare) · data-magnetic="0.3" · data-spotlight
     data-parallax="0.15" · data-cursor="Смотреть" | "hide"
   Плюс: свой курсор (мышь, motion-full, без html.no-cursor), полоса прогресса
   прокрутки, «волна» на .btn, NH.fx.confetti(x, y, {count, colors, spread, power, shapes}).
   Уровни NH.motion: full = всё · soft = только затухания · off = ничего не скрыто.
   Всё на IntersectionObserver + один rAF-цикл, который засыпает, когда покой.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u, html = d.documentElement;
  var fx = NH.fx = NH.fx || {};

  var REVEALS = { up: 1, down: 1, left: 1, right: 1, zoom: 1, fade: 1, blur: 1, flip: 1, clip: 1 };
  var SEL = '[data-reveal],[data-split],[data-count],[data-tilt],[data-magnetic],[data-parallax]';
  var F_REVEAL = 1, F_SPLIT = 2, F_COUNT = 4, F_GLARE = 8, F_PAR = 16, F_MAG = 32;
  var flags = new WeakMap();
  var hasIO = 'IntersectionObserver' in w;

  var S = {
    inited: false, gate: false, level: 'full', hide: false, hover: false, cursorOn: false,
    vw: w.innerWidth, vh: w.innerHeight, mobile: w.innerWidth < 768
  };
  var now = function () { return (w.performance && performance.now) ? performance.now() : Date.now(); };
  var canHover = function () { return !!(w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches); };
  function num(v, fb) { v = parseFloat(v); return isFinite(v) ? v : fb; }
  function flag(el, f) { return (flags.get(el) || 0) & f; }
  function setFlag(el, f) { flags.set(el, (flags.get(el) || 0) | f); }
  function lerpK(k, dt) { return 1 - Math.pow(1 - k, Math.min(4, dt * 60)); }  // независимо от частоты кадров

  /* =======================================================================
     Уровень анимации и классы на <html>
     ======================================================================= */
  function sync() {
    var lvl = NH.motion === 'soft' || NH.motion === 'off' ? NH.motion : 'full';
    S.level = lvl;
    S.hide = lvl !== 'off' && !NH.isPreview;
    S.hover = lvl === 'full' && canHover();
    html.classList.toggle('fx-on', S.hide);
    var wantCursor = S.hover && !NH.isPreview && !html.classList.contains('no-cursor');
    if (wantCursor !== S.cursorOn) { S.cursorOn = wantCursor; cursor.toggle(); }
    if (lvl === 'off') finishCounts();
  }

  /* =======================================================================
     Ворота: появления ждут конца прелоадера (событие 'ready')
     ======================================================================= */
  function openGate() {
    if (S.gate) return;
    S.gate = true;
    cursor.toggle();
    scheduleFlush();
    countQueue.splice(0).forEach(startCount);
    parallax.update();
  }

  /* =======================================================================
     1. Появление
     ======================================================================= */
  var revealIO = null, queue = [], flushQueued = false, pending = new Set();
  var proxies = new Map();   // горизонтальная карусель → её карточки (появляются вместе с ней)

  function revealEntries(entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var t = en.target, kids = proxies.get(t);
      revealIO.unobserve(t);
      if (kids) { proxies.delete(t); kids.forEach(function (k) { if (pending.delete(k)) queue.push(k); }); }
      if (pending.delete(t)) queue.push(t);
    });
    scheduleFlush();
  }
  /** Ближайший предок с горизонтальной прокруткой (карусели на телефоне). */
  function hScroller(el) {
    for (var p = el.parentElement, i = 0; p && i < 5 && p !== d.body; p = p.parentElement, i++) {
      if (p.classList.contains('nh-section')) break;
      var ox = getComputedStyle(p).overflowX;
      if ((ox === 'auto' || ox === 'scroll') && p.scrollWidth > p.clientWidth + 4) return p;
    }
    return null;
  }
  function scheduleFlush() {
    if (flushQueued || !S.gate || !queue.length) return;
    flushQueued = true;
    w.requestAnimationFrame(flush);
  }
  function staggerOf(el) {
    var p = el.parentElement && el.parentElement.closest('[data-reveal-stagger]');
    if (!p) return null;
    return { el: p, step: u.clamp(num(p.getAttribute('data-reveal-stagger'), 80), 0, 600) };
  }
  /** Пакет элементов, вошедших в кадр одновременно: лесенка в порядке DOM. */
  function flush() {
    flushQueued = false;
    var list = queue.splice(0).filter(function (el) { return el.isConnected; });
    list.sort(function (a, b) { return a === b ? 0 : (a.compareDocumentPosition(b) & 4 ? -1 : 1); });
    var counters = new Map();
    list.forEach(function (el) {
      var delay = u.clamp(num(el.getAttribute('data-reveal-delay'), 0), 0, 4000);
      var st = staggerOf(el);
      if (st && el.hasAttribute('data-reveal')) {
        var k = counters.get(st.el) || 0;
        counters.set(st.el, k + 1);
        delay += Math.min(k * st.step, 1100);
      }
      show(el, delay);
    });
  }
  function show(el, delay) {
    if (el.classList.contains('fx-in')) return;
    el.__fxDelay = delay;
    if (delay) el.style.setProperty('--fx-delay', delay + 'ms');
    el.classList.add('fx-in');
    var total = delay + (el.__fxSpan || 0) + 1700;
    if (el.__fxGrad) layoutGrad(el);
    setTimeout(function () {
      el.classList.add('fx-done');
      el.style.removeProperty('--fx-delay');
    }, total);
  }
  function setupReveal(el) {
    setFlag(el, F_REVEAL);
    if (!S.hide || !revealIO) return;
    var t = el.getAttribute('data-reveal');
    if (!REVEALS[t]) el.setAttribute('data-reveal', 'up');
    if (t === 'clip') {
      var r = getComputedStyle(el).borderTopLeftRadius;
      if (r && r !== '0px') el.style.setProperty('--fx-r', r);
    }
    el.classList.add('fx-r');
    pending.add(el);
    var sc = hScroller(el);
    if (sc) { var l = proxies.get(sc); if (!l) proxies.set(sc, l = []); l.push(el); revealIO.observe(sc); }
    else revealIO.observe(el);
  }

  /* =======================================================================
     2. Разбивка текста
     ======================================================================= */
  var gradHosts = new Set();
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, SVG: 1, IMG: 1, VIDEO: 1, CANVAS: 1, IFRAME: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, BUTTON: 1 };
  var SPACE = /([ \t\n\r\f\v]+)/;  // неразрывные пробелы (7 500) не делят слово

  function isGrad(node) {
    if (node.nodeType !== 1) return false;
    var cs = getComputedStyle(node);
    var clip = cs.webkitBackgroundClip || cs.backgroundClip || '';
    return clip.indexOf('text') > -1 && cs.backgroundImage && cs.backgroundImage !== 'none';
  }
  function setupSplit(el) {
    setFlag(el, F_SPLIT);
    if (!S.hide || !revealIO) return;
    if (S.level !== 'full') {                       // motion-soft: плавное затухание целиком
      el.classList.add('fx-sf', 'fx-r');
      pending.add(el); revealIO.observe(el);
      return;
    }
    var text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    var mode = el.getAttribute('data-split') === 'chars' ? 'chars' : 'words';
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', text);
    var units = [], hosts = [];

    function unitsFor(str, host) {
      var frag = d.createDocumentFragment();
      str.split(SPACE).forEach(function (part) {
        if (!part) return;
        if (SPACE.test(part)) { frag.appendChild(d.createTextNode(part)); return; }
        var wEl = d.createElement('span');
        wEl.className = 'fx-w';
        wEl.setAttribute('aria-hidden', 'true');
        if (mode === 'words') {
          var inner = d.createElement('span');
          inner.className = 'fx-wi' + (host ? ' fx-g' : '');
          inner.textContent = part;
          inner.style.setProperty('--i', units.length);
          if (host) inner.__fxHost = host;
          units.push(inner);
          wEl.appendChild(inner);
        } else {
          Array.from(part).forEach(function (ch) {
            var c = d.createElement('span');
            c.className = 'fx-c' + (host ? ' fx-g' : '');
            c.textContent = ch;
            c.style.setProperty('--i', units.length);
            if (host) c.__fxHost = host;
            units.push(c);
            wEl.appendChild(c);
          });
        }
        frag.appendChild(wEl);
      });
      return frag;
    }
    (function walk(node, host) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          if (!n.nodeValue || !n.nodeValue.trim()) return;
          node.replaceChild(unitsFor(n.nodeValue, host), n);
        } else if (n.nodeType === 1 && !SKIP_TAGS[n.tagName.toUpperCase()] && n.getAttribute('aria-hidden') !== 'true' && !n.classList.contains('visually-hidden')) {
          var h = host;
          if (!h && isGrad(n)) { h = n; hosts.push(n); }
          walk(n, h);
        }
      });
    })(el, isGrad(el) ? (hosts.push(el), el) : null);

    if (!units.length) return;
    hosts.forEach(function (h) {
      h.style.setProperty('--fx-gimg', getComputedStyle(h).backgroundImage);
      h.classList.add('fx-g-host');
      h.__fxUnits = units.filter(function (x) { return x.__fxHost === h; });
      gradHosts.add(h);
    });
    var n = units.length;
    var step = mode === 'chars' ? Math.min(32, 900 / n) : Math.min(75, 850 / n);
    el.style.setProperty('--fx-step', step.toFixed(1) + 'ms');
    el.__fxSpan = step * n;
    el.__fxGrad = hosts.length > 0;
    el.classList.add('fx-s', 'fx-s--' + mode, 'fx-r');
    if (hosts.length) layoutGrad(el);
    if (!el.hasAttribute('data-reveal')) { pending.add(el); revealIO.observe(el); }
  }
  /** Градиент заголовка (.title-grad и т.п.) непрерывно тянется через все кусочки. */
  function layoutGrad(root) {
    gradHosts.forEach(function (h) {
      if (!h.isConnected) { gradHosts.delete(h); return; }
      if (root && root !== h && !root.contains(h)) return;
      var hr = h.getBoundingClientRect();
      if (!hr.width) return;
      var size = Math.round(hr.width) + 'px ' + Math.round(hr.height) + 'px';
      (h.__fxUnits || []).forEach(function (un) {
        var wr = un.parentNode.getBoundingClientRect();
        var x = wr.left - hr.left + un.offsetLeft, y = wr.top - hr.top + un.offsetTop;
        un.style.backgroundSize = size;
        un.style.backgroundPosition = (-x).toFixed(1) + 'px ' + (-y).toFixed(1) + 'px';
      });
    });
  }

  /* =======================================================================
     3. Счётчики
     ======================================================================= */
  var countIO = null, countQueue = [], counts = new Set();

  function countParts(el) {
    var raw = String(el.getAttribute('data-count') || '').replace(/[\s  ]/g, '').replace(',', '.');
    var to = parseFloat(raw);
    if (!isFinite(to)) return null;
    var dec = Math.min(3, (raw.split('.')[1] || '').length);
    return {
      to: to, dec: dec,
      from: num(el.getAttribute('data-count-from'), 0),
      pre: el.getAttribute('data-count-prefix') || '', suf: el.getAttribute('data-count-suffix') || '',
      dur: u.clamp(num(el.getAttribute('data-count-duration'), 1700), 200, 8000)
    };
  }
  function fmtCount(p, v) {
    var s;
    if (p.dec) { var f = Math.abs(v).toFixed(p.dec).split('.'); s = (v < 0 ? '−' : '') + u.num(f[0]) + ',' + f[1]; }
    else s = (v < 0 ? '−' : '') + u.num(Math.abs(Math.round(v)));
    return p.pre + s + p.suf;
  }
  /** Пишем в первый текстовый узел с цифрами, не трогая вложенную разметку. */
  function writeCount(el, text) {
    var tn = el.__fxText;
    if (!tn || !tn.isConnected || tn.parentNode !== el && !el.contains(tn)) {
      tn = null;
      var it = d.createTreeWalker(el, 4, null);
      while (it.nextNode()) { if (/\d/.test(it.currentNode.nodeValue)) { tn = it.currentNode; break; } }
      if (!tn) { if (el.children.length) return; el.textContent = ''; tn = el.appendChild(d.createTextNode('')); }
      el.__fxText = tn;
    }
    tn.nodeValue = text;
  }
  function setupCount(el) {
    setFlag(el, F_COUNT);
    var p = countParts(el);
    if (!p || !S.hide || !countIO) return;
    el.__fxCount = p;
    writeCount(el, fmtCount(p, p.from));
    counts.add(el);
    countIO.observe(el);
  }
  function countEntries(entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      countIO.unobserve(en.target);
      if (S.gate) startCount(en.target); else countQueue.push(en.target);
    });
  }
  function startCount(el) {
    var p = el.__fxCount;
    if (!p || el.__fxCounting || !el.isConnected) return;
    el.__fxCounting = true;
    var host = el.closest('.fx-r:not(.fx-done)');
    var wait = 180 + (host && host.__fxDelay ? host.__fxDelay : 0);
    setTimeout(function () {
      var t0 = now();
      (function step() {
        if (!el.isConnected || !el.__fxCount) return;
        var k = Math.min(1, (now() - t0) / p.dur);
        var e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k);          // expo-out: быстро, с мягкой посадкой
        writeCount(el, fmtCount(p, p.from + (p.to - p.from) * e));
        if (k < 1) w.requestAnimationFrame(step); else { counts.delete(el); el.__fxCount = null; }
      })();
    }, wait);
  }
  function finishCounts() {
    counts.forEach(function (el) { var p = el.__fxCount; if (p && el.isConnected) writeCount(el, fmtCount(p, p.to)); el.__fxCount = null; });
    counts.clear();
  }

  /* =======================================================================
     4. Параллакс (только видимые элементы, чтение-потом-запись за кадр)
     ======================================================================= */
  var parallax = (function () {
    var all = new Set(), active = new Set(), io = null, queued = false;
    if (hasIO) io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) active.add(en.target); else active.delete(en.target); });
      api.update();
    }, { rootMargin: '25% 0px 25% 0px' });
    function frame() {
      queued = false;
      if (S.level !== 'full' || !S.hide) return;
      var vh = S.vh, reads = [];
      active.forEach(function (el) {
        if (!el.isConnected) { active.delete(el); return; }
        var r = el.getBoundingClientRect(), cur = el.__fxPy || 0;
        var sp = el.__fxSpeed * (S.mobile ? 0.6 : 1);
        var c = r.top - cur + r.height / 2 - vh / 2;
        var lim = vh * 0.6 * Math.abs(sp) + 20;
        reads.push([el, u.clamp(-c * sp, -lim, lim)]);
      });
      reads.forEach(function (x) {
        if (Math.abs(x[1] - (x[0].__fxPy || 0)) < 0.1) return;
        x[0].__fxPy = x[1];
        x[0].style.setProperty('--fx-py', x[1].toFixed(1) + 'px');
      });
    }
    var api = {
      add: function (el) {
        setFlag(el, F_PAR);
        el.__fxSpeed = u.clamp(num(el.getAttribute('data-parallax'), 0.15), -1, 1);
        all.add(el);
        if (io) io.observe(el);
      },
      update: function () { if (!queued && active.size) { queued = true; w.requestAnimationFrame(frame); } },
      prune: function () { all.forEach(function (el) { if (!el.isConnected) { all.delete(el); active.delete(el); if (io) io.unobserve(el); } }); }
    };
    return api;
  })();

  /* =======================================================================
     5. Указатель: курсор, наклон, магнит, подсветка (один rAF-цикл)
     ======================================================================= */
  var P = { x: -100, y: -100, has: false, target: null, moved: false };
  var loopOn = false, lastT = 0;
  var tilts = new Map();         // el → {rx, ry, tx, ty}
  var magnets = new Set(), magActive = new Set(), magIO = null;
  var spotEl = null, spotDirty = false;

  if (hasIO) magIO = new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) magActive.add(en.target); else magActive.delete(en.target); });
  }, { rootMargin: '10% 0px' });

  function addMagnet(el) {
    setFlag(el, F_MAG);
    magnets.add(el);
    if (magIO) magIO.observe(el);
  }
  function wake() { if (!loopOn) { loopOn = true; lastT = now(); w.requestAnimationFrame(tick); } }

  function tick(t) {
    var dt = Math.min(0.05, Math.max(0.001, ((t || now()) - lastT) / 1000));
    lastT = t || now();
    var busy = false;

    // подсветка за курсором
    if (spotDirty && spotEl) {
      spotDirty = false;
      var sr = spotEl.getBoundingClientRect();
      spotEl.style.setProperty('--mx', (P.x - sr.left).toFixed(0) + 'px');
      spotEl.style.setProperty('--my', (P.y - sr.top).toFixed(0) + 'px');
    }

    // наклон
    tilts.forEach(function (s, el) {
      var k = lerpK(0.14, dt);
      s.rx += (s.tx - s.rx) * k; s.ry += (s.ty - s.ry) * k;
      var rest = !s.on && Math.abs(s.rx) < 0.02 && Math.abs(s.ry) < 0.02;
      if (rest || !el.isConnected) {
        el.style.transform = ''; el.classList.remove('fx-tilting'); tilts.delete(el); return;
      }
      el.style.transform = 'perspective(1000px) rotateX(' + s.rx.toFixed(2) + 'deg) rotateY(' + s.ry.toFixed(2) + 'deg)';
      busy = true;
    });

    // магниты
    if (S.hover && magActive.size) {
      var reads = [];
      magActive.forEach(function (el) {
        if (!el.isConnected) { magActive.delete(el); return; }
        var m = el.__fxM || (el.__fxM = { x: 0, y: 0, tx: 0, ty: 0 });
        if (el.closest('.fx-r:not(.fx-done)')) return;    // ждёт окончания появления
        var r = el.getBoundingClientRect();
        var cx = r.left - m.x + r.width / 2, cy = r.top - m.y + r.height / 2;
        var pad = Math.min(70, Math.max(r.width, r.height) * 0.45);
        var inside = P.has && P.x > r.left - m.x - pad && P.x < r.right - m.x + pad && P.y > r.top - m.y - pad && P.y < r.bottom - m.y + pad;
        var str = u.clamp(num(el.getAttribute('data-magnetic'), 0.3), 0, 1);
        reads.push([el, m, inside ? (P.x - cx) * str : 0, inside ? (P.y - cy) * str : 0, inside]);
      });
      reads.forEach(function (x) {
        var el = x[0], m = x[1], k = lerpK(0.16, dt);
        m.x += (x[2] - m.x) * k; m.y += (x[3] - m.y) * k;
        el.classList.toggle('is-magnet', x[4]);
        if (Math.abs(m.x) < 0.05 && Math.abs(m.y) < 0.05 && !x[4]) {
          if (m.x || m.y) { m.x = m.y = 0; el.style.removeProperty('--fx-mx'); el.style.removeProperty('--fx-my'); }
          return;
        }
        el.style.setProperty('--fx-mx', m.x.toFixed(2) + 'px');
        el.style.setProperty('--fx-my', m.y.toFixed(2) + 'px');
        if (Math.abs(x[2] - m.x) > 0.05 || Math.abs(x[3] - m.y) > 0.05) busy = true;
      });
    }

    if (cursor.frame(dt)) busy = true;

    if (busy) w.requestAnimationFrame(tick); else loopOn = false;
  }

  function tiltState(el) {
    var s = tilts.get(el);
    if (!s) { s = { rx: 0, ry: 0, tx: 0, ty: 0, on: false, rect: null }; tilts.set(el, s); el.classList.add('fx-tilting'); }
    return s;
  }
  function tiltMove(el) {
    var s = tiltState(el);
    s.on = true;
    if (!s.rect) s.rect = el.getBoundingClientRect();
    var r = s.rect;
    var px = u.clamp((P.x - r.left) / (r.width || 1), 0, 1), py = u.clamp((P.y - r.top) / (r.height || 1), 0, 1);
    var max = u.clamp(num(el.getAttribute('data-tilt'), 8), 0, 25);
    s.ty = (px - 0.5) * 2 * max;
    s.tx = -(py - 0.5) * 2 * max;
    if (el.__fxGlare) { el.style.setProperty('--fx-gx', (px * 100).toFixed(1) + '%'); el.style.setProperty('--fx-gy', (py * 100).toFixed(1) + '%'); }
  }
  function tiltLeave(el) { var s = tilts.get(el); if (s) { s.on = false; s.tx = s.ty = 0; s.rect = null; } }
  function addGlare(el) {
    setFlag(el, F_GLARE);
    if (!el.hasAttribute('data-tilt-glare') || el.querySelector(':scope > .fx-glare')) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    var g = d.createElement('span');
    g.className = 'fx-glare'; g.setAttribute('aria-hidden', 'true');
    el.appendChild(g);
    el.__fxGlare = true;
  }

  var curTilt = null;
  function onPointerMove(e) {
    if (e.pointerType === 'touch') { cursor.touch(); return; }
    P.x = e.clientX; P.y = e.clientY; P.has = true;
    var t = e.target && e.target.nodeType === 1 ? e.target : null;
    // подсветка (motion-full и soft)
    if (S.level !== 'off') {
      var sp = t && t.closest ? t.closest('[data-spotlight]') : null;
      if (sp) { spotEl = sp; spotDirty = true; }
    }
    // наклон: только мышь и motion-full
    if (S.hover) {
      var tl = t && t.closest ? t.closest('[data-tilt]') : null;
      if (tl !== curTilt) { if (curTilt) tiltLeave(curTilt); curTilt = tl; }
      if (tl) tiltMove(tl);
    }
    cursor.move(e);
    wake();
  }
  function onScroll() {
    tilts.forEach(function (s) { s.rect = null; });
    if (curTilt) tiltMove(curTilt);
    parallax.update();
    progress.update();
    if (S.hover && (magActive.size || S.cursorOn)) wake();
  }
  function onResize() {
    S.vw = w.innerWidth; S.vh = w.innerHeight; S.mobile = S.vw < 768;
    progress.measure();
    parallax.update();
    layoutGradSoon();
    var h = canHover();
    if (h !== S.hover && S.level === 'full') sync();
  }
  var layoutGradSoon = u.debounce(function () { layoutGrad(null); }, 160);

  /* =======================================================================
     Курсор: точка (мгновенно) + кольцо с инерцией, морфинг на интерактиве
     ======================================================================= */
  var cursor = (function () {
    var root = null, ring = null, shape = null, dot = null, label = null;
    var rx = -100, ry = -100, mode = '', morphEl = null, morphR = 0, visible = false, lastLabel = '', lastW = '', lastH = '';
    var INTERACTIVE = 'a[href],button,[role="button"],[role="tab"],label,summary,select,[data-magnetic],[data-lead],input[type="checkbox"],input[type="radio"],input[type="range"],input[type="submit"],input[type="button"],[tabindex]:not([tabindex="-1"])';
    var TEXT = 'input:not([type="checkbox"],[type="radio"],[type="range"],[type="button"],[type="submit"],[type="reset"],[type="color"],[type="file"],[type="date"]),textarea,[contenteditable="true"],[contenteditable=""]';

    function build() {
      root = d.createElement('div');
      root.className = 'fx-cursor';
      root.setAttribute('aria-hidden', 'true');
      root.innerHTML = '<div class="fx-cursor__ring"><span class="fx-cursor__shape"></span><span class="fx-cursor__label"></span></div><div class="fx-cursor__dot"></div>';
      ring = root.firstChild; shape = ring.firstChild; label = ring.lastChild; dot = root.lastChild;
      d.body.appendChild(root);
    }
    function setMode(m, el) {
      if (m === mode && el === morphEl) return;
      root.classList.remove('is-' + mode);
      mode = m; morphEl = m === 'morph' ? el : null;
      if (m) root.classList.add('is-' + m);
      lastW = lastH = '';
      if (morphEl) morphR = parseFloat(getComputedStyle(morphEl).borderTopLeftRadius) || 0;
      else { shape.style.removeProperty('--cw'); shape.style.removeProperty('--ch'); shape.style.removeProperty('--cr'); }
      wake();
    }
    function classify(t) {
      if (!t || !t.closest) return ['', null];
      var lab = t.closest('[data-cursor]');
      if (lab) {
        var v = (lab.getAttribute('data-cursor') || '').trim();
        if (v === 'hide' || v === 'none') return ['hidden', null];
        if (v) return ['label', v];
      }
      if (t.closest(TEXT)) return ['text', null];
      if (t.closest('iframe,video[controls]')) return ['hidden', null];
      var it = t.closest(INTERACTIVE);
      if (!it) return ['', null];
      if (it.matches('.btn,[data-magnetic]') && !it.matches(':disabled')) {
        var r = it.getBoundingClientRect();
        if (r.width < 360 && r.height < 140) return ['morph', it];
      }
      return ['hover', null];
    }
    function setLabel(v) {
      if (v === lastLabel) return;
      lastLabel = v;
      label.textContent = v;
      var wdt = Math.ceil(label.scrollWidth || 0);
      shape.style.setProperty('--lw', Math.min(150, Math.max(92, wdt + 30)) + 'px');
    }
    var api = {
      toggle: function () {
        var on = S.cursorOn && S.gate;
        html.classList.toggle('fx-cursor-on', on);
        if (on && !root && d.body) build();
        if (!on && root) { root.classList.remove('is-visible'); visible = false; }
      },
      touch: function () { if (root && visible) { root.classList.remove('is-visible'); visible = false; } },
      move: function (e) {
        if (!root || !html.classList.contains('fx-cursor-on')) return;
        dot.style.translate = e.clientX + 'px ' + e.clientY + 'px';   // translate, не transform: иначе scale умножит смещение
        if (!visible) {
          visible = true; root.classList.add('is-visible');
          if (rx < -50) { rx = e.clientX; ry = e.clientY; }
        }
      },
      over: function (e) {
        if (!root || !html.classList.contains('fx-cursor-on') || e.pointerType === 'touch') return;
        var c = classify(e.target);
        if (c[0] === 'label') { setLabel(c[1]); setMode('label', null); }
        else setMode(c[0], c[1]);
      },
      out: function (e) {
        if (!root) return;
        if (!e.relatedTarget) { root.classList.remove('is-visible'); visible = false; }
      },
      down: function (on) { if (root) root.classList.toggle('is-down', on); },
      /** Шаг анимации кольца; true = ещё движется. */
      frame: function (dt) {
        if (!root || !visible) return false;
        var tx = P.x, ty = P.y, k = lerpK(0.2, dt);
        if (mode === 'morph' && morphEl) {
          if (!morphEl.isConnected) { setMode('hover', null); }
          else {
            var r = morphEl.getBoundingClientRect();
            var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            tx = cx + (P.x - cx) * 0.12; ty = cy + (P.y - cy) * 0.12;
            var cw = Math.round(r.width + 12) + 'px', ch = Math.round(r.height + 12) + 'px';
            if (cw !== lastW || ch !== lastH) {
              lastW = cw; lastH = ch;
              shape.style.setProperty('--cw', cw);
              shape.style.setProperty('--ch', ch);
              shape.style.setProperty('--cr', Math.min(morphR + 6, (r.height + 12) / 2).toFixed(1) + 'px');
            }
            k = lerpK(0.26, dt);
          }
        }
        rx += (tx - rx) * k; ry += (ty - ry) * k;
        ring.style.translate = rx.toFixed(2) + 'px ' + ry.toFixed(2) + 'px';
        return Math.abs(tx - rx) > 0.15 || Math.abs(ty - ry) > 0.15;
      }
    };
    return api;
  })();

  /* =======================================================================
     6. Полоса прогресса прокрутки
     ======================================================================= */
  var progress = (function () {
    var bar = null, max = 1, queued = false, shown = false;
    function frame() {
      queued = false;
      if (!bar) return;
      var y = w.scrollY || w.pageYOffset || 0;
      var p = max > 0 ? u.clamp(y / max, 0, 1) : 0;
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      var on = y > 24 && max > S.vh * 0.5;
      if (on !== shown) { shown = on; bar.classList.toggle('is-on', on); }
    }
    return {
      init: function () {
        if (bar || !d.body) return;
        bar = d.createElement('div');
        bar.className = 'fx-progress';
        bar.setAttribute('aria-hidden', 'true');
        d.body.appendChild(bar);
        this.measure();
        if ('ResizeObserver' in w) new ResizeObserver(u.rafThrottle(this.measure.bind(this))).observe(d.body);
      },
      measure: function () { max = Math.max(0, html.scrollHeight - w.innerHeight); progress.update(); },
      update: function () { if (!queued && bar) { queued = true; w.requestAnimationFrame(frame); } }
    };
  })();

  /* =======================================================================
     7. «Волна» на кнопках
     ======================================================================= */
  function ripple(btn, x, y) {
    if (S.level !== 'full' || !btn || btn.disabled || btn.classList.contains('is-loading')) return;
    var r = btn.getBoundingClientRect();
    if (!r.width) return;
    if (x == null) { x = r.left + r.width / 2; y = r.top + r.height / 2; }
    var size = Math.ceil(Math.hypot(Math.max(x - r.left, r.right - x), Math.max(y - r.top, r.bottom - y)) * 2.2);
    var s = d.createElement('span');
    s.className = 'fx-ripple';
    s.setAttribute('aria-hidden', 'true');
    s.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (x - r.left - size / 2).toFixed(1) + 'px;top:' + (y - r.top - size / 2).toFixed(1) + 'px';
    btn.appendChild(s);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 800);
  }

  /* =======================================================================
     8. Конфетти: NH.fx.confetti(x, y, {count, colors, spread, power, shapes})
     ======================================================================= */
  var confetti = (function () {
    var cv = null, ctx = null, parts = [], running = false, dpr = 1, last = 0, W = 0, H = 0;
    function size() {
      if (!cv) return;
      dpr = Math.min(w.devicePixelRatio || 1, S.mobile ? 1.5 : 2);
      W = w.innerWidth; H = w.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function ensure() {
      if (cv) return true;
      cv = d.createElement('canvas');
      cv.className = 'fx-confetti';
      cv.setAttribute('aria-hidden', 'true');
      ctx = cv.getContext('2d');
      if (!ctx) { cv = null; return false; }
      d.body.appendChild(cv);
      size();
      w.addEventListener('resize', size);
      return true;
    }
    function destroy() {
      w.removeEventListener('resize', size);
      if (cv && cv.parentNode) cv.parentNode.removeChild(cv);
      cv = ctx = null; parts = []; running = false;
    }
    function star(c, r) {
      c.beginPath();
      for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      c.closePath(); c.fill();
    }
    function frame(t) {
      if (!cv) return;
      var real = Math.min(0.25, Math.max(0.001, (t - last) / 1000)); last = t;
      var dt = Math.min(0.04, real);                 // физика устойчива, а «возраст» идёт по реальным часам
      ctx.clearRect(0, 0, W, H);
      var alive = 0;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (p.dead) continue;
        p.age += real;
        if (p.delay > 0) { p.delay -= real; alive++; continue; }
        var drag = Math.pow(p.drag, dt * 60);
        p.vx *= drag; p.vy = p.vy * drag + 1350 * p.grav * dt;
        p.wob += p.wobS * dt;
        p.x += (p.vx + Math.sin(p.wob) * 40) * dt; p.y += p.vy * dt;
        p.rot += p.vr * dt; p.flip += p.flipS * dt;
        var fade = p.age > p.ttl - 0.6 ? Math.max(0, (p.ttl - p.age) / 0.6) : 1;
        if (p.age >= p.ttl || p.y > H + 40) { p.dead = true; continue; }
        alive++;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.flip));
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') { ctx.beginPath(); ctx.arc(0, 0, p.w * 0.45, 0, 6.2832); ctx.fill(); }
        else if (p.shape === 'star') star(ctx, p.w * 0.7);
        else if (p.shape === 'ribbon') ctx.fillRect(-p.w * 0.2, -p.h, p.w * 0.4, p.h * 2);
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (alive) w.requestAnimationFrame(frame); else destroy();
    }
    function palette() {
      var cs = getComputedStyle(html), g = function (n, fb) { return (cs.getPropertyValue(n) || '').trim() || fb; };
      return [g('--accent', '#38e1ff'), g('--accent-2', '#ff8a3d'), g('--accent-3', '#9b7bff'), '#ffffff', '#ffd166'];
    }
    return function (x, y, opts) {
      opts = opts || {};
      if (NH.motion === 'off' || !d.body) return Promise.resolve();
      if (!ensure()) return Promise.resolve();
      x = isFinite(+x) && x !== null ? +x : W / 2; y = isFinite(+y) && y !== null ? +y : H * 0.45;
      var n = Math.round(u.clamp(num(opts.count, 110), 1, 400) * (NH.motion === 'soft' ? 0.5 : 1) * (S.mobile ? 0.75 : 1));
      var colors = Array.isArray(opts.colors) && opts.colors.length ? opts.colors : palette();
      var shapes = Array.isArray(opts.shapes) && opts.shapes.length ? opts.shapes : ['rect', 'rect', 'ribbon', 'circle'];
      var spread = u.clamp(num(opts.spread, 360), 10, 360) * Math.PI / 180;
      var power = u.clamp(num(opts.power, 1), 0.2, 3);
      var full = spread >= 6.2;
      for (var i = 0; i < n; i++) {
        var a = full ? Math.random() * 6.2832 : -Math.PI / 2 + (Math.random() - 0.5) * spread;
        var v = (380 + Math.random() * 720) * power;
        var sz = 6 + Math.random() * 7;
        parts.push({
          x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (full ? 260 * power : 120),
          w: sz, h: sz * (0.45 + Math.random() * 0.5), rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 14,
          flip: Math.random() * 6.28, flipS: 4 + Math.random() * 8, wob: Math.random() * 6.28, wobS: 3 + Math.random() * 5,
          drag: 0.955 + Math.random() * 0.02, grav: 0.55 + Math.random() * 0.35, age: 0, ttl: 2.4 + Math.random() * 1.6,
          delay: Math.random() * 0.08, color: colors[i % colors.length], shape: shapes[(Math.random() * shapes.length) | 0]
        });
      }
      if (!running) { running = true; last = now(); w.requestAnimationFrame(frame); }
      return new Promise(function (res) { setTimeout(res, 4200); });
    };
  })();

  /* =======================================================================
     Сканирование и обновление
     ======================================================================= */
  var mo = null;

  function setup(el) {
    if (el.hasAttribute('data-split') && !flag(el, F_SPLIT)) setupSplit(el);
    if (el.hasAttribute('data-reveal') && !flag(el, F_REVEAL)) setupReveal(el);
    if (el.hasAttribute('data-count') && !flag(el, F_COUNT)) setupCount(el);
    if (el.hasAttribute('data-tilt') && !flag(el, F_GLARE)) addGlare(el);
    if (el.hasAttribute('data-parallax') && !flag(el, F_PAR)) parallax.add(el);
    if (el.hasAttribute('data-magnetic') && !flag(el, F_MAG)) addMagnet(el);
  }
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 1 && root.matches && root.matches(SEL)) setup(root);
    if (root.querySelectorAll) u.qsa(SEL, root).forEach(setup);
  }
  function prune() {
    pending.forEach(function (el) { if (!el.isConnected) { pending.delete(el); if (revealIO) revealIO.unobserve(el); } });
    counts.forEach(function (el) { if (!el.isConnected) { counts.delete(el); if (countIO) countIO.unobserve(el); } });
    magnets.forEach(function (el) { if (!el.isConnected) { magnets.delete(el); magActive.delete(el); if (magIO) magIO.unobserve(el); } });
    parallax.prune();
    gradHosts.forEach(function (h) { if (!h.isConnected) gradHosts.delete(h); });
    proxies.forEach(function (l, sc) { if (!sc.isConnected) { proxies.delete(sc); if (revealIO) revealIO.unobserve(sc); } });
    queue = queue.filter(function (el) { return el.isConnected; });
  }
  /** Элементы, добавленные секциями позже (без refresh), тоже обрабатываются. */
  function onMutations(recs) {
    for (var i = 0; i < recs.length; i++) {
      var add = recs[i].addedNodes;
      for (var j = 0; j < add.length; j++) {
        var n = add[j];
        if (n.nodeType !== 1) continue;
        var c = typeof n.className === 'string' ? n.className : '';
        if (c.indexOf('fx-') === 0) continue;
        scan(n);
      }
    }
  }

  /* =======================================================================
     Публичный API
     ======================================================================= */
  fx.init = function () {
    if (S.inited) { fx.refresh(d.body); return; }
    S.inited = true;
    if (hasIO) {
      revealIO = new IntersectionObserver(revealEntries, { rootMargin: '0px 0px -7% 0px', threshold: 0 });
      countIO = new IntersectionObserver(countEntries, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
      // Приостанавливаем фоновую анимацию за пределами экрана.
      // Небольшой запас позволяет возобновить движение до появления секции.
      var scenery = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('fx-away', !entry.isIntersecting);
        });
      }, { rootMargin: '120px 0px' });
      function watchSections() {
        u.qsa('#main > section').forEach(function (section) { scenery.observe(section); });
      }
      watchSections();
      NH.on('rendered', watchSections);
    }
    sync();
    progress.init();
    scan(d.body);

    var pass = { passive: true };
    d.addEventListener('pointermove', onPointerMove, pass);
    d.addEventListener('pointerover', function (e) { cursor.over(e); }, pass);
    d.addEventListener('pointerout', function (e) {
      cursor.out(e);
      if (curTilt && (!e.relatedTarget || !curTilt.contains(e.relatedTarget))) { tiltLeave(curTilt); curTilt = null; wake(); }
    }, pass);
    d.addEventListener('pointerdown', function (e) {
      cursor.down(true);
      var b = e.target && e.target.closest ? e.target.closest('.btn') : null;
      if (b && e.button === 0) ripple(b, e.clientX, e.clientY);
    }, pass);
    d.addEventListener('pointerup', function () { cursor.down(false); }, pass);
    d.addEventListener('click', function (e) {   // клавиатура (Enter/Пробел): волна из центра
      if (e.detail !== 0) return;
      var b = e.target && e.target.closest ? e.target.closest('.btn') : null;
      if (b) ripple(b);
    }, true);
    w.addEventListener('scroll', onScroll, pass);
    w.addEventListener('resize', u.rafThrottle(onResize), pass);
    d.addEventListener('visibilitychange', function () { if (d.hidden) cursor.touch(); });
    w.addEventListener('blur', function () { cursor.touch(); cursor.down(false); });

    if ('MutationObserver' in w && d.body) {
      mo = new MutationObserver(onMutations);
      mo.observe(d.body, { childList: true, subtree: true });
    }
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { layoutGrad(null); progress.measure(); });

    if (NH.isPreview) openGate();
    else { NH.on('ready', openGate); setTimeout(openGate, 4500); }
  };

  /** Повторная обработка после отрисовки секции (идемпотентно). */
  fx.refresh = function (root) {
    if (!S.inited) return;                   // первая отрисовка идёт до init: init просканирует всё
    sync();
    prune();
    scan(root && root.nodeType ? root : d.body);
    parallax.update();
  };

  /** Показать сразу (например, контент модального окна): el или всё внутри root. */
  fx.reveal = function (root) {
    if (!root) return;
    var list = (root.matches && root.matches('.fx-r') ? [root] : []).concat(u.qsa('.fx-r:not(.fx-in)', root));
    list.forEach(function (el) { if (revealIO) revealIO.unobserve(el); pending.delete(el); show(el, 0); });
  };

  fx.confetti = confetti;
  fx.ripple = function (btn) { ripple(btn); };
  fx.level = function () { return S.level; };
})(window, document, window.NH);
