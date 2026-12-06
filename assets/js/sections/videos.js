/* =========================================================================
   Новые Горизонты · секция «Видео» (владелец: videos)
   data = content.sections.videos = {eyebrow, title, subtitle, items:[{src, poster, title, text, duration}]}

   Первый ролик: большая «кинокарточка», остальные: сетка, на телефоне лента
   с прокруткой вбок. Постеры только из контента: превью площадок (Rutube, VK,
   YouTube) не запрашиваются (152-ФЗ, никаких внешних запросов до нажатия).
   Файл без постера: кадр из самого видео (<video preload="metadata">).
   На компьютере при наведении файл проигрывается без звука.
   Пустая ссылка: состояние «Видео скоро появится» с плёнкой и бликом.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.sections) return;
  var u = NH.u;

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  var SOON = 'Видео появится совсем скоро';
  /* Ken Burns: у каждой карточки своя точка и направление наезда */
  var KB = [
    { o: '35% 40%', x: '-2.4%', y: '-1.6%', d: 26 },
    { o: '70% 35%', x: '2.2%', y: '-1.8%', d: 22 },
    { o: '50% 70%', x: '-1.6%', y: '2%', d: 24 },
    { o: '25% 60%', x: '2.6%', y: '1.2%', d: 28 }
  ];

  function str(v) { return v == null ? '' : String(v).trim(); }
  function icon(n) { return NH.icon ? NH.icon(n) : ''; }
  function parse(src) { return src && NH.video && NH.video.parse ? NH.video.parse(src) : null; }

  /** Адрес медиа из контента; чужие схемы (javascript: и т.п.) отбрасываются. */
  function mediaUrl(ref) {
    ref = str(ref);
    if (!ref) return '';
    var url = String((NH.media && NH.media.url ? NH.media.url(ref) : ref) || '');
    if (/^[a-z][a-z0-9+.\-]*:/i.test(url) && !/^(https?:|blob:|file:|data:image\/|data:video\/)/i.test(url)) return '';
    return url;
  }

  /** Нормализация списка: строки и мусор не ломают секцию. */
  function items(data) {
    var list = data && Array.isArray(data.items) ? data.items : [];
    return list.map(function (it) {
      if (typeof it === 'string') it = { src: it };
      if (!u.isObj(it)) return null;
      return { src: str(it.src), poster: str(it.poster), title: str(it.title), text: str(it.text), duration: str(it.duration) };
    }).filter(Boolean);
  }

  function film() {
    return '<span class="vid-film" aria-hidden="true"><span class="vid-film__strip vid-film__strip--top"></span><span class="vid-film__strip vid-film__strip--bottom"></span><span class="vid-film__shine"></span></span>';
  }

  function card(it, i, o) {
    var p = parse(it.src);
    var soon = !it.src;
    var isFile = !!(p && p.type === 'file');
    var poster = mediaUrl(it.poster);
    var fileSrc = isFile ? mediaUrl(p.embedUrl) : '';
    var ph = !!poster && !!(NH.media && NH.media.isPlaceholder && NH.media.isPlaceholder(it.poster));
    var kb = KB[i % KB.length];
    var title = it.title;
    var label = soon ? (title ? title + '. Видео скоро появится' : 'Видео скоро появится') : (title ? 'Смотреть видео: ' + title : 'Смотреть видео');

    var visual;
    if (poster) visual = '<img class="vid-card__poster" src="' + u.esc(poster) + '" alt="" loading="lazy" decoding="async" draggable="false">';
    else if (fileSrc) visual = '<video class="vid-card__poster vid-card__vposter" muted playsinline preload="none" disablepictureinpicture tabindex="-1" aria-hidden="true" data-vid-src="' + u.esc(fileSrc.indexOf('#') < 0 ? fileSrc + '#t=0.1' : fileSrc) + '"></video>';
    else visual = '<span class="vid-card__poster vid-card__art" aria-hidden="true"></span>';

    var chips = '';
    if (p && p.type === 'embed') chips += '<span class="vid-chip vid-chip--' + p.provider + '"><i aria-hidden="true"></i>' + u.esc(p.label) + '</span>';
    if (it.duration) chips += '<span class="vid-chip vid-chip--time">' + icon('clock') + '<span class="visually-hidden">Длительность: </span>' + u.esc(it.duration) + '</span>';

    var cls = 'vid-card' + (o.featured ? ' vid-card--featured' : '') + (soon ? ' is-soon' : ' is-ready') + (isFile ? ' is-file' : '') + (poster ? '' : ' no-poster');
    var style = '--kb-o:' + kb.o + ';--kb-x:' + kb.x + ';--kb-y:' + kb.y + ';--kb-d:' + kb.d + 's';

    return '<article class="' + cls + '" data-vid="' + i + '" data-cursor="' + (soon ? 'Скоро' : 'Смотреть') + '"' + (o.reveal ? ' data-reveal="' + o.reveal + '"' : '') + ' style="' + style + '">' +
      '<div class="vid-card__media">' +
        '<span class="vid-card__zoom">' + visual + '</span>' +
        '<span class="vid-card__shade" aria-hidden="true"></span>' +
        (soon ? film() : '<span class="vid-card__bars" aria-hidden="true"></span>') +
        '<span class="vid-card__center">' +
          '<span class="vid-play' + (soon ? ' vid-play--soon' : '') + '" data-magnetic="' + (o.featured ? '0.4' : '0.3') + '" aria-hidden="true">' +
            '<span class="vid-play__ring"></span><span class="vid-play__ring vid-play__ring--2"></span>' +
            '<span class="vid-play__core">' + PLAY + '</span>' +
          '</span>' +
          (soon ? '<span class="vid-soon" aria-hidden="true"><i></i>Видео скоро появится</span>' : '') +
        '</span>' +
        (ph ? NH.media.badge(it.poster) : '') +
        (chips ? '<span class="vid-card__chips">' + chips + '</span>' : '') +
      '</div>' +
      '<div class="vid-card__body">' +
        '<h3 class="vid-card__title"><button type="button" class="vid-card__btn" aria-label="' + u.esc(label) + '">' +
          (title ? u.esc(title) : '<span class="visually-hidden">' + u.esc(label) + '</span>') +
        '</button></h3>' +
        (it.text ? '<p class="vid-card__text">' + u.esc(it.text) + '</p>' : '') +
      '</div>' +
    '</article>';
  }

  function head(data) {
    var t = str(data.title), eb = str(data.eyebrow), sub = str(data.subtitle);
    return '<div class="section-head section-head--split vid-head">' +
      '<div class="vid-head__main">' +
        (eb ? '<span class="eyebrow" data-reveal="up">' + u.esc(eb) + '</span>' : '') +
        (t ? '<h2 class="title" id="videos-title" data-split="words">' + u.esc(t) + '</h2>' : '<h2 class="visually-hidden" id="videos-title">Видео</h2>') +
      '</div>' +
      (sub ? '<p class="lead vid-head__lead" data-reveal="up" data-reveal-delay="120">' + u.esc(sub) + '</p>' : '') +
    '</div>';
  }

  function empty() {
    return '<div class="vid-empty" data-reveal="up">' + film() +
      '<span class="vid-empty__icon">' + icon('film') + '</span>' +
      '<p class="vid-empty__title">Видео скоро появятся</p>' +
      '<p class="vid-empty__text">Здесь будут ролики с наших выездов и событий клуба.</p>' +
    '</div>';
  }

  NH.sections.videos = {
    render: function (data) {
      data = data || {};
      var list = items(data);
      var mobile = u.isMobile();
      var h = '<div class="container">' + head(data);
      if (!list.length) return h + empty() + '</div>';
      h += '<div class="vid-layout">' + card(list[0], 0, { featured: true, reveal: 'up' });
      var rest = list.slice(1);
      if (rest.length) {
        var cols = rest.length >= 3 && rest.length !== 4 ? 3 : 2;
        h += '<div class="vid-reel" style="--vid-cols:' + cols + '">' +
          '<div class="vid-reel__track"' + (mobile ? ' data-reveal="up"' : ' data-reveal-stagger="90"') + '>' +
            rest.map(function (it, k) { return card(it, k + 1, { reveal: mobile ? '' : 'up' }); }).join('') +
          '</div>' +
          '<div class="vid-reel__bar" aria-hidden="true"><span></span></div>' +
        '</div>';
      }
      return h + '</div></div>';
    },

    mount: function (el, data) {
      var list = items(data || {});
      var offs = [], timers = [], stops = [];
      var lastToast = 0, alive = true;

      function stopAll() { stops.forEach(function (f) { f(); }); }

      /* Нажатие на карточку: плеер или «скоро» */
      function soonFeedback(cardEl) {
        var now = Date.now();
        if (now - lastToast > 1600 && NH.toast) { lastToast = now; NH.toast(SOON, 'info', 2600); }
        cardEl.classList.remove('is-nudged');
        void cardEl.offsetWidth;
        cardEl.classList.add('is-nudged');
        timers.push(setTimeout(function () { cardEl.classList.remove('is-nudged'); }, 700));
      }
      offs.push(u.delegate(el, 'click', '[data-vid]', function (e, cardEl) {
        var it = list[+cardEl.getAttribute('data-vid')];
        if (!it) return;
        if (!it.src) { soonFeedback(cardEl); return; }
        stopAll();
        if (NH.video && NH.video.open) NH.video.open({ src: it.src, title: it.title, text: it.text, poster: mediaUrl(it.poster) });
      }));

      /* Вне экрана и в фоновой вкладке анимации и превью стоят */
      if ('IntersectionObserver' in w) {
        var io = new IntersectionObserver(function (en) {
          var vis = en[en.length - 1].isIntersecting;
          el.classList.toggle('vid-paused', !vis);
          if (!vis) stopAll();
        }, { rootMargin: '160px 0px' });
        io.observe(el);
        offs.push(function () { io.disconnect(); });
      }
      offs.push(u.on(d, 'visibilitychange', function () { if (d.hidden) stopAll(); }));

      /* Постер проявляется мягко, когда картинка готова (класс ставит только JS: без JS всё видно сразу) */
      u.qsa('img.vid-card__poster', el).forEach(function (img) {
        if (img.complete && img.naturalWidth) return;
        img.classList.add('is-pending');
        function done() { img.classList.remove('is-pending'); }
        offs.push(u.on(img, 'load', done));
        offs.push(u.on(img, 'error', done));
      });

      /* Кадр-постер для файлов без постера: грузим метаданные, когда карточка рядом */
      u.qsa('video[data-vid-src]', el).forEach(function (v) {
        offs.push(u.inView(v, function () {
          var s = v.getAttribute('data-vid-src');
          if (!s) return;
          v.removeAttribute('data-vid-src');
          v.muted = true;
          v.preload = 'metadata';
          v.src = s;
        }, { rootMargin: '400px 0px' }));
        offs.push(function () { if (v.getAttribute('src')) { try { v.pause(); } catch (e) { /* noop */ } v.removeAttribute('src'); try { v.load(); } catch (e) { /* noop */ } } });
      });

      /* Превью без звука при наведении (только мышь, только полная анимация) */
      var canHover = NH.motion === 'full' && !u.isTouch() && !!(w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches);
      if (canHover) u.qsa('.vid-card.is-file', el).forEach(function (cardEl) {
        var it = list[+cardEl.getAttribute('data-vid')];
        var p = it && parse(it.src), url = p ? mediaUrl(p.embedUrl) : '';
        if (!url) return;
        var zoom = cardEl.querySelector('.vid-card__zoom');
        var own = cardEl.querySelector('video.vid-card__vposter');
        var pv = null, timer = 0;
        function start() {
          if (!cardEl.classList.contains('is-hover')) return;
          if (own) {
            pv = own;
            var s = own.getAttribute('data-vid-src');
            if (s) { own.removeAttribute('data-vid-src'); own.preload = 'auto'; own.src = s; }
            own.loop = true;
            cardEl.classList.add('is-previewing');
          } else if (!pv) {
            pv = d.createElement('video');
            pv.className = 'vid-card__preview';
            pv.muted = true;
            pv.loop = true;
            pv.playsInline = true;
            pv.setAttribute('muted', '');
            pv.setAttribute('playsinline', '');
            pv.setAttribute('aria-hidden', 'true');
            pv.setAttribute('tabindex', '-1');
            pv.preload = 'auto';
            pv.addEventListener('playing', function () { if (cardEl.classList.contains('is-hover')) cardEl.classList.add('is-previewing'); });
            pv.src = url;
            zoom.appendChild(pv);
          } else cardEl.classList.add('is-previewing');
          pv.muted = true;
          var r = pv.play();
          if (r && r.catch) r.catch(function () { /* превью необязательно */ });
        }
        function stop() {
          clearTimeout(timer);
          cardEl.classList.remove('is-hover', 'is-previewing');
          if (pv) { try { pv.pause(); } catch (e) { /* noop */ } }
        }
        offs.push(u.on(cardEl, 'pointerenter', function (e) {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          cardEl.classList.add('is-hover');
          clearTimeout(timer);
          timer = setTimeout(start, 140);
        }));
        offs.push(u.on(cardEl, 'pointerleave', stop));
        stops.push(stop);
        offs.push(function () {
          stop();
          if (pv && pv !== own) { pv.removeAttribute('src'); try { pv.load(); } catch (e) { /* noop */ } if (pv.parentNode) pv.parentNode.removeChild(pv); }
        });
      });

      /* Наведение мышью: постер чуть смещается за курсором (параллакс), по кадру скользит блик */
      if (canHover) u.qsa('.vid-card', el).forEach(function (cardEl) {
        var media = cardEl.querySelector('.vid-card__media');
        if (!media) return;
        var px = 0.5, py = 0.5;
        var paint = u.rafThrottle(function () {
          if (!alive) return;
          var r = media.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var x = u.clamp((px - r.left) / r.width, 0, 1), y = u.clamp((py - r.top) / r.height, 0, 1);
          cardEl.style.setProperty('--vx', ((x - 0.5) * 2).toFixed(3));
          cardEl.style.setProperty('--vy', ((y - 0.5) * 2).toFixed(3));
          cardEl.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
          cardEl.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        });
        offs.push(u.on(media, 'pointermove', function (e) {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          px = e.clientX; py = e.clientY;
          paint();
        }));
        offs.push(u.on(media, 'pointerleave', function () {
          cardEl.style.setProperty('--vx', '0');
          cardEl.style.setProperty('--vy', '0');
        }));
      });

      /* Лента на телефоне: индикатор прокрутки */
      var track = el.querySelector('.vid-reel__track'), bar = el.querySelector('.vid-reel__bar');
      if (track && bar) {
        var upd = u.rafThrottle(function () {
          var max = track.scrollWidth - track.clientWidth;
          bar.classList.toggle('is-on', max > 4);
          if (max <= 4) return;
          bar.style.setProperty('--vid-w', u.clamp(track.clientWidth / track.scrollWidth, 0.12, 1).toFixed(4));
          bar.style.setProperty('--vid-p', u.clamp(track.scrollLeft / max, 0, 1).toFixed(4));
        });
        offs.push(u.on(track, 'scroll', upd, { passive: true }));
        offs.push(u.on(w, 'resize', upd));
        upd();
      }

      return function cleanup() {
        alive = false;
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        timers.forEach(clearTimeout);
        el.classList.remove('vid-paused');
      };
    }
  };
})(window, document, window.NH);
