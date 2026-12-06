/* =========================================================================
   Новые Горизонты · разбор ссылок на видео (владелец: videos)
   Используется сайтом (плеер, секция «Видео») и админкой (проверка ссылки).

   NH.video.parse(url) → null | {
     provider: 'rutube' | 'vk' | 'youtube' | 'dzen' | 'file',
     type:     'embed' | 'file',
     id:       ID ролика у площадки (для файла: исходная ссылка),
     embedUrl: адрес для <iframe> без автозапуска (для файла: адрес самого файла),
     thumb:    всегда '' (внешние превью не запрашиваем: 152-ФЗ, без сторонних запросов),
     label:    'Rutube' | 'VK Видео' | 'YouTube' | 'Дзен' | 'Видеофайл',
     url:      очищенная исходная ссылка,
     hint:     подсказка для админки ('' если всё в порядке),
     start:    секунда старта (если была в ссылке)
   }
   null: пустая или неподдерживаемая ссылка.

   Поддерживается:
     Rutube   rutube.ru/video/{id}/, /video/private/{id}/?p=…, /shorts/{id}, /play/embed/{id}, /live/video/{id}
     VK Видео vk.com|vk.ru|vkvideo.ru /video-123_456, /clip-123_456, ?z=video-123_456, /video_ext.php?oid=…&id=…
     YouTube  youtu.be/{id}, watch?v=, shorts/, embed/, live/ (встраивается через youtube-nocookie.com)
     Дзен     dzen.ru/video/watch/{id}, /shorts/{id}, /embed/{id}
     Файлы    .mp4 .m4v .webm .mov .ogv, uploads/…, idb:…, blob:
   Можно вставить и целиком HTML-код встраивания <iframe src="…">.

   NH.video.embedSrc(parsed, {autoplay, color}) → адрес iframe с параметрами запуска.
   NH.video.label(provider) → название площадки.
   ========================================================================= */
(function (w) {
  'use strict';
  var NH = w.NH = w.NH || {};
  var V = NH.video = NH.video || {};

  var LABELS = { rutube: 'Rutube', vk: 'VK Видео', youtube: 'YouTube', dzen: 'Дзен', file: 'Видеофайл' };
  var VIDEO_EXT = /\.(mp4|m4v|webm|mov|ogv)$/i;
  var IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif|svg|bmp|ico|heic)$/i;
  var KNOWN_HOST = /^(?:www\.|m\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com|rutube\.ru|vk\.com|vk\.ru|vkvideo\.ru|dzen\.ru|zen\.yandex\.ru)(?:[\/?#:]|$)/i;
  var HAS_SCHEME = /^[a-z][a-z0-9+.\-]*:/i;

  function str(v) { return v == null ? '' : String(v); }
  function dec(s) { try { return decodeURIComponent(s.replace(/\+/g, ' ')); } catch (e) { return s; } }
  function hostIs(host, domain) { return host === domain || host.slice(-(domain.length + 1)) === '.' + domain; }

  /** Очистка ввода: пробелы, кавычки, <…>, код <iframe>, ссылки без протокола. */
  function clean(input) {
    var s = str(input).replace(/^[\s ﻿]+|[\s ﻿]+$/g, '');
    if (!s) return '';
    if (/<iframe/i.test(s)) {
      var m = /\ssrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(s);
      s = m ? (m[1] || m[2] || m[3] || '') : '';
      s = s.replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#0*39;/g, "'").trim();
    }
    s = s.replace(/^<(.*)>$/, '$1').replace(/^["'](.*)["']$/, '$1').trim();
    if (s.indexOf('//') === 0) s = 'https:' + s;
    else if (KNOWN_HOST.test(s)) s = 'https://' + s;
    return s;
  }

  /** Разбор абсолютной ссылки на части; параметры запроса без прототипа. */
  function splitUrl(s) {
    var m = /^([a-z][a-z0-9+.\-]*):\/\/([^\/?#\s]*)([^?#\s]*)(\?[^#\s]*)?(#\S*)?$/i.exec(s);
    if (!m) return null;
    var host = m[2].replace(/^[^@]*@/, '').replace(/:\d+$/, '').replace(/\.$/, '').toLowerCase();
    return { scheme: m[1].toLowerCase(), host: host, path: m[3] || '/', q: query((m[4] || '').slice(1)), hash: (m[5] || '').slice(1) };
  }
  function query(qs) {
    var q = Object.create(null);
    str(qs).split('&').forEach(function (pair) {
      if (!pair) return;
      var i = pair.indexOf('=');
      var k = dec(i < 0 ? pair : pair.slice(0, i));
      if (!(k in q)) q[k] = i < 0 ? '' : dec(pair.slice(i + 1));
    });
    return q;
  }

  /** '90', '90s', '1m30s', '1h2m3s', '1:30', '1:02:03' → секунды. */
  function seconds(t) {
    t = str(t).trim().toLowerCase();
    if (!t) return 0;
    var m;
    if (/^\d+(\.\d+)?s?$/.test(t)) return Math.floor(parseFloat(t));
    if ((m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t)) && (m[1] || m[2] || m[3])) return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
    if ((m = /^(?:(\d+):)?(\d{1,2}):(\d{2})$/.exec(t))) return (+m[1] || 0) * 3600 + (+m[2]) * 60 + (+m[3]);
    return 0;
  }

  function result(provider, id, embedUrl, url, extra) {
    var r = { provider: provider, type: provider === 'file' ? 'file' : 'embed', id: id, embedUrl: embedUrl, thumb: '', label: LABELS[provider], url: url, hint: '' };
    if (extra) Object.keys(extra).forEach(function (k) { r[k] = extra[k]; });
    return r;
  }

  /* ---------- Площадки ---------- */
  function youtube(x, raw) {
    var h = x.host, id = '', m;
    if (hostIs(h, 'youtu.be')) id = x.path.split('/')[1] || '';
    else if (hostIs(h, 'youtube.com') || hostIs(h, 'youtube-nocookie.com')) {
      if (/^\/watch\/?$/i.test(x.path)) id = x.q.v || '';
      else if ((m = /^\/(?:shorts|embed|live|v|e|watch)\/([^\/?#]+)/i.exec(x.path))) id = m[1];
      else if (/^\/attribution_link/i.test(x.path) && x.q.u && x.q.u.charAt(0) === '/') return parse('https://www.youtube.com' + x.q.u);
    } else return null;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id) || id === 'videoseries') return null;
    var hq = query(x.hash);
    var start = seconds(x.q.t || x.q.start || hq.t || hq.start);
    return result('youtube', id, 'https://www.youtube-nocookie.com/embed/' + id + (start ? '?start=' + start : ''), raw, start ? { start: start } : null);
  }

  var RUTUBE_PATHS = [
    /^\/video\/private\/([0-9a-f]{32})(?:\/|$)/i,
    /^\/video\/([0-9a-f]{32})(?:\/|$)/i,
    /^\/shorts\/([0-9a-f]{32})(?:\/|$)/i,
    /^\/live\/video\/([0-9a-f]{32})(?:\/|$)/i,
    /^\/play\/embed\/([0-9a-z]+)(?:\/|$)/i,
    /^\/(?:video\/)?embed\/(\d+)(?:\/|$)/i
  ];
  function rutube(x, raw) {
    if (!hostIs(x.host, 'rutube.ru')) return null;
    var id = '', m, i;
    for (i = 0; i < RUTUBE_PATHS.length && !id; i++) if ((m = RUTUBE_PATHS[i].exec(x.path))) id = m[1].toLowerCase();
    if (!id) return null;
    var key = str(x.q.p).trim(), start = seconds(x.q.t), params = [];
    if (key) params.push('p=' + encodeURIComponent(key));
    if (start) params.push('t=' + start);
    var embed = 'https://rutube.ru/play/embed/' + id + (params.length ? (key ? '/?' : '?') + params.join('&') : '');
    var extra = {};
    if (key) extra.key = key;
    if (start) extra.start = start;
    return result('rutube', id, embed, raw, extra);
  }

  var VK_ID = /(?:^|[\/=\s])(?:video|clip)(-?\d+)_(\d+)/i;
  function vk(x, raw) {
    if (!(hostIs(x.host, 'vk.com') || hostIs(x.host, 'vk.ru') || hostIs(x.host, 'vkvideo.ru'))) return null;
    var oid = '', id = '', hash = '', m, i;
    if (/^\/video_ext\.php$/i.test(x.path)) { oid = str(x.q.oid); id = str(x.q.id); hash = str(x.q.hash); }
    else {
      var where = [x.q.z, x.q.w, x.path];
      for (i = 0; i < where.length && !id; i++) if (where[i] && (m = VK_ID.exec(where[i]))) { oid = m[1]; id = m[2]; }
    }
    if (!/^-?\d+$/.test(oid) || !/^\d+$/.test(id) || /^-?0+$/.test(oid)) return null;
    if (!/^[0-9a-z]+$/i.test(hash)) hash = '';
    var embed = 'https://vk.com/video_ext.php?oid=' + oid + '&id=' + id + (hash ? '&hash=' + hash : '') + '&hd=2';
    return result('vk', oid + '_' + id, embed, raw, hash ? { hash: hash } : null);
  }

  function dzen(x, raw) {
    if (!(hostIs(x.host, 'dzen.ru') || hostIs(x.host, 'zen.yandex.ru'))) return null;
    var m = /^\/(video\/watch|shorts|embed)\/([A-Za-z0-9_\-]+)(?:\/|$)/i.exec(x.path);
    if (!m) return null;
    var extra = m[1].toLowerCase() === 'embed' ? null : { hint: 'Если ролик не запускается, вставьте ссылку из меню Дзена «Поделиться», пункт «Встроить»' };
    return result('dzen', m[2], 'https://dzen.ru/embed/' + m[2], raw, extra);
  }

  /* ---------- Файлы ---------- */
  function fileUrl(ref) {
    if (/^idb:/i.test(ref)) return NH.media && NH.media.url ? NH.media.url(ref) : '';
    if (HAS_SCHEME.test(ref) || ref.charAt(0) === '/') return ref;
    return NH.media && NH.media.url ? NH.media.url(ref) : ref;
  }
  function asFile(s) {
    var low = s.toLowerCase();
    if (low.indexOf('idb:') === 0) return s.length > 4 ? result('file', s, fileUrl(s), s) : null;
    if (low.indexOf('blob:') === 0 || low.indexOf('data:video/') === 0) return result('file', s, s, s);
    if (HAS_SCHEME.test(s) && !/^(https?|file):/i.test(s)) return null;   // javascript:, data:text и прочее
    var path = s.replace(/[?#].*$/, '');
    if (/^(?:\.?\/)?uploads\//i.test(path) && !IMAGE_EXT.test(path)) return result('file', s, fileUrl(s), s);
    if (VIDEO_EXT.test(path)) return result('file', s, fileUrl(s), s);
    return null;
  }

  function parse(input) {
    var s = clean(input);
    if (!s || s.length > 4096) return null;
    var x = splitUrl(s);
    if (x && (x.scheme === 'http' || x.scheme === 'https')) {
      var r = youtube(x, s) || rutube(x, s) || vk(x, s) || dzen(x, s);
      if (r) return r;
    }
    return asFile(s);
  }

  /* ---------- Публичный API ---------- */
  V.providers = LABELS;
  V.label = function (provider) { return LABELS[provider] || ''; };
  V.parse = function (url) { try { return parse(url); } catch (e) { return null; } };
  V.isSupported = function (url) { return !!V.parse(url); };

  /** Адрес iframe с параметрами запуска: {autoplay: true по умолчанию, color: 'rrggbb' для Rutube}. */
  V.embedSrc = function (p, opts) {
    if (!p || !p.embedUrl) return '';
    opts = opts || {};
    var ap = opts.autoplay !== false, prm = [];
    var color = /^#?([0-9a-f]{6})$/i.exec(str(opts.color));
    switch (p.provider) {
      case 'youtube': if (ap) prm.push('autoplay=1'); prm.push('rel=0', 'playsinline=1'); break;
      case 'rutube': if (ap) prm.push('autoplay=true'); if (color) prm.push('skinColor=' + color[1].toLowerCase()); break;
      case 'vk': if (ap) prm.push('autoplay=1'); break;
      case 'dzen': prm.push('from_block=partner', 'from=zen', 'mute=0', 'autoplay=' + (ap ? 1 : 0), 'tv=0'); break;
      default: return p.embedUrl;
    }
    return prm.length ? p.embedUrl + (p.embedUrl.indexOf('?') < 0 ? '?' : '&') + prm.join('&') : p.embedUrl;
  };
})(window);
