/* =========================================================================
   Новые Горизонты · новогодний режим (владелец: newyear)

   NH.ny = { init(c), update(c), on(o), off(o), toggle(o), isOn(),
             fireworks(n), celebrate() }
   • Кнопки-переключатели: любые [data-ny-toggle] (шапка рисует .ny-toggle,
     этот модуль добавляет к ней анимацию: ёлочка, огоньки, «снежный шар»).
   • Включение: волна инея и залп от кнопки (NH.fx.confetti, если есть),
     снегопад на canvas (3 слоя глубины, ветер от мыши и прокрутки, снег
     ложится сугробом над подвалом), гирлянда под шапкой (3 программы
     мигания), шарики на нитках, шапка Деда Мороза на .site-logo, сосульки
     по верхнему краю секций, праздничный сдвиг акцентных цветов,
     плашка обратного отсчёта (сворачивается; клик = салют), поздравление,
     салют в полночь, тихие колокольчики (только после действия гостя и
     только если content.newyear.sound).
   • Состояние: localStorage 'nh:ny' ('1|время' / '0|время'), по умолчанию
     content.newyear.defaultOn. В предпросмотре: postMessage {type:'nh:ny', on}
     без сохранения. Мягкое предложение включить в даты suggestFrom–suggestTo
     (раз за сеанс).
   • Уважает NH.motion: 'off' = только статичное оформление, 'soft' = редкий
     медленный снег без салюта и вспышек. Canvas: DPR ≤ 2 (1.5 на телефоне),
     пауза при скрытой вкладке, адаптивное число снежинок. Выключение
     убирает всё: элементы, слушатели, таймеры, циклы анимации.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  var html = d.documentElement;

  var LS_KEY = 'nh:ny', LS_SOUND = 'nh:ny-sound';
  var SS_SUGGEST = 'nh:ny-suggest', SS_GREET = 'nh:ny-greet', SS_FOLD = 'nh:ny-fold', SS_PARTY = 'nh:ny-party';
  var STORE_TTL = 75 * 864e5;         // «включено» помнится 75 дней (вне праздничных дат)
  var PARTY_DAYS = 21;                // сколько дней после полуночи показывать «С Новым годом!»
  var COLORS = ['#ffd36b', '#ff5a72', '#6df2b0', '#8fe8ff', '#c9b2ff', '#ffffff'];
  var TIP_ON = 'Выключить новогодний режим', TIP_OFF = 'Включить новогодний режим';

  var cfg = norm(null);
  var state = false, inited = false, readyFired = false, previewForced = null;
  var live = {};                      // активные части: id → { sig, destroy }
  var api = { snow: null, drift: null, cd: null };
  var leaveT = 0, enterT = 0;

  NH.on('ready', function () { readyFired = true; });

  /* ---------- Вспомогательные ---------- */
  function noop() {}
  function safe(label, fn) { try { return fn(); } catch (e) { console.error('[NH.ny] ' + label, e); } }
  function motion() { return NH.motion === 'off' || NH.motion === 'soft' ? NH.motion : 'full'; }
  function mobile() { return w.innerWidth < 768; }
  function ic(name, opts) { try { return NH.icon ? NH.icon(name, opts) : ''; } catch (e) { return ''; } }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }
  function ratio() { return Math.min(w.devicePixelRatio || 1, mobile() ? 1.5 : 2); }
  function vw() { return w.innerWidth || html.clientWidth || 1; }
  function vh() { return w.innerHeight || html.clientHeight || 1; }
  function raf(fn) { return w.requestAnimationFrame(fn); }
  function whenReady(fn) {
    if (readyFired || NH.isPreview) { fn(); return noop; }
    var off = NH.on('ready', function () { off(); fn(); });
    return off;
  }
  function visible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh() && r.right > 0 && r.left < vw();
  }
  function centerOf(el) {
    if (visible(el)) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    var t = toggleEl();
    if (t && t !== el) return centerOf(t);
    return { x: vw() - 70, y: 38 };
  }
  function toggleEl() {
    var list = u.qsa('[data-ny-toggle]');
    for (var i = 0; i < list.length; i++) if (visible(list[i])) return list[i];
    return null;
  }
  function modalOpen() { return !!d.querySelector('.nh-modal'); }

  /* ---------- Настройки ---------- */
  function norm(c) {
    var n = (c && u.isObj(c.newyear)) ? c.newyear : ((NH.DEFAULTS && NH.DEFAULTS.newyear) || {});
    var snow = n.snow === false ? 'off' : String(n.snow == null ? 'normal' : n.snow);
    if (snow === 'none') snow = 'off';
    if (['off', 'light', 'normal', 'blizzard'].indexOf(snow) < 0) snow = 'normal';
    return {
      showToggle: n.showToggle !== false,
      autoSuggest: n.autoSuggest !== false,
      suggestFrom: String(n.suggestFrom || '12-01'),
      suggestTo: String(n.suggestTo || '01-14'),
      defaultOn: !!n.defaultOn,
      countdownTo: String(n.countdownTo || '').trim(),
      greeting: String(n.greeting == null ? '' : n.greeting).trim(),
      snow: snow,
      garland: n.garland !== false,
      ornaments: n.ornaments !== false,
      fireworks: n.fireworks !== false,
      sound: !!n.sound
    };
  }

  function parseMD(s) { var m = /^(\d{1,2})-(\d{1,2})$/.exec(String(s || '').trim()); return m ? (+m[1]) * 100 + (+m[2]) : null; }
  function inWindow() {
    var a = parseMD(cfg.suggestFrom), b = parseMD(cfg.suggestTo);
    if (a == null || b == null) return false;
    var n = new Date(), x = (n.getMonth() + 1) * 100 + n.getDate();
    return a <= b ? (x >= a && x <= b) : (x >= a || x <= b);
  }
  /** Цель отсчёта: { at: ms, year } или null. */
  function target() {
    var s = cfg.countdownTo;
    if (!s) return null;
    var dt = u.parseDate(s);
    if (!dt || isNaN(+dt)) return null;
    var m = /^(\d{4})/.exec(s);
    return { at: +dt, year: m ? +m[1] : dt.getFullYear() };
  }

  /* ---------- Состояние и его хранение ---------- */
  function stored() {
    var v = u.ls.get(LS_KEY, null);
    if (v == null) return null;
    var p = String(v).split('|');
    if (p[0] !== '1' && p[0] !== '0') return null;
    var on = p[0] === '1', at = +p[1] || 0;
    if (on && at && Date.now() - at > STORE_TTL && !inWindow()) return null;
    return on;
  }
  function remember(on) { if (!NH.isPreview) u.ls.set(LS_KEY, (on ? '1' : '0') + '|' + Date.now()); }
  function wanted() {
    if (NH.isPreview) return previewForced != null ? previewForced : cfg.defaultOn;
    if (!cfg.showToggle) return cfg.defaultOn;
    var s = stored();
    return s == null ? cfg.defaultOn : s;
  }

  function set(on, opts) {
    opts = opts || {};
    on = !!on;
    if (opts.persist) remember(on);
    if (on === state) { reconcile(); sync(); return; }
    state = on;
    clearTimeout(leaveT);
    if (on) enable(opts); else disable(opts);
    sync();
    NH.emit('ny', { on: on });
  }

  function enable(opts) {
    closeSuggest();
    html.classList.remove('ny-leaving');
    html.classList.add('ny-on');
    if (api.snow) api.snow.thaw();
    var fancy = !!opts.user && motion() === 'full';
    if (opts.user) {
      html.classList.add('ny-enter');
      clearTimeout(enterT);
      enterT = setTimeout(function () { html.classList.remove('ny-enter'); }, 2600);
    }
    reconcile({ intro: !!opts.user });
    if (opts.user) {
      var o = centerOf(opts.origin);
      if (fancy) {
        if (api.snow) { api.snow.ring(o.x, o.y); api.snow.burst(o.x, o.y, mobile() ? 26 : 46); }
        var confetti = NH.fx && typeof NH.fx.confetti === 'function';
        if (confetti) safe('confetti', function () { NH.fx.confetti(o.x, o.y, { count: mobile() ? 46 : 80, colors: COLORS }); });
        else FW.spark(o.x, o.y, mobile() ? 40 : 70);
      }
      Sound.chime();
      setTimeout(function () { if (state) greet(); }, fancy ? 650 : 150);
    } else {
      greetOnce();
    }
  }

  function disable(opts) {
    closeGreet();
    if (opts.user && motion() !== 'off') {
      html.classList.add('ny-leaving');
      if (api.snow) api.snow.melt();
      leaveT = setTimeout(finishOff, 700);
    } else finishOff();
  }
  function finishOff() {
    clearTimeout(leaveT);
    clearTimeout(enterT);
    reconcile();
    FW.kill();
    html.classList.remove('ny-on', 'ny-leaving', 'ny-enter');
  }

  /* ---------- Кнопки-переключатели ---------- */
  function enhance(btn) {
    if (btn.getAttribute('data-ny-ready') === '1') return;
    btn.setAttribute('data-ny-ready', '1');
    if (!btn.classList.contains('ny-toggle')) return;
    if (!btn.querySelector('svg')) btn.insertAdjacentHTML('afterbegin', ic('tree'));
    var snow = '';
    for (var i = 0; i < 7; i++) snow += '<i></i>';
    btn.insertAdjacentHTML('afterbegin', '<span class="ny-toggle__ring" aria-hidden="true"></span><span class="ny-toggle__globe" aria-hidden="true">' + snow + '</span>');
    btn.insertAdjacentHTML('beforeend', '<span class="ny-toggle__lights" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="ny-toggle__star" aria-hidden="true"></span>');
  }
  function attr(el, k, v) { if (el.getAttribute(k) !== v) el.setAttribute(k, v); }
  function sync() {
    u.qsa('[data-ny-toggle]').forEach(function (b) {
      enhance(b);
      attr(b, 'aria-pressed', state ? 'true' : 'false');
      attr(b, 'data-ny-tip', state ? TIP_ON : TIP_OFF);
      if (b.classList.contains('is-on') !== state) b.classList.toggle('is-on', state);
    });
  }

  /* ---------- Части эффекта (собираются и разбираются по подписи) ---------- */
  function warmTint() {
    // ледяной акцент → тёплый «золотой» второй акцент; тёплые темы не трогаем
    var rgb = String(w.getComputedStyle(html).getPropertyValue('--accent-rgb') || '').split(',').map(function (x) { return +x; });
    if (rgb.length !== 3 || rgb.some(isNaN)) return false;
    var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0;
    if (mx === mn) return false;
    var dd = mx - mn;
    if (mx === r) h = ((g - b) / dd) % 6; else if (mx === g) h = (b - r) / dd + 2; else h = (r - g) / dd + 4;
    h = (h * 60 + 360) % 360;
    return h > 140 && h < 290;
  }

  var PARTS = [
    { id: 'look',
      sig: function () { return 'l' + cfg.ornaments + warmTint(); },
      make: function () {
        html.classList.toggle('ny-orn', cfg.ornaments);
        html.classList.toggle('ny-warm', warmTint());
        return function () { html.classList.remove('ny-orn', 'ny-warm'); };
      } },
    { id: 'snow',
      sig: function () { return motion() !== 'off' && cfg.snow !== 'off' ? cfg.snow + motion() : null; },
      make: function (o) { return makeSnow(o); } },
    { id: 'garland',
      sig: function () { return cfg.garland ? 'g' + cfg.ornaments + motion() : null; },
      make: function () { return makeGarland(); } },
    { id: 'decor',
      sig: function () { return cfg.ornaments ? 'd' : null; },
      make: function () { return makeDecor(); } },
    { id: 'countdown',
      sig: function () {
        var T = target();
        if (!T || Date.now() > T.at + PARTY_DAYS * 864e5) return null;
        return [cfg.countdownTo, cfg.fireworks, cfg.sound, motion()].join('|');
      },
      make: function () { return makeCountdown(); } }
  ];

  function reconcile(opts) {
    PARTS.forEach(function (p) {
      var want = state ? safe('sig ' + p.id, p.sig) : null;
      if (want === undefined) want = null;
      var cur = live[p.id];
      if (cur && cur.sig === want) return;
      if (cur) { delete live[p.id]; safe('stop ' + p.id, cur.destroy); }
      if (want != null) {
        var stop = safe('start ' + p.id, function () { return p.make(opts || {}); });
        live[p.id] = { sig: want, destroy: typeof stop === 'function' ? stop : noop };
      }
    });
  }

  /* =======================================================================
     Снегопад (canvas)
     ======================================================================= */
  var SNOW = {
    light: { n: 70, wind: 10, speed: .9 },
    normal: { n: 140, wind: 20, speed: 1 },
    blizzard: { n: 300, wind: 85, speed: 1.55 }
  };
  var LAYERS = [
    { z: .36, r: [.9, 1.7], v: [16, 30], a: [.38, .62], share: .52 },
    { z: .68, r: [1.4, 2.5], v: [30, 52], a: [.55, .85], share: .33 },
    { z: 1, r: [2.5, 4.4], v: [54, 88], a: [.75, .98], share: .15, crystal: .55 }
  ];
  var sprites = null;
  function makeSprites() {
    if (sprites) return sprites;
    var s = 64, dot = d.createElement('canvas');
    dot.width = dot.height = s;
    var g = dot.getContext('2d'), gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(.32, 'rgba(255,255,255,.9)');
    gr.addColorStop(.62, 'rgba(220,240,255,.28)');
    gr.addColorStop(1, 'rgba(220,240,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    var cr = d.createElement('canvas');
    cr.width = cr.height = s;
    var c = cr.getContext('2d');
    c.translate(s / 2, s / 2);
    c.strokeStyle = 'rgba(255,255,255,.96)'; c.lineCap = 'round'; c.lineWidth = 3;
    c.shadowColor = 'rgba(190,235,255,.95)'; c.shadowBlur = 5;
    for (var i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(0, 0); c.lineTo(0, -25);
      c.moveTo(0, -11); c.lineTo(-7, -18); c.moveTo(0, -11); c.lineTo(7, -18);
      c.moveTo(0, -18); c.lineTo(-4.5, -23); c.moveTo(0, -18); c.lineTo(4.5, -23);
      c.stroke();
      c.rotate(Math.PI / 3);
    }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 3.2, 0, 6.283); c.fill();
    sprites = { dot: dot, crystal: cr };
    return sprites;
  }

  function makeSnow(opts) {
    var cv = d.createElement('canvas');
    cv.className = 'ny-snow';
    cv.setAttribute('aria-hidden', 'true');
    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return noop;
    d.body.appendChild(cv);
    var S = makeSprites();
    var soft = motion() === 'soft';
    var I = SNOW[cfg.snow] || SNOW.normal;
    var W = 0, H = 0, R = 1, flakes = [], goal = 0, perf = 1, frameId = 0, last = 0, t = 0, alive = true, melting = false;
    var wind = I.wind * .5, lastSY = w.pageYOffset || 0, acc = 0, cnt = 0, fade = 0;
    var mouse = { x: -1e4, y: -1e4, vx: 0, vy: 0, on: false, t: 0 };
    var rings = [], accent = String(w.getComputedStyle(html).getPropertyValue('--accent-rgb') || '').trim() || '56,225,255';
    var offs = [];

    function pickLayer(big) {
      if (big) return Math.random() < .55 ? LAYERS[1] : LAYERS[2];
      var x = Math.random();
      return x < LAYERS[0].share ? LAYERS[0] : (x < LAYERS[0].share + LAYERS[1].share ? LAYERS[1] : LAYERS[2]);
    }
    function spawn(f, where, big) {
      var L = pickLayer(big);
      f.z = L.z; f.r = rnd(L.r[0], L.r[1]); f.v = rnd(L.v[0], L.v[1]) * I.speed * (soft ? .6 : 1); f.a = rnd(L.a[0], L.a[1]);
      f.ph = Math.random() * 6.283; f.fr = rnd(.35, 1.4); f.amp = rnd(5, 20) * L.z * (soft ? .5 : 1);
      f.crystal = !!L.crystal && Math.random() < L.crystal; f.rot = Math.random() * 6.283; f.vr = rnd(-1.2, 1.2);
      f.vx = 0; f.vy = 0; f.land = rnd(0, 1);
      f.x = rnd(-40, W + 40);
      if (where === 'top') f.y = rnd(-30, -6);
      else if (where === 'above') f.y = -rnd(6, H * .9);
      else f.y = rnd(0, H);
      return f;
    }
    function computeGoal() {
      var n = I.n * u.clamp(Math.sqrt((W * H) / (1440 * 900)), .6, 1.35);
      if (mobile()) n *= .8;
      if (soft) n *= .35;
      return Math.max(12, Math.round(Math.min(n * perf, mobile() ? 160 : 340)));
    }
    function resize() {
      var nw = vw(), nh = vh();
      R = ratio();
      if (nw === W && nh === H && cv.width === Math.round(nw * R)) return;
      W = nw; H = nh;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      goal = computeGoal();
    }
    resize();
    // стартовая порция: часть уже в кадре, часть сыплется сверху
    for (var i = 0; i < goal; i++) flakes.push(spawn({}, opts.intro && Math.random() < .35 ? 'above' : 'in'));

    function draw() {
      ctx.setTransform(R, 0, 0, R, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var i, f, s;
      for (i = 0; i < rings.length; i++) {
        var g = rings[i], q = g.life / g.max, e = 1 - Math.pow(1 - q, 3), rad = 10 + e * g.r, al = Math.pow(1 - q, 1.6);
        ctx.beginPath(); ctx.arc(g.x, g.y, rad, 0, 6.283);
        ctx.globalAlpha = al * .1; ctx.lineWidth = 70; ctx.strokeStyle = 'rgb(' + accent + ')'; ctx.stroke();
        ctx.globalAlpha = al * .2; ctx.lineWidth = 18; ctx.strokeStyle = '#e8f8ff'; ctx.stroke();
        ctx.globalAlpha = al * .7; ctx.lineWidth = 1.6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      }
      for (i = 0; i < flakes.length; i++) {
        f = flakes[i];
        if (f.crystal || f.y < -20 || f.y > H + 20) continue;
        ctx.globalAlpha = f.a * fade;
        s = f.r * 2.7;
        ctx.drawImage(S.dot, f.x - s / 2, f.y - s / 2, s, s);
      }
      for (i = 0; i < flakes.length; i++) {
        f = flakes[i];
        if (!f.crystal || f.y < -20 || f.y > H + 20) continue;
        var c = Math.cos(f.rot) * R, sn = Math.sin(f.rot) * R;
        ctx.setTransform(c, sn, -sn, c, f.x * R, f.y * R);
        ctx.globalAlpha = f.a * fade;
        s = f.r * 4.4;
        ctx.drawImage(S.crystal, -s / 2, -s / 2, s, s);
      }
      ctx.setTransform(R, 0, 0, R, 0, 0);
      ctx.globalAlpha = 1;
    }

    function step(now) {
      frameId = 0;
      if (!alive) return;
      var raw = last ? Math.min(.25, (now - last) / 1000) : .016, dt = Math.min(.05, raw);
      last = now; t += dt;
      acc += raw; cnt++;
      if (cnt >= 90) {            // адаптивность: медленные кадры → меньше снежинок
        if (acc / cnt > .03 && perf > .35) { perf *= .75; goal = computeGoal(); }
        acc = 0; cnt = 0;
      }
      fade = melting ? Math.max(0, fade - dt * 1.8) : Math.min(1, fade + dt * .9);
      if (html.classList.contains('nh-menu-open')) { schedule(); return; }

      // ветер: порывы + положение мыши
      var gust = Math.sin(t * .23) * .55 + Math.sin(t * .071 + 1.3) * .8 + Math.sin(t * .53 + 4) * .25;
      var wt = I.wind * (.4 + .6 * gust) + (cfg.snow === 'blizzard' ? I.wind * .5 : 0) + (mouse.on && !soft ? (mouse.x / W - .5) * 50 : 0);
      wind += (wt - wind) * Math.min(1, dt * 1.1);
      var k = Math.pow(.04, dt);
      mouse.vx *= k; mouse.vy *= k;
      if (mouse.on && now - mouse.t > 2500) mouse.on = false;

      // прокрутка: снежинки «стоят» в пространстве, ближние смещаются сильнее
      var sy = w.pageYOffset || 0, dsy = sy - lastSY;
      lastSY = sy;
      if (Math.abs(dsy) > 500) dsy = 0;
      var par = soft ? 0 : .42;

      // линия сугроба (верх сугроба над подвалом) в координатах экрана
      var pileY = api.drift ? api.drift.line(sy) : -1;

      for (var ri = rings.length - 1; ri >= 0; ri--) {
        var rg = rings[ri];
        rg.life += raw;   // волна живёт по реальным часам даже на медленном устройстве
        if (rg.life >= rg.max) { rings.splice(ri, 1); continue; }
        var rr = 10 + (1 - Math.pow(1 - rg.life / rg.max, 3)) * rg.r;
        // иней: на кромке волны рождаются снежинки и разлетаются наружу
        for (var rk = 0; rk < 2 && flakes.length < goal * 1.6; rk++) {
          var an = Math.random() * 6.283, nf = spawn({}, 'in', true);
          nf.x = rg.x + Math.cos(an) * rr; nf.y = rg.y + Math.sin(an) * rr;
          nf.vx = Math.cos(an) * rnd(40, 140); nf.vy = Math.sin(an) * rnd(40, 140);
          flakes.push(nf);
        }
      }
      var drag = Math.exp(-2.4 * dt), R2 = 130 * 130;
      for (var i = flakes.length - 1; i >= 0; i--) {
        var f = flakes[i];
        f.ph += f.fr * dt;
        f.x += (wind * f.z + Math.cos(f.ph) * f.amp * f.fr + f.vx) * dt;
        f.y += (f.v + f.vy) * dt - dsy * f.z * par;
        if (f.vx !== 0 || f.vy !== 0) {
          f.vx *= drag; f.vy *= drag;
          if (Math.abs(f.vx) < 1 && Math.abs(f.vy) < 1) { f.vx = 0; f.vy = 0; }
        }
        if (f.crystal) f.rot += f.vr * dt;
        if (mouse.on && !soft && f.z > .5) {
          var dx = f.x - mouse.x, dy = f.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            var dd = Math.sqrt(d2) || 1, fall = 1 - dd / 130, kk = fall * dt * 5 * f.z;
            f.vx += (dx / dd * 70 + mouse.vx * .4) * kk;
            f.vy += (dy / dd * 45 + mouse.vy * .3) * kk;
          }
        }
        if (f.x > W + 40) f.x -= W + 80; else if (f.x < -40) f.x += W + 80;
        var landed = pileY > 0 && pileY < H + 30 && f.z > .5 && f.vy === 0 && f.y > pileY + f.land * 10 && f.y < pileY + 60;
        if (landed && api.drift) api.drift.land();
        if (f.y > H + 14 || landed) {
          if (flakes.length > goal || melting) { flakes[i] = flakes[flakes.length - 1]; flakes.pop(); }
          else spawn(f, 'top');
        } else if (f.y < -H * 1.2 && dsy > 0) {
          f.y += H * 1.2;      // быстрая прокрутка вниз: не теряем снег
        }
      }
      if (!melting && flakes.length < goal) for (var n = 0; n < 3 && flakes.length < goal; n++) flakes.push(spawn({}, 'top'));

      draw();
      schedule();
    }
    function schedule() { if (alive && !frameId && !d.hidden) frameId = raf(step); }

    var onResize = u.debounce(function () { if (alive) { resize(); } }, 160);
    offs.push(u.on(w, 'resize', onResize));
    offs.push(u.on(d, 'visibilitychange', function () {
      if (d.hidden) { if (frameId) w.cancelAnimationFrame(frameId); frameId = 0; }
      else { last = 0; lastSY = w.pageYOffset || 0; schedule(); }
    }));
    if (!u.isTouch()) {
      offs.push(u.on(w, 'pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        var now = performance.now(), dtm = Math.max(8, now - (mouse.t || now - 16));
        if (mouse.on) {
          mouse.vx = u.clamp((e.clientX - mouse.x) / dtm * 1000, -1600, 1600);
          mouse.vy = u.clamp((e.clientY - mouse.y) / dtm * 1000, -1600, 1600);
        }
        mouse.x = e.clientX; mouse.y = e.clientY; mouse.t = now; mouse.on = true;
      }, { passive: true }));
      offs.push(u.on(d, 'mouseleave', function () { mouse.on = false; }));
    }

    raf(function () { cv.classList.add('is-in'); });
    schedule();

    api.snow = {
      burst: function (x, y, n) {
        for (var i = 0; i < n; i++) {
          var f = spawn({}, 'in', true), ang = Math.random() * 6.283, sp = rnd(220, 680);
          f.x = x; f.y = y;
          f.vx = Math.cos(ang) * sp; f.vy = Math.sin(ang) * sp * .85 - 90;
          f.a = Math.min(1, f.a + .15);
          flakes.push(f);
        }
        schedule();
      },
      ring: function (x, y) {
        if (soft) return;
        var r = Math.sqrt(Math.pow(Math.max(x, W - x), 2) + Math.pow(Math.max(y, H - y), 2)) + 60;
        rings.push({ x: x, y: y, r: r, life: 0, max: 1.5 });
        schedule();
      },
      melt: function () { melting = true; },
      thaw: function () { melting = false; schedule(); }
    };

    return function () {
      alive = false;
      if (frameId) w.cancelAnimationFrame(frameId);
      frameId = 0;
      offs.forEach(function (f) { f(); });
      offs = []; flakes = [];
      cv.remove();
      api.snow = null;
    };
  }

  /* =======================================================================
     Салют, искры и «волна инея» (canvas по требованию)
     ======================================================================= */
  var FW = (function () {
    var cv = null, ctx = null, W = 0, H = 0, R = 1, frameId = 0, last = 0, idle = 0;
    var parts = [], rockets = [], timers = [], tint = {}, offVis = null, offRes = null;
    var GRAV = 150, RISE = 640;    // гравитация искр и торможение ракеты, px/с²

    function sprite(color) {
      if (tint[color]) return tint[color];
      var s = 32, c = d.createElement('canvas');
      c.width = c.height = s;
      var g = c.getContext('2d'), gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(.22, color);
      gr.addColorStop(.5, color.replace(/^#(..)(..)(..)$/, function (m, a, b, cc) { return 'rgba(' + parseInt(a, 16) + ',' + parseInt(b, 16) + ',' + parseInt(cc, 16) + ',.35)'; }));
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
      tint[color] = c;
      return c;
    }
    function size() {
      W = vw(); H = vh(); R = ratio();
      if (!cv) return;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
    }
    function ensure() {
      if (cv) return true;
      cv = d.createElement('canvas');
      cv.className = 'ny-fw';
      cv.setAttribute('aria-hidden', 'true');
      ctx = cv.getContext && cv.getContext('2d');
      if (!ctx) { cv = null; return false; }
      d.body.appendChild(cv);
      size();
      offRes = u.on(w, 'resize', u.debounce(function () { if (cv) size(); }, 160));
      offVis = u.on(d, 'visibilitychange', function () {
        if (d.hidden) { if (frameId) w.cancelAnimationFrame(frameId); frameId = 0; }
        else { last = 0; go(); }
      });
      return true;
    }
    function cap() { return mobile() ? 520 : 1100; }
    function go() { if (cv && !frameId && !d.hidden) frameId = raf(frame); }

    function explode(x, y, color) {
      var room = cap() - parts.length;
      if (room < 20) return;
      var kind = pick(['peony', 'peony', 'ring', 'willow', 'glitter']);
      var n = Math.min(room, Math.round((mobile() ? 46 : 80) * rnd(.8, 1.2)));
      var c2 = Math.random() < .45 ? pick(COLORS) : color;
      var base = rnd(150, 230) * (mobile() ? .8 : 1);
      for (var i = 0; i < n; i++) {
        var a = (i / n) * 6.283 + rnd(-.05, .05), sp;
        if (kind === 'ring') sp = base * rnd(.95, 1.05);
        else sp = base * Math.pow(Math.random(), .45);
        parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: kind === 'willow' ? rnd(2, 2.8) : rnd(1.1, 1.8),
          drag: kind === 'willow' ? 1.4 : 2.1, g: kind === 'willow' ? .55 : 1, c: i % 3 === 0 ? c2 : color, s: rnd(2.2, 3.6), tw: kind === 'glitter' });
      }
      parts.push({ x: x, y: y, vx: 0, vy: 0, life: 0, max: .28, drag: 0, g: 0, c: '#ffffff', s: 46, flash: true });
      Sound.pop();
    }

    function frame(now) {
      frameId = 0;
      if (!cv) return;
      var dt = last ? Math.min(.05, (now - last) / 1000) : .016;
      last = now;
      ctx.setTransform(R, 0, 0, R, 0, 0);
      // мягкие шлейфы: стираем прошлый кадр не до конца
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,' + (motion() === 'full' ? .26 : .5) + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      var i, p;
      for (i = rockets.length - 1; i >= 0; i--) {
        p = rockets[i];
        p.vy += RISE * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (parts.length < cap()) parts.push({ x: p.x + rnd(-1, 1), y: p.y + 4, vx: rnd(-14, 14), vy: rnd(10, 50), life: 0, max: rnd(.3, .55), drag: 2, g: .4, c: '#ffd9a0', s: 1.8 });
        ctx.globalAlpha = 1;
        ctx.drawImage(sprite(p.c), p.x - 7, p.y - 7, 14, 14);
        if (p.vy >= -40 || p.y <= p.ty) { rockets.splice(i, 1); explode(p.x, p.y, p.c); }
      }
      for (i = parts.length - 1; i >= 0; i--) {
        p = parts[i];
        p.life += dt;
        if (p.life >= p.max) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
        var k = Math.exp(-p.drag * dt);
        p.vx *= k; p.vy = p.vy * k + GRAV * p.g * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        var lf = 1 - p.life / p.max;
        var a = p.flash ? lf * .55 : lf * lf * (p.tw ? (Math.random() < .5 ? 1 : .25) : 1);
        ctx.globalAlpha = a;
        var s = p.flash ? p.s * (1.4 - lf * .4) : p.s * (.6 + lf * .8) * 2.2;
        ctx.drawImage(sprite(p.c), p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      if (!rockets.length && !parts.length && !timers.length) {
        if (++idle > 40) { stop(); return; }
      } else idle = 0;
      go();
    }

    function stop() {
      if (frameId) w.cancelAnimationFrame(frameId);
      frameId = 0;
      if (offVis) offVis(); if (offRes) offRes();
      offVis = offRes = null;
      if (cv) cv.remove();
      cv = ctx = null;
      parts = []; rockets = [];
      idle = 0; last = 0;
    }

    function rocket(x) {
      if (!ensure()) return;
      var tx = x != null ? x : rnd(W * .12, W * .88);
      var ty = rnd(H * .12, H * .42);
      var vy = -Math.sqrt(2 * RISE * (H + 10 - ty)) * rnd(1, 1.04);
      rockets.push({ x: tx + rnd(-30, 30), y: H + 10, vx: rnd(-30, 30), vy: vy, ty: ty, c: pick(COLORS.slice(0, 5)) });
      go();
    }

    return {
      /** Залп: n ракет за spanMs; fromX (необязательно) — ближайшая к месту клика. */
      show: function (n, spanMs, fromX) {
        if (motion() !== 'full' || !ensure()) return;
        n = Math.max(1, Math.min(n || 4, 24));
        for (var i = 0; i < n; i++) {
          (function (i) {
            var id = setTimeout(function () {
              timers.splice(timers.indexOf(id), 1);
              rocket(i === 0 && fromX != null ? fromX : null);
            }, i === 0 ? 0 : rnd(0, spanMs || 1200));
            timers.push(id);
          })(i);
        }
        go();
      },
      spark: function (x, y, n) {
        if (motion() !== 'full' || !ensure()) return;
        for (var i = 0; i < n && parts.length < cap(); i++) {
          var a = Math.random() * 6.283, sp = rnd(80, 420);
          parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, life: 0, max: rnd(.6, 1.3), drag: 2.6, g: .8, c: pick(COLORS), s: rnd(1.6, 3), tw: Math.random() < .3 });
        }
        go();
      },
      kill: function () { timers.forEach(clearTimeout); timers = []; stop(); },
      busy: function () { return !!cv; }
    };
  })();

  /* =======================================================================
     Звук: тихие колокольчики на Web Audio (без файлов), только после
     действия гостя и только если включено в админке.
     ======================================================================= */
  var Sound = (function () {
    var ac = null, master = null, unlocked = false;
    function enabled() { return cfg.sound && u.ls.get(LS_SOUND, '1') !== '0'; }
    function ready() { return enabled() && ac && unlocked && ac.state !== 'closed'; }
    function out() {
      if (master) return master;
      master = ac.createGain();
      master.gain.value = .55;
      var lp = ac.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 7000;
      master.connect(lp); lp.connect(ac.destination);
      return master;
    }
    function bell(freq, at, dur, vol) {
      var t0 = ac.currentTime + (at || 0), o = out();
      [[1, 1], [2.01, .36], [3.02, .16], [4.18, .08], [5.43, .05]].forEach(function (pt) {
        var osc = ac.createOscillator(), g = ac.createGain(), life = dur / (pt[0] * .55 + .45);
        osc.type = 'sine';
        osc.frequency.value = freq * pt[0];
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(vol * pt[1], t0 + .006);
        g.gain.exponentialRampToValueAtTime(.0001, t0 + life);
        osc.connect(g); g.connect(o);
        osc.start(t0); osc.stop(t0 + life + .05);
      });
    }
    var PENTA = [1046.5, 1174.7, 1318.5, 1568, 1760, 2093, 2349.3, 2637];
    return {
      enabled: enabled,
      /** Вызывать только внутри обработчика действия гостя (клик, клавиша). */
      unlock: function () {
        if (!enabled()) return;
        var C = w.AudioContext || w.webkitAudioContext;
        if (!C) return;
        try {
          if (!ac) ac = new C();
          if (ac.state === 'suspended' && ac.resume) ac.resume().catch(noop);
          unlocked = true;
        } catch (e) { ac = null; }
      },
      chime: function (big) {
        if (!ready()) return;
        var notes = big ? [1318.5, 1568, 1975.5, 2637, 1975.5, 2637, 3136] : [1318.5, 1568, 1975.5, 2637];
        bell(659.3, 0, 2.4, .05);
        notes.forEach(function (f, i) { bell(f, .06 + i * .085, 1.5, .045); });
      },
      ding: function (f) { if (ready()) bell(f || pick(PENTA), 0, 1.6, .05); },
      pop: function () { if (ready()) bell(pick(PENTA), 0, 1.1, .03); },
      setOn: function (on) { u.ls.set(LS_SOUND, on ? '1' : '0'); if (!on && ac && ac.suspend) ac.suspend().catch(noop); }
    };
  })();

  /* =======================================================================
     Гирлянда под шапкой + шарики на нитках
     ======================================================================= */
  function makeGarland() {
    var el = null, host = null, mo = null, modeT = 0, mode = 0, pokeT = [];
    var full = motion() === 'full';
    function hostEl() {
      var h = d.getElementById('nh-header');
      return h ? (h.querySelector('.hdr-bar') || h) : null;
    }
    function attach() {
      var hst = hostEl();
      if (!hst) return;
      if (el && el.parentNode === hst) return;
      if (el) el.remove();
      host = hst;
      el = d.createElement('div');
      el.className = 'ny-garland ny-garland--m' + mode;
      el.setAttribute('aria-hidden', 'true');
      host.appendChild(el);
      layout();
      raf(function () { raf(function () { if (el) el.classList.add('is-in'); }); });
    }
    function layout() {
      if (!el || !host) return;
      var W = host.clientWidth || vw(), mob = W < 760;
      var L = mob ? 96 : 148, sag = mob ? 8 : 12, top = 1;
      var n = Math.max(2, Math.round(W / L)), sw = W / n, per = mob ? 3 : 4;
      var rand = u.seeded(77 + n), path = 'M0 ' + top, bulbs = '', k = 0, total = n * per;
      for (var i = 0; i < n; i++) {
        var x0 = i * sw, x1 = x0 + sw;
        path += 'Q' + ((x0 + x1) / 2).toFixed(1) + ' ' + (top + 2 * sag) + ' ' + x1.toFixed(1) + ' ' + top;
        for (var j = 0; j < per; j++) {
          var tt = (j + .5) / per, x = x0 + sw * tt, y = top + 4 * sag * tt * (1 - tt);
          var ang = Math.atan2(4 * sag * (1 - 2 * tt), sw) * 57.3 * .5;
          bulbs += '<i class="ny-bulb ny-bulb--' + (k % 5) + '" style="left:' + x.toFixed(1) + 'px;top:' + y.toFixed(1) + 'px;--rot:' + ang.toFixed(1) +
            'deg;--i:' + k + ';--ri:' + (total - k) + ';--tw:' + (1.3 + rand() * 1.9).toFixed(2) + 's;--dl:-' + (rand() * 3).toFixed(2) + 's"></i>';
          k++;
        }
      }
      var balls = '';
      if (cfg.ornaments && !mob) {
        var spots = [[.022, 44, 0, 3.6], [.978, 70, 1, 4.1]];
        if (W >= 1280) spots.push([.31, 30, 2, 3.2], [.69, 38, 3, 3.9]);
        var BALL = [['#ff5a72', '#a5102f'], ['#ffd36b', '#b8811b'], ['#8fe8ff', '#2a7fa8'], ['#c9b2ff', '#6847c9']];
        spots.forEach(function (s, idx) {
          var bx = Math.round(W * s[0]);
          // шарик висит на проводе: стартуем от его высоты в этой точке
          var pos = (bx % sw) / sw, by = top + 4 * sag * pos * (1 - pos);
          var c = BALL[s[2]];
          balls += '<span class="ny-bauble" style="left:' + bx + 'px;top:' + by.toFixed(1) + 'px;--len:' + s[1] + 'px;--sw:' + s[3] + 's;--c1:' + c[0] + ';--c2:' + c[1] + ';--s:' + (idx < 2 ? 22 : 17) + 'px">' +
            '<span class="ny-bauble__ball" data-ny-ball="' + idx + '"></span></span>';
        });
      }
      var hh = top + 2 * sag + 6;
      el.innerHTML = '<svg class="ny-garland__wire" width="' + W + '" height="' + hh + '" viewBox="0 0 ' + W + ' ' + hh + '" focusable="false"><path d="' + path + '"/></svg>' + bulbs + balls;
      el.style.setProperty('--n', k);
    }
    function poke(ball) {
      var b = ball.parentNode;
      if (!b || b.classList.contains('is-poke')) return;
      b.classList.add('is-poke');
      Sound.ding([1568, 1975.5, 2349.3, 2637][+ball.getAttribute('data-ny-ball') || 0]);
      pokeT.push(setTimeout(function () { b.classList.remove('is-poke'); }, 1500));
    }
    var onOver = function (e) { var b = e.target && e.target.closest ? e.target.closest('[data-ny-ball]') : null; if (b) poke(b); };
    var onResize = u.debounce(layout, 180);

    attach();
    var hdr = d.getElementById('nh-header');
    if (hdr && 'MutationObserver' in w) {
      mo = new MutationObserver(function () { raf(attach); });
      mo.observe(hdr, { childList: true });
    }
    var offs = [u.on(w, 'resize', onResize), u.on(d, 'pointerover', onOver)];
    if (full) {
      modeT = setInterval(function () {
        if (!el || d.hidden) return;
        el.classList.remove('ny-garland--m' + mode);
        mode = (mode + 1) % 3;
        el.classList.add('ny-garland--m' + mode);
      }, 9000);
    }
    return function () {
      if (mo) mo.disconnect();
      clearInterval(modeT);
      pokeT.forEach(clearTimeout);
      offs.forEach(function (f) { f(); });
      if (el) el.remove();
      el = host = null;
    };
  }

  /* =======================================================================
     Сосульки по верхнему краю секций и сугроб над подвалом
     ======================================================================= */
  function makeDecor() {
    var mo = null, drift = null, docBottom = -1, pileH = 0, landed = 0, pile = .38, measureT = 0, pileT = 0, alive = true;
    var rand = u.seeded(2027);
    var observed = [];
    function scan() {
      if (!alive) return;
      var main = d.getElementById('main');
      var secs = main ? u.qsa(':scope > section.nh-section', main) : [];
      secs.forEach(function (s, i) {
        var id = s.getAttribute('data-section') || '';
        var ice = s.querySelector(':scope > .ny-ice');
        if (i === 0 || id === 'hero' || id === 'marquee') { if (ice) ice.remove(); return; }
        if (!ice) {
          ice = d.createElement('div');
          ice.className = 'ny-ice';
          ice.setAttribute('aria-hidden', 'true');
          ice.style.setProperty('--ox', Math.round(rand() * 240) + 'px');
          ice.style.setProperty('--ox2', Math.round(rand() * 170) + 'px');
          ice.style.setProperty('--gd', (rand() * -8).toFixed(2) + 's');
          s.appendChild(ice);
        }
        if (mo && observed.indexOf(s) < 0) { mo.observe(s, { childList: true }); observed.push(s); }
      });
      var lastSec = secs[secs.length - 1];
      if (lastSec && (!drift || drift.parentNode !== lastSec)) {
        if (drift) drift.remove();
        drift = d.createElement('div');
        drift.className = 'ny-drift';
        drift.setAttribute('aria-hidden', 'true');
        drift.innerHTML = '<i class="ny-drift__glint"></i>';
        drift.style.setProperty('--pile', pile.toFixed(3));
        lastSec.appendChild(drift);
        if (mo && observed.indexOf(lastSec) < 0) { mo.observe(lastSec, { childList: true }); observed.push(lastSec); }
      } else if (!lastSec && drift) { drift.remove(); drift = null; }
      measure();
    }
    function measure() {
      if (!drift || !drift.isConnected) { docBottom = -1; return; }
      var r = drift.getBoundingClientRect();
      docBottom = r.bottom + (w.pageYOffset || 0);
      pileH = drift.offsetHeight || 40;
    }
    var schedule = (function () { var q = false; return function () { if (q) return; q = true; raf(function () { q = false; scan(); }); }; })();

    if ('MutationObserver' in w) mo = new MutationObserver(schedule);
    var main = d.getElementById('main');
    if (mo && main) mo.observe(main, { childList: true });
    scan();
    var offs = [u.on(w, 'resize', u.debounce(measure, 200)), NH.on('rendered', schedule)];
    measureT = setInterval(function () { if (!d.hidden) measure(); }, 2500);
    pileT = setInterval(function () {
      if (!drift || d.hidden) return;
      var np = Math.min(1, .38 + landed / 900);
      if (np - pile > .004) { pile = np; drift.style.setProperty('--pile', pile.toFixed(3)); }
    }, 1200);

    api.drift = {
      /** Экранная Y-координата поверхности сугроба (или -1). */
      line: function (sy) { return docBottom < 0 ? -1 : docBottom - sy - pileH * pile * .62; },
      land: function () { landed++; }
    };
    return function () {
      alive = false;
      if (mo) mo.disconnect();
      clearInterval(measureT); clearInterval(pileT);
      offs.forEach(function (f) { f(); });
      u.qsa('.ny-ice').forEach(function (x) { x.remove(); });
      if (drift) drift.remove();
      drift = null; observed = [];
      api.drift = null;
    };
  }

  /* =======================================================================
     Обратный отсчёт: плавающая «пилюля», сворачивается, клик = салют
     ======================================================================= */
  function makeCountdown() {
    var T = target();
    if (!T) return noop;
    var el = d.createElement('div');
    var fw = cfg.fireworks && motion() === 'full';
    var folded = u.ss.get(SS_FOLD, '') === '1';
    var mode = '', last = {}, flip = {}, timer = 0, midT = 0, inT = 0, popT = 0, labelMin = -1, alive = true;
    el.className = 'ny-cd' + (folded ? ' is-folded' : '');
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'Обратный отсчёт до Нового года');
    var snd = cfg.sound ? '<button type="button" class="ny-cd__btn ny-cd__snd" data-ny-cd="sound" aria-pressed="' + (Sound.enabled() ? 'true' : 'false') + '" aria-label="Праздничные звуки">' +
      '<span class="ny-cd__ic-on">' + ic('volume') + '</span><span class="ny-cd__ic-off">' + ic('volume-off') + '</span></button>' : '';
    el.innerHTML =
      '<span class="ny-cd__cap" aria-hidden="true"></span>' +
      '<button type="button" class="ny-cd__main" data-ny-cd="main">' +
        '<span class="ny-cd__badge" aria-hidden="true">' + ic('gift') + '<span class="ny-cd__days"></span></span>' +
        '<span class="ny-cd__txt" aria-hidden="true">' +
          '<span class="ny-cd__label">До Нового года</span>' +
          '<span class="ny-cd__time">' +
            '<span class="ny-cd__d"><b data-u="d">0</b><small data-u="dl">дн</small></span>' +
            '<span class="ny-cd__clock"><b data-u="h">00</b><i>:</i><b data-u="m">00</b><i>:</i><b data-u="s">00</b></span>' +
          '</span>' +
          '<span class="ny-cd__year">' + u.esc(String(T.year)) + '</span>' +
        '</span>' +
      '</button>' +
      '<span class="ny-cd__tools">' + snd +
        '<button type="button" class="ny-cd__btn ny-cd__fold" data-ny-cd="fold" aria-label="Свернуть отсчёт" aria-expanded="true">' + ic('chevron-down') + '</button>' +
      '</span>';
    d.body.appendChild(el);
    var mainBtn = el.querySelector('.ny-cd__main'), foldBtn = el.querySelector('.ny-cd__fold');
    var cells = {};
    u.qsa('[data-u]', el).forEach(function (b) { cells[b.getAttribute('data-u')] = b; });
    var daysBadge = el.querySelector('.ny-cd__days'), label = el.querySelector('.ny-cd__label');

    function put(key, val) {
      if (last[key] === val) return;
      var cell = cells[key];
      if (!cell) return;
      cell.textContent = val;
      if (last[key] != null && motion() === 'full' && key !== 'dl') {
        flip[key] = !flip[key];
        cell.classList.remove(flip[key] ? 'is-tick-b' : 'is-tick-a');
        cell.classList.add(flip[key] ? 'is-tick-a' : 'is-tick-b');
      }
      last[key] = val;
    }
    function aria(tl) {
      var s;
      if (mode === 'party') s = 'С Новым ' + T.year + ' годом!';
      else {
        s = 'До Нового года ' + tl.d + ' ' + u.plural(tl.d, ['день', 'дня', 'дней']) + ', ' + tl.h + ' ' + u.plural(tl.h, ['час', 'часа', 'часов']) + ', ' + tl.m + ' ' + u.plural(tl.m, ['минута', 'минуты', 'минут']) + '.';
      }
      if (folded) s += ' Показать отсчёт.';
      else if (fw) s += ' Нажмите, чтобы запустить салют.';
      mainBtn.setAttribute('aria-label', s);
      if (foldBtn) {
        foldBtn.setAttribute('aria-expanded', folded ? 'false' : 'true');
        foldBtn.setAttribute('aria-label', folded ? 'Показать отсчёт' : 'Свернуть отсчёт');
      }
    }
    function render(force) {
      var now = Date.now(), tl = u.timeLeft(new Date(T.at));
      var m2 = now >= T.at ? 'party' : 'count';
      if (m2 !== mode) {
        el.classList.toggle('is-party', m2 === 'party');
        label.textContent = m2 === 'party' ? 'С Новым годом!' : 'До Нового года';
        var was = mode;
        mode = m2;
        force = true;
        if (was === 'count' && m2 === 'party') celebrate();
      }
      if (mode === 'count') {
        put('d', String(tl.d)); put('dl', u.plural(tl.d, ['день', 'дня', 'дней']));
        put('h', pad2(tl.h)); put('m', pad2(tl.m)); put('s', pad2(tl.s));
        daysBadge.textContent = tl.d > 0 ? String(tl.d) : '';
      } else daysBadge.textContent = '';
      var mm = Math.floor(now / 6e4);
      if (force || mm !== labelMin) { labelMin = mm; aria(tl); }
    }
    function tick() {
      timer = 0;
      if (!alive) return;
      if (!d.hidden) render();
      timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 8);
    }
    function setFold(v) {
      folded = v;
      u.ss.set(SS_FOLD, v ? '1' : '0');
      el.classList.toggle('is-folded', v);
      aria(u.timeLeft(new Date(T.at)));
    }

    var offs = [];
    offs.push(u.delegate(el, 'click', '[data-ny-cd]', function (e, b) {
      var k = b.getAttribute('data-ny-cd');
      if (k === 'fold') { setFold(true); try { mainBtn.focus({ preventScroll: true }); } catch (er) { /* noop */ } return; }
      if (k === 'sound') {
        var on = b.getAttribute('aria-pressed') !== 'true';
        Sound.setOn(on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) { Sound.unlock(); Sound.ding(1975.5); }
        return;
      }
      if (folded) { setFold(false); return; }
      Sound.unlock();
      el.classList.remove('is-pop'); void el.offsetWidth; el.classList.add('is-pop');
      clearTimeout(popT); popT = setTimeout(function () { el.classList.remove('is-pop'); }, 700);
      if (fw) {
        var r = mainBtn.getBoundingClientRect();
        FW.show(mobile() ? 3 : 5, 1100, r.left + r.width / 2);
        Sound.chime();
      } else {
        Sound.chime();
        greet();
      }
    }));

    render(true);
    tick();
    // полночь: салют и поздравление, если вкладка открыта
    var left = T.at - Date.now();
    if (left > 0 && left < 2147000000) midT = setTimeout(function () { render(); }, left + 30);
    // если зашли в первые 10 минут нового года, праздник один раз за сеанс
    if (left <= 0 && left > -6e5 && !u.ss.get(SS_PARTY, '')) whenReady(function () { setTimeout(celebrate, 1500); });
    inT = setTimeout(function () { el.classList.add('is-in'); }, 60);

    api.cd = el;
    return function () {
      alive = false;
      clearTimeout(timer); clearTimeout(midT); clearTimeout(inT); clearTimeout(popT);
      offs.forEach(function (f) { f(); });
      el.remove();
      api.cd = null;
    };
  }

  function celebrate() {
    if (!state) return;
    u.ss.set(SS_PARTY, '1');
    var T = target();
    if (cfg.fireworks && motion() === 'full') FW.show(mobile() ? 8 : 14, 6500);
    Sound.chime(true);
    greet({ title: 'С Новым ' + (T ? T.year + ' ' : '') + 'годом!', text: '' });
  }

  /* =======================================================================
     Поздравление
     ======================================================================= */
  var greetEl = null, greetT = 0, greetOff = [];
  function greet(o) {
    o = o || {};
    var text = o.text != null ? o.text : cfg.greeting;
    var title = o.title || '';
    if (!text && !title) return;
    closeGreet(true);
    u.ss.set(SS_GREET, '1');
    var el = d.createElement('div');
    el.className = 'ny-greet' + (title ? ' ny-greet--party' : '');
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    var words = String(text).split(/\s+/).filter(Boolean).map(function (wd, i) { return '<span class="ny-w" style="--i:' + i + '">' + u.esc(wd) + '</span>'; }).join(' ');
    var lights = '';
    for (var i = 0; i < 11; i++) lights += '<i></i>';
    el.innerHTML = '<div class="ny-greet__card">' +
      '<span class="ny-greet__lights" aria-hidden="true">' + lights + '</span>' +
      '<span class="ny-greet__icon" aria-hidden="true">' + ic(title ? 'party' : 'sparkles') + '</span>' +
      '<p class="ny-greet__body">' +
        (title ? '<strong class="ny-greet__title">' + u.esc(title) + '</strong>' : '<span class="ny-greet__eyebrow">Новогодний режим</span>') +
        (words ? '<span class="ny-greet__text">' + words + '</span>' : '') +
      '</p>' +
      '<button type="button" class="ny-greet__close" aria-label="Закрыть поздравление">' + ic('x') + '</button>' +
      '<span class="ny-greet__bar" aria-hidden="true"></span>' +
      '</div>';
    d.body.appendChild(el);
    greetEl = el;
    var hold = false, ms = title ? 9000 : 7500, started = Date.now(), leftMs = ms;
    el.style.setProperty('--life', ms + 'ms');
    function arm(t) { clearTimeout(greetT); greetT = setTimeout(function () { closeGreet(); }, t); started = Date.now(); leftMs = t; }
    greetOff.push(u.on(el, 'click', function (e) { if (e.target.closest && e.target.closest('.ny-greet__close')) closeGreet(); }));
    greetOff.push(u.on(el, 'pointerenter', function () { hold = true; clearTimeout(greetT); leftMs -= Date.now() - started; el.classList.add('is-hold'); }));
    greetOff.push(u.on(el, 'pointerleave', function () { if (hold) { hold = false; el.classList.remove('is-hold'); arm(Math.max(1500, leftMs)); } }));
    greetOff.push(u.on(d, 'keydown', function (e) { if ((e.key === 'Escape' || e.key === 'Esc') && !modalOpen()) closeGreet(); }));
    raf(function () { raf(function () { el.classList.add('is-in'); }); });
    arm(ms);
  }
  function closeGreet(instant) {
    clearTimeout(greetT);
    greetOff.forEach(function (f) { f(); });
    greetOff = [];
    var el = greetEl;
    greetEl = null;
    if (!el) return;
    if (instant || motion() === 'off') { el.remove(); return; }
    el.classList.remove('is-in');
    el.classList.add('is-out');
    setTimeout(function () { el.remove(); }, 520);
  }
  function greetOnce() {
    if (NH.isPreview || u.ss.get(SS_GREET, '')) return;
    whenReady(function () { setTimeout(function () { if (state && !greetEl) greet(); }, 1400); });
  }

  /* =======================================================================
     Мягкое предложение включить режим (в праздничные даты, раз за сеанс)
     ======================================================================= */
  var sugEl = null, sugT = 0, sugTries = 0, sugOff = [], sugHint = null;
  function suggest() {
    if (NH.isPreview || state || !cfg.autoSuggest || !inWindow()) return;
    if (stored() === false || u.ss.get(SS_SUGGEST, '')) return;
    whenReady(function () { clearTimeout(sugT); sugT = setTimeout(showSuggest, 3800); });
  }
  function showSuggest() {
    if (state || sugEl || NH.isPreview) return;
    if ((modalOpen() || html.classList.contains('nh-menu-open')) && sugTries++ < 4) { sugT = setTimeout(showSuggest, 5000); return; }
    u.ss.set(SS_SUGGEST, '1');
    var tg = toggleEl();
    var el = d.createElement('div');
    el.className = 'ny-suggest';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Новогоднее предложение');
    el.innerHTML =
      '<span class="ny-suggest__cap" aria-hidden="true"></span>' +
      '<div class="ny-suggest__head">' +
        '<span class="ny-suggest__icon" aria-hidden="true">' + ic('snowflake') + '</span>' +
        '<p class="ny-suggest__copy" aria-live="polite"><strong>Включить новогоднее настроение?</strong><span>Снег, огоньки гирлянды и отсчёт до праздника прямо на сайте.</span></p>' +
      '</div>' +
      '<div class="ny-suggest__actions">' +
        '<button type="button" class="btn btn--primary btn--sm ny-suggest__yes" data-ny-sug="yes">' + ic('sparkles') + '<span>Включить</span></button>' +
        '<button type="button" class="ny-suggest__no" data-ny-sug="no">Не сейчас</button>' +
      '</div>' +
      '<button type="button" class="ny-suggest__x" data-ny-sug="no" aria-label="Закрыть">' + ic('x') + '</button>';
    if (tg && vw() >= 560) {
      var r = tg.getBoundingClientRect();
      var right = Math.max(12, vw() - r.right - 8);
      el.classList.add('is-anchored');
      el.style.top = Math.round(r.bottom + 16) + 'px';
      el.style.right = right + 'px';
      el.style.setProperty('--ax', Math.round(vw() - (r.left + r.width / 2) - right - 8) + 'px');
      tg.classList.add('is-hint');
      sugHint = tg;
    }
    d.body.appendChild(el);
    sugEl = el;
    sugOff.push(u.delegate(el, 'click', '[data-ny-sug]', function (e, b) {
      var yes = b.getAttribute('data-ny-sug') === 'yes';
      var origin = sugHint && visible(sugHint) ? sugHint : b;
      closeSuggest();
      if (yes) { Sound.unlock(); set(true, { persist: true, user: true, origin: origin }); }
    }));
    sugOff.push(u.on(d, 'keydown', function (e) { if ((e.key === 'Escape' || e.key === 'Esc') && !modalOpen()) closeSuggest(); }));
    raf(function () { raf(function () { el.classList.add('is-in'); }); });
    clearTimeout(sugT);
    sugT = setTimeout(closeSuggest, 16000);
  }
  function closeSuggest() {
    clearTimeout(sugT);
    sugOff.forEach(function (f) { f(); });
    sugOff = [];
    if (sugHint) { sugHint.classList.remove('is-hint'); sugHint = null; }
    var el = sugEl;
    sugEl = null;
    if (!el) return;
    el.classList.remove('is-in');
    el.classList.add('is-out');
    setTimeout(function () { el.remove(); }, 450);
  }

  /* =======================================================================
     Глобальные слушатели (ставятся один раз при загрузке скрипта)
     ======================================================================= */
  u.delegate(d, 'click', '[data-ny-toggle]', function (e, btn) {
    e.preventDefault();
    if (!inited) return;
    Sound.unlock();
    set(!state, { persist: true, user: true, origin: btn });
  });

  // шапка перерисовалась → новые кнопки нужно оформить и выставить им состояние
  (function () {
    var hdr = d.getElementById('nh-header');
    if (!hdr || !('MutationObserver' in w)) return;
    new MutationObserver(function () { if (inited) sync(); }).observe(hdr, { childList: true });
  })();

  NH.on('rendered', function () { if (!inited) return; sync(); reconcile(); });

  if (NH.isPreview) {
    w.addEventListener('message', function (e) {
      if (e.source !== w.parent) return;
      var m = e.data || {};
      if (m.type !== 'nh:ny' || typeof m.on !== 'boolean') return;
      previewForced = m.on;
      if (inited) set(m.on, { user: true, origin: toggleEl() });
    });
  }

  /* =======================================================================
     Публичный API
     ======================================================================= */
  NH.ny = {
    init: function (c) {
      cfg = norm(c);
      if (inited) { NH.ny.update(c); return; }
      inited = true;
      set(wanted(), {});
      suggest();
    },
    update: function (c) {
      cfg = norm(c || (NH.store && NH.store.content));
      if (!inited) return;
      if (NH.isPreview || !cfg.showToggle) {
        var on = wanted();
        if (on !== state) { set(on, {}); return; }
      }
      reconcile();
      sync();
    },
    on: function (o) { o = o || {}; Sound.unlock(); set(true, { persist: true, user: o.user !== false, origin: o.origin }); },
    off: function (o) { o = o || {}; set(false, { persist: true, user: o.user !== false }); },
    toggle: function (o) { o = o || {}; Sound.unlock(); set(!state, { persist: true, user: o.user !== false, origin: o.origin }); },
    isOn: function () { return state; },
    /** Залп салюта (только в новогоднем режиме и при полной анимации). */
    fireworks: function (n) { if (state && cfg.fireworks) FW.show(n || 5, 1200); },
    celebrate: celebrate
  };
})(window, document, window.NH);
