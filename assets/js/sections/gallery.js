/* =========================================================================
   Новые Горизонты · секция «Фотогалерея» (владелец: gallery)
   data = content.sections.gallery = {eyebrow, title, subtitle, categories:[строки],
          items:[{src, caption, category, poster?, alt?}]}

   Бенто-сетка: раскладку считает свой упаковщик (явные grid-area), рисунок плиток
   свой для 4/3/2 колонок, дыры в конце заполняются растяжением соседей, крупные
   плитки достаются фото с большим разрешением (размеры узнаём заранее).
   Фильтр по категориям с бегущим индикатором и плавной FLIP-перестройкой
   (без искажения фото: внутренний слой масштабируется обратно), «Показать ещё»,
   появление плиток лесенкой, видео-файлы (NH.media.kind) с бейджем «play».
   Клик по плитке: NH.lightbox.open(...) с вылетом из миниатюры.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.sections) return;
  var u = NH.u;

  /* Рисунки плиток [колонки, ряды] по порядку видимых кадров */
  var PATTERNS = {
    4: [[2, 2], [2, 1], [1, 1], [1, 1], [2, 1], [2, 1], [1, 1], [1, 2], [2, 1], [1, 1], [2, 2], [1, 1]],
    3: [[2, 2], [1, 1], [1, 1], [1, 1], [2, 1], [1, 2], [2, 1], [1, 1], [1, 1], [3, 1]],
    2: [[2, 2], [1, 1], [1, 1], [2, 1], [1, 2], [1, 1], [1, 1], [2, 1]]
  };
  var PAGE = { 4: 12, 3: 9, 2: 6 };              // сколько кадров показывать за раз
  var MQ4 = '(min-width: 1024px)', MQ3 = '(min-width: 600px)';
  var TONES = { 'зима': 'winter', 'лето': 'summer' };
  var FLIP_MS = 720;
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';

  var dims = {};                                  // url → {w, h}: настоящие размеры фото
  var state = { filter: '', pages: 1 };           // переживает перерисовку в предпросмотре

  function str(v) { return v == null ? '' : String(v).trim(); }
  function icon(n) { return NH.icon ? NH.icon(n) : ''; }
  function esc(s) { return u.esc(s); }
  function word(n) { return u.plural(n, ['кадр', 'кадра', 'кадров']); }
  function ease(t) { return 1 - Math.pow(1 - t, 4); }

  function colsNow() {
    if (!w.matchMedia) return w.innerWidth >= 1024 ? 4 : w.innerWidth >= 600 ? 3 : 2;
    return w.matchMedia(MQ4).matches ? 4 : (w.matchMedia(MQ3).matches ? 3 : 2);
  }

  /** Адрес медиа из контента; чужие схемы (javascript: и т.п.) отбрасываются. */
  function mediaUrl(ref) {
    ref = str(ref);
    if (!ref) return '';
    var url = String((NH.media && NH.media.url ? NH.media.url(ref) : ref) || '');
    if (/^[a-z][a-z0-9+.\-]*:/i.test(url) && !/^(https?:|blob:|file:|data:image\/|data:video\/)/i.test(url)) return '';
    return url;
  }

  /** Нормализация: строки и мусор не ломают секцию. */
  function items(data) {
    var src = data && Array.isArray(data.items) ? data.items : [], out = [];
    src.forEach(function (it) {
      if (typeof it === 'string') it = { src: it };
      if (!u.isObj(it)) return;
      var ref = str(it.src);
      if (!ref) return;
      var kind = NH.media && NH.media.kind ? NH.media.kind(ref) : 'image';
      if (kind === 'empty') return;
      var url = kind === 'embed' ? '' : mediaUrl(ref);
      if (kind !== 'embed' && !url) return;
      out.push({
        i: out.length, ref: ref, url: url, kind: kind,
        caption: str(it.caption), category: str(it.category), alt: str(it.alt),
        posterRef: str(it.poster), poster: mediaUrl(it.poster)
      });
    });
    return out;
  }

  /** Категории, в которых есть хотя бы один кадр (пустые на сайте не показываем). */
  function categories(data, list) {
    var seen = {}, out = [];
    (data && Array.isArray(data.categories) ? data.categories : []).forEach(function (c) {
      c = str(c);
      var key = c.toLowerCase();
      if (!c || seen[key]) return;
      seen[key] = 1;
      var n = list.filter(function (it) { return it.category.toLowerCase() === key; }).length;
      if (n) out.push({ name: c, key: key, n: n });
    });
    return out;
  }
  function useFilters(cats, list) { return cats.length >= 2 || (cats.length === 1 && cats[0].n < list.length); }
  function filtered(list, f) { return f ? list.filter(function (it) { return it.category.toLowerCase() === f; }) : list; }

  /* ---------- Умное бенто ---------- */
  function dim(it) { return it.kind === 'image' ? dims[it.url] || null : null; }
  function hiRes(it) { var m = dim(it); if (!m || !m.w || !m.h) return false; var r = m.w / m.h; return m.w >= 1100 && r >= 1.15 && r <= 2.1; }
  function portrait(it) { var m = dim(it); return !!m && m.h > m.w * 1.05; }
  function isBig(s) { return s[0] === 2 && s[1] === 2; }
  function isTall(s) { return s[0] === 1 && s[1] === 2; }
  function isStd(s) { return s[0] === 1 && s[1] === 1; }

  /** Размеры плиток по рисунку; в каждом «окне» рисунка крупные плитки отдаются чётким фото, высокие: вертикальным. */
  function spansFor(sel, cols) {
    var pat = PATTERNS[cols] || PATTERNS[2], L = pat.length;
    var sp = sel.map(function (it, k) { return pat[k % L].slice(); });
    function swap(a, b) { var t = sp[a]; sp[a] = sp[b]; sp[b] = t; }
    for (var s = 0; s < sp.length; s += L) {
      var e = Math.min(sp.length, s + L), k, j;
      for (k = s; k < e; k++) {
        if (!isBig(sp[k]) || hiRes(sel[k])) continue;
        for (j = s; j < e; j++) if (!isBig(sp[j]) && hiRes(sel[j])) { swap(k, j); break; }
      }
      for (k = s; k < e; k++) {
        if (!isTall(sp[k]) || portrait(sel[k])) continue;
        for (j = s; j < e; j++) if (isStd(sp[j]) && portrait(sel[j])) { swap(k, j); break; }
      }
    }
    return sp;
  }

  /** Плотная упаковка как у CSS grid dense + заполнение дыр растяжением соседей. */
  function pack(spans, cols) {
    var grid = [], out = [];
    function free(r, c) { return !(grid[r] && grid[r][c] != null); }
    function fits(r, c, wd, h) {
      if (c + wd > cols) return false;
      for (var y = r; y < r + h; y++) for (var x = c; x < c + wd; x++) if (!free(y, x)) return false;
      return true;
    }
    function occupy(p, k) { for (var y = p.r; y < p.r + p.h; y++) { grid[y] = grid[y] || []; for (var x = p.c; x < p.c + p.w; x++) grid[y][x] = k; } }
    function colFree(r0, h, c) { for (var y = r0; y < r0 + h; y++) if (!free(y, c)) return false; return true; }
    function rowFree(c0, wd, r) { for (var x = c0; x < c0 + wd; x++) if (!free(r, x)) return false; return true; }
    spans.forEach(function (s, k) {
      var wd = Math.min(s[0], cols), h = s[1], done = false;
      for (var r = 0; !done && r < 400; r++) for (var c = 0; c < cols && !done; c++) {
        if (fits(r, c, wd, h)) { out[k] = { r: r, c: c, w: wd, h: h }; occupy(out[k], k); done = true; }
      }
    });
    var R = 0;
    out.forEach(function (p) { R = Math.max(R, p.r + p.h); });
    for (var pass = 0, changed = true; changed && pass < 60; pass++) {
      changed = false;
      for (var r = 0; r < R; r++) for (var c = 0; c < cols; c++) {
        if (!free(r, c)) continue;
        var k, p;
        k = c > 0 && !free(r, c - 1) ? grid[r][c - 1] : null;
        if (k != null) { p = out[k]; if (p.c + p.w === c && colFree(p.r, p.h, c)) { p.w++; occupy(p, k); changed = true; continue; } }
        k = c < cols - 1 && !free(r, c + 1) ? grid[r][c + 1] : null;
        if (k != null) { p = out[k]; if (p.c === c + 1 && colFree(p.r, p.h, c)) { p.c--; p.w++; occupy(p, k); changed = true; continue; } }
        k = r > 0 && !free(r - 1, c) ? grid[r - 1][c] : null;
        if (k != null) { p = out[k]; if (p.r + p.h === r && rowFree(p.c, p.w, r)) { p.h++; occupy(p, k); changed = true; continue; } }
        k = r < R - 1 && !free(r + 1, c) ? grid[r + 1][c] : null;
        if (k != null) { p = out[k]; if (p.r === r + 1 && rowFree(p.c, p.w, r)) { p.r--; p.h++; occupy(p, k); changed = true; continue; } }
      }
    }
    return { items: out, rows: R };
  }
  function area(p) { return (p.r + 1) + ' / ' + (p.c + 1) + ' / span ' + p.h + ' / span ' + p.w; }

  /** Полная раскладка текущего состояния. */
  function layout(list, filter, pages, cols) {
    var sel = filtered(list, filter);
    var shown = sel.slice(0, PAGE[cols] * Math.max(1, pages));
    var spans = spansFor(shown, cols);
    var res = pack(spans, cols), pos = {};
    shown.forEach(function (it, k) { pos[it.i] = res.items[k]; });
    return { sel: sel, shown: shown, pos: pos, key: cols + ':' + shown.map(function (it) { return it.i + '=' + area(pos[it.i]); }).join(',') };
  }

  /* ---------- Разметка ---------- */
  function head(data) {
    var t = str(data.title), eb = str(data.eyebrow), sub = str(data.subtitle);
    return '<div class="section-head section-head--split gal-head">' +
      '<div class="gal-head__main">' +
        (eb ? '<span class="eyebrow" data-reveal="up">' + esc(eb) + '</span>' : '') +
        (t ? '<h2 class="title" id="gallery-title" data-split="words">' + esc(t) + '</h2>' : '<h2 class="visually-hidden" id="gallery-title">Фотогалерея</h2>') +
      '</div>' +
      (sub ? '<p class="lead gal-head__lead" data-reveal="up" data-reveal-delay="120">' + esc(sub) + '</p>' : '') +
    '</div>';
  }

  function chip(key, name, n, on) {
    return '<button type="button" class="gal-chip' + (on ? ' is-active' : '') + '" data-filter="' + esc(key) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
      '<span class="gal-chip__t">' + esc(name) + '</span><span class="gal-chip__n" aria-hidden="true">' + n + '</span></button>';
  }

  function bar(cats, withF, filter, total, count) {
    return '<div class="gal-bar' + (withF ? '' : ' gal-bar--plain') + '" data-reveal="up" data-reveal-delay="160">' +
      (withF ? '<div class="gal-filters" role="group" aria-label="Фильтр по категориям"><span class="gal-filters__ind" aria-hidden="true"></span>' +
        chip('', 'Все', total, !filter) + cats.map(function (c) { return chip(c.key, c.name, c.n, filter === c.key); }).join('') + '</div>' : '') +
      '<p class="gal-count" aria-hidden="true"><span class="gal-count__n">' + count + '</span> <span class="gal-count__w">' + word(count) + '</span></p>' +
    '</div>';
  }

  function tile(it, p) {
    var media = it.kind !== 'image';
    var label = media ? 'Смотреть видео' : 'Открыть фото';
    var visual;
    if (it.kind === 'image') {
      visual = '<img class="gal-tile__img" src="' + esc(it.url) + '" alt="' + esc(it.alt || it.caption) + '" loading="lazy" decoding="async" draggable="false">';
    } else if (it.kind === 'video') {
      var vsrc = it.url.indexOf('#') < 0 ? it.url + '#t=0.1' : it.url;
      visual = '<video class="gal-tile__img gal-tile__vid" muted playsinline loop preload="none" tabindex="-1" aria-hidden="true" disablepictureinpicture' +
        (it.poster ? ' poster="' + esc(it.poster) + '"' : '') + ' data-src="' + esc(vsrc) + '"></video>';
    } else {
      visual = it.poster ? '<img class="gal-tile__img" src="' + esc(it.poster) + '" alt="" loading="lazy" decoding="async" draggable="false">' : '<span class="gal-tile__img gal-tile__art"></span>';
    }
    var tone = it.category ? (TONES[it.category.toLowerCase()] || 'other') : '';
    var badge = NH.media && NH.media.badge ? (it.kind === 'image' ? NH.media.badge(it.ref) : (it.posterRef ? NH.media.badge(it.posterRef) : '')) : '';
    return '<li class="gal-item' + (media ? ' gal-item--video' : '') + '" data-i="' + it.i + '"' + (p ? ' style="grid-area:' + area(p) + '"' : ' hidden') + '>' +
      '<button type="button" class="gal-tile" data-cursor="Смотреть">' +
        '<span class="visually-hidden">' + esc(label) + '</span>' +
        '<span class="gal-tile__media"' + (it.caption ? ' aria-hidden="true"' : '') + '>' + visual + '</span>' +
        '<span class="gal-tile__shade" aria-hidden="true"></span>' +
        '<span class="gal-tile__shine" aria-hidden="true"></span>' +
        (media ? '<span class="gal-play" aria-hidden="true"><span class="gal-play__ring"></span>' + PLAY + '</span>' +
                 '<span class="gal-tile__kind" aria-hidden="true">' + icon('film') + 'Видео</span>'
               : '<span class="gal-tile__zoom" aria-hidden="true">' + icon('maximize') + '</span>') +
        ((it.caption || it.category) ? '<span class="gal-tile__cap">' +
          (it.category ? '<span class="gal-tile__cat" data-tone="' + tone + '">' + esc(it.category) + '</span> ' : '') +
          (it.caption ? '<span class="gal-tile__title">' + esc(it.caption) + '</span>' : '') + '</span>' : '') +
        badge +
      '</button></li>';
  }

  function more(selN, shownN, page) {
    var rest = Math.max(0, selN - shownN), pct = selN ? Math.round(shownN / selN * 100) : 100;
    return '<div class="gal-more"' + (rest ? '' : ' hidden') + '>' +
      '<button type="button" class="btn btn--glass gal-more__btn">' + icon('plus') + '<span>Показать ещё</span><span class="gal-more__n">+' + Math.min(rest, page) + '</span></button>' +
      '<p class="gal-more__meta"><span class="gal-more__bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span><span class="gal-more__txt">' + shownN + ' из ' + selN + '</span></p>' +
    '</div>';
  }

  function empty() {
    return '<div class="gal-empty" data-reveal="up">' +
      '<div class="gal-empty__stack" aria-hidden="true"><span></span><span></span><span>' + icon('camera') + '</span></div>' +
      '<h3 class="gal-empty__title">Фотографии скоро появятся</h3>' +
      '<p class="gal-empty__text">Здесь будут снимки с наших выездов, сплавов и праздников клуба.</p>' +
    '</div>';
  }

  /* ---------- Секция ---------- */
  NH.sections.gallery = {
    render: function (data) {
      data = data || {};
      var list = items(data);
      var h = '<div class="container">' + head(data);
      if (!list.length) return h + empty() + '</div>';
      var cats = categories(data, list), withF = useFilters(cats, list);
      if (!withF || !cats.some(function (c) { return c.key === state.filter; })) state.filter = '';
      var cols = colsNow();
      var L = layout(list, state.filter, state.pages, cols);
      h += bar(cats, withF, state.filter, list.length, L.sel.length);
      h += '<ul class="gal-grid" role="list" aria-label="Фотографии">' + list.map(function (it) { return tile(it, L.pos[it.i]); }).join('') + '</ul>';
      h += '<div class="gal-nores"' + (L.sel.length ? ' hidden' : '') + '><p>В этой категории пока нет кадров.</p><button type="button" class="btn btn--ghost btn--sm" data-filter="">Показать все</button></div>';
      h += more(L.sel.length, L.shown.length, PAGE[cols]);
      h += '<p class="visually-hidden gal-live" aria-live="polite"></p>';
      return h + '</div>';
    },

    mount: function (el, data) {
      data = data || {};
      var list = items(data);
      var grid = el.querySelector('.gal-grid');
      if (!list.length || !grid) return;

      var tiles = [];
      u.qsa('.gal-item', grid).forEach(function (li) { tiles[+li.getAttribute('data-i')] = li; });
      var filtersEl = el.querySelector('.gal-filters');
      var ind = filtersEl ? filtersEl.querySelector('.gal-filters__ind') : null;
      var countN = el.querySelector('.gal-count__n'), countW = el.querySelector('.gal-count__w');
      var moreWrap = el.querySelector('.gal-more'), moreBtn = el.querySelector('.gal-more__btn');
      var moreN = el.querySelector('.gal-more__n'), moreTxt = el.querySelector('.gal-more__txt'), moreBar = el.querySelector('.gal-more__bar i');
      var nores = el.querySelector('.gal-nores'), live = el.querySelector('.gal-live');
      var cats = categories(data, list);

      var offs = [], timers = [], anims = [], leaving = [], alive = true;
      var full = NH.motion === 'full';
      var canFlip = full && !!(w.Element && Element.prototype.animate);
      var armed = NH.motion !== 'off' && !NH.isPreview && 'IntersectionObserver' in w;
      var cols = colsNow();
      var cur = layout(list, state.filter, state.pages, cols);

      function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
      function onScreen(node) { var r = node.getBoundingClientRect(); return r.bottom > -40 && r.top < w.innerHeight + 40; }

      /* ---------- Индикатор активной категории ---------- */
      function moveInd(anim) {
        if (!ind) return;
        var a = filtersEl.querySelector('.gal-chip.is-active');
        if (!a || !a.offsetWidth) { ind.style.opacity = '0'; return; }
        ind.classList.toggle('no-anim', !anim || NH.motion === 'off');
        ind.style.width = a.offsetWidth + 'px';
        ind.style.transform = 'translateX(' + a.offsetLeft + 'px)';
        ind.style.opacity = '1';
        if (!anim) { void ind.offsetWidth; ind.classList.remove('no-anim'); }
        // активный чип в зоне видимости горизонтальной ленты (телефон)
        if (filtersEl.scrollWidth > filtersEl.clientWidth + 2) {
          var left = a.offsetLeft - (filtersEl.clientWidth - a.offsetWidth) / 2;
          try { filtersEl.scrollTo({ left: Math.max(0, left), behavior: anim && full ? 'smooth' : 'auto' }); } catch (e) { filtersEl.scrollLeft = left; }
        }
      }

      /* ---------- Счётчик, «Показать ещё», пустой фильтр ---------- */
      function updateChrome(L) {
        u.qsa('.gal-chip', el).forEach(function (b) {
          var on = (b.getAttribute('data-filter') || '') === state.filter;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        if (countN) countN.textContent = String(L.sel.length);
        if (countW) countW.textContent = word(L.sel.length);
        var rest = L.sel.length - L.shown.length;
        if (moreWrap) moreWrap.hidden = rest <= 0;
        if (moreN) moreN.textContent = '+' + Math.min(rest, PAGE[cols]);
        if (moreTxt) moreTxt.textContent = L.shown.length + ' из ' + L.sel.length;
        if (moreBar) moreBar.style.width = (L.sel.length ? Math.round(L.shown.length / L.sel.length * 100) : 100) + '%';
        if (nores) nores.hidden = L.sel.length > 0;
      }
      function announce(text) { if (live) live.textContent = text; }

      /* ---------- Плитки: скрыть, уход, FLIP ---------- */
      function cancelOn(node) {
        if (!node || !node.getAnimations) return;
        node.getAnimations().forEach(function (a) { try { a.cancel(); } catch (e) { /* noop */ } });
      }
      function hideTile(li) {
        var k = leaving.indexOf(li);
        if (k > -1) leaving.splice(k, 1);
        cancelOn(li);
        li.classList.remove('is-leaving', 'is-in', 'is-done', 'is-flipping');
        li.style.position = li.style.left = li.style.top = li.style.width = li.style.height = '';
        li.hidden = true;
        var v = li.querySelector('video');
        if (v) { try { v.pause(); } catch (e) { /* noop */ } }
      }
      function startLeave(li, r, g) {
        leaving.push(li);
        li.classList.add('is-leaving');
        li.classList.remove('is-flipping');
        li.style.gridArea = 'auto';
        li.style.position = 'absolute';
        li.style.left = (r.left - g.left) + 'px';
        li.style.top = (r.top - g.top) + 'px';
        li.style.width = r.width + 'px';
        li.style.height = r.height + 'px';
        var a = li.animate([
          { opacity: 1, transform: 'translate(0px,0px) scale(1)' },
          { opacity: 0, transform: 'translate(' + (r.width * 0.05).toFixed(1) + 'px,' + (r.height * 0.05 + 10).toFixed(1) + 'px) scale(.9)' }
        ], { duration: 340, easing: 'cubic-bezier(.4,0,.7,.2)', fill: 'forwards' });
        a.onfinish = function () { if (alive && leaving.indexOf(li) > -1) hideTile(li); };
      }
      function flip(li, f, l) {
        var dx = f.left - l.left, dy = f.top - l.top, sx = f.width / l.width, sy = f.height / l.height;
        if (!l.width || !l.height || !isFinite(sx) || !isFinite(sy)) return;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) return;
        var media = li.querySelector('.gal-tile__media'), btn = li.querySelector('.gal-tile');
        var rad = parseFloat(w.getComputedStyle(btn).borderTopLeftRadius) || 0;
        var A = [], B = [], C = [], n = 16;
        for (var k = 0; k <= n; k++) {
          var t = k / n, p = ease(t);
          var cx = sx + (1 - sx) * p, cy = sy + (1 - sy) * p, m = Math.max(cx, cy);
          A.push({ offset: t, transform: 'translate(' + (dx * (1 - p)).toFixed(2) + 'px,' + (dy * (1 - p)).toFixed(2) + 'px) scale(' + cx.toFixed(4) + ',' + cy.toFixed(4) + ')' });
          B.push({ offset: t, transform: 'scale(' + (m / cx).toFixed(4) + ',' + (m / cy).toFixed(4) + ')' });
          C.push({ offset: t, borderRadius: (rad / cx).toFixed(2) + 'px / ' + (rad / cy).toFixed(2) + 'px' });
        }
        var o = { duration: FLIP_MS, easing: 'linear' };
        li.classList.add('is-flipping');
        var a = li.animate(A, o);
        anims.push(a);
        if (media) anims.push(media.animate(B, o));
        if (btn && rad) anims.push(btn.animate(C, o));
        a.onfinish = function () { li.classList.remove('is-flipping'); };
      }

      /** Перестроить сетку под текущее состояние (фильтр, страницы, колонки). */
      function apply(animate, after) {
        if (!alive) return;
        cols = colsNow();
        var L = layout(list, state.filter, state.pages, cols);
        var anim = !!animate && canFlip && onScreen(grid);
        var soft = !!animate && !canFlip;

        leaving.slice().forEach(hideTile);
        var first = {}, g0 = null;
        if (anim) {
          g0 = grid.getBoundingClientRect();
          cur.shown.forEach(function (it) { var li = tiles[it.i]; if (li && !li.hidden) first[it.i] = li.getBoundingClientRect(); });
        }
        anims.splice(0).forEach(function (a) { try { a.cancel(); } catch (e) { /* noop */ } });
        tiles.forEach(function (li) { if (li) li.classList.remove('is-flipping'); });

        cur.shown.forEach(function (it) {
          if (L.pos[it.i]) return;
          var li = tiles[it.i];
          if (!li) return;
          if (anim && first[it.i] && li.classList.contains('is-in')) startLeave(li, first[it.i], g0);
          else hideTile(li);
        });
        var entering = [];
        L.shown.forEach(function (it) {
          var li = tiles[it.i];
          if (!li) return;
          li.style.gridArea = area(L.pos[it.i]);
          if (li.hidden) {
            li.hidden = false;
            li.classList.remove('is-in', 'is-done');
            if (!armed) li.classList.add('is-in', 'is-done');
            entering.push(li);
          }
        });
        cur = L;
        updateChrome(L);

        if (anim) {
          var g1 = grid.getBoundingClientRect(), last = {};
          L.shown.forEach(function (it) { if (first[it.i]) last[it.i] = tiles[it.i].getBoundingClientRect(); });
          if (Math.abs(g1.height - g0.height) > 1) {
            anims.push(grid.animate([{ height: g0.height + 'px' }, { height: g1.height + 'px' }], { duration: FLIP_MS, easing: 'cubic-bezier(.25,1,.5,1)' }));
          }
          L.shown.forEach(function (it) {
            var li = tiles[it.i];
            if (first[it.i] && li.classList.contains('is-in')) flip(li, first[it.i], last[it.i]);
          });
        } else if (soft && NH.motion !== 'off') {
          // мягкий режим: только проявление
          L.shown.forEach(function (it) { var li = tiles[it.i]; if (li && entering.indexOf(li) < 0 && li.animate) anims.push(li.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' })); });
        }
        if (after) after(entering);
      }

      /* ---------- Фильтр ---------- */
      offs.push(u.delegate(el, 'click', '[data-filter]', function (e, b) {
        var f = b.getAttribute('data-filter') || '';
        if (f === state.filter) return;
        state.filter = f;
        state.pages = 1;
        apply(true);
        moveInd(true);
        var c = cats.filter(function (x) { return x.key === f; })[0];
        announce(c ? 'Категория «' + c.name + '»: ' + cur.sel.length + ' ' + word(cur.sel.length) : 'Все кадры: ' + cur.sel.length);
      }));

      /* ---------- Показать ещё ---------- */
      if (moreBtn) offs.push(u.on(moreBtn, 'click', function () {
        var before = cur.shown.length;
        state.pages++;
        apply(true, function (entering) {
          announce('Показано ' + cur.shown.length + ' из ' + cur.sel.length);
          if (moreWrap && moreWrap.hidden && entering[0]) {
            var b = entering[0].querySelector('.gal-tile');
            if (b) { try { b.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
          }
        });
        if (cur.shown.length === before) state.pages--;
      }));

      /* ---------- Лайтбокс ---------- */
      offs.push(u.delegate(grid, 'click', '.gal-tile', function (e, btn) {
        var li = btn.closest('.gal-item');
        if (!li || li.classList.contains('is-leaving')) return;
        var it = list[+li.getAttribute('data-i')];
        if (!it) return;
        stopPreviews();
        if (it.kind === 'embed') { if (NH.video && NH.video.open) NH.video.open({ src: it.ref, title: it.caption, poster: it.poster }); return; }
        if (!NH.lightbox || !NH.lightbox.open) return;
        var pool = cur.sel.filter(function (x) { return x.kind !== 'embed'; });
        NH.lightbox.open(pool.map(function (x) {
          return { src: x.url, ref: x.ref, kind: x.kind, caption: x.caption, category: x.category, poster: x.poster, alt: x.alt || x.caption };
        }), Math.max(0, pool.indexOf(it)), btn, {
          originFor: function (j) {
            var x = pool[j], t = x && tiles[x.i];
            return alive && t && !t.hidden && !t.classList.contains('is-leaving') ? t.querySelector('.gal-tile') : null;
          }
        });
      }));

      /* ---------- Появление лесенкой ---------- */
      if (armed) {
        grid.classList.add('is-armed');
        var io = new IntersectionObserver(function (entries) {
          var batch = entries.filter(function (en) { return en.isIntersecting && !en.target.hidden && !en.target.classList.contains('is-in'); })
            .map(function (en) { return { li: en.target, r: en.boundingClientRect }; });
          if (!batch.length) return;
          batch.sort(function (a, b) { return (Math.round(a.r.top / 20) - Math.round(b.r.top / 20)) || (a.r.left - b.r.left); });
          batch.forEach(function (x, k) {
            var delay = Math.min(k, 9) * 85;
            x.li.style.setProperty('--gal-d', delay + 'ms');
            x.li.classList.add('is-in');
            later(function () { if (x.li.classList.contains('is-in')) x.li.classList.add('is-done'); }, delay + 1250);
          });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
        tiles.forEach(function (li) { if (li) io.observe(li); });
        offs.push(function () { io.disconnect(); });
      } else tiles.forEach(function (li) { if (li) li.classList.add('is-in', 'is-done'); });

      /* ---------- Видео: кадр-обложка рядом с экраном, превью при наведении ---------- */
      var vids = u.qsa('video.gal-tile__vid', grid);
      vids.forEach(function (v) {
        offs.push(u.inView(v, function () {
          var s = v.getAttribute('data-src');
          if (!s) return;
          v.removeAttribute('data-src');
          v.muted = true;
          v.preload = 'metadata';
          v.src = s;
        }, { rootMargin: '500px 0px' }));
      });
      function stopPreviews() { vids.forEach(function (v) { try { v.pause(); } catch (e) { /* noop */ } }); }
      var canHover = full && !u.isTouch() && !!(w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches);
      if (canHover) vids.forEach(function (v) {
        var li = v.closest('.gal-item');
        offs.push(u.on(li, 'pointerenter', function (e) {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          if (!v.getAttribute('src')) { var s = v.getAttribute('data-src'); if (s) { v.removeAttribute('data-src'); v.src = s; } }
          v.muted = true;
          try { var p = v.play(); if (p && p.catch) p.catch(function () { /* превью необязательно */ }); } catch (er) { /* noop */ }
          li.classList.add('is-previewing');
        }));
        offs.push(u.on(li, 'pointerleave', function () { li.classList.remove('is-previewing'); try { v.pause(); } catch (er) { /* noop */ } }));
      });
      offs.push(u.on(d, 'visibilitychange', function () { if (d.hidden) stopPreviews(); }));

      /* ---------- Узнаём размеры фото до показа: крупные плитки чётким кадрам ---------- */
      function probe() {
        var pend = list.filter(function (it) { return it.kind === 'image' && !dims[it.url]; });
        if (!pend.length) return;
        var left = pend.length, done = false;
        function fin() {
          if (done || !alive) return;
          done = true;
          var L = layout(list, state.filter, state.pages, colsNow());
          if (L.key === cur.key) return;
          var visible = cur.shown.some(function (it) { var li = tiles[it.i]; return li && li.classList.contains('is-in'); });
          apply(visible);
        }
        pend.forEach(function (it) {
          var im = new Image();
          im.decoding = 'async';
          im.onload = function () { dims[it.url] = { w: im.naturalWidth, h: im.naturalHeight }; if (--left <= 0) fin(); };
          im.onerror = function () { dims[it.url] = { w: 0, h: 0 }; if (--left <= 0) fin(); };
          im.src = it.url;
        });
        later(fin, 5000);
      }
      offs.push(u.inView(el, probe, { rootMargin: '1200px 0px 1200px 0px' }));

      /* ---------- Колонки при смене ширины, индикатор при смене шрифтов ---------- */
      if (w.matchMedia) {
        [MQ4, MQ3].forEach(function (q) {
          var mq = w.matchMedia(q);
          var fn = function () { if (colsNow() !== cols) { apply(true); moveInd(false); } };
          if (mq.addEventListener) { mq.addEventListener('change', fn); offs.push(function () { mq.removeEventListener('change', fn); }); }
          else if (mq.addListener) { mq.addListener(fn); offs.push(function () { mq.removeListener(fn); }); }
        });
      }
      if (ind) {
        offs.push(u.on(w, 'resize', u.rafThrottle(function () { if (alive) moveInd(false); })));
        if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (alive) moveInd(false); });
        later(function () { moveInd(false); }, 600);
        moveInd(false);
      }

      return function cleanup() {
        alive = false;
        anims.splice(0).forEach(function (a) { try { a.cancel(); } catch (e) { /* noop */ } });
        leaving.slice().forEach(hideTile);
        timers.splice(0).forEach(clearTimeout);
        offs.splice(0).forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        vids.forEach(function (v) {
          try { v.pause(); } catch (e) { /* noop */ }
          if (v.getAttribute('src')) { v.removeAttribute('src'); try { v.load(); } catch (e) { /* noop */ } }
        });
      };
    }
  };

  /* Для проверки раскладки из консоли/тестов */
  NH.sections.gallery._pack = pack;
})(window, document, window.NH);
