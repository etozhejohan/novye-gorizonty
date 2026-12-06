/* =========================================================================
   Новые Горизонты · секция «Бегущая строка» (владелец: about)
   Две пересекающиеся ленты сразу после главного экрана: тёмная стеклянная
   с крупными словами и светящаяся «полярная» лента, едущая навстречу.
   Бесконечная прокрутка: содержимое продублировано, CSS-анимация сдвигает
   дорожку на -50%. JS (mount) только тонко настраивает уже идущую анимацию
   через Web Animations API: одинаковая скорость при любой длине текста,
   плавная остановка под курсором, ускорение и разворот от скорости скролла.
   Без JS, при motion soft/off и prefers-reduced-motion строка статична.
   data = { items: string[], speed: 'slow'|'normal'|'fast' }
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;

  var ICONS = ['snowflake', 'sun', 'compass'];
  /* Скорость в «высотах шрифта» верхней ленты в секунду */
  var SPEED = { slow: 0.75, normal: 1.25, fast: 2.1 };
  var MIN_PX = 34;          // нижняя граница скорости (px/с) для узких экранов
  var B_FACTOR = 0.8;       // нижняя лента чуть медленнее верхней

  /** Нормализация пунктов: строки или объекты {text}, пустые отбрасываются. */
  function cleanItems(data) {
    var src = Array.isArray(data && data.items) ? data.items : [];
    return src.map(function (it) {
      if (it && typeof it === 'object') it = it.text || it.title || it.label || '';
      return it == null ? '' : String(it).replace(/\s+/g, ' ').trim();
    }).filter(Boolean);
  }

  /** Список для одной половины дорожки: достаточно длинный и чётный (для чередования). */
  function fillList(list) {
    var chars = list.reduce(function (s, t) { return s + t.length; }, 0) || 1;
    var reps = Math.max(1, Math.ceil(8 / list.length), Math.ceil(110 / chars));
    if ((list.length * reps) % 2) reps++;
    var out = [];
    for (var r = 0; r < reps; r++) out = out.concat(list);
    return out;
  }

  function speedOf(v) { return Object.prototype.hasOwnProperty.call(SPEED, v) ? v : 'normal'; }

  function rotate(list, k) { k = k % list.length; return list.slice(k).concat(list.slice(0, k)); }

  function groupHTML(list, phase) {
    var html = '';
    list.forEach(function (text, i) {
      var kind = (i + phase) % 2 ? 'outline' : 'fill';
      var ic = ICONS[(i + phase) % ICONS.length];
      html += '<span class="mq-item"><span class="mq-word mq-word--' + kind + '">' + u.esc(text) + '</span>' +
        '<span class="mq-sep mq-sep--' + ic + '">' + NH.icon(ic) + '</span></span>';
    });
    return html;
  }

  function trackHTML(list, phase, dir, estSec) {
    var g = groupHTML(list, phase);
    return '<div class="mq-track mq-track--' + dir + '" style="--mq-dur:' + estSec.toFixed(1) + 's">' +
      '<div class="mq-group">' + g + '</div><div class="mq-group">' + g + '</div></div>';
  }

  /** Грубая оценка длительности до замера в mount (на случай, если mount не сработает). */
  function estimate(list, speed) {
    var chars = list.reduce(function (s, t) { return s + t.length; }, 0);
    var em = chars * 0.72 + list.length * 1.9;          // ширина половины в em
    return Math.max(12, em / SPEED[speedOf(speed)]);
  }

  NH.sections.marquee = {
    render: function (data, ctx) {
      var items = cleanItems(data);
      if (!items.length) return '';
      var speed = speedOf(data.speed);
      var listA = fillList(items);
      var listB = fillList(rotate(items, Math.ceil(items.length / 2)));
      var animated = (ctx && ctx.motion ? ctx.motion : NH.motion) === 'full';
      var sr = items.map(function (t) { return '<li>' + u.esc(t) + '</li>'; }).join('');

      return '<h2 id="marquee-title" class="visually-hidden">Направления клуба</h2>' +
        '<ul class="visually-hidden">' + sr + '</ul>' +
        '<div class="mq mq--' + speed + (animated ? '' : ' mq--static') + '" data-speed="' + speed + '">' +
          '<div class="mq-stage" aria-hidden="true">' +
            '<div class="mq-band mq-band--a">' + trackHTML(listA, 0, 'fwd', estimate(listA, speed)) + '</div>' +
            '<div class="mq-band mq-band--b">' + trackHTML(listB, 1, 'rev', estimate(listB, speed) * 0.45 / B_FACTOR) + '</div>' +
          '</div>' +
          (animated ? '<button type="button" class="mq-toggle" aria-pressed="false" aria-label="Остановить бегущую строку">' +
            '<span class="mq-toggle__ic mq-toggle__ic--pause">' + NH.icon('pause') + '</span>' +
            '<span class="mq-toggle__ic mq-toggle__ic--play">' + NH.icon('play') + '</span></button>' : '') +
        '</div>';
    },

    mount: function (el, data) {
      var root = el.querySelector('.mq');
      if (!root || root.classList.contains('mq--static')) return function () {};
      var offs = [], raf = 0, inView = true, dead = false;
      var speedK = SPEED[speedOf(data && data.speed)];

      var bands = u.qsa('.mq-band', root).map(function (b, i) {
        return { el: b, track: b.querySelector('.mq-track'), group: b.querySelector('.mq-group'), factor: i ? B_FACTOR : 1, dur: 0, norm: 1, rate: 1, hover: false, anim: null };
      });
      if (!bands.length || !bands[0].group) return function () {};

      /* 1. Замер: длительность под реальную ширину половины дорожки */
      function pxSpeed() {
        var fs = parseFloat(w.getComputedStyle(bands[0].el).fontSize) || 48;
        return Math.max(MIN_PX, speedK * fs);
      }
      function measure(first) {
        var v = pxSpeed();
        bands.forEach(function (b) {
          var wdt = b.group ? b.group.offsetWidth : 0;
          if (!wdt) return;
          var want = wdt / (v * b.factor);
          if (first || !b.dur) { b.dur = want; b.track.style.setProperty('--mq-dur', want.toFixed(2) + 's'); b.norm = 1; }
          else b.norm = b.dur / want;           // дальше скорость правим только playbackRate (без рывков)
        });
      }
      measure(true);

      /* 2. Доступ к CSS-анимациям (Web Animations API). Без него остаётся чистый CSS.
         На сенсорных экранах скорость от скролла не подмешиваем: смена playbackRate
         в каждом кадре во время инерционной прокрутки заставляет браузер заново
         синхронизировать анимацию с композитором (рывки на iOS/Android). Там лента
         едет чистой CSS-анимацией на GPU, JS только подгоняет длительность. */
      var touch = u.isTouch();
      var waapi = !touch && !!(bands[0].track && bands[0].track.getAnimations);
      if (waapi) {
        bands.forEach(function (b) {
          var a = b.track.getAnimations()[0] || null;
          if (a && b.dur) {
            // запас «назад» на сотни циклов: отрицательная скорость при скролле вверх не упрётся в начало
            try { a.currentTime = (a.currentTime || 0) + b.dur * 1000 * 400; } catch (e) { /* noop */ }
          }
          b.anim = a;
        });
        waapi = bands.some(function (b) { return b.anim; });
      }
      if (waapi) root.classList.add('mq-js');

      /* 3. Контроллер скорости: пауза под курсором (плавно), импульс от скролла */
      var vel = 0, lastY = w.scrollY || w.pageYOffset || 0, lastT = 0;
      function setRate(b, r) {
        if (!b.anim) return;
        try { if (b.anim.updatePlaybackRate) b.anim.updatePlaybackRate(r); else b.anim.playbackRate = r; } catch (e) { /* noop */ }
      }
      var lastFrame = 0;
      function frame(now) {
        raf = 0;
        if (dead) return;
        // сглаживание по времени, а не по кадрам: одинаково на 60 и 120 Гц
        var f = lastFrame && now > lastFrame ? Math.min(4, (now - lastFrame) / 16.67) : 1;
        lastFrame = now;
        vel *= Math.pow(0.9, f);
        if (Math.abs(vel) < 0.004) vel = 0;
        var boost = u.clamp(vel * 2.4, -3, 3.2);
        var busy = vel !== 0;
        bands.forEach(function (b) {
          var target = b.hover ? 0 : b.norm * (1 + boost);
          var k = 1 - Math.pow(b.hover ? 0.9 : 0.84, f);
          var next = b.rate + (target - b.rate) * k;
          if (Math.abs(target - next) < 0.003) next = target; else busy = true;
          if (next !== b.rate) { b.rate = next; setRate(b, next); }
        });
        if (busy) raf = w.requestAnimationFrame(frame);
        else lastFrame = 0;
      }
      function kick() { if (!raf && !dead) raf = w.requestAnimationFrame(frame); }

      if (waapi) {
        offs.push(u.on(w, 'scroll', function () {
          var now = w.performance && w.performance.now ? w.performance.now() : Date.now();
          var y = w.scrollY || w.pageYOffset || 0;
          var dt = lastT ? Math.max(8, now - lastT) : 16;
          var v = (y - lastY) / dt;              // px/мс
          lastY = y; lastT = now;
          if (!inView || !isFinite(v)) return;
          vel = vel * 0.55 + u.clamp(v, -6, 6) * 0.45;
          kick();
        }, { passive: true }));

        bands.forEach(function (b) {
          b.el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { b.hover = true; kick(); } });
          b.el.addEventListener('pointerleave', function () { if (b.hover) { b.hover = false; kick(); } });
        });
      }

      /* 4. Пересчёт при смене ширины (адаптивный шрифт, загрузка Unbounded) */
      // без управления скоростью (сенсорный экран) просто задаём новую длительность
      var remeasure = u.debounce(function () { if (dead) return; measure(!waapi); kick(); }, 120);
      if ('ResizeObserver' in w) {
        var ro = new ResizeObserver(remeasure);
        ro.observe(bands[0].group);
        offs.push(function () { ro.disconnect(); });
      } else {
        offs.push(u.on(w, 'resize', remeasure));
      }
      if (d.fonts && d.fonts.ready && d.fonts.ready.then) d.fonts.ready.then(remeasure, function () {});

      /* 5. Вне экрана анимация стоит */
      if ('IntersectionObserver' in w) {
        var io = new IntersectionObserver(function (en) {
          en.forEach(function (e) {
            inView = e.isIntersecting;
            root.classList.toggle('is-offscreen', !inView);
            if (!inView) vel = 0;
          });
        }, { rootMargin: '80px 0px' });
        io.observe(root);
        offs.push(function () { io.disconnect(); });
      }

      /* 6. Кнопка паузы: для клавиатуры и сенсорных экранов (WCAG 2.2.2) */
      var btn = root.querySelector('.mq-toggle');
      if (btn) {
        btn.addEventListener('click', function () {
          var on = !root.classList.contains('is-paused');
          root.classList.toggle('is-paused', on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          btn.setAttribute('aria-label', on ? 'Запустить бегущую строку' : 'Остановить бегущую строку');
        });
      }

      return function cleanup() {
        dead = true;
        if (raf) w.cancelAnimationFrame(raf);
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      };
    }
  };
})(window, document, window.NH);
