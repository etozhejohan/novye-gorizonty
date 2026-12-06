/* =========================================================================
   Новые Горизонты · кинозал: модальный видеоплеер (владелец: videos)

   NH.video.open({ src, title, poster, text }) → {el, body, close} | null
     src    ссылка из контента: Rutube / VK Видео / YouTube / Дзен / файл (uploads/…, idb:…)
     poster готовый адрес картинки (NH.media.url(poster)); показывается, пока плеер грузится
   NH.video.close(), NH.video.isOpen()

   Файл → <video controls autoplay playsinline>, площадка → <iframe> с автозапуском.
   Внешний плеер загружается только после нажатия «смотреть». При закрытии
   воспроизведение останавливается, iframe удаляется. Пустая ссылка → тост.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH) return;
  var u = NH.u;
  var V = NH.video = NH.video || {};
  var active = null;

  var PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  V.PLAY_SVG = PLAY_SVG;

  var OPEN_AT = { rutube: 'Открыть на Rutube', vk: 'Открыть в VK Видео', youtube: 'Открыть на YouTube', dzen: 'Открыть в Дзене' };

  function icon(name) { return NH.icon ? NH.icon(name) : ''; }
  function noop() {}

  /** Разрешены только http(s), blob:, data:image|video и относительные адреса. */
  function safeMedia(url) {
    url = String(url || '').trim();
    if (!url) return '';
    if (/^(https?:|blob:|file:)/i.test(url) || /^data:(image|video)\//i.test(url)) return url;
    if (/^[a-z][a-z0-9+.\-]*:/i.test(url)) return '';
    return url;
  }
  function resolvePoster(ref) {
    ref = String(ref || '').trim();
    if (/^idb:/i.test(ref)) return NH.media && NH.media.url ? NH.media.url(ref) : '';
    return ref;
  }
  /** Цвет акцента темы для элементов управления плеера Rutube. */
  function accentHex() {
    try {
      var m = /^#?([0-9a-f]{6})$/i.exec(getComputedStyle(d.documentElement).getPropertyValue('--accent').trim());
      return m ? m[1] : '';
    } catch (e) { return ''; }
  }

  function markup(p, o) {
    var poster = o.poster, prov = p ? p.provider : 'none';
    var ext = p && p.type === 'embed' && /^https?:\/\//i.test(p.url) ? u.safeHref(p.url) : '';
    var h = '<div class="vm vm--' + prov + (poster ? ' has-poster' : '') + '">' +
      '<div class="vm-stage">' +
        '<div class="vm-ambient" aria-hidden="true">' +
          (poster ? '<img class="vm-ambient__img" src="' + u.esc(poster) + '" alt="" decoding="async">' : '') +
          (p && p.type === 'file' ? '<canvas class="vm-ambient__cv" width="64" height="36"></canvas>' : '') +
        '</div>' +
        '<div class="vm-frame">' +
          (poster ? '<img class="vm-poster" src="' + u.esc(poster) + '" alt="" decoding="async">' : '') +
          '<div class="vm-player"></div>' +
          '<div class="vm-loader" aria-hidden="true"><span></span></div>' +
          '<span class="vm-curtain vm-curtain--top" aria-hidden="true"></span>' +
          '<span class="vm-curtain vm-curtain--bottom" aria-hidden="true"></span>' +
        '</div>' +
      '</div>';
    if (o.title || o.text || ext || (p && p.type === 'embed')) {
      h += '<div class="vm-caption">' +
        '<div class="vm-caption__main">' +
          (p && p.type === 'embed' ? '<span class="vm-provider vm-provider--' + p.provider + '"><i aria-hidden="true"></i>' + u.esc(p.label) + '</span>' : '') +
          (o.title ? '<h2 class="vm-title">' + u.esc(o.title) + '</h2>' : '') +
          (o.text ? '<p class="vm-text">' + u.esc(o.text) + '</p>' : '') +
        '</div>' +
        (ext ? '<a class="vm-ext" href="' + u.esc(ext) + '" target="_blank" rel="noopener noreferrer">' + u.esc(OPEN_AT[p.provider] || 'Открыть по ссылке') + icon('arrow-up-right') + '</a>' : '') +
      '</div>';
    }
    return h + '</div>';
  }

  /* ---------- Состояние одного открытого плеера ---------- */
  function listen(st, el, evt, fn) { el.addEventListener(evt, fn); st.offs.push(function () { el.removeEventListener(evt, fn); }); }

  function stopMedia(st) {
    ambient(st, false);
    st.offs.splice(0).forEach(function (off) { try { off(); } catch (e) { /* noop */ } });
    st.timers.splice(0).forEach(clearTimeout);
    if (st.video) {
      var v = st.video; st.video = null;
      try { v.pause(); } catch (e) { /* noop */ }
      v.removeAttribute('src');
      try { v.load(); } catch (e) { /* noop */ }
    }
    if (st.iframe) {
      var f = st.iframe; st.iframe = null;
      try { f.src = 'about:blank'; } catch (e) { /* noop */ }
      if (f.parentNode) f.parentNode.removeChild(f);
    }
  }

  /** «Амбилайт» для файлов: кадры видео в крошечный canvas, размытый вокруг сцены. */
  function ambient(st, on) {
    if (st.raf) { w.cancelAnimationFrame(st.raf); st.raf = 0; }
    if (!on || st.closed || !st.video || NH.motion !== 'full' || !st.root || w.innerWidth < 768) return;
    var cv = st.root.querySelector('.vm-ambient__cv'), cx = null, last = -1e9, v = st.video;
    try { cx = cv && cv.getContext('2d'); } catch (e) { cx = null; }
    if (!cx) return;
    (function tick(t) {
      st.raf = w.requestAnimationFrame(tick);
      if (t - last < 90 || d.hidden || !v.videoWidth) return;
      last = t;
      try {
        cx.drawImage(v, 0, 0, cv.width, cv.height);
        if (!st.cvOn) { st.cvOn = true; cv.classList.add('is-on'); }
      } catch (e) { w.cancelAnimationFrame(st.raf); st.raf = 0; }
    })(0);
  }

  function showMessage(st, kind) {
    stopMedia(st);
    var root = st.root; if (!root || st.closed) return;
    root.classList.add('is-loaded', 'has-msg');
    root.classList.remove('is-buffering', 'needs-tap', 'is-playing');
    var frame = root.querySelector('.vm-frame');
    var old = frame.querySelector('.vm-msg'); if (old) old.remove();
    var rb = frame.querySelector('.vm-resume'); if (rb) rb.remove();
    var link = /^https?:\/\//i.test(st.src) ? u.safeHref(st.src) : '';
    var err = kind === 'error';
    var box = d.createElement('div');
    box.className = 'vm-msg';
    box.setAttribute('role', 'status');
    box.innerHTML = '<span class="vm-msg__icon">' + icon(err ? 'alert' : 'film') + '</span>' +
      '<p class="vm-msg__title">' + (err ? 'Не удалось загрузить видео' : 'Это видео сейчас недоступно') + '</p>' +
      '<p class="vm-msg__text">' + (err ? 'Попробуйте обновить страницу чуть позже или посмотрите другие ролики.' : (link ? 'Попробуйте открыть его по ссылке или посмотрите другие ролики.' : 'Посмотрите другие ролики или загляните чуть позже.')) + '</p>' +
      (link ? '<a class="btn btn--glass btn--sm vm-msg__btn" href="' + u.esc(link) + '" target="_blank" rel="noopener noreferrer">Открыть по ссылке' + icon('arrow-up-right') + '</a>' : '');
    frame.appendChild(box);
  }

  function createVideo(st, url) {
    var root = st.root, frame = root.querySelector('.vm-frame'), slot = root.querySelector('.vm-player');
    var v = d.createElement('video');
    var started = false;
    v.className = 'vm-video';
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.setAttribute('controlslist', 'nodownload');
    v.setAttribute('preload', 'auto');
    v.setAttribute('tabindex', '0');
    v.setAttribute('aria-label', st.title ? 'Видео: ' + st.title : 'Видео');
    if (st.poster) v.poster = st.poster;
    st.video = v;

    listen(st, v, 'loadeddata', function () { root.classList.add('is-loaded'); });
    listen(st, v, 'playing', function () {
      started = true;
      root.classList.add('is-loaded', 'is-playing');
      root.classList.remove('is-buffering', 'needs-tap');
      ambient(st, true);
    });
    listen(st, v, 'pause', function () { root.classList.remove('is-playing'); });
    listen(st, v, 'ended', function () { root.classList.remove('is-playing'); ambient(st, false); });
    listen(st, v, 'waiting', function () { if (started) root.classList.add('is-buffering'); });
    listen(st, v, 'canplay', function () {
      root.classList.remove('is-buffering');
      st.timers.push(setTimeout(function () { if (!st.closed && !started && v.paused) root.classList.add('needs-tap'); }, 700));
    });
    listen(st, v, 'error', function () { if (!st.closed) showMessage(st, 'error'); });

    // кнопка на случай, если браузер запретил автозапуск
    var resume = d.createElement('button');
    resume.type = 'button';
    resume.className = 'vm-resume';
    resume.setAttribute('aria-label', 'Воспроизвести');
    resume.innerHTML = PLAY_SVG;
    listen(st, resume, 'click', function () { var r = v.play(); if (r && r.catch) r.catch(noop); });
    frame.appendChild(resume);

    v.src = url;
    slot.appendChild(v);
    var pr = null;
    try { pr = v.play(); } catch (e) { pr = null; }
    if (pr && pr.catch) pr.catch(function () { if (!st.closed && !started) root.classList.add('needs-tap'); });
    // фокус на видео: пробел ставит на паузу, стрелки перематывают
    st.timers.push(setTimeout(function () { if (!st.closed && st.video === v) { try { v.focus({ preventScroll: true }); } catch (e) { /* noop */ } } }, 90));
  }

  function createIframe(st, p) {
    var root = st.root, slot = root.querySelector('.vm-player');
    var f = d.createElement('iframe');
    f.className = 'vm-iframe';
    f.title = st.title ? 'Видео: ' + st.title : 'Видеоплеер';
    f.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write');
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('frameborder', '0');
    listen(st, f, 'load', function () { if (!st.closed) root.classList.add('is-loaded'); });
    st.iframe = f;
    f.src = V.embedSrc ? V.embedSrc(p, { autoplay: true, color: accentHex() }) : p.embedUrl;
    slot.appendChild(f);
  }

  function mountPlayer(st, p) {
    if (!p) { showMessage(st, 'unsupported'); return; }
    if (p.type !== 'file') { createIframe(st, p); return; }
    var url = safeMedia(p.embedUrl);
    if (url) { createVideo(st, url); return; }
    // файл из IndexedDB, для которого ещё не подготовлен blob-адрес
    if (/^idb:/i.test(p.id) && NH.media && NH.media.preload) {
      st.root.classList.add('is-buffering');
      var box = {}; box.v = p.id;
      NH.media.preload(box).then(function () {
        if (st.closed) return;
        var u2 = safeMedia(NH.media.url(p.id));
        if (u2) createVideo(st, u2); else showMessage(st, 'error');
      }, function () { if (!st.closed) showMessage(st, 'error'); });
      return;
    }
    showMessage(st, 'error');
  }

  /* ---------- Публичный API ---------- */
  V.open = function (o) {
    if (typeof o === 'string') o = { src: o };
    o = o || {};
    var src = String(o.src || '').trim();
    if (!src) { if (NH.toast) NH.toast('Видео появится совсем скоро', 'info'); return null; }
    if (!NH.modal || !NH.modal.open) return null;
    if (active) active.close();

    var p = V.parse ? V.parse(src) : null;
    var st = {
      src: src, closed: false, raf: 0, offs: [], timers: [], video: null, iframe: null, root: null, cvOn: false,
      title: String(o.title || '').trim(),
      text: String(o.text || '').trim(),
      poster: safeMedia(resolvePoster(o.poster))
    };
    var m = NH.modal.open({
      html: markup(p, st),
      size: 'full',
      className: 'vm-modal',
      label: st.title ? 'Видео: ' + st.title : 'Видео',
      onOpen: function (body) {
        st.root = body.querySelector('.vm');
        try { mountPlayer(st, p); } catch (e) { console.error('[NH] видеоплеер', e); showMessage(st, 'error'); }
      },
      onClose: function () {
        st.closed = true;
        stopMedia(st);
        if (active === m) active = null;
      }
    });
    active = m;
    if (NH.analytics && NH.analytics.goal) { try { NH.analytics.goal('video'); } catch (e) { /* noop */ } }
    return m;
  };
  V.close = function () { if (active) active.close(); };
  V.isOpen = function () { return !!active; };
})(window, document, window.NH);
