/* =========================================================================
   Новые Горизонты · хранилище контента NH.store (владелец: ядро)
   Порядок загрузки: контент, встроенный сервером (window.__NH_CONTENT__)
   → NH.api.getContent() (сервер или localStorage в демо) → встроенные NH.DEFAULTS.
   Загруженный контент всегда накладывается на значения по умолчанию,
   поэтому новые поля из будущих версий появляются автоматически.
   ========================================================================= */
(function (w, NH) {
  'use strict';
  var u = NH.u;

  var store = NH.store = {
    content: null,
    loaded: false,
    source: 'defaults',           // 'server-inline' | 'api' | 'defaults'
    defaults: function () { return u.clone(NH.DEFAULTS || {}); },
    normalize: function (c) {
      var out = u.deepMerge(store.defaults(), u.isObj(c) ? u.clone(c) : {});
      // страховка структуры раскладки
      out.layout = out.layout || {};
      if (!Array.isArray(out.layout.order)) out.layout.order = (NH.DEFAULTS.layout || {}).order || [];
      if (!Array.isArray(out.layout.hidden)) out.layout.hidden = [];
      // секции, добавленные в новых версиях, дописываются в конец порядка
      ((NH.DEFAULTS.layout && NH.DEFAULTS.layout.order) || []).forEach(function (id) {
        if (out.layout.order.indexOf(id) < 0) out.layout.order.push(id);
      });
      return out;
    },
    init: function () {
      if (store._p) return store._p;
      store._p = new Promise(function (resolve) {
        if (u.isObj(w.__NH_CONTENT__)) { store.source = 'server-inline'; resolve(w.__NH_CONTENT__); return; }
        if (!NH.api || !NH.api.getContent) { resolve(null); return; }
        var done = false;
        var timer = setTimeout(function () { if (!done) { done = true; console.warn('[NH] контент не ответил вовремя, показываю значения по умолчанию'); resolve(null); } }, 6000);
        Promise.resolve()
          .then(function () { return NH.api.detect ? NH.api.detect() : null; })
          .then(function () { return NH.api.getContent(); })
          .then(function (c) { if (!done) { done = true; clearTimeout(timer); if (c) store.source = 'api'; resolve(c); } })
          .catch(function (e) { if (!done) { done = true; clearTimeout(timer); console.warn('[NH] не удалось загрузить контент, показываю значения по умолчанию', e); resolve(null); } });
      }).then(function (c) {
        store.content = store.normalize(c);
        return NH.media.preload(store.content).catch(function () {});
      }).then(function () {
        store.loaded = true;
        NH.emit('content', store.content);
        return store.content;
      });
      return store._p;
    },
    /** Заменить контент целиком (предпросмотр из админки). */
    set: function (c) {
      store.content = store.normalize(c);
      return NH.media.preload(store.content).catch(function () {}).then(function () { NH.emit('content', store.content); return store.content; });
    },
    get: function (path, fb) { return u.get(store.content, path, fb); }
  };
})(window, window.NH);
