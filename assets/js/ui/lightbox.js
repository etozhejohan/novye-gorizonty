/* =========================================================================
   Новые Горизонты · лайтбокс NH.lightbox (владелец: gallery)

   NH.lightbox.open(items, index, originEl, opts) → { el, close(), go(i), index() } | null
     items     [{ src, caption, kind?, poster?, category?, ref?, alt? }]
               src: ссылка из контента (assets/…, uploads/…, idb:…) или готовый адрес;
               kind: 'image' | 'video' | 'embed' (по умолчанию NH.media.kind)
     index     с какого кадра открыть
     originEl  миниатюра, из которой фото «вылетает» и в которую возвращается
     opts      { originFor(i) → Element|null   миниатюра для i-го кадра (закрытие после листания),
                 onChange(i), onClose(i) }
   NH.lightbox.close(), NH.lightbox.isOpen()

   Переход «из миниатюры»: сам кадр анимируется transform + clip-path (без искажений,
   кадрирование миниатюры плавно раскрывается). Свайп, стрелки, клавиатура, счётчик,
   подпись, двойное касание для увеличения (без щипка), лента миниатюр на компьютере,
   предзагрузка соседей, ловушка фокуса, Esc, блокировка прокрутки, жест вниз: закрыть.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  var LB = NH.lightbox = NH.lightbox || {};
  var inst = null;

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  var EASE_OPEN = 'cubic-bezier(.2,.86,.24,1)';
  var EASE_CLOSE = 'cubic-bezier(.32,.72,.2,1)';

  function icon(n) { return NH.icon ? NH.icon(n) : ''; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function now() { return w.performance && w.performance.now ? w.performance.now() : Date.now(); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function host() {
    var h = d.getElementById('nh-overlays');
    if (!h) { h = d.createElement('div'); h.id = 'nh-overlays'; d.body.appendChild(h); }
    return h;
  }

  /** Адрес медиа: ссылки контента через NH.media.url, чужие схемы отбрасываются. */
  function resolve(src) {
    src = str(src);
    if (!src) return '';
    var url = src;
    if (/^idb:/i.test(src) || /^(assets|uploads)\//i.test(src)) url = NH.media && NH.media.url ? String(NH.media.url(src) || '') : src;
    if (!url) return '';
    if (/^[a-z][a-z0-9+.\-]*:/i.test(url) && !/^(https?:|blob:|file:|data:image\/|data:video\/)/i.test(url)) return '';
    return url;
  }

  function norm(items) {
    return (Array.isArray(items) ? items : []).map(function (it) {
      if (typeof it === 'string') it = { src: it };
      if (!it || typeof it !== 'object') return null;
      var src = str(it.src || it.url);
      var url = resolve(src);
      if (!url) return null;
      var kind = it.kind;
      if (kind !== 'image' && kind !== 'video' && kind !== 'embed') {
        kind = NH.media && NH.media.kind ? NH.media.kind(str(it.ref) || src) : 'image';
        if (kind === 'empty') kind = 'image';
      }
      var ref = str(it.ref) || src;
      return {
        src: src, url: url, kind: kind, ref: ref,
        caption: str(it.caption || it.title),
        alt: str(it.alt) || str(it.caption || it.title),
        category: str(it.category),
        poster: resolve(it.poster),
        badge: NH.media && NH.media.phLabel ? NH.media.phLabel(ref) : ''
      };
    }).filter(Boolean);
  }

  function noun(it) { return it.kind === 'image' ? 'Фото' : 'Видео'; }

  /* ---------- Разметка ---------- */
  function slideHTML(it, k, n) {
    var media;
    if (it.kind === 'video') {
      media = '<div class="lb-frame lb-frame--video"><video class="lb-media" controls playsinline preload="none"' + (it.poster ? ' poster="' + u.esc(it.poster) + '"' : '') + '></video></div>';
    } else if (it.kind === 'embed') {
      media = '<div class="lb-frame lb-frame--embed">' +
        (it.poster ? '<img class="lb-embed__poster" src="' + u.esc(it.poster) + '" alt="" draggable="false">' : '') +
        '<button type="button" class="lb-embed" data-lb-embed="' + k + '">' +
          '<span class="lb-embed__play" aria-hidden="true">' + PLAY + '</span>' +
          '<span class="lb-embed__text">Смотреть видео</span>' +
        '</button></div>';
    } else {
      media = '<div class="lb-frame lb-frame--image"><img class="lb-media" alt="' + u.esc(it.alt) + '" draggable="false" decoding="async"></div>';
    }
    return '<div class="lb-slide" data-k="' + k + '" role="group" aria-roledescription="слайд" aria-label="' + (k + 1) + ' из ' + n + '">' +
      media + '<span class="lb-spin" aria-hidden="true"></span></div>';
  }

  function thumbHTML(it, k) {
    var inner;
    if (it.kind === 'image') inner = '<img src="' + u.esc(it.url) + '" alt="" loading="lazy" decoding="async" draggable="false">';
    else inner = (it.poster ? '<img src="' + u.esc(it.poster) + '" alt="" loading="lazy" decoding="async" draggable="false">' : '<span class="lb-thumb__art"></span>') +
      '<span class="lb-thumb__play" aria-hidden="true">' + PLAY + '</span>';
    return '<button type="button" class="lb-thumb" data-k="' + k + '" aria-label="' + u.esc(noun(it) + ' ' + (k + 1) + (it.caption ? ': ' + it.caption : '')) + '">' + inner + '</button>';
  }

  function markup(list, o) {
    var n = list.length, multi = n > 1;
    return '<div class="lb' + (multi ? '' : ' lb--single') + '" role="dialog" aria-modal="true" aria-label="Просмотр фото" tabindex="-1">' +
      '<div class="lb-backdrop" aria-hidden="true"></div>' +
      (o.ambient ? '<div class="lb-ambient" aria-hidden="true"><img class="lb-ambient__img" alt=""><img class="lb-ambient__img" alt=""></div>' : '') +
      (multi ? '<div class="lb-progress" aria-hidden="true"><span></span></div>' : '') +
      '<div class="lb-top">' +
        '<div class="lb-counter" aria-hidden="true">' + (multi ? '<span class="lb-counter__cur"></span><span class="lb-counter__sep">/</span><span class="lb-counter__all">' + (n < 10 ? n : n) + '</span>' : '') + '</div>' +
        '<div class="lb-tools">' +
          '<button type="button" class="lb-btn lb-zoom" aria-label="Увеличить" aria-pressed="false">' + icon('zoom-in') + icon('zoom-out') + '</button>' +
          '<button type="button" class="lb-btn lb-close" aria-label="Закрыть просмотр">' + icon('x') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="lb-stage"><div class="lb-track">' + list.map(function (it, k) { return slideHTML(it, k, n); }).join('') + '</div></div>' +
      (multi ? '<button type="button" class="lb-nav lb-nav--prev" aria-label="Предыдущий кадр">' + icon('chevron-left') + '</button>' +
               '<button type="button" class="lb-nav lb-nav--next" aria-label="Следующий кадр">' + icon('chevron-right') + '</button>' : '') +
      '<div class="lb-bottom">' +
        '<div class="lb-caption"></div>' +
        (multi ? '<div class="lb-thumbs">' + list.map(thumbHTML).join('') + '</div>' : '') +
      '</div>' +
      (o.hint ? '<p class="lb-hint" aria-hidden="true"><span class="lb-hint__hand">' + icon('arrow-left') + icon('arrow-right') + '</span>Смахните, чтобы листать. Двойное касание: увеличить</p>' : '') +
      '<div class="visually-hidden lb-live" aria-live="polite" aria-atomic="true"></div>' +
    '</div>';
  }

  /* ---------- Открытие ---------- */
  LB.open = function (items, index, originEl, opts) {
    opts = opts || {};
    var list = norm(items);
    if (!list.length) return null;
    if (inst) inst.destroy();

    var N = list.length;
    var start = u.clamp(Math.round(+index || 0), 0, N - 1);
    var i = start;
    var motion = NH.motion || 'full';
    var full = motion === 'full', off = motion === 'off';
    var touch = u.isTouch();
    var canAnim = !off && typeof Element !== 'undefined' && !!Element.prototype.animate;
    var showHint = touch && N > 1 && !u.ss.get('nh:lb-hint', '');

    var wrap = d.createElement('div');
    wrap.innerHTML = markup(list, { ambient: full, hint: showHint });
    var root = wrap.firstChild;
    var q = function (s) { return root.querySelector(s); };
    var stage = q('.lb-stage'), track = q('.lb-track'), backdrop = q('.lb-backdrop');
    var slides = u.qsa('.lb-slide', root);
    var frames = slides.map(function (s) { return s.querySelector('.lb-frame'); });
    var medias = slides.map(function (s) { return s.querySelector('.lb-media'); });
    var thumbsEl = q('.lb-thumbs'), thumbs = thumbsEl ? u.qsa('.lb-thumb', thumbsEl) : [];
    var capEl = q('.lb-caption'), curEl = q('.lb-counter__cur'), progEl = q('.lb-progress span'), live = q('.lb-live');
    var prevBtn = q('.lb-nav--prev'), nextBtn = q('.lb-nav--next'), zoomBtn = q('.lb-zoom'), closeBtn = q('.lb-close');
    var hintEl = q('.lb-hint');
    var ambImgs = full ? u.qsa('.lb-ambient__img', root) : [], ambIdx = 0, ambToken = 0;

    var nat = [], sizes = [], loaded = [], waiters = [];
    var geo = { SX: 0, SY: 0, SW: w.innerWidth, SH: w.innerHeight, padX: 0, padY: 0 };
    var view = { z: 1, px: 0, py: 0 };
    var offs = [], timers = [], hidden = [];
    var opening = true, settled = false, closed = false, finished = false;
    var prevFocus = d.activeElement;
    var R = 14;

    /* Пропорции стартового кадра берём у миниатюры: переход начинается без ожидания */
    (function () {
      if (!originEl || !originEl.querySelector) return;
      var it = list[start];
      var m = originEl.tagName === 'IMG' || originEl.tagName === 'VIDEO' ? originEl : originEl.querySelector('img, video');
      if (!m) return;
      if (it.kind === 'image' && m.tagName === 'IMG' && m.naturalWidth) nat[start] = { w: m.naturalWidth, h: m.naturalHeight };
      else if (it.kind === 'video' && m.tagName === 'VIDEO' && m.videoWidth) nat[start] = { w: m.videoWidth, h: m.videoHeight };
    })();

    host().appendChild(root);
    u.lockScroll(true);
    root.classList.add('is-mounted');

    function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
    function listen(el, evt, fn, o) { offs.push(u.on(el, evt, fn, o)); }

    /* ---------- Геометрия ---------- */
    function measure() {
      var r = stage.getBoundingClientRect();
      var cs = w.getComputedStyle(root);
      geo.SX = r.left; geo.SY = r.top; geo.SW = r.width || w.innerWidth; geo.SH = r.height || w.innerHeight;
      geo.padX = parseFloat(cs.getPropertyValue('--lb-pad-x')) || 0;
      geo.padY = parseFloat(cs.getPropertyValue('--lb-pad-y')) || 0;
      R = parseFloat(cs.getPropertyValue('--lb-r')) || 0;
    }
    function fitSize(k) {
      var it = list[k], n = nat[k];
      var bw = Math.max(60, geo.SW - geo.padX * 2), bh = Math.max(60, geo.SH - geo.padY * 2);
      var nw, nh, up = 99;
      if (n && n.w && n.h) { nw = n.w; nh = n.h; if (it.kind === 'image') up = 1.6; }
      else if (it.kind === 'image') { nw = 3; nh = 2; }
      else { nw = 16; nh = 9; }
      var s = Math.min(bw / nw, bh / nh, up);
      return { W: Math.max(20, Math.round(nw * s)), H: Math.max(20, Math.round(nh * s)) };
    }
    function fit(k) {
      var sz = fitSize(k);
      sizes[k] = sz;
      frames[k].style.width = sz.W + 'px';
      frames[k].style.height = sz.H + 'px';
    }
    function fitAll() { measure(); for (var k = 0; k < N; k++) fit(k); }
    /** Экранный прямоугольник кадра в покое (лента на месте, без увеличения). */
    function box(k) { var sz = sizes[k]; return { X: geo.SX + (geo.SW - sz.W) / 2, Y: geo.SY + (geo.SH - sz.H) / 2, W: sz.W, H: sz.H }; }

    function placeTrack(dx, anim) {
      track.classList.toggle('is-anim', !!anim && !off);
      track.style.transform = 'translate3d(' + r2(-i * geo.SW + (dx || 0)) + 'px,0,0)';
    }

    /* ---------- Вид кадра: масштаб и сдвиг (transform-origin 0 0) ---------- */
    function vt(z, px, py, k) {
      var sz = sizes[k == null ? i : k];
      return 'translate3d(' + r2(px - sz.W * (z - 1) / 2) + 'px,' + r2(py - sz.H * (z - 1) / 2) + 'px,0) scale(' + (Math.round(z * 10000) / 10000) + ')';
    }
    function applyView(anim) {
      var f = frames[i];
      f.classList.toggle('is-zoom-anim', !!anim && !off);
      var rest = Math.abs(view.z - 1) < 0.001 && !view.px && !view.py;
      f.style.transform = rest ? '' : vt(view.z, view.px, view.py);
      var zoomed = view.z > 1.01;
      root.classList.toggle('is-zoomed', zoomed);
      if (zoomBtn) { zoomBtn.setAttribute('aria-pressed', zoomed ? 'true' : 'false'); zoomBtn.setAttribute('aria-label', zoomed ? 'Уменьшить' : 'Увеличить'); }
    }
    function resetView(k, anim) {
      if (k === i) { view = { z: 1, px: 0, py: 0 }; applyView(anim); }
      else if (frames[k]) { frames[k].classList.remove('is-zoom-anim'); frames[k].style.transform = ''; }
    }
    function clampPan(z, px, py) {
      var sz = sizes[i];
      var mx = Math.max(0, (sz.W * z - geo.SW) / 2), my = Math.max(0, (sz.H * z - geo.SH) / 2);
      return { x: u.clamp(px, -mx, mx), y: u.clamp(py, -my, my) };
    }
    function toggleZoom(x, y) {
      if (list[i].kind !== 'image' || !loaded[i]) return;
      if (view.z > 1.01) { view = { z: 1, px: 0, py: 0 }; applyView(true); return; }
      var sz = sizes[i], n = nat[i];
      var z = u.clamp(n && n.w ? n.w / sz.W : 2, 2, 4);
      var scx = geo.SX + geo.SW / 2, scy = geo.SY + geo.SH / 2;
      if (x == null) { x = scx; y = scy; }
      var lx = (x - (scx + view.px)) / view.z, ly = (y - (scy + view.py)) / view.z;
      var c = clampPan(z, x - scx - lx * z, y - scy - ly * z);
      view = { z: z, px: c.x, py: c.y };
      applyView(true);
    }

    /* ---------- Загрузка кадров и соседей ---------- */
    function markLoaded(k) {
      if (loaded[k] === true) return;
      loaded[k] = true;
      slides[k].classList.add('is-loaded');
      if (!(opening && k === i) && !(k === i && view.z !== 1)) fit(k);
      (waiters[k] || []).splice(0).forEach(function (fn) { fn(); });
    }
    function load(k) {
      if (k < 0 || k >= N || loaded[k] !== undefined) return;
      loaded[k] = false;
      var it = list[k], m = medias[k];
      if (it.kind === 'image' && m) {
        m.addEventListener('load', function () { if (closed) return; nat[k] = { w: m.naturalWidth, h: m.naturalHeight }; markLoaded(k); });
        m.addEventListener('error', function () { if (closed) return; slides[k].classList.add('is-error'); loaded[k] = true; (waiters[k] || []).splice(0).forEach(function (fn) { fn(); }); });
        m.src = it.url;
      } else if (it.kind === 'video' && m) {
        m.addEventListener('loadedmetadata', function () { if (closed) return; if (m.videoWidth) nat[k] = { w: m.videoWidth, h: m.videoHeight }; markLoaded(k); });
        m.addEventListener('error', function () { if (closed) return; slides[k].classList.add('is-error'); });
        m.preload = 'metadata';
        m.src = it.url;
        later(function () { if (!loaded[k]) markLoaded(k); }, 1500);
      } else markLoaded(k);
    }
    function prefetch(k) {
      if (k < 0 || k >= N || list[k].kind !== 'image' || loaded[k] !== undefined) return;
      var im = new Image(); im.decoding = 'async'; im.src = list[k].url;
    }
    function loadAround() { load(i); load(i + 1); load(i - 1); prefetch(i + 2); prefetch(i - 2); }
    function whenReady(k, ms, cb) {
      var done = false;
      function go() { if (done) return; done = true; cb(); }
      if (loaded[k] === true || list[k].kind !== 'image') { go(); return; }
      (waiters[k] = waiters[k] || []).push(go);
      later(go, ms);
    }

    /* ---------- Видео ---------- */
    function pauseAt(k) { var it = list[k], m = medias[k]; if (it && it.kind === 'video' && m) { try { m.pause(); } catch (e) { /* noop */ } } }
    function playActive() {
      if (!settled || closed) return;
      var it = list[i], m = medias[i];
      if (it.kind !== 'video' || !m) return;
      try { var p = m.play(); if (p && p.catch) p.catch(function () { /* автозапуск запрещён: кнопка в плеере */ }); } catch (e) { /* noop */ }
    }

    /* ---------- Фон-«амбилайт» из текущего кадра ---------- */
    function ambientTo(k) {
      if (!ambImgs.length) return;
      var it = list[k], src = it.kind === 'image' ? it.url : it.poster;
      var token = ++ambToken;
      if (!src) { ambImgs.forEach(function (a) { a.classList.remove('is-on'); }); return; }
      var next = ambImgs[ambIdx ^ 1];
      next.onload = function () {
        if (token !== ambToken || closed) return;
        next.classList.add('is-on'); ambImgs[ambIdx].classList.remove('is-on'); ambIdx ^= 1;
      };
      next.src = src;
    }

    /* ---------- Интерфейс текущего кадра ---------- */
    function pad(n) { return N >= 10 && n < 10 ? '0' + n : String(n); }
    function updateUI(dir) {
      var it = list[i];
      if (curEl) curEl.innerHTML = '<span class="lb-tick' + (dir ? (dir > 0 ? ' lb-tick--next' : ' lb-tick--prev') : '') + '">' + pad(i + 1) + '</span>';
      if (progEl) progEl.style.transform = 'scaleX(' + ((i + 1) / N).toFixed(4) + ')';
      var meta = '';
      if (it.category) meta += '<span class="lb-tag">' + u.esc(it.category) + '</span>';
      if (it.kind !== 'image') meta += '<span class="lb-tag lb-tag--video">' + icon('film') + 'Видео</span>';
      if (it.badge) meta += '<span class="lb-tag lb-tag--ai">' + u.esc(it.badge) + '</span>';
      capEl.innerHTML = (it.caption || meta) ? '<div class="lb-cap' + (dir ? (dir > 0 ? ' lb-cap--next' : ' lb-cap--prev') : '') + '">' +
        (it.caption ? '<p class="lb-cap__text">' + u.esc(it.caption) + '</p>' : '') +
        (meta ? '<div class="lb-cap__meta">' + meta + '</div>' : '') + '</div>' : '';
      slides.forEach(function (s, k) {
        var on = k === i;
        s.classList.toggle('is-active', on);
        if (on) { s.removeAttribute('aria-hidden'); s.removeAttribute('inert'); }
        else { s.setAttribute('aria-hidden', 'true'); s.setAttribute('inert', ''); }
      });
      thumbs.forEach(function (t, k) {
        var on = k === i;
        t.classList.toggle('is-active', on);
        if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      });
      if (thumbsEl && thumbs[i] && thumbsEl.scrollWidth > thumbsEl.clientWidth) {
        var t = thumbs[i], left = t.offsetLeft - (thumbsEl.clientWidth - t.offsetWidth) / 2;
        try { thumbsEl.scrollTo({ left: Math.max(0, left), behavior: full && settled ? 'smooth' : 'auto' }); } catch (e) { thumbsEl.scrollLeft = left; }
      }
      if (prevBtn) prevBtn.setAttribute('aria-disabled', i === 0 ? 'true' : 'false');
      if (nextBtn) nextBtn.setAttribute('aria-disabled', i === N - 1 ? 'true' : 'false');
      root.classList.toggle('is-media', it.kind !== 'image');
      root.setAttribute('aria-label', it.kind === 'image' ? 'Просмотр фото' : 'Просмотр видео');
      if (live) live.textContent = noun(it) + ' ' + (i + 1) + ' из ' + N + (it.caption ? '. ' + it.caption : '');
      ambientTo(i);
    }

    function bounce(dir) {
      if (off) return;
      placeTrack(dir * -42, true);
      later(function () { if (!closed) placeTrack(0, true); }, 170);
    }

    function go(k, dir) {
      if (closed) return;
      if (opening) {   // листают во время вылета: завершаем появление сразу
        try { (frames[i].getAnimations ? frames[i].getAnimations() : []).forEach(function (a) { a.cancel(); }); } catch (e) { /* noop */ }
        root.classList.add('is-open');
        settle();
      }
      if (k < 0 || k >= N) { bounce(k < 0 ? -1 : 1); return; }
      if (k === i) { placeTrack(0, true); return; }
      var prev = i;
      resetView(prev, false);
      pauseAt(prev);
      i = k;
      view = { z: 1, px: 0, py: 0 };
      root.classList.remove('is-zoomed', 'is-clean');
      placeTrack(0, true);
      updateUI(dir || (k > prev ? 1 : -1));
      loadAround();
      playActive();
      if (opts.onChange) { try { opts.onChange(i); } catch (e) { console.error(e); } }
    }

    /* ---------- Миниатюра-источник ---------- */
    function originOf(k) {
      var o = null;
      try { o = opts.originFor ? opts.originFor(k) : (k === start ? originEl : null); } catch (e) { o = null; }
      if (!o && k === start && !opts.originFor) o = originEl;
      if (!o || !o.getBoundingClientRect || !o.isConnected) return null;
      var r = o.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > w.innerHeight || r.right < 0 || r.left > w.innerWidth) return null;
      var rad = parseFloat(w.getComputedStyle(o).borderTopLeftRadius) || 0;
      var b = box(k);
      var s = Math.max(r.width / b.W, r.height / b.H);
      var tx = r.left + r.width / 2 - b.W * s / 2 - b.X, ty = r.top + r.height / 2 - b.H * s / 2 - b.Y;
      var cx = Math.max(0, (b.W - r.width / s) / 2), cy = Math.max(0, (b.H - r.height / s) / 2);
      return {
        el: o,
        transform: 'translate3d(' + r2(tx) + 'px,' + r2(ty) + 'px,0) scale(' + (Math.round(s * 10000) / 10000) + ')',
        clip: 'inset(' + r2(cy) + 'px ' + r2(cx) + 'px ' + r2(cy) + 'px ' + r2(cx) + 'px round ' + r2(rad / s) + 'px)'
      };
    }
    function hideOrigin(el) { if (!el || hidden.indexOf(el) > -1) return; hidden.push(el); el.style.visibility = 'hidden'; }
    function showOrigins() { hidden.splice(0).forEach(function (el) { el.style.visibility = ''; }); }

    /* ---------- Появление ---------- */
    function settle() {
      if (closed || settled) return;
      opening = false; settled = true;
      showOrigins();
      frames[i].style.clipPath = '';
      root.classList.add('is-settled');
      if (loaded[i] === true) fit(i);
      playActive();
      if (hintEl) {
        u.ss.set('nh:lb-hint', '1');
        later(function () { hintEl.classList.add('is-on'); }, 350);
        later(function () { hintEl.classList.remove('is-on'); }, 3400);
      }
    }
    function animateOpen() {
      if (closed) return;
      fit(i);
      root.classList.add('is-open');
      var f = frames[i];
      var o = canAnim && full ? originOf(i) : null;
      if (o) {
        hideOrigin(o.el);
        var a = f.animate([
          { transform: o.transform, clipPath: o.clip },
          { transform: 'translate3d(0px,0px,0) scale(1)', clipPath: 'inset(0px 0px 0px 0px round ' + R + 'px)' }
        ], { duration: 640, easing: EASE_OPEN });
        a.onfinish = settle;
        later(settle, 900);
      } else if (canAnim) {
        var sz = sizes[i];
        f.animate([
          { opacity: 0, transform: 'translate3d(' + r2(sz.W * 0.04) + 'px,' + r2(sz.H * 0.04 + 16) + 'px,0) scale(.92)' },
          { opacity: 1, transform: 'translate3d(0px,0px,0) scale(1)' }
        ], { duration: full ? 460 : 280, easing: EASE_OPEN });
        later(settle, full ? 470 : 290);
      } else settle();
    }

    /* ---------- Закрытие ---------- */
    function finish() {
      if (finished) return;
      finished = true;
      showOrigins();
      timers.splice(0).forEach(clearTimeout);
      offs.splice(0).forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      medias.forEach(function (m, k) {
        if (list[k].kind === 'video' && m) { try { m.pause(); } catch (e) { /* noop */ } m.removeAttribute('src'); try { m.load(); } catch (e) { /* noop */ } }
      });
      if (root.parentNode) root.parentNode.removeChild(root);
      u.lockScroll(false);
      var target = null;
      try { target = opts.originFor ? opts.originFor(i) : null; } catch (e) { target = null; }
      if (!target || !target.isConnected) target = prevFocus;
      if (target && target.focus && target.isConnected) { try { target.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
      if (inst === api) inst = null;
      if (opts.onClose) { try { opts.onClose(i); } catch (e) { console.error(e); } }
    }
    function close() {
      if (closed) return;
      closed = true;
      timers.splice(0).forEach(clearTimeout);
      medias.forEach(function (m, k) { pauseAt(k); });
      if (hintEl) hintEl.classList.remove('is-on');
      track.classList.remove('is-anim');
      placeTrack(0, false);
      root.classList.remove('is-open', 'is-dragging');
      root.classList.add('is-closing');
      backdrop.style.opacity = '';
      var f = frames[i];
      if (u.qsa(':focus', root).length) { try { root.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
      if (!canAnim) { finish(); return; }
      try { (f.getAnimations ? f.getAnimations() : []).forEach(function (a) { a.cancel(); }); } catch (e) { /* noop */ }
      f.classList.remove('is-zoom-anim');
      var from = vt(view.z, view.px, view.py);
      var o = full && loaded[i] === true && !slides[i].classList.contains('is-error') ? originOf(i) : null;
      if (o) {
        hideOrigin(o.el);
        var a = f.animate([
          { transform: from, clipPath: 'inset(0px 0px 0px 0px round ' + r2(R / Math.max(view.z, 0.01)) + 'px)' },
          { transform: o.transform, clipPath: o.clip }
        ], { duration: 500, easing: EASE_CLOSE, fill: 'forwards' });
        a.onfinish = finish;
        setTimeout(finish, 800);
      } else {
        var sz = sizes[i], z = view.z * 0.92;
        f.animate([
          { opacity: 1, transform: from },
          { opacity: 0, transform: 'translate3d(' + r2(view.px - sz.W * (z - 1) / 2) + 'px,' + r2(view.py - sz.H * (z - 1) / 2 + 18) + 'px,0) scale(' + z + ')' }
        ], { duration: full ? 320 : 220, easing: EASE_CLOSE, fill: 'forwards' });
        setTimeout(finish, full ? 340 : 240);
      }
    }
    /** Мгновенное закрытие (новое открытие поверх старого). */
    function destroy() { closed = true; finish(); }

    /* ---------- Жесты: свайп, перетаскивание, двойное касание ---------- */
    var P = null, lastTap = null, tapTimer = 0;
    function velocity(p) {
      var s = p.samples, a = s[0], b = s[s.length - 1];
      for (var k = s.length - 1; k >= 0; k--) { if (b[0] - s[k][0] > 90) { a = s[k]; break; } a = s[k]; }
      var dt = Math.max(1, b[0] - a[0]);
      return { x: (b[1] - a[1]) / dt, y: (b[2] - a[2]) / dt };
    }
    function onDown(e) {
      if (closed || opening || P) return;
      if (e.button != null && e.button > 0) return;
      var t = e.target;
      if (t.closest && t.closest('button, a, input, select, textarea')) return;
      P = { id: e.pointerId, type: e.pointerType || 'mouse', x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY,
        mode: '', target: t, onVideo: !!(t.closest && t.closest('video')), px: view.px, py: view.py, samples: [[now(), e.clientX, e.clientY]] };
      if (P.type === 'mouse' && !P.onVideo) e.preventDefault();
    }
    function onMove(e) {
      if (!P || e.pointerId !== P.id) return;
      P.x = e.clientX; P.y = e.clientY;
      P.samples.push([now(), P.x, P.y]);
      if (P.samples.length > 8) P.samples.shift();
      var dx = P.x - P.x0, dy = P.y - P.y0;
      if (!P.mode) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (P.onVideo && P.type === 'mouse') { P = null; return; }
        if (view.z > 1.01) P.mode = 'pan';
        else if (Math.abs(dx) >= Math.abs(dy)) P.mode = N > 1 ? 'swipe' : 'none';
        else P.mode = P.type !== 'mouse' ? 'dismiss' : 'none';
        try { stage.setPointerCapture(P.id); } catch (er) { /* noop */ }
        root.classList.add('is-dragging');
        if (hintEl) hintEl.classList.remove('is-on');
        clearTimeout(tapTimer); lastTap = null;
      }
      if (P.mode === 'swipe') {
        var ddx = ((i === 0 && dx > 0) || (i === N - 1 && dx < 0)) ? dx * 0.32 : dx;
        placeTrack(ddx, false);
      } else if (P.mode === 'dismiss') {
        var p = Math.min(1, Math.abs(dy) / (geo.SH * 0.85));
        view = { z: 1 - p * 0.28, px: dx * 0.35, py: dy };
        applyView(false);
        backdrop.style.opacity = String(1 - p * 0.92);
      } else if (P.mode === 'pan') {
        var c = clampPan(view.z, P.px + dx, P.py + dy);
        view.px = c.x; view.py = c.y;
        applyView(false);
      }
    }
    function onUp(e) {
      if (!P || e.pointerId !== P.id) return;
      var p = P; P = null;
      root.classList.remove('is-dragging');
      try { stage.releasePointerCapture(p.id); } catch (er) { /* noop */ }
      var dx = p.x - p.x0, dy = p.y - p.y0;
      if (e.type === 'pointercancel') {
        if (p.mode === 'swipe') placeTrack(0, true);
        if (p.mode === 'dismiss') { view = { z: 1, px: 0, py: 0 }; applyView(true); backdrop.style.opacity = ''; }
        return;
      }
      if (!p.mode) { tap(p); return; }
      var v = velocity(p);
      if (p.mode === 'swipe') {
        var th = Math.min(110, geo.SW * 0.18);
        if ((dx < -th || v.x < -0.45) && i < N - 1) go(i + 1, 1);
        else if ((dx > th || v.x > 0.45) && i > 0) go(i - 1, -1);
        else placeTrack(0, true);
      } else if (p.mode === 'dismiss') {
        if (Math.abs(dy) > 110 || Math.abs(v.y) > 0.65) close();
        else { view = { z: 1, px: 0, py: 0 }; applyView(true); backdrop.style.opacity = ''; }
      }
    }
    function tap(p) {
      if (p.onVideo) return;
      var it = list[i];
      var onFrame = !!(p.target.closest && p.target.closest('.lb-frame') === frames[i]);
      if (p.type === 'mouse') {
        if (onFrame && it.kind === 'image') toggleZoom(p.x, p.y);
        else if (!onFrame) close();
        return;
      }
      var t = now();
      if (lastTap && t - lastTap.t < 320 && Math.abs(p.x - lastTap.x) < 40 && Math.abs(p.y - lastTap.y) < 40) {
        clearTimeout(tapTimer); lastTap = null;
        if (it.kind === 'image') { root.classList.remove('is-clean'); toggleZoom(p.x, p.y); }
        return;
      }
      lastTap = { t: t, x: p.x, y: p.y };
      clearTimeout(tapTimer);
      tapTimer = later(function () { lastTap = null; if (!closed) root.classList.toggle('is-clean'); }, 320);
    }

    /* ---------- Клавиатура и фокус ---------- */
    function focusables() {
      return u.qsa('button, a[href], video[controls], [tabindex]:not([tabindex="-1"])', root).filter(function (el) {
        return !el.closest('[inert]') && !el.disabled && el.offsetParent !== null && w.getComputedStyle(el).visibility !== 'hidden';
      });
    }
    function onKey(e) {
      if (closed) return;
      if (NH.modal && NH.modal.top && NH.modal.top()) return;   // поверх открыт плеер или другое окно
      var k = e.key, inVideo = e.target && e.target.tagName === 'VIDEO';
      if (k === 'Escape' || k === 'Esc') { e.preventDefault(); close(); return; }
      if (k === 'Tab') {
        var f = focusables();
        if (!f.length) { e.preventDefault(); return; }
        var first = f[0], last = f[f.length - 1], a = d.activeElement;
        if (e.shiftKey && (a === first || !root.contains(a))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (a === last || !root.contains(a))) { e.preventDefault(); first.focus(); }
        return;
      }
      if (inVideo) return;
      if (k === 'ArrowRight') { e.preventDefault(); go(i + 1, 1); }
      else if (k === 'ArrowLeft') { e.preventDefault(); go(i - 1, -1); }
      else if (k === 'Home') { e.preventDefault(); go(0, -1); }
      else if (k === 'End') { e.preventDefault(); go(N - 1, 1); }
      else if (k === '+' || k === '=') { if (view.z <= 1.01) toggleZoom(); }
      else if (k === '-' || k === '_') { if (view.z > 1.01) toggleZoom(); }
    }

    /* ---------- Подписки ---------- */
    listen(stage, 'pointerdown', onDown);
    listen(stage, 'pointermove', onMove);
    listen(stage, 'pointerup', onUp);
    listen(stage, 'pointercancel', onUp);
    listen(stage, 'dragstart', function (e) { e.preventDefault(); });
    listen(d, 'keydown', onKey);
    listen(closeBtn, 'click', function () { close(); });
    listen(zoomBtn, 'click', function () { toggleZoom(); });
    if (prevBtn) listen(prevBtn, 'click', function () { go(i - 1, -1); });
    if (nextBtn) listen(nextBtn, 'click', function () { go(i + 1, 1); });
    if (thumbsEl) offs.push(u.delegate(thumbsEl, 'click', '.lb-thumb', function (e, t) { go(+t.getAttribute('data-k')); }));
    offs.push(u.delegate(root, 'click', '[data-lb-embed]', function (e, b) {
      var it = list[+b.getAttribute('data-lb-embed')];
      if (it && NH.video && NH.video.open) NH.video.open({ src: it.src, title: it.caption, poster: it.poster });
    }));
    listen(w, 'resize', u.rafThrottle(function () {
      if (closed) return;
      resetView(i, false);
      fitAll();
      placeTrack(0, false);
    }));
    listen(d, 'visibilitychange', function () { if (d.hidden) pauseAt(i); });

    /* ---------- Старт ---------- */
    fitAll();
    placeTrack(0, false);
    updateUI(0);
    loadAround();
    try { closeBtn.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    w.requestAnimationFrame(function () {
      if (closed) return;
      root.classList.add('is-showing');
      whenReady(start, 420, function () { if (!closed && opening) w.requestAnimationFrame(animateOpen); });
    });

    var api = {
      el: root,
      close: close,
      destroy: destroy,
      go: function (k) { go(u.clamp(+k || 0, 0, N - 1)); },
      index: function () { return i; }
    };
    inst = api;
    return api;
  };

  LB.close = function () { if (inst) inst.close(); };
  LB.isOpen = function () { return !!inst; };
})(window, document, window.NH);
