/* =========================================================================
   Новые Горизонты · подвал сайта (владелец: contacts)
   Логотип, слоган, разделы, контакты, соцсети, документы, «Настройки cookie»,
   блок онлайн-оплаты, сведения о владельце сайта (ст. 10 Закона № 149-ФЗ),
   сноска про Meta, возрастная маркировка, © и большая надпись-горизонт.
   Работает и на юридических страницах: ссылки строятся через ctx.link / NH.root.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  NH.sections = NH.sections || {};

  var SOC = {
    telegram: { icon: 'telegram', label: 'Telegram' },
    vk: { icon: 'vk', label: 'ВКонтакте' },
    max: { icon: 'max', label: 'MAX' },
    whatsapp: { icon: 'whatsapp', label: 'WhatsApp' },
    instagram: { icon: 'camera', label: 'Instagram*' },
    rutube: { icon: 'rutube', label: 'Rutube' },
    phone: { icon: 'phone', label: 'Телефон' },
    email: { icon: 'mail', label: 'Эл. почта' },
    link: { icon: 'link', label: 'Ссылка' }
  };
  var DOCS = [
    { id: 'privacy', file: 'privacy.html', title: 'Политика обработки персональных данных' },
    { id: 'consent', file: 'consent.html', title: 'Согласие на обработку персональных данных' },
    { id: 'consentPublic', file: 'consent-public.html', title: 'Согласие на распространение персональных данных' },
    { id: 'cookies', file: 'cookies.html', title: 'Политика использования файлов cookie' },
    { id: 'terms', file: 'terms.html', title: 'Пользовательское соглашение' }
  ];
  var META_NOTE = '* Instagram принадлежит компании Meta Platforms Inc., деятельность которой признана экстремистской и запрещена на территории Российской Федерации.';
  var NOT_OFFER = 'Информация на сайте носит справочный характер и не является публичной офертой (ст. 437 ГК РФ).';

  function str(v) { return v == null ? '' : String(v).trim(); }
  /** Иконка; если в наборе её нет (например, card до обновления icons.js), берём запасную. */
  function ic(name, fb, opts) {
    if (!NH.icon) return '';
    var n = (NH.ICONS && !NH.ICONS[name] && fb) ? fb : name;
    return NH.icon(n, opts);
  }
  function validEmail(e) { e = str(e); return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e) && e.indexOf('ваш-домен') < 0 ? e : ''; }
  function ext(href) { return /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''; }
  function isPh(key, val) {
    if (NH.legal && typeof NH.legal.isPlaceholder === 'function') { try { return NH.legal.isPlaceholder(key, val); } catch (e) { /* ниже */ } }
    var s = str(val);
    if (!s) return true;
    if (key === 'inn' || key === 'ogrn' || key === 'kpp') return /^0+$/.test(s.replace(/\D+/g, '') || '0');
    return /фамилия\s+имя\s+отчество|ваш-домен|укажите|заполните/i.test(s);
  }
  function ogrnLabel(c) {
    if (NH.legal && typeof NH.legal.ogrnLabel === 'function') { try { return NH.legal.ogrnLabel(c); } catch (e) { /* ниже */ } }
    var t = str(u.get(c, 'legal.entityType', '')).toLowerCase(), dg = u.digits(u.get(c, 'legal.ogrn', ''));
    if (t === 'ип' || dg.length === 15) return 'ОГРНИП';
    if (t === 'ооо' || dg.length === 13) return 'ОГРН';
    return 'ОГРН/ОГРНИП';
  }

  function socialHref(s) {
    var url = str(s.url);
    if (!url) return '';
    if (s.type === 'phone' && !/^tel:/i.test(url)) return u.digits(url).length >= 10 ? u.phoneHref(url) : '';
    if (s.type === 'email' && !/^mailto:/i.test(url)) return validEmail(url) ? 'mailto:' + url : '';
    if (s.type === 'telegram' && /^@\w{3,}$/.test(url)) url = 'https://t.me/' + url.slice(1);
    if (/^(www\.|t\.me\/|vk\.(com|ru)\/|rutube\.ru\/|max\.ru\/|wa\.me\/|instagram\.com\/)/i.test(url)) url = 'https://' + url;
    var h = u.safeHref(url);
    return h === '#' ? '' : h;
  }
  function socials(c) {
    var meta = u.get(c, 'legal.metaDisclaimer', true) !== false, list = u.get(c, 'contacts.socials', []);
    return (Array.isArray(list) ? list : []).map(function (s) {
      if (!s) return null;
      var m = SOC[s.type] || SOC.link, href = socialHref(s);
      if (!href) return null;
      var label = str(s.label) || m.label;
      if (s.type === 'instagram' && meta && label.indexOf('*') < 0) label += '*';
      return { type: SOC[s.type] ? s.type : 'link', icon: m.icon, label: label, href: href };
    }).filter(Boolean);
  }

  function docs() {
    return [{ title: 'Конфиденциальность демоверсии', href: (NH.root || '') + 'privacy.html', file: 'privacy.html' }];
  }
  /** Пункты меню по контенту (без проверки загруженных модулей секций). */
  function navFromContent(c, ctx) {
    var L = c.layout || {}, hidden = Array.isArray(L.hidden) ? L.hidden : [], S = c.sections || {};
    return (Array.isArray(L.order) ? L.order : []).filter(function (id) {
      return hidden.indexOf(id) < 0 && S[id] && S[id].enabled !== false && str(S[id].menuTitle);
    }).map(function (id) { return { id: id, title: str(S[id].menuTitle), href: ctx.link('#' + id) }; });
  }
  function currentFile() { var p = (w.location && w.location.pathname) || ''; return decodeURIComponent(p.split('/').pop() || ''); }

  /* ---------- Части разметки ---------- */
  function logoHTML(c, ctx) {
    var brand = c.brand || {}, name = str(brand.name), src = brand.logo && NH.media ? NH.media.url(brand.logo) : '';
    var href = (ctx && ctx.page === 'home') || NH.page === 'home' ? '#main' : (NH.root || '') + 'index.html';
    var inner;
    if (src) inner = '<img class="ft-logo__img" src="' + u.esc(src) + '" alt="' + u.esc(name || 'Логотип') + '" loading="lazy" decoding="async">';
    else if (typeof NH.logo === 'function') {
      try { inner = NH.logo({ variant: 'full', cls: 'ft-logo__art', name: name || undefined, descriptor: str(brand.descriptor) }); } catch (e) { inner = ''; }
    }
    if (!inner) inner = '<span class="ft-logo__name">' + u.esc(name || 'Новые Горизонты') + '</span>';
    return '<a class="ft-logo" href="' + u.esc(href) + '" aria-label="' + u.esc((name || 'Новые Горизонты') + ': на главную') + '">' + inner + '</a>';
  }

  function contactsHTML(c, ctx) {
    var ct = c.contacts || {}, out = '';
    var phones = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (p) { return p && u.digits(p.number).length >= 10; });
    if (str(ct.address) || str(ct.place)) {
      out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('map-pin') + '</span><span class="ft-ci__txt">' +
        (str(ct.address) ? '<a class="ft-a" href="' + u.esc(ctx.link('#contacts')) + '">' + u.esc(ct.address) + '</a>' : '') +
        (str(ct.place) ? '<small>' + u.esc(ct.place) + '</small>' : '') + '</span></li>';
    }
    phones.forEach(function (p) {
      out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('phone') + '</span><span class="ft-ci__txt">' +
        '<a class="ft-a ft-a--strong" href="' + u.esc(u.phoneHref(p.number)) + '">' + u.esc(u.formatPhone(p.number)) + '</a>' +
        (str(p.label) ? '<small>' + u.esc(p.label) + '</small>' : '') + '</span></li>';
    });
    var mail = validEmail(ct.email);
    if (mail) out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('mail') + '</span><span class="ft-ci__txt"><a class="ft-a" href="mailto:' + u.esc(mail) + '">' + u.esc(mail) + '</a></span></li>';
    if (str(ct.hours)) out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('clock') + '</span><span class="ft-ci__txt"><span>' + u.nl2br(ct.hours) + '</span></span></li>';
    var bk = ct.booking || {}, bh = str(bk.url) ? u.safeHref(bk.url) : '';
    if (bh && bh !== '#') out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('calendar-check') + '</span><span class="ft-ci__txt"><a class="ft-a ft-a--accent" href="' + u.esc(bh) + '"' + ext(bh) + '>' + u.esc(str(bk.label) || 'Онлайн-запись') + ic('arrow-up-right', null, { cls: 'ft-a__go' }) + '</a></span></li>';
    return out ? '<ul class="ft-contacts">' + out + '</ul>' : '';
  }

  function payHTML(c) {
    var P = c.payments || {};
    if (P.enabled !== true || P.showInFooter === false) return '';
    var methods = (Array.isArray(P.methods) ? P.methods : []).map(str).filter(Boolean);
    return '<div class="ft-pay" data-reveal="up">' +
      '<div class="ft-pay__lead"><span class="ft-pay__ic" aria-hidden="true">' + ic('card', 'ruble') + '</span>' +
        '<div class="ft-pay__txt"><strong>' + u.esc(str(P.title) || 'Онлайн-оплата') + '</strong>' +
        '<span>' + ic('lock-keyhole', 'lock', { cls: 'ft-pay__lock' }) + 'Безопасная оплата через ЮKassa</span></div></div>' +
      (methods.length ? '<ul class="ft-pay__methods" aria-label="Способы оплаты">' + methods.map(function (m) { return '<li class="ft-pay__chip">' + u.esc(m) + '</li>'; }).join('') + '</ul>' : '') +
      '<a class="ft-pay__offer" href="' + u.esc((NH.root || '') + 'offer.html') + '">' + ic('file-text') + '<span>Условия оплаты и возврата</span></a>' +
      '</div>';
  }

  function reqHTML(c) {
    var L = c.legal || {}, brand = c.brand || {};
    var type = str(L.entityType), name = str(L.name), items = [];
    var who = name ? (type && name.toLowerCase().indexOf(type.toLowerCase()) !== 0 ? type + ' ' + name : name) : (type ? type + ' «' + (str(brand.name) || 'Новые Горизонты') + '»' : '');
    function item(label, val, key, html) {
      if (!str(val)) return;
      var ph = isPh(key, val);
      items.push('<span class="ft-req__i' + (ph ? ' ft-req__i--ph' : '') + (/^(inn|ogrn|kpp)$/.test(key) ? ' ft-req__i--nw' : '') + '"' + (ph ? ' title="Заполните в админ-панели: Юр. информация"' : '') + '>' +
        (label ? '<span class="ft-req__k">' + label + '</span>&nbsp;' : '') + (html || u.esc(val)) + '</span>');
    }
    item('', who, 'name', '<b>' + u.esc(who) + '</b>');
    item('ИНН', L.inn, 'inn');
    item(ogrnLabel(c), L.ogrn, 'ogrn');
    if (str(L.kpp) && !isPh('kpp', L.kpp)) item('КПП', L.kpp, 'kpp');
    item('Адрес:', L.address, 'address');
    var mail = validEmail(L.email);
    item('E-mail:', L.email, 'email', mail ? '<a class="ft-a" href="mailto:' + u.esc(mail) + '">' + u.esc(mail) + '</a>' : '');
    if (!items.length) return '';
    return '<section class="ft-req" aria-label="Сведения о владельце сайта"><h2 class="ft-h ft-h--sm">Сведения о владельце сайта</h2>' +
      '<p class="ft-req__list">' + items.join('<span class="ft-req__sep" aria-hidden="true">·</span>') + '</p></section>';
  }

  function notesHTML(c, hasInsta) {
    var L = c.legal || {}, notes = [];
    if (u.get(c, 'payments.enabled', false) === true) {
      notes.push('<p class="ft-note ft-note--offer">Условия оплаты и возврата: <a class="ft-a ft-a--u" href="' + u.esc((NH.root || '') + 'offer.html') + '">договор-оферта</a>.</p>');
    } else if (L.notOffer !== false) {
      notes.push('<p class="ft-note">' + u.esc(NOT_OFFER) + '</p>');
    }
    if (str(L.footerNote)) notes.push('<p class="ft-note">' + u.nl2br(L.footerNote) + '</p>');
    if (str(L.rknNumber)) notes.push('<p class="ft-note">Регистрационный номер в реестре операторов персональных данных: ' + u.esc(L.rknNumber) + '.</p>');
    if (hasInsta) notes.push('<p class="ft-note ft-note--meta">' + u.esc(META_NOTE) + '</p>');
    return notes.length ? '<div class="ft-notes">' + notes.join('') + '</div>' : '';
  }

  /** Большая надпись: буквы поднимаются из-за линии горизонта, ниже отражение в воде. */
  function markHTML(name) {
    var i = 0, words = String(name).split(/\s+/).filter(Boolean);
    var letters = words.map(function (wd) {
      var h = '';
      Array.prototype.forEach.call(wd, function (ch) { h += '<span class="ft-mark__ch" style="--i:' + (i++) + '">' + u.esc(ch) + '</span>'; });
      return '<span class="ft-mark__w">' + h + '</span>';
    }).join('<span class="ft-mark__sp"> </span>');
    return '<div class="ft-mark' + (words.length > 1 ? ' ft-mark--multi' : '') + '" aria-hidden="true" style="--n:' + i + '">' +
      '<div class="ft-mark__clip"><span class="ft-mark__sun"></span><div class="ft-mark__word">' + letters + '</div></div>' +
      '<span class="ft-mark__line"></span>' +
      '<div class="ft-mark__refl"><div class="ft-mark__word">' + letters + '</div></div>' +
      '</div>';
  }

  /* ---------- Отрисовка ---------- */
  function render(data, ctx) {
    data = data || {};
    ctx = ctx || {};
    var c = ctx.content || (NH.store && NH.store.content) || NH.DEFAULTS || {};
    if (typeof ctx.link !== 'function') ctx.link = function (h) { return (NH.page === 'home' ? '' : (NH.root || '') + 'index.html') + h; };
    var brand = c.brand || {}, ct = c.contacts || {}, L = c.legal || {};
    var nav = Array.isArray(ctx.nav) ? ctx.nav : [];
    if (!nav.length && NH.page !== 'home') nav = navFromContent(c, ctx);   // на юр. страницах модули секций не загружены
    var soc = socials(c), hasInsta = soc.some(function (s) { return s.type === 'instagram'; });
    var slogan = str(data.text) || str(brand.slogan);
    var phones = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (p) { return p && u.digits(p.number).length >= 10; });
    var leadHref = NH.lead ? '#lead' : ctx.link('#contacts');
    var cur = currentFile();

    // бренд
    var brandCol = '<div class="ft-brand" data-reveal="up">' + logoHTML(c, ctx) +
      (slogan ? '<p class="ft-slogan">' + u.esc(slogan) + '</p>' : '') +
      '<div class="ft-cta">' +
        '<a class="btn btn--primary btn--sm ft-cta__btn" href="' + u.esc(leadHref) + '">' + ic('send') + '<span>Контакты</span></a>' +
        (phones[0] ? '<a class="ft-cta__tel" href="' + u.esc(u.phoneHref(phones[0].number)) + '">' + u.esc(u.formatPhone(phones[0].number)) + '</a>' : '') +
      '</div>' +
      (soc.length ? '<ul class="ft-socials" aria-label="Мессенджеры и соцсети">' + soc.map(function (s) {
        return '<li><a class="ft-soc ft-soc--' + s.type + '" href="' + u.esc(s.href) + '"' + ext(s.href) + '>' +
          '<span class="ft-soc__ic" aria-hidden="true">' + ic(s.icon) + '</span><span>' + u.esc(s.label) + '</span></a></li>';
      }).join('') + '</ul>' : '') +
      '</div>';

    // колонки
    var navCol = nav.length ? '<nav class="ft-col ft-col--nav" aria-labelledby="ft-h-nav" data-reveal="up" data-reveal-delay="60"><h2 class="ft-h" id="ft-h-nav">Разделы</h2><ul class="ft-list">' +
      nav.map(function (n) { return '<li><a class="ft-a ft-a--nav" href="' + u.esc(n.href) + '">' + u.esc(n.title) + '</a></li>'; }).join('') + '</ul></nav>' : '';
    var cts = contactsHTML(c, ctx);
    var ctCol = cts ? '<div class="ft-col ft-col--contacts" data-reveal="up" data-reveal-delay="120"><h2 class="ft-h">Контакты</h2>' + cts + '</div>' : '';
    var dl = docs(c);
    var docCol = '<div class="ft-col ft-col--docs" data-reveal="up" data-reveal-delay="180"><h2 class="ft-h">Документы</h2>' +
      (dl.length ? '<ul class="ft-list ft-list--docs">' + dl.map(function (x) {
        var here = x.file && cur === x.file;
        return '<li><a class="ft-a ft-a--doc" href="' + u.esc(u.safeHref(x.href)) + '"' + (here ? ' aria-current="page"' : '') + '>' + u.esc(x.title) + '</a></li>';
      }).join('') + '</ul>' : '') +
      '</div>';

    // низ
    var year = new Date().getFullYear(), since = parseInt(brand.since, 10);
    var years = since && since < year ? since + '–' + year : String(year);
    var dev = data.developer || {}, devText = str(dev.text), devUrl = str(dev.url) ? u.safeHref(dev.url) : '';
    var age = str(L.ageMark);
    var bottom = '<div class="ft-bottom">' +
      '<div class="ft-bottom__start">' +
        (age ? '<span class="ft-age" role="img" aria-label="Возрастная категория ' + u.esc(age) + '">' + u.esc(age) + '</span>' : '') +
        '<p class="ft-copy">© ' + years + ' ' + u.esc(str(brand.name) || 'Новые Горизонты') + '. Все права защищены.</p>' +
      '</div>' +
      (devText ? '<p class="ft-dev">' + (devUrl && devUrl !== '#' ? '<a class="ft-a" href="' + u.esc(devUrl) + '"' + ext(devUrl) + '>' + u.esc(devText) + '</a>' : u.esc(devText)) + '</p>' : '') +
      '</div>';

    return '<div class="ft-aura" aria-hidden="true"></div>' +
      '<div class="container ft-wrap">' +
        '<span class="ft-topline" aria-hidden="true"></span>' +
        '<div class="ft-top ft-top--s' + [navCol, ctCol, docCol].filter(Boolean).length + '">' + brandCol + navCol + ctCol + docCol + '</div>' +
        payHTML(c) +
        '<div class="ft-legal">' + reqHTML(c) + notesHTML(c, hasInsta) + '</div>' +
        bottom +
      '</div>' +
      markHTML(str(brand.name) || 'Новые Горизонты');
  }

  /* ---------- Поведение ---------- */
  function sig(c) {
    // то, от чего зависит подвал, но что не входит в «глобальную» подпись движка
    return JSON.stringify([c.payments, u.get(c, 'legal.kpp', ''), u.get(c, 'legal.rknNumber', ''), u.get(c, 'legal.docs', null),
      NH.render && NH.render.nav ? NH.render.nav(c).map(function (n) { return n.title + n.href; }) : '']);
  }

  function mount(el, data, ctx) {
    var offs = [], ro = null, raf = 0;
    function add(f) { if (typeof f === 'function') offs.push(f); }
    var mark = el.querySelector('.ft-mark');

    // подгонка надписи под ширину
    function fit() {
      raf = 0;
      if (!mark) return;
      var word = mark.querySelector('.ft-mark__clip .ft-mark__word');
      if (!word) return;
      var cs = getComputedStyle(mark), avail = mark.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      if (avail <= 0) return;
      mark.style.setProperty('--ft-fs', '100px');
      var wd = word.getBoundingClientRect().width;
      if (!wd) return;
      var fs = Math.max(28, Math.min(300, avail / wd * 100 * 0.995));
      mark.style.setProperty('--ft-fs', fs.toFixed(2) + 'px');
      mark.classList.add('is-fit');
    }
    function schedule() { if (!raf) raf = w.requestAnimationFrame(fit); }
    if (mark) {
      fit();
      if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (el.contains(mark)) schedule(); });
      if ('ResizeObserver' in w) { ro = new ResizeObserver(schedule); ro.observe(mark); }
      else add(u.on(w, 'resize', u.debounce(schedule, 120)));
      mark.classList.add('is-armed');
      add(u.inView(mark, function () { mark.classList.add('is-in'); }, { threshold: 0.2, rootMargin: '0px' }));
      add(u.inView(mark, function (en) { mark.classList.toggle('is-live', !!en.isIntersecting); }, { once: false, both: true, rootMargin: '40px 0px' }));
      // отсвет за курсором (только мышь)
      if (NH.motion === 'full' && !u.isTouch()) {
        add(u.on(mark, 'pointermove', u.rafThrottle(function (e) {
          var r = mark.getBoundingClientRect(); if (!r.width) return;
          mark.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
          mark.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
        })));
        add(u.on(mark, 'pointerleave', function () { mark.style.removeProperty('--mx'); mark.style.removeProperty('--my'); }));
      }
    }

    // «Настройки cookie»: если модуль cookie не загружен, ведём на страницу политики
    add(u.delegate(el, 'click', '[data-cookie-settings]', function (e) {
      if (NH.cookies && typeof NH.cookies.open === 'function') return;
      e.preventDefault();
      w.location.href = (NH.root || '') + 'cookies.html';
    }));

    // предпросмотр: перерисовать подвал, если изменилось то, что движок не отслеживает
    if (NH.isPreview && NH.render && NH.render.section) {
      var s0 = sig((ctx && ctx.content) || NH.store.content || {});
      add(NH.on('preview', function (c) {
        if (sig(c || {}) !== s0) setTimeout(function () { NH.render.section('footer'); }, 0);
      }));
    }

    return function cleanup() {
      if (raf) w.cancelAnimationFrame(raf);
      if (ro) { try { ro.disconnect(); } catch (e) { /* noop */ } }
      offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      offs = [];
    };
  }

  NH.sections.footer = { render: render, mount: mount };
})(window, document, window.NH);
