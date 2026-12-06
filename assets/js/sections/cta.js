/* =========================================================================
   Новые Горизонты · финальный призыв (cta) · владелец: steps

   «Рассвет над хребтом»: во всю ширину небо с градиентной сеткой (CSS),
   холст с полярным сиянием, звёздами и парящими искрами, восходящее
   зарево и три слоя сибирских гор с тайгой (SVG, параллакс через
   scroll-driven CSS там, где браузер умеет). Крупный заголовок по словам
   поднимается из-под «горизонта», главная кнопка магнитная (data-magnetic,
   fx.js), вторая ведёт в DIKIDI (safeHref, target=_blank rel=noopener).
   Холст: DPR ≤ 2 (≤ 1.5 на телефоне), пауза вне экрана и на скрытой
   вкладке; motion 'soft' | 'off' и reduce → один статичный кадр.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var TAU = Math.PI * 2;

  function str(v) { return v == null ? '' : String(v).trim(); }
  function f1(v) { return Math.round(v * 10) / 10; }

  /* ---------- Горы: детерминированные силуэты (считаются один раз) ---------- */
  /** Хребет: опорные вершины + рекурсивное смещение середин. */
  function ridge(seed, keys, disp, rough, levels) {
    var rnd = u.seeded(seed), pts = keys.map(function (k) { return { x: k[0], y: k[1] }; });
    for (var l = 0; l < levels; l++) {
      var next = [pts[0]];
      for (var i = 0; i < pts.length - 1; i++) {
        var a = pts[i], b = pts[i + 1];
        next.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + (rnd() - 0.5) * disp });
        next.push(b);
      }
      pts = next; disp *= rough;
    }
    return pts;
  }
  function polyline(pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + f1(p.x) + ' ' + f1(p.y); }).join(''); }
  function yAt(pts, x) {
    for (var i = 1; i < pts.length; i++) if (pts[i].x >= x) { var a = pts[i - 1], b = pts[i]; return u.lerp(a.y, b.y, (x - a.x) / Math.max(0.001, b.x - a.x)); }
    return pts[pts.length - 1].y;
  }
  /** Ели вдоль переднего склона: двухъярусные силуэты, растут группами. */
  function forest(seed, pts, W) {
    var rnd = u.seeded(seed), out = '', x = 4;
    while (x < W) {
      var grove = 0.5 + 0.5 * Math.sin(x / 120 + 1.3) * Math.sin(x / 47 + 0.4);
      if (grove > 0.32) {
        var h = 9 + grove * 20 + rnd() * 9, wd = h * (0.26 + rnd() * 0.08), y = yAt(pts, x) + 2;
        out += 'M' + f1(x - wd) + ' ' + f1(y) + 'L' + f1(x - wd * 0.42) + ' ' + f1(y - h * 0.42) + 'L' + f1(x - wd * 0.7) + ' ' + f1(y - h * 0.4) +
          'L' + f1(x) + ' ' + f1(y - h) + 'L' + f1(x + wd * 0.7) + ' ' + f1(y - h * 0.4) + 'L' + f1(x + wd * 0.42) + ' ' + f1(y - h * 0.42) + 'L' + f1(x + wd) + ' ' + f1(y) + 'Z';
      }
      x += 5 + rnd() * 9 + (grove > 0.32 ? 0 : 14);
    }
    return out;
  }
  var mountainsCache = '';
  function mountains() {
    if (mountainsCache) return mountainsCache;
    // Дальний хребет: острые «зубья» (как Поднебесные Зубья), подсвечен зарёй
    var back = ridge(7, [[0, 300], [150, 238], [330, 262], [470, 176], [600, 236], [735, 150], [820, 196], [905, 138], [1010, 228], [1150, 190], [1290, 246], [1440, 214]], 46, 0.56, 5);
    // Средний: покатые увалы
    var mid = ridge(19, [[0, 168], [210, 128], [420, 178], [640, 120], [860, 172], [1080, 116], [1270, 160], [1440, 132]], 26, 0.5, 5);
    // Передний: тайга
    var front = ridge(31, [[0, 128], [260, 104], [520, 134], [780, 112], [1040, 136], [1240, 106], [1440, 124]], 14, 0.5, 4);
    var backD = polyline(back), midD = polyline(mid), frontD = polyline(front);
    mountainsCache =
      '<svg class="cta-mtn cta-mtn--back" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="cta-mg-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="cta-ms cta-ms--b1"/><stop offset=".7" class="cta-ms cta-ms--b2"/></linearGradient>' +
        '<linearGradient id="cta-mg-rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="cta-ms cta-ms--r0"/><stop offset=".5" class="cta-ms cta-ms--r1"/><stop offset="1" class="cta-ms cta-ms--r0"/></linearGradient></defs>' +
        '<path class="cta-mtn__fill" fill="url(#cta-mg-back)" d="' + backD + 'L1440 400L0 400Z"/>' +
        '<path class="cta-mtn__rim" stroke="url(#cta-mg-rim)" d="' + backD + '"/>' +
      '</svg>' +
      '<svg class="cta-mtn cta-mtn--mid" viewBox="0 0 1440 290" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="cta-mg-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="cta-ms cta-ms--m1"/><stop offset="1" class="cta-ms cta-ms--m2"/></linearGradient></defs>' +
        '<path fill="url(#cta-mg-mid)" d="' + midD + 'L1440 290L0 290Z"/>' +
      '</svg>' +
      '<svg class="cta-mtn cta-mtn--front" viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<path class="cta-mtn__front" d="' + frontD + 'L1440 170L0 170Z' + forest(53, front, 1440) + '"/>' +
      '</svg>';
    return mountainsCache;
  }

  /* ---------- Разметка ---------- */
  function linkAttrs(href, lead) {
    var h = u.safeHref(href), ext = /^https?:/i.test(h);
    return 'href="' + u.esc(h) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + (str(lead) ? ' data-lead="' + u.esc(lead) + '"' : '');
  }
  function linkIcon(href) {
    if (/dikidi/i.test(href)) return 'calendar-check';
    if (/t\.me|telegram/i.test(href)) return 'telegram';
    if (/^tel:/i.test(href)) return 'phone';
    if (/vk\.(com|ru)/i.test(href)) return 'vk';
    return '';
  }
  /** Заголовок по словам: визуальные слова aria-hidden, полный текст для чтения экраном. */
  function titleHTML(text) {
    var lines = text.split(/\r?\n/), idx = 0, total = text.split(/\s+/).filter(Boolean).length;
    var vis = lines.map(function (line) {
      return line.split(/\s+/).filter(Boolean).map(function (wd) {
        var i = idx++, grad = total > 1 && i === total - 1;
        return '<span class="cta-w' + (grad ? ' cta-w--grad' : '') + '"><span class="cta-w__i" style="--i:' + i + '">' + u.esc(wd) + '</span></span>';
      }).join(' ');
    }).join('<br>');
    return '<span class="visually-hidden">' + u.esc(text.replace(/\s+/g, ' ')) + '</span><span class="cta-title__vis" aria-hidden="true">' + vis + '</span>';
  }

  NH.sections.cta = {
    render: function (data, ctx) {
      data = data || {};
      var c = (ctx && ctx.content) || {}, ct = c.contacts || {};
      var title = str(data.title), text = str(data.text);
      var p = data.primary || {}, s = data.secondary || {};
      var pText = str(p.text), pHref = str(p.href) || '#lead';
      var sText = str(s.text), sHref = str(s.href) || str(ct.booking && ct.booking.url);
      var phone = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (x) { return x && str(x.number); })[0];

      var btns = '';
      if (pText) {
        btns += '<span class="cta-mag" data-magnetic="0.35">' +
          '<span class="cta-halo" aria-hidden="true"></span>' +
          '<a class="btn btn--primary btn--lg cta-btn cta-btn--primary" ' + linkAttrs(pHref, p.lead) + '>' +
            '<span>' + u.esc(pText) + '</span>' + NH.icon('arrow-right') +
          '</a>' +
        '</span>';
      }
      if (sText && sHref) {
        var sIco = linkIcon(sHref), sExt = /^https?:/i.test(u.safeHref(sHref));
        btns += '<a class="btn btn--glass btn--lg cta-btn cta-btn--secondary" ' + linkAttrs(sHref, s.lead) + '>' +
          (sIco ? NH.icon(sIco) : '') + '<span>' + u.esc(sText) + '</span>' + (sExt ? NH.icon('arrow-up-right', { cls: 'cta-btn__ext' }) : '') +
          (sExt ? '<span class="visually-hidden"> (откроется в новой вкладке)</span>' : '') +
        '</a>';
      }

      var sky = '<div class="cta-sky" aria-hidden="true">' +
        '<div class="cta-mesh"><i class="cta-blob cta-blob--1"></i><i class="cta-blob cta-blob--2"></i><i class="cta-blob cta-blob--3"></i><i class="cta-blob cta-blob--4"></i></div>' +
        '<canvas class="cta-canvas"></canvas>' +
        '<div class="cta-dawn"></div>' +
        '<div class="cta-sun"></div>' +
        '<div class="cta-range">' + mountains() + '</div>' +
      '</div>';

      return '<div class="cta-band">' + sky +
        '<div class="container cta-inner">' +
          (str(data.eyebrow) ? '<span class="eyebrow cta-eyebrow" data-reveal="up">' + u.esc(data.eyebrow) + '</span>' : '') +
          (title
            ? '<h2 class="cta-title" id="cta-title">' + titleHTML(title) + '</h2>'
            : '<h2 class="visually-hidden" id="cta-title">Оставить заявку</h2>') +
          (text ? '<p class="cta-text" data-reveal="up" data-reveal-delay="180">' + u.nl2br(text) + '</p>' : '') +
          (btns ? '<div class="cta-actions" data-reveal="up" data-reveal-delay="280">' + btns + '</div>' : '') +
          (phone ? '<p class="cta-alt" data-reveal="fade" data-reveal-delay="420">или позвоните <a class="cta-alt__tel" href="' + u.esc(u.phoneHref(phone.number)) + '">' + u.esc(u.formatPhone(phone.number)) + '</a>' + (str(phone.label) ? ', ' + u.esc(phone.label) : '') + '</p>' : '') +
        '</div>' +
      '</div>';
    },

    mount: function (el, data, ctx) {
      var band = el.querySelector('.cta-band');
      if (!band) return function () {};
      var offs = [], scene = null;
      var live = ctx.motion === 'full' && !u.reducedMotion();
      if (live) {
        band.classList.add('is-live');
        // бесконечные CSS-анимации (пятна, ореол кнопки) работают, только пока секция в кадре
        offs.push(u.inView(band, function (en) { band.classList.toggle('is-playing', !!en.isIntersecting); }, { once: false, both: true, rootMargin: '80px 0px' }));
      }

      /* Заголовок: слова поднимаются из-за «горизонта», когда секция в кадре */
      var title = el.querySelector('.cta-title');
      if (title && title.querySelector('.cta-w') && live && !ctx.preview) {
        title.classList.add('is-armed');
        offs.push(u.inView(title, function () { title.classList.add('is-in'); }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' }));
      }

      var canvas = el.querySelector('.cta-canvas');
      if (canvas && canvas.getContext) {
        try { scene = createScene(canvas, band, live); } catch (e) { scene = null; }
      }
      return function cleanup() {
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        offs = [];
        if (scene) scene.destroy();
        scene = null;
      };
    }
  };

  /* =========================================================================
     Холст: полярное сияние (вертикальные «занавеси» из растянутых
     градиентных полосок, режим наложения lighter), звёзды, искры.
     ========================================================================= */
  function createScene(canvas, host, live) {
    var g = canvas.getContext('2d');
    if (!g) return null;
    var css = w.getComputedStyle(d.documentElement);
    function rgb(name, fb) { var v = (css.getPropertyValue(name) || '').trim(); return /^\d+\s*,\s*\d+\s*,\s*\d+$/.test(v) ? v.replace(/\s+/g, '') : fb; }
    var C1 = rgb('--accent-rgb', '56,225,255'), C3 = rgb('--accent-3-rgb', '155,123,255'), C2 = rgb('--accent-2-rgb', '255,138,61');
    var mobile = u.isMobile();

    function strip(c) {
      var s = d.createElement('canvas'); s.width = 2; s.height = 128;
      var x = s.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 128);
      gr.addColorStop(0, 'rgba(' + c + ',0)');
      gr.addColorStop(0.5, 'rgba(' + c + ',.16)');
      gr.addColorStop(0.84, 'rgba(' + c + ',.7)');
      gr.addColorStop(0.94, 'rgba(' + c + ',1)');
      gr.addColorStop(1, 'rgba(' + c + ',0)');
      x.fillStyle = gr; x.fillRect(0, 0, 2, 128);
      return s;
    }
    function sprite(c) {
      var s = d.createElement('canvas'); s.width = s.height = 32;
      var x = s.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(0.18, 'rgba(' + c + ',.9)');
      gr.addColorStop(0.45, 'rgba(' + c + ',.25)');
      gr.addColorStop(1, 'rgba(' + c + ',0)');
      x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
      return s;
    }
    var ribbons = [
      { img: strip(C1), base: 0.3, amp: 0.07, h: 0.36, f1: 0.9, f2: 2.3, f3: 3.1, s1: 0.16, s2: 0.23, s3: 0.37, ph: 0.2, a: 0.55 },
      { img: strip(C3), base: 0.4, amp: 0.06, h: 0.3, f1: 1.3, f2: 3.1, f3: 2.4, s1: -0.12, s2: 0.19, s3: 0.29, ph: 2.1, a: 0.46 },
      { img: strip(C2), base: 0.5, amp: 0.045, h: 0.2, f1: 0.7, f2: 2.7, f3: 4.2, s1: 0.1, s2: -0.17, s3: 0.43, ph: 4.4, a: 0.3 }
    ];
    var sprites = [sprite(C1), sprite(C2), sprite(C3)];

    var W = 0, H = 0, q = 1, stars = [], motes = [], rnd = u.seeded(77);
    var raf = 0, visible = false, dead = false, last = 0, clock = 18, aur = null;

    function seed() {
      var ns = Math.round(u.clamp(W * H / 7000, 30, 140)), nm = mobile ? 16 : 34;
      stars = []; motes = [];
      for (var i = 0; i < ns; i++) stars.push({ x: rnd() * W, y: Math.pow(rnd(), 1.4) * H * 0.62, r: 0.4 + rnd() * 0.9, a: 0.25 + rnd() * 0.6, sp: 0.6 + rnd() * 2.2, ph: rnd() * TAU });
      for (var j = 0; j < nm; j++) motes.push(mote(true));
    }
    function mote(anywhere) {
      return { x: rnd() * W, y: anywhere ? H * (0.25 + rnd() * 0.75) : H + 10, r: 1 + rnd() * 2.4, vy: 7 + rnd() * 16, sw: 6 + rnd() * 18, sf: 0.3 + rnd() * 0.7, ph: rnd() * TAU, k: rnd() < 0.5 ? 1 : (rnd() < 0.6 ? 0 : 2), a: 0.35 + rnd() * 0.5 };
    }

    function resize() {
      var r = host.getBoundingClientRect();
      var cw = Math.max(1, Math.round(r.width)), ch = Math.max(1, Math.round(r.height));
      var dpr = Math.min(w.devicePixelRatio || 1, mobile ? 1.5 : 2);
      var nq = Math.min(1, dpr * 0.6);
      if (cw === W && ch === H && nq === q && stars.length) return false;
      var reseed = !stars.length || Math.abs(cw - W) > 40 || Math.abs(ch - H) > 40;
      W = cw; H = ch; q = nq;
      canvas.width = Math.max(1, Math.round(W * q));
      canvas.height = Math.max(1, Math.round(H * q));
      if (!aur) aur = d.createElement('canvas');
      aur.width = Math.max(8, Math.round(W / 5));     // буфер сияния: 1/5 ширины
      aur.height = Math.max(8, Math.round(H / 3));
      if (reseed) seed();
      return true;
    }

    function edge(nx) { var a = u.clamp(nx / 0.14, 0, 1), b = u.clamp((1 - nx) / 0.14, 0, 1); return a * a * (3 - 2 * a) * b * b * (3 - 2 * b); }

    function draw(t, dt) {
      g.setTransform(q, 0, 0, q, 0, 0);
      g.globalCompositeOperation = 'source-over';
      g.globalAlpha = 1;
      g.clearRect(0, 0, W, H);

      // звёзды
      g.fillStyle = '#fff';
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i], tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
        g.globalAlpha = s.a * tw;
        g.fillRect(s.x, s.y, s.r * 1.6, s.r * 1.6);
      }

      // сияние: рисуется в маленький буфер и растягивается (мягкие занавеси без «штрихкода»)
      if (aur) {
        var A = aur.getContext('2d'), aw = aur.width, ah = aur.height;
        A.setTransform(1, 0, 0, 1, 0, 0);
        A.globalCompositeOperation = 'source-over';
        A.globalAlpha = 1;
        A.clearRect(0, 0, aw, ah);
        A.globalCompositeOperation = 'lighter';
        for (var k = 0; k < ribbons.length; k++) {
          var rb = ribbons[k];
          for (var x = 0; x < aw; x++) {      // столбцы по 1 px без перекрытий: после растяжения получается гладкий шёлк
            var nx = x / aw, e = edge(nx);
            if (e <= 0.01) continue;
            var y = ah * (rb.base + rb.amp * Math.sin(nx * rb.f1 * TAU + t * rb.s1 + rb.ph) + rb.amp * 0.55 * Math.sin(nx * rb.f2 * TAU - t * rb.s2 + rb.ph * 1.7));
            var br = (0.55 + 0.45 * Math.sin(nx * rb.f3 * TAU + t * rb.s3 + rb.ph)) * (0.8 + 0.2 * Math.sin(x * 1.3 + t * 0.7 + rb.ph) * Math.sin(x * 0.37 - t * 0.4)) * e;
            if (br <= 0.02) continue;
            var hh = ah * rb.h * (0.62 + 0.38 * Math.sin(nx * rb.f2 * 3.3 + t * rb.s3 * 0.6 + rb.ph));
            A.globalAlpha = rb.a * br;
            A.drawImage(rb.img, x, y - hh, 1, hh);
          }
        }
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = 1;
        g.imageSmoothingEnabled = true;
        if ('imageSmoothingQuality' in g) g.imageSmoothingQuality = 'high';
        g.drawImage(aur, 0, 0, aw, ah, 0, 0, W, H);
      }
      g.globalCompositeOperation = 'lighter';

      // искры: поднимаются от горизонта и тают
      for (var m = 0; m < motes.length; m++) {
        var p = motes[m];
        if (dt) {
          p.y -= p.vy * dt;
          if (p.y < H * 0.12) { motes[m] = p = mote(false); }
        }
        var px = p.x + Math.sin(t * p.sf + p.ph) * p.sw;
        var life = u.clamp((p.y - H * 0.12) / (H * 0.3), 0, 1) * u.clamp((H + 10 - p.y) / (H * 0.12), 0, 1);
        if (life <= 0.01) continue;
        var sz = p.r * 6;
        g.globalAlpha = p.a * life * (0.7 + 0.3 * Math.sin(t * 2.3 + p.ph));
        g.drawImage(sprites[p.k], px - sz / 2, p.y - sz / 2, sz, sz);
      }
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
    }

    function frame(now) {
      raf = 0;
      if (dead || !visible || d.hidden) { last = 0; return; }
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      if (mobile && last && now - last < 30) { raf = w.requestAnimationFrame(frame); return; } // ~30 к/с на телефоне
      last = now;
      clock += dt;
      draw(clock, dt);
      raf = w.requestAnimationFrame(frame);
    }
    function play() { if (live && !raf && !dead && visible && !d.hidden) { last = 0; raf = w.requestAnimationFrame(frame); } }
    function stop() { if (raf) w.cancelAnimationFrame(raf); raf = 0; last = 0; }

    resize();
    draw(clock, 0);

    var io = null, ro = null;
    if ('IntersectionObserver' in w) {
      io = new IntersectionObserver(function (en) {
        visible = en[en.length - 1].isIntersecting;
        if (visible) play(); else stop();
      }, { rootMargin: '120px 0px' });
      io.observe(host);
    } else { visible = true; play(); }
    var onResize = u.rafThrottle(function () { if (!dead && resize()) draw(clock, 0); });
    if ('ResizeObserver' in w) { ro = new ResizeObserver(onResize); ro.observe(host); }
    var offResize = u.on(w, 'resize', onResize);
    var offVis = u.on(d, 'visibilitychange', function () { if (d.hidden) stop(); else play(); });

    return {
      destroy: function () {
        dead = true; stop();
        if (io) io.disconnect();
        if (ro) ro.disconnect();
        offResize(); offVis();
      }
    };
  }
})(window, document, window.NH);
