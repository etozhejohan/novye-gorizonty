/* =========================================================================
   Новые Горизонты · секция «Вопросы и ответы» (faq) · владелец: steps

   Доступный аккордеон: <button aria-expanded aria-controls> внутри <h3>,
   ответ в role="region" aria-labelledby. Плавная высота без замеров
   (grid-template-rows 0fr → 1fr), иконка «+» превращается в «×».
   Поиск по вопросам и ответам (ё = е, подсветка совпадений, счётчик в
   aria-live), стрелки ↑/↓/Home/End между вопросами.
   Микроразметка FAQPage: один <script id="nh-faq-jsonld"> в <head>,
   обновляется при каждом монтировании и удаляется в очистке.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var LD_ID = 'nh-faq-jsonld';
  var SEARCH_FROM = 5;   // поле поиска появляется, когда вопросов не меньше

  function str(v) { return v == null ? '' : String(v).trim(); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function cleanItems(data) {
    return (Array.isArray(data && data.items) ? data.items : [])
      .filter(function (it) { return it && str(it.q); })
      .map(function (it) { return { q: str(it.q), a: str(it.a) }; });
  }
  /** Нормализация для поиска: регистр и ё → е (длина строки сохраняется). */
  function norm(s) { return String(s || '').toLowerCase().replace(/ё/g, 'е'); }

  /** Текст с подсветкой совпадений (<mark>), всё экранируется. */
  function highlight(text, q, multiline) {
    var conv = multiline ? u.nl2br : u.esc;
    if (!q) return conv(text);
    var low = norm(text);
    if (low.length !== text.length) return conv(text);
    var out = '', pos = 0, i, n = 0;
    while ((i = low.indexOf(q, pos)) > -1 && n < 50) {
      out += conv(text.slice(pos, i)) + '<mark class="faq-mark">' + conv(text.slice(i, i + q.length)) + '</mark>';
      pos = i + q.length; n++;
    }
    return out + conv(text.slice(pos));
  }

  /* ---------- Микроразметка FAQPage ---------- */
  function setJsonLd(items) {
    var el = d.getElementById(LD_ID);
    var list = items.filter(function (it) { return it.q && it.a; });
    if (!list.length) { if (el) el.remove(); return; }
    if (!el) { el = d.createElement('script'); el.type = 'application/ld+json'; el.id = LD_ID; d.head.appendChild(el); }
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: list.map(function (it) {
        return { '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a.replace(/\s+/g, ' ') } };
      })
    }).replace(/</g, '\\u003c');
  }

  /* ---------- Разметка ---------- */
  function contactBits(c) {
    var ct = (c && c.contacts) || {};
    var phone = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (p) { return p && str(p.number); })[0];
    var tgs = (Array.isArray(ct.socials) ? ct.socials : []).filter(function (s) { return s && s.type === 'telegram' && str(s.url); });
    var tg = tgs.filter(function (s) { return /написат/i.test(s.label || ''); })[0] || tgs[0];
    return { phone: phone, tg: tg };
  }

  function askHTML(c) {
    var b = contactBits(c), links = '';
    if (b.phone) links += '<a class="faq-ask__link" href="' + u.esc(u.phoneHref(b.phone.number)) + '">' + NH.icon('phone') + '<span>' + u.esc(u.formatPhone(b.phone.number)) + '</span></a>';
    if (b.tg) links += '<a class="faq-ask__link" href="' + u.esc(u.safeHref(b.tg.url)) + '" target="_blank" rel="noopener">' + NH.icon('telegram') + '<span>Telegram</span></a>';
    return '<div class="faq-ask" data-reveal="up" data-reveal-delay="160">' +
      '<span class="faq-ask__glow" aria-hidden="true"></span>' +
      '<div class="faq-ask__top">' +
        '<span class="faq-ask__icon" aria-hidden="true">' + NH.icon('message') + '</span>' +
        '<div><p class="faq-ask__title">Не нашли ответ?</p><p class="faq-ask__text">Спросите нас напрямую: подскажем и поможем выбрать программу.</p></div>' +
      '</div>' +
      '<div class="faq-ask__actions">' +
        '<a class="btn btn--primary faq-ask__btn" href="#contacts" data-magnetic="0.2">' + NH.icon('send') + '<span>Контакты</span></a>' +
        (links ? '<div class="faq-ask__links">' + links + '</div>' : '') +
      '</div>' +
    '</div>';
  }

  function itemHTML(it, i, open) {
    var qid = 'faq-q-' + (i + 1), aid = 'faq-a-' + (i + 1);
    return '<div class="faq-item' + (open ? ' is-open' : '') + '" data-faq-i="' + i + '" style="--i:' + i + '" data-reveal="up">' +
      '<h3 class="faq-q">' +
        '<button type="button" class="faq-btn" id="' + qid + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="' + aid + '">' +
          '<span class="faq-num" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '<span class="faq-btn__text">' + u.esc(it.q) + '</span>' +
          '<span class="faq-ico" aria-hidden="true"><i></i><i></i></span>' +
        '</button>' +
      '</h3>' +
      '<div class="faq-a" id="' + aid + '" role="region" aria-labelledby="' + qid + '">' +
        '<div class="faq-a__clip"><div class="faq-a__body">' +
          (it.a ? '<p>' + u.nl2br(it.a) + '</p>' : '<p class="faq-a__empty">Ответ скоро появится.</p>') +
        '</div></div>' +
      '</div>' +
    '</div>';
  }

  NH.sections.faq = {
    render: function (data, ctx) {
      data = data || {};
      var items = cleanItems(data), title = str(data.title), sub = str(data.subtitle);
      var search = items.length >= SEARCH_FROM;
      var head = '<div class="faq-head">' +
        (str(data.eyebrow) ? '<span class="eyebrow" data-reveal="up">' + u.esc(data.eyebrow) + '</span>' : '') +
        (title
          ? '<h2 class="title faq-title" id="faq-title" data-split="words">' + u.esc(title) + '</h2>'
          : '<h2 class="visually-hidden" id="faq-title">Вопросы и ответы</h2>') +
        (sub ? '<p class="lead faq-lead" data-reveal="up" data-reveal-delay="100">' + u.esc(sub) + '</p>' : '') +
        (search
          ? '<div class="faq-search" role="search" data-reveal="up" data-reveal-delay="140">' +
              '<label class="visually-hidden" for="faq-search-input">Поиск по вопросам</label>' +
              '<span class="faq-search__icon" aria-hidden="true">' + NH.icon('search') + '</span>' +
              '<input class="faq-search__input" id="faq-search-input" type="search" placeholder="Например: возраст, погода" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-describedby="faq-status">' +
              '<button type="button" class="faq-search__clear" aria-label="Очистить поиск" hidden>' + NH.icon('x') + '</button>' +
            '</div>' +
            '<p class="faq-status" id="faq-status" role="status" aria-live="polite"></p>'
          : '') +
      '</div>';

      var bg = '<div class="faq-bg" aria-hidden="true"><span class="faq-bg__q">?</span><span class="faq-bg__orb faq-bg__orb--1"></span><span class="faq-bg__orb faq-bg__orb--2"></span></div>';

      if (!items.length) {
        return bg + '<div class="container">' + head.replace('class="faq-head"', 'class="faq-head faq-head--solo"') +
          (ctx && ctx.preview ? '<div class="empty-state">' + NH.icon('help') + '<p>Добавьте вопросы в админ-панели, и здесь появится список.</p></div>' : '') +
        '</div>';
      }
      var openFirst = data.openFirst !== false;
      return bg + '<div class="container">' +
        '<div class="faq-grid">' +
          '<div class="faq-side">' + head + askHTML(ctx && ctx.content) + '</div>' +
          '<div class="faq-list" data-reveal-stagger="70">' +
            items.map(function (it, i) { return itemHTML(it, i, openFirst && i === 0); }).join('') +
            '<div class="faq-empty" hidden>' +
              '<span class="faq-empty__icon" aria-hidden="true">' + NH.icon('search') + '</span>' +
              '<p class="faq-empty__title">Ничего не нашлось</p>' +
              '<p class="faq-empty__text">Попробуйте другое слово или задайте вопрос нам, ответим лично.</p>' +
              '<div class="btn-row"><button type="button" class="btn btn--ghost btn--sm" data-faq-reset>Сбросить поиск</button><a class="btn btn--primary btn--sm" href="#contacts">Контакты</a></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    },

    mount: function (el, data, ctx) {
      var items = cleanItems(data || {});
      setJsonLd(items);
      var offs = [];
      function cleanup() {
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        offs = [];
        var ld = d.getElementById(LD_ID);
        if (ld) ld.remove();
      }
      var list = el.querySelector('.faq-list');
      if (!list) return cleanup;

      var rows = u.qsa('.faq-item', list);
      var input = el.querySelector('.faq-search__input');
      var clearBtn = el.querySelector('.faq-search__clear');
      var status = el.querySelector('.faq-status');
      var empty = list.querySelector('.faq-empty');
      var query = '', snapshot = null, timer = 0;

      function setOpen(row, open) {
        if (!row) return;
        var btn = row.querySelector('.faq-btn');
        row.classList.toggle('is-open', open);
        if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      function isOpen(row) { return row.classList.contains('is-open'); }
      function visibleBtns() { return rows.filter(function (r) { return !r.hidden; }).map(function (r) { return r.querySelector('.faq-btn'); }); }

      /* Клик по вопросу */
      offs.push(u.delegate(list, 'click', '.faq-btn', function (e, btn) {
        var row = btn.closest('.faq-item');
        setOpen(row, !isOpen(row));
        if (isOpen(row) && NH.motion === 'full') {
          row.classList.remove('is-flash'); void row.offsetWidth; row.classList.add('is-flash');
        }
      }));
      /* Стрелки между вопросами (рекомендация WAI-ARIA для аккордеона) */
      offs.push(u.delegate(list, 'keydown', '.faq-btn', function (e, btn) {
        var k = e.key, all = visibleBtns(), i = all.indexOf(btn), to = null;
        if (k === 'ArrowDown') to = all[(i + 1) % all.length];
        else if (k === 'ArrowUp') to = all[(i - 1 + all.length) % all.length];
        else if (k === 'Home') to = all[0];
        else if (k === 'End') to = all[all.length - 1];
        if (to) { e.preventDefault(); to.focus(); }
      }));

      /* ---------- Поиск ---------- */
      function apply() {
        var q = norm(input ? input.value : '').replace(/\s+/g, ' ').trim();
        if (q === query) return;
        if (q && !query) snapshot = rows.map(isOpen);       // запомнить, что было раскрыто до поиска
        query = q;
        var found = 0;
        rows.forEach(function (row, i) {
          var it = items[i] || { q: '', a: '' };
          var inQ = !q || norm(it.q).indexOf(q) > -1, inA = !!q && norm(it.a).indexOf(q) > -1;
          var show = !q || inQ || inA;
          var wasHidden = row.hidden;
          row.hidden = !show;
          if (show) {
            found++;
            if (wasHidden && NH.motion !== 'off') { row.classList.remove('is-appear'); void row.offsetWidth; row.classList.add('is-appear'); }
          }
          var qt = row.querySelector('.faq-btn__text'), body = row.querySelector('.faq-a__body');
          if (qt) qt.innerHTML = highlight(it.q, q, false);
          if (body && it.a) body.innerHTML = '<p>' + highlight(it.a, q, true) + '</p>';
          if (q && inA && !inQ && q.length >= 3) setOpen(row, true);
        });
        if (!q && snapshot) { rows.forEach(function (row, i) { setOpen(row, !!snapshot[i]); }); snapshot = null; }
        if (empty) empty.hidden = !(q && !found);
        if (clearBtn) clearBtn.hidden = !q;
        if (status) status.textContent = q ? (found ? 'Нашли ' + found + ' ' + u.plural(found, ['ответ', 'ответа', 'ответов']) : 'Ничего не нашлось') : '';
        el.classList.toggle('is-searching', !!q);
      }
      function reset(focus) {
        if (!input) return;
        input.value = '';
        apply();
        if (focus) input.focus();
      }
      if (input) {
        offs.push(u.on(input, 'input', function () { clearTimeout(timer); timer = setTimeout(apply, 120); }));
        offs.push(u.on(input, 'search', function () { clearTimeout(timer); apply(); }));
        offs.push(u.on(input, 'keydown', function (e) {
          if (e.key === 'Escape' && input.value) { e.preventDefault(); e.stopPropagation(); reset(true); }
          else if (e.key === 'Enter') { e.preventDefault(); clearTimeout(timer); apply(); }
          else if (e.key === 'ArrowDown') { var b = visibleBtns()[0]; if (b) { e.preventDefault(); b.focus(); } }
        }));
        offs.push(function () { clearTimeout(timer); });
      }
      if (clearBtn) offs.push(u.on(clearBtn, 'click', function () { reset(true); }));
      offs.push(u.delegate(el, 'click', '[data-faq-reset]', function () { reset(true); }));

      return cleanup;
    }
  };
})(window, document, window.NH);
