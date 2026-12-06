/* =========================================================================
   Новые Горизонты · живой пейзаж NH.HorizonScene и общий набор эффектов
   NH.HorizonFX (полярное сияние, снег / солнечная пыль, мягкие спрайты).
   Владелец: hero. Используется первым экраном и экраном входа в админку.

     var s = new NH.HorizonScene(canvas, { season:'winter'|'summer', interactive:true, quality:1 });
     s.start(); s.stop(); s.setSeason('summer'); s.setScroll(px); s.destroy();

   Небо «ночь → рассвет», звёзды, сияние, слоистые хребты Кузнецкого Алатау
   с тайгой, туман, снег зимой, тёплая пыль и озеро с бликами летом.
   Производительность: DPR не выше 2 (1.5 на телефоне), пауза вне экрана и
   во скрытой вкладке, при NH.motion 'soft' | 'off' рисуется один статичный кадр.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH) return;
  var u = NH.u;
  var TAU = Math.PI * 2;

  /* ---------- Мелкие помощники ---------- */
  function now() { return w.performance && w.performance.now ? w.performance.now() : Date.now(); }
  function cnv(wd, ht) { var c = d.createElement('canvas'); c.width = Math.max(1, wd | 0); c.height = Math.max(1, ht | 0); return c; }
  function mixC(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function rgba(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a == null ? 1 : +a.toFixed(3)) + ')'; }
  function smooth(e0, e1, x) { var t = u.clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
  function dprCap(q) {
    var mob = u.isMobile() || u.isTouch();
    var r = Math.min(w.devicePixelRatio || 1, mob ? 1.5 : 2);
    return Math.max(1, r * (q == null ? 1 : q));
  }
  /** Цвет из CSS-переменной вида '56,225,255' (первая найденная из списка). */
  function rgbVar(names, fb) {
    try {
      var cs = getComputedStyle(d.documentElement);
      for (var i = 0; i < names.length; i++) {
        var v = cs.getPropertyValue(names[i]).trim();
        if (!v) continue;
        if (v.charAt(0) === '#') { v = u.hexToRgb(v); }
        var p = v.split(',').map(function (x) { return parseFloat(x); });
        if (p.length === 3 && p.every(function (x) { return isFinite(x); })) return p;
      }
    } catch (e) { /* нет стилей */ }
    return fb.slice();
  }

  /* ---------- Спрайты (кешируются по цвету) ---------- */
  var spriteCache = {};
  /** Мягкая точка: яркое ядро и ореол. soft=true — ровный диск боке. */
  function dot(c, soft) {
    var key = 'd' + (soft ? 's' : '') + c.map(function (x) { return x | 0; }).join(',');
    if (spriteCache[key]) return spriteCache[key];
    var s = 48, cv = cnv(s, s), x = cv.getContext('2d');
    var g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    if (soft) { g.addColorStop(0, rgba(c, .9)); g.addColorStop(.55, rgba(c, .45)); g.addColorStop(.8, rgba(c, .12)); g.addColorStop(1, rgba(c, 0)); }
    else { g.addColorStop(0, rgba(c, 1)); g.addColorStop(.22, rgba(c, .9)); g.addColorStop(.45, rgba(c, .28)); g.addColorStop(1, rgba(c, 0)); }
    x.fillStyle = g; x.fillRect(0, 0, s, s);
    return (spriteCache[key] = cv);
  }
  /** Широкое свечение (свет за курсором, солнце). */
  function glow(c) {
    var key = 'g' + c.map(function (x) { return x | 0; }).join(',');
    if (spriteCache[key]) return spriteCache[key];
    var s = 256, cv = cnv(s, s), x = cv.getContext('2d');
    var g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, rgba(c, .85)); g.addColorStop(.18, rgba(c, .42)); g.addColorStop(.45, rgba(c, .12)); g.addColorStop(1, rgba(c, 0));
    x.fillStyle = g; x.fillRect(0, 0, s, s);
    return (spriteCache[key] = cv);
  }
  /** Вертикальная «занавесь» сияния: яркий нижний край, растворение вверх. */
  function curtain(c) {
    var cv = cnv(2, 96), x = cv.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, 96);
    g.addColorStop(0, rgba(c, 0)); g.addColorStop(.45, rgba(c, .18)); g.addColorStop(.82, rgba(c, .85)); g.addColorStop(.9, rgba(c, 1)); g.addColorStop(1, rgba(c, 0));
    x.fillStyle = g; x.fillRect(0, 0, 2, 96);
    return cv;
  }

  /* ---------- Полярное сияние ----------
     Рисуется в маленький буфер (≈1/4 размера) и растягивается со сглаживанием:
     мягкое свечение без дорогих фильтров размытия. */
  function Aurora(opts) {
    opts = opts || {};
    var r = u.seeded(opts.seed || 7), n = opts.count || 3;
    this.scale = opts.scale || .25;
    this.step = opts.step || 2;
    this.top = opts.top == null ? .16 : opts.top;
    this.ribbons = [];
    for (var i = 0; i < n; i++) {
      this.ribbons.push({
        y: this.top + i * .085 + r() * .05, amp: .045 + r() * .05, h: .2 + r() * .14,
        f1: 1.2 + r() * 1.6, f2: 2.6 + r() * 2.6, s1: .018 + r() * .025, s2: .012 + r() * .02,
        p: r() * TAU, a: .5 + r() * .35, ci: i % 3
      });
    }
    this.c = cnv(4, 4); this.x = this.c.getContext('2d');
    this.key = ''; this.sprites = [];
  }
  Aurora.prototype.setColors = function (cols) {
    var key = cols.map(function (c) { return c.map(function (v) { return Math.round(v); }).join(','); }).join('|');
    if (key === this.key) return;
    this.key = key; this.sprites = cols.map(curtain);
  };
  Aurora.prototype.resize = function (W, H) {
    this.c.width = Math.max(16, Math.round(W * this.scale));
    this.c.height = Math.max(16, Math.round(H * this.scale));
  };
  Aurora.prototype.render = function (t, intensity) {
    var x = this.x, W = this.c.width, H = this.c.height, step = this.step;
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    x.clearRect(0, 0, W, H);
    if (!this.sprites.length || intensity <= 0) return;
    x.globalCompositeOperation = 'lighter';
    for (var k = 0; k < this.ribbons.length; k++) {
      var rb = this.ribbons[k], sp = this.sprites[rb.ci % this.sprites.length];
      for (var px = -step; px < W + step; px += step) {
        var nx = px / W;
        var wave = Math.sin(nx * rb.f1 * Math.PI + t * rb.s1 * TAU + rb.p) * .65 + Math.sin(nx * rb.f2 * Math.PI - t * rb.s2 * TAU + rb.p * 2) * .35;
        var y = (rb.y + wave * rb.amp) * H;
        var hh = rb.h * H * (.62 + .38 * Math.sin(nx * 6.3 + t * .35 + rb.p));
        var rays = (.58 + .42 * Math.sin(nx * 57 + t * 1.1 + rb.p) * Math.sin(nx * 21 - t * .6)) * (.78 + .22 * Math.sin(nx * 131 + t * 2.1 + rb.p * 3));
        var edge = Math.min(1, nx * 3.2, (1 - nx) * 3.2);
        if (edge <= 0) continue;
        var a = rb.a * intensity * rays * edge * (.55 + .45 * Math.sin(nx * 2.7 + t * .22 + rb.p));
        if (a <= .012) continue;
        x.globalAlpha = a > 1 ? 1 : a;
        x.drawImage(sp, px, y - hh, step + .6, hh);
      }
    }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  };
  Aurora.prototype.draw = function (ctx, dx, dy, dw, dh, alpha, op) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalCompositeOperation = op || 'lighter';
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.c, dx, dy, dw, dh);
    ctx.restore();
  };

  /* ---------- Частицы: снег (зима) и тёплая солнечная пыль (лето) ---------- */
  var DUST = [255, 196, 128], DUST_BOKEH = [255, 160, 92], SNOW = [236, 244, 255];
  function Particles(opts) {
    opts = opts || {};
    this.kind = opts.kind === 'dust' ? 'dust' : 'snow';
    this.density = opts.density || 1;
    this.max = opts.max || 160;
    this.min = opts.min || 18;
    this.list = []; this.W = 0; this.H = 0;
    this.spr = { snow: dot(SNOW), dust: dot(DUST), bokeh: dot(DUST_BOKEH, true), flake: dot(SNOW, true) };
  }
  Particles.prototype.setKind = function (k) { this.kind = k === 'dust' ? 'dust' : 'snow'; };
  Particles.prototype.resize = function (W, H) {
    var first = !this.W;
    this.W = W; this.H = H;
    var target = Math.round(u.clamp(W * H / 8500 * this.density, this.min, this.max));
    while (this.list.length < target) this.list.push(this.spawn({}, true, true));
    if (this.list.length > target) this.list.length = target;
    if (!first) this.list.forEach(function (p) { if (p.x > W + 20) p.x = Math.random() * W; if (p.y > H + 20) p.y = Math.random() * H; });
  };
  Particles.prototype.spawn = function (p, anywhere, visible) {
    var r = Math.random, W = this.W || 1, H = this.H || 1;
    p.k = this.kind; p.z = Math.pow(r(), 1.7); p.ph = r() * TAU; p.f = visible ? 1 : 0;
    if (p.k === 'snow') {
      p.b = r() < .05;                       // крупные близкие хлопья, размытые
      p.s = p.b ? 4 + r() * 5 : .7 + p.z * 2.6;
      p.vy = p.b ? 70 + r() * 40 : 14 + p.z * 56;
      p.vx = (r() - .5) * 10;
      p.sa = 6 + r() * 24; p.sw = .35 + r() * 1.1;
      p.a = p.b ? .22 + r() * .2 : .32 + p.z * .6;
      if (p.b) p.z = 1;
      p.x = r() * W; p.y = anywhere ? r() * H : -12 - r() * 50;
    } else {
      p.b = r() < .08;                       // боке: большие тёплые пятна света
      p.s = p.b ? 7 + r() * 14 : .7 + p.z * 2.2;
      p.vy = -(3 + p.z * 12) * (p.b ? .45 : 1);
      p.vx = (r() - .5) * 9 + 3;
      p.sa = 4 + r() * 14; p.sw = .18 + r() * .55;
      p.a = p.b ? .07 + r() * .09 : .22 + p.z * .62;
      p.x = r() * W; p.y = anywhere ? r() * H : H + 12 + r() * 40;
    }
    return p;
  };
  /** ptr = {x, y, on, r} в пикселях холста: частицы мягко расступаются вокруг курсора. */
  Particles.prototype.update = function (dt, t, ptr) {
    var W = this.W, H = this.H, k = this.kind, L = this.list;
    var push = ptr && ptr.on, R = push ? (ptr.r || 130) : 0, R2 = R * R;
    for (var i = 0; i < L.length; i++) {
      var p = L[i];
      if (p.k !== k) { p.f -= dt * 1.3; if (p.f <= 0) { this.spawn(p, true, false); } }
      else if (p.f < 1) p.f = Math.min(1, p.f + dt * .7);
      var sway = Math.sin(t * p.sw + p.ph) * p.sa;
      p.x += (p.vx + sway) * dt;
      p.y += p.vy * dt;
      if (push) {
        var dx = p.x - ptr.x, dy = p.y - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > .5) {
          var dd = Math.sqrt(d2), f = 1 - dd / R; f = f * f * 210 * dt * (.35 + p.z);
          p.x += dx / dd * f; p.y += dy / dd * f;
        }
      }
      if (p.k === 'snow') { if (p.y > H + 14) this.spawn(p, false, true); }
      else if (p.y < -20) this.spawn(p, false, true);
      if (p.x < -24) p.x += W + 48; else if (p.x > W + 24) p.x -= W + 48;
    }
  };
  Particles.prototype.draw = function (ctx, ox, oy, t, alpha) {
    var L = this.list, s, a, p, i;
    alpha = alpha == null ? 1 : alpha;
    ctx.save();
    // снег: обычное наложение
    ctx.globalCompositeOperation = 'source-over';
    for (i = 0; i < L.length; i++) {
      p = L[i]; if (p.k !== 'snow') continue;
      a = p.a * p.f * alpha; if (a < .01) continue;
      ctx.globalAlpha = a; s = p.s * 3;
      ctx.drawImage(p.b ? this.spr.flake : this.spr.snow, p.x + ox * p.z - s / 2, p.y + oy * p.z - s / 2, s, s);
    }
    // пыль: светится (сложение)
    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < L.length; i++) {
      p = L[i]; if (p.k !== 'dust') continue;
      a = p.a * p.f * alpha * (p.b ? 1 : .5 + .5 * Math.sin(t * 1.9 + p.ph * 3));
      if (a < .01) continue;
      ctx.globalAlpha = a; s = p.s * 3;
      ctx.drawImage(p.b ? this.spr.bokeh : this.spr.dust, p.x + ox * p.z - s / 2, p.y + oy * p.z - s / 2, s, s);
    }
    ctx.restore();
  };

  /* ---------- Палитры ---------- */
  function palettes() {
    var a1 = rgbVar(['--accent-rgb', '--a-accent-rgb'], [56, 225, 255]);
    var a2 = rgbVar(['--accent-2-rgb', '--a-accent-2-rgb'], [255, 138, 61]);
    var a3 = rgbVar(['--accent-3-rgb'], [155, 123, 255]);
    var bg = rgbVar(['--bg-rgb'], [5, 9, 18]);
    return {
      bg: bg,
      winter: {
        sky: [[0, mixC(bg, [2, 4, 12], .3)], [.22, [8, 18, 46]], [.36, [22, 36, 84]], [.45, [62, 62, 132]], [.51, [150, 104, 160]], [.56, [246, 160, 150]], [.6, [255, 204, 166]]],
        aurora: [a1, [96, 255, 186], a3], auroraA: 1,
        sun: [255, 178, 140], sunDisk: false,
        far: [44, 52, 104], near: bg, snow: [206, 222, 255], rim: [255, 196, 176],
        mist: [130, 128, 196], light: mixC(a1, [255, 255, 255], .35), particles: 'snow', stars: 1
      },
      summer: {
        sky: [[0, mixC(bg, [8, 4, 20], .4)], [.22, [34, 18, 66]], [.36, [96, 38, 108]], [.45, [190, 70, 104]], [.51, [248, 120, 84]], [.56, [255, 170, 96]], [.6, [255, 214, 146]]],
        aurora: [a2, [255, 96, 140], a3], auroraA: .38,
        sun: [255, 170, 90], sunDisk: true,
        far: [104, 44, 92], near: bg, snow: [255, 210, 180], rim: [255, 186, 120],
        mist: [214, 110, 120], light: mixC(a2, [255, 230, 190], .35), particles: 'dust', stars: .45,
        water: true
      }
    };
  }

  /* ---------- Хребты ---------- */
  function noise1(seed) {
    var r = u.seeded(seed), v = new Float32Array(512);
    for (var i = 0; i < 512; i++) v[i] = r();
    return function (x) { var i = Math.floor(x), f = x - i, a = v[i & 511], b = v[(i + 1) & 511], s = f * f * (3 - 2 * f); return a + (b - a) * s; };
  }
  function fbm(n, x, oct) { var s = 0, a = .5, f = 1, norm = 0; for (var o = 0; o < oct; o++) { s += a * n(x * f + o * 17.3); norm += a; a *= .5; f *= 2.07; } return s / norm; }
  /** Гребенчатый фрактальный шум: острые скальные пики («Поднебесные Зубья»). */
  function ridged(n, x, oct) {
    var s = 0, a = .5, f = 1, norm = 0, w8 = 1;
    for (var o = 0; o < oct; o++) {
      var v = 1 - Math.abs(n(x * f + o * 31.7) * 2 - 1); v *= v;
      s += v * a * w8; norm += a; w8 = u.clamp(v * 1.8, 0, 1); a *= .52; f *= 2.13;
    }
    return s / norm;
  }
  // base/amp в долях высоты; depth: сила параллакса (0 дальний … 1 ближний)
  var LAYERS = {
    winter: [
      { seed: 3, base: .64, amp: .2, freq: 3.4, oct: 6, ridged: true, pow: 1.25, depth: .12, snow: .55, rim: .55 },
      { seed: 8, base: .69, amp: .13, freq: 4.2, oct: 5, ridged: true, pow: 1.1, depth: .26, snow: .3, rim: .3, mist: true },
      { seed: 13, base: .76, amp: .085, freq: 4.6, oct: 4, depth: .46, trees: .35, treeH: .7, mist: true },
      { seed: 21, base: .845, amp: .07, freq: 5.6, oct: 3, depth: .7, trees: .8, treeH: 1, mist: true },
      { seed: 34, base: .96, amp: .06, freq: 7.2, oct: 3, depth: 1, trees: 1, treeH: 1.5, ground: true }
    ],
    summer: [
      { seed: 3, base: .64, amp: .2, freq: 3.4, oct: 6, ridged: true, pow: 1.25, depth: .12, rim: .6 },
      { seed: 8, base: .69, amp: .13, freq: 4.2, oct: 5, ridged: true, pow: 1.1, depth: .26, rim: .32, mist: true },
      { seed: 13, base: .755, amp: .085, freq: 4.6, oct: 4, depth: .46, trees: .35, treeH: .7, mist: true, waterAfter: true },
      { seed: 34, base: .775, amp: .15, freq: 3.4, oct: 4, depth: 1, trees: 1, treeH: 1.6, shore: [.12, .52] }
    ]
  };
  var WATER_Y = .775;

  function fir(x, cx, by, h) {
    var wd = h * .44;
    x.moveTo(cx, by - h);
    x.lineTo(cx + wd * .2, by - h * .66); x.lineTo(cx + wd * .1, by - h * .64);
    x.lineTo(cx + wd * .36, by - h * .33); x.lineTo(cx + wd * .2, by - h * .31);
    x.lineTo(cx + wd * .5, by);
    x.lineTo(cx - wd * .5, by);
    x.lineTo(cx - wd * .2, by - h * .31); x.lineTo(cx - wd * .36, by - h * .33);
    x.lineTo(cx - wd * .1, by - h * .64); x.lineTo(cx - wd * .2, by - h * .66);
    x.closePath();
  }

  function buildLayers(season, W, H, dpr, pal) {
    var P = pal[season], defs = LAYERS[season], out = [];
    var pad = Math.round(Math.max(36, W * .05));
    var unit = Math.max(W, 980);
    var n = defs.length;
    var sunX = W * (W < 700 ? .62 : .7), sunY = H * .6;
    defs.forEach(function (L, i) {
      var t = n > 1 ? Math.pow(i / (n - 1), .85) : 1;
      var col = mixC(P.far, P.near, t);
      var top = mixC(col, P.sky[P.sky.length - 3][1], (1 - t) * .18);
      var cw = W + pad * 2, c = cnv(Math.ceil(cw * dpr), Math.ceil(H * dpr)), x = c.getContext('2d');
      x.scale(dpr, dpr);
      var nz = noise1(L.seed), pts = [], minY = H, step = W < 700 ? 2.5 : 3;
      for (var px = 0; px <= cw + step; px += step) {
        var nx = (px - pad) / unit * L.freq + L.seed * 3.7;
        var v = L.ridged ? (1 - Math.exp(-2.6 * ridged(nz, nx, L.oct))) / (1 - Math.exp(-2.6)) : fbm(nz, nx, L.oct);
        v = Math.pow(u.clamp(v, 0, 1), L.pow || 1);
        var y = H * (L.base - L.amp * v);
        if (L.shore) { var e = 1 - smooth(L.shore[0], L.shore[1], (px - pad) / W); y = u.lerp(H * WATER_Y + 1, y, e); }
        pts.push(px, y); if (y < minY) minY = y;
      }
      if (i === 0) { // солнце садится в самую низкую седловину дальнего хребта в правой части
        var best = -1;
        for (var k = 0; k < pts.length; k += 2) { var xx = pts[k] - pad; if (xx > W * .52 && xx < W * .82 && pts[k + 1] > best) { best = pts[k + 1]; sunX = xx; } }
        sunY = best > 0 ? best : sunY;
      }
      var bottom = L.shore ? H * WATER_Y + 1.5 : H + 2;   // берег заканчивается у кромки воды
      function ridge() { x.beginPath(); x.moveTo(0, bottom); for (var k = 0; k < pts.length; k += 2) x.lineTo(pts[k], Math.min(pts[k + 1], bottom)); x.lineTo(cw, bottom); x.closePath(); }
      var g = x.createLinearGradient(0, minY, 0, H);
      g.addColorStop(0, rgba(top)); g.addColorStop(u.clamp((L.base * H - minY) / Math.max(1, H - minY) + .15, .05, .95), rgba(col)); g.addColorStop(1, rgba(mixC(col, P.near, .6)));
      ridge(); x.fillStyle = g; x.fill();
      if (L.snow) { // снежные шапки на вершинах
        x.save(); ridge(); x.clip();
        var sg = x.createLinearGradient(0, minY, 0, minY + L.amp * H * .5);
        sg.addColorStop(0, rgba(P.snow, L.snow)); sg.addColorStop(.35, rgba(P.snow, L.snow * .3)); sg.addColorStop(1, rgba(P.snow, 0));
        x.fillStyle = sg; x.fillRect(0, minY - 2, cw, L.amp * H);
        x.restore();
      }
      if (L.rim) { // контровой свет рассвета по гребню
        x.beginPath(); for (var k2 = 0; k2 < pts.length; k2 += 2) { if (k2) x.lineTo(pts[k2], pts[k2 + 1] + .6); else x.moveTo(pts[k2], pts[k2 + 1] + .6); }
        x.strokeStyle = rgba(P.rim, L.rim); x.lineWidth = 1.1; x.stroke();
      }
      if (L.trees) { // тайга по гребню
        var r = u.seeded(L.seed * 31 + 7), sc = (W < 700 ? .75 : 1) * (L.treeH || 1);
        x.beginPath();
        for (var k3 = 0; k3 < pts.length; k3 += 2) {
          if (r() > L.trees * .55) continue;
          if (L.shore && pts[k3 + 1] > H * WATER_Y - 3) continue;
          var th = (5 + r() * r() * 24) * sc;
          fir(x, pts[k3] + r() * 2, pts[k3 + 1] + 2.5, th);
        }
        x.fillStyle = g; x.fill();
      }
      if (L.ground && season === 'winter') { // снежный наст на переднем плане
        x.save(); ridge(); x.clip();
        var gg = x.createLinearGradient(0, minY, 0, minY + H * .08);
        gg.addColorStop(0, rgba(P.snow, .16)); gg.addColorStop(1, rgba(P.snow, 0));
        x.fillStyle = gg; x.fillRect(0, minY, cw, H * .1);
        x.restore();
      }
      out.push({ c: c, pad: pad, depth: L.depth, base: L.base, minY: minY, mist: !!L.mist, waterAfter: !!L.waterAfter, shore: !!L.shore });
    });
    return { layers: out, sunX: sunX, sunY: sunY };
  }

  /* =========================================================================
     NH.HorizonScene
     ========================================================================= */
  function HorizonScene(canvas, opts) {
    if (!(this instanceof HorizonScene)) return new HorizonScene(canvas, opts);
    opts = opts || {};
    this.canvas = canvas;
    this.ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    this.season = opts.season === 'summer' ? 'summer' : 'winter';
    this.interactive = opts.interactive !== false;
    this.quality = u.clamp(opts.quality == null ? 1 : +opts.quality || 1, .3, 1);
    this.motion = opts.motion || NH.motion || 'full';
    if (u.reducedMotion() && this.motion === 'full') this.motion = 'soft';
    this.animated = this.motion === 'full';
    this.pal = palettes();
    this.cache = {};
    this.ptr = { x: .5, y: .35, tx: .5, ty: .35, on: false };
    this.scroll = 0; this.scrollS = 0;
    this.t = 0; this.last = 0; this.raf = 0;
    this.running = false; this.inView = true; this.destroyed = false;
    this.fade = null;
    this.shoot = { on: false, next: 4 + Math.random() * 6 };
    var mob = u.isMobile();
    this.aurora = new Aurora({ count: 3, seed: 11, scale: mob ? .2 : .25, step: 2, top: .1 });
    this.particles = new Particles({ kind: this.pal[this.season].particles, density: (mob ? .75 : 1) * this.quality, max: Math.round((mob ? 80 : 170) * this.quality) });
    this.W = 0; this.H = 0; this.dpr = 1;
    this._frame = this._frame.bind(this);
    this._offs = [];
    if (!this.ctx) return;
    var self = this;
    this.resize();
    // размер холста
    var onResize = u.debounce(function () { if (!self.destroyed) { self.resize(); if (!self.running || !self.animated) self.renderStatic(); } }, 140);
    if ('ResizeObserver' in w) { var ro = new ResizeObserver(onResize); ro.observe(canvas); this._offs.push(function () { ro.disconnect(); }); }
    else this._offs.push(u.on(w, 'resize', onResize));
    // пауза вне экрана и во скрытой вкладке
    if ('IntersectionObserver' in w) {
      var io = new IntersectionObserver(function (en) { self.inView = en[0].isIntersecting; self._kick(); }, { threshold: 0 });
      io.observe(canvas); this._offs.push(function () { io.disconnect(); });
    }
    this._offs.push(u.on(d, 'visibilitychange', function () { self._kick(); }));
    if (this.interactive && this.animated) {
      this._offs.push(u.on(w, 'pointermove', function (e) {
        var r = canvas.getBoundingClientRect();
        if (!r.width) return;
        self.ptr.tx = (e.clientX - r.left) / r.width; self.ptr.ty = (e.clientY - r.top) / r.height;
        self.ptr.on = e.pointerType === 'mouse' || e.pointerType === 'pen';
      }, { passive: true }));
      this._offs.push(u.on(d, 'pointerleave', function () { self.ptr.on = false; self.ptr.tx = .5; self.ptr.ty = .35; }, { passive: true }));
    }
    this.renderStatic();
  }

  HorizonScene.prototype.resize = function () {
    var c = this.canvas; if (!c || !this.ctx) return;
    var W = Math.max(1, Math.round(c.clientWidth || c.width || 1)), H = Math.max(1, Math.round(c.clientHeight || c.height || 1));
    var dpr = dprCap(this.quality < 1 ? Math.max(.75, this.quality) : 1);
    if (W === this.W && H === this.H && dpr === this.dpr && this.cache[this.season]) return;
    this.W = W; this.H = H; this.dpr = dpr;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    this.cache = {};
    this.aurora.resize(W, H);
    this.particles.resize(W, H);
    this._stars();
    this.skyKey = '';
  };

  HorizonScene.prototype._stars = function () {
    var r = u.seeded(99), n = Math.round(u.clamp(this.W * this.H / 5200, 50, 240) * this.quality);
    this.stars = [];
    for (var i = 0; i < n; i++) {
      var y = Math.pow(r(), 1.6) * .62;
      this.stars.push({ x: r(), y: y, s: .45 + Math.pow(r(), 3) * 1.6, ph: r() * TAU, sp: .6 + r() * 2.2, a: .35 + r() * .65, big: r() < .05 });
    }
  };

  HorizonScene.prototype._land = function (s) {
    if (!this.cache[s]) this.cache[s] = buildLayers(s, this.W, this.H, this.dpr, this.pal);
    return this.cache[s];
  };

  HorizonScene.prototype._sky = function (P) {
    var key = this.season + this.H;
    if (this.skyKey !== key) {
      var g = this.ctx.createLinearGradient(0, 0, 0, this.H);
      P.sky.forEach(function (st) { g.addColorStop(st[0], rgba(st[1])); });
      g.addColorStop(1, rgba(P.sky[P.sky.length - 1][1]));
      this.skyG = g; this.skyKey = key;
    }
    return this.skyG;
  };

  /** Один кадр. t в секундах, dt шаг. */
  HorizonScene.prototype.draw = function (t, dt) {
    var x = this.ctx; if (!x || !this.W) return;
    var W = this.W, H = this.H, P = this.pal[this.season], land = this._land(this.season);
    var p = this.ptr, px = (p.x - .5) * 2, py = (p.y - .5) * 2;
    var sc = this.scrollS;
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;

    // небо
    x.fillStyle = this._sky(P); x.fillRect(0, 0, W, H);
    var skyShift = sc * .55;

    // солнце / зарево за хребтами
    var sx = land.sunX - px * 6, sy = land.sunY + skyShift * .3;
    var R = Math.max(W, H) * (P.sunDisk ? .55 : .7);
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = P.sunDisk ? .55 : .5;
    x.drawImage(glow(P.sun), sx - R, sy - R * .55, R * 2, R * 1.1);
    if (P.sunDisk) {
      var sr = Math.min(W, H) * .045;
      x.globalAlpha = .9; x.drawImage(glow([255, 214, 150]), sx - sr * 3, sy - sr * 3 - sr * .3, sr * 6, sr * 6);
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
      x.beginPath(); x.arc(sx, sy - sr * .3, sr, 0, TAU); x.fillStyle = 'rgba(255,232,196,.96)'; x.fill();
    }
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;

    // звёзды
    var st = this.stars, starA = P.stars;
    x.fillStyle = '#fff';
    for (var i = 0; i < st.length; i++) {
      var s = st[i], a = s.a * starA * (.55 + .45 * Math.sin(t * s.sp + s.ph)) * (1 - s.y / .66);
      if (a < .03) continue;
      var X = s.x * W - px * 4, Y = s.y * H + skyShift - py * 3;
      if (s.big) { x.globalAlpha = a * .8; var bs = 7 + s.s * 4; x.drawImage(dot([210, 230, 255]), X - bs / 2, Y - bs / 2, bs, bs); }
      else { x.globalAlpha = a; x.fillRect(X, Y, s.s, s.s); }
    }
    x.globalAlpha = 1;

    // падающая звезда
    if (this.animated && P.stars > .5) this._shooting(x, t, dt, W, H);

    // сияние (движется медленно: буфер обновляется через кадр)
    this.aurora.setColors(P.aurora);
    this._af = ((this._af || 0) + 1) % 2;
    if (this._af === 0 || !dt || this.fade) this.aurora.render(t, 1);
    this.aurora.draw(x, -px * 10, skyShift * .8 - py * 6, W, H, P.auroraA * .95, 'lighter');

    // хребты, туман и вода
    var L = land.layers;
    for (var k = 0; k < L.length; k++) {
      var ly = L[k], ox = -ly.pad - px * ly.pad * .8 * ly.depth, oy = sc * (1 - ly.depth) * .45 - py * 8 * ly.depth;
      x.drawImage(ly.c, ox, oy, ly.c.width / this.dpr, H);
      if (ly.shore) this._reflect(x, ly, ox, H, sc);
      if (ly.mist) this._mist(x, ly, P, t, W, H, oy);
      if (ly.waterAfter) this._water(x, land, P, t, W, H, px, sc);
    }

    // частицы
    this.particles.setKind(P.particles);
    if (this.animated) this.particles.update(dt, t, { x: p.x * W, y: p.y * H, on: p.on, r: 120 });
    this.particles.draw(x, -px * 22, -py * 14, t, 1);

    // свет за курсором
    if (this.animated && this.interactive) {
      var gr = Math.max(W, H) * .32;
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = p.on ? .13 : .06;
      x.drawImage(glow(P.light), p.x * W - gr, p.y * H - gr, gr * 2, gr * 2);
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    }

    // плавная смена сезона: поверх рисуется угасающий снимок прошлого кадра
    if (this.fade) {
      this.fade.k = (now() - this.fade.t0) / (this.fade.dur * 1000);
      if (this.fade.k >= 1 || !this.animated) this.fade = null;
      else {
        x.setTransform(1, 0, 0, 1, 0, 0);
        var e = this.fade.k, ea = 1 - e * e * (3 - 2 * e);
        x.globalAlpha = ea; x.drawImage(this.fade.c, 0, 0);
        x.globalAlpha = 1;
      }
    }
  };

  HorizonScene.prototype._mist = function (x, ly, P, t, W, H, oy) {
    var y0 = H * ly.base + oy, hh = H * .07;
    var g = x.createLinearGradient(0, y0 - hh, 0, y0 + hh * .6);
    var a = .17 + .05 * Math.sin(t * .2 + ly.base * 9);
    g.addColorStop(0, rgba(P.mist, 0)); g.addColorStop(.6, rgba(P.mist, a)); g.addColorStop(1, rgba(P.mist, 0));
    x.fillStyle = g; x.fillRect(0, y0 - hh, W, hh * 1.6);
  };

  HorizonScene.prototype._water = function (x, land, P, t, W, H, px, sc) {
    var wy = H * WATER_Y + sc * .25;
    var g = x.createLinearGradient(0, wy, 0, H);
    g.addColorStop(0, rgba(mixC(P.sky[P.sky.length - 2][1], this.pal.bg, .35), 1));
    g.addColorStop(.35, rgba(mixC(P.sky[3][1], this.pal.bg, .55), 1));
    g.addColorStop(1, rgba(this.pal.bg, 1));
    x.fillStyle = g; x.fillRect(0, wy, W, H - wy + 2);
    // отражение дальних хребтов
    x.save();
    x.beginPath(); x.rect(0, wy, W, H - wy); x.clip();
    x.translate(0, wy * 2); x.scale(1, -1);
    x.globalAlpha = .22;
    var L = land.layers;
    for (var k = 0; k < L.length && !L[k].waterAfter; k++) x.drawImage(L[k].c, -L[k].pad - px * L[k].pad * .8 * L[k].depth, 0, L[k].c.width / this.dpr, H);
    x.restore();
    // солнечная дорожка
    var sx = land.sunX - px * 6, n = 26;
    x.globalCompositeOperation = 'lighter';
    for (var i = 0; i < n; i++) {
      var k2 = i / n, y = wy + 2 + Math.pow(k2, 1.5) * (H - wy) * .9;
      var fl = .5 + .5 * Math.sin(t * 2.6 + i * 1.7) * Math.sin(t * 1.3 + i * .9);
      var wd = (8 + k2 * 90) * (.4 + fl * .8);
      x.globalAlpha = (1 - k2) * .55 * fl;
      x.fillStyle = rgba(P.sun);
      x.fillRect(sx - wd / 2 + Math.sin(t + i) * 6 * k2, y, wd, 1.2 + k2 * 1.6);
    }
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    // тонкая рябь
    x.fillStyle = 'rgba(255,255,255,.05)';
    for (var j = 0; j < 7; j++) { var ry = wy + 6 + j * j * (H - wy) / 52, rx = ((t * 14 * (j % 2 ? 1 : -1) + j * 160) % (W + 200)) - 100; x.fillRect(rx, ry, 120 + j * 22, 1); }
  };

  /** Отражение берега с тайгой в озере. */
  HorizonScene.prototype._reflect = function (x, ly, ox, H, sc) {
    var wy = H * WATER_Y + sc * .25;
    x.save();
    x.beginPath(); x.rect(0, wy, this.W, H - wy); x.clip();
    x.translate(0, wy * 2); x.scale(1, -1);
    x.globalAlpha = .55;
    x.drawImage(ly.c, ox, 0, ly.c.width / this.dpr, H);
    x.restore();
    var g = x.createLinearGradient(0, wy, 0, H);
    g.addColorStop(0, rgba(this.pal.bg, .15)); g.addColorStop(1, rgba(this.pal.bg, .85));
    x.fillStyle = g; x.fillRect(0, wy, this.W, H - wy);
  };

  HorizonScene.prototype._shooting = function (x, t, dt, W, H) {
    var s = this.shoot;
    if (!s.on) {
      s.next -= dt;
      if (s.next <= 0) { s.on = true; s.k = 0; s.x = W * (.15 + Math.random() * .55); s.y = H * (.05 + Math.random() * .18); s.vx = W * (.35 + Math.random() * .2) * (Math.random() < .5 ? -1 : 1); s.vy = H * (.12 + Math.random() * .08); }
      return;
    }
    s.k += dt / .9;
    if (s.k >= 1) { s.on = false; s.next = 7 + Math.random() * 9; return; }
    var hx = s.x + s.vx * s.k, hy = s.y + s.vy * s.k, tx = hx - s.vx * .14, ty = hy - s.vy * .14;
    var a = Math.sin(s.k * Math.PI);
    var g = x.createLinearGradient(tx, ty, hx, hy);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,' + (.85 * a).toFixed(3) + ')');
    x.strokeStyle = g; x.lineWidth = 1.4; x.lineCap = 'round';
    x.beginPath(); x.moveTo(tx, ty); x.lineTo(hx, hy); x.stroke();
  };

  HorizonScene.prototype._frame = function (now) {
    this.raf = 0;
    if (!this.running || this.destroyed) return;
    var dt = this.last ? Math.min(.05, (now - this.last) / 1000) : .016;
    this.last = now; this.t += dt;
    var p = this.ptr, k = Math.min(1, dt * 3.2);
    p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k;
    this.scrollS += (this.scroll - this.scrollS) * Math.min(1, dt * 10);
    this.draw(this.t, dt);
    this._kick();
  };

  HorizonScene.prototype._kick = function () {
    var go = this.running && this.animated && this.inView && !d.hidden && !this.destroyed;
    if (go && !this.raf) { this.last = 0; this.raf = w.requestAnimationFrame(this._frame); }
    else if (!go && this.raf) { w.cancelAnimationFrame(this.raf); this.raf = 0; }
  };

  /** Статичный кадр (мягкий режим, первый кадр до запуска, после смены размера). */
  HorizonScene.prototype.renderStatic = function () {
    if (!this.ctx || this.destroyed) return;
    this.scrollS = this.scroll;
    this.draw(this.t || 12, 0);
  };

  HorizonScene.prototype.start = function () { if (this.destroyed || !this.ctx) return this; this.running = true; if (!this.animated) this.renderStatic(); this._kick(); return this; };
  HorizonScene.prototype.stop = function () { this.running = false; this._kick(); return this; };
  HorizonScene.prototype.setScroll = function (px) { this.scroll = Math.max(0, +px || 0); if (!this.animated) return this; return this; };
  HorizonScene.prototype.setSeason = function (s) {
    s = s === 'summer' ? 'summer' : 'winter';
    if (s === this.season || !this.ctx) { this.season = s; return this; }
    if (this.animated && this.W) {
      var snap = cnv(this.canvas.width, this.canvas.height);
      snap.getContext('2d').drawImage(this.canvas, 0, 0);
      this.fade = { c: snap, k: 0, dur: 1.15, t0: now() };
    }
    this.season = s;
    this.skyKey = '';
    this.particles.setKind(this.pal[s].particles);
    if (!this.animated || !this.running) this.renderStatic();
    return this;
  };
  /** Перечитать цвета темы (после смены оформления). */
  HorizonScene.prototype.refreshColors = function () { this.pal = palettes(); this.cache = {}; this.skyKey = ''; if (!this.running || !this.animated) this.renderStatic(); return this; };
  HorizonScene.prototype.destroy = function () {
    this.stop(); this.destroyed = true;
    this._offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
    this._offs = []; this.cache = {}; this.fade = null;
  };

  NH.HorizonScene = HorizonScene;
  /** Общие строительные блоки для эффектов поверх фото (hero.js). */
  NH.HorizonFX = { Aurora: Aurora, Particles: Particles, dot: dot, glow: glow, palettes: palettes, rgbVar: rgbVar, mix: mixC, dprCap: dprCap };
})(window, document, window.NH);
