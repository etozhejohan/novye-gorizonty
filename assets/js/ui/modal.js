/* =========================================================================
   Новые Горизонты · модальные окна NH.modal и уведомления NH.toast (владелец: ядро)

   var m = NH.modal.open({
     html: '<h3>…</h3>',          // содержимое (строка) или Node
     className: 'lead-modal',     // доп. класс корня
     size: 'md',                  // 'sm' | 'md' | 'lg' | 'full'
     label: 'Заявка',             // aria-label
     onOpen: function (bodyEl, close) {},
     onClose: function () {},
     closeOnBackdrop: true
   });  → { el, body, close() }
   NH.toast('Скопировано', 'success' | 'error' | 'info', 3000)
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var stack = [];

  function host() {
    var h = d.getElementById('nh-overlays');
    if (!h) { h = d.createElement('div'); h.id = 'nh-overlays'; d.body.appendChild(h); }
    return h;
  }

  NH.modal = {
    open: function (o) {
      o = o || {};
      var el = d.createElement('div');
      el.className = 'nh-modal nh-modal--' + (o.size || 'md') + (o.className ? ' ' + o.className : '');
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      if (o.label) el.setAttribute('aria-label', o.label);
      el.innerHTML = '<div class="nh-modal__backdrop" data-modal-close></div>' +
        '<div class="nh-modal__panel" role="document">' +
        '<button type="button" class="nh-modal__close" data-modal-close aria-label="Закрыть">' + NH.icon('x') + '</button>' +
        '<div class="nh-modal__body"></div></div>';
      var body = el.querySelector('.nh-modal__body');
      if (typeof o.html === 'string') body.innerHTML = o.html; else if (o.html) body.appendChild(o.html);
      host().appendChild(el);
      u.lockScroll(true);
      var releaseTrap = u.focusTrap(el);
      var closed = false;
      var api = { el: el, body: body, close: close };
      function close() {
        if (closed) return; closed = true;
        el.classList.remove('is-open'); el.classList.add('is-closing');
        var i = stack.indexOf(api); if (i > -1) stack.splice(i, 1);
        releaseTrap(); u.lockScroll(false);
        setTimeout(function () { el.remove(); }, NH.motion === 'off' ? 0 : 420);
        if (o.onClose) { try { o.onClose(); } catch (e) { console.error(e); } }
      }
      el.addEventListener('click', function (e) {
        var c = e.target.closest('[data-modal-close]');
        if (!c) return;
        if (c.classList.contains('nh-modal__backdrop') && o.closeOnBackdrop === false) return;
        close();
      });
      stack.push(api);
      w.requestAnimationFrame(function () { w.requestAnimationFrame(function () { el.classList.add('is-open'); }); });
      if (o.onOpen) { try { o.onOpen(body, close); } catch (e) { console.error(e); } }
      return api;
    },
    closeAll: function () { stack.slice().forEach(function (m) { m.close(); }); },
    top: function () { return stack[stack.length - 1] || null; }
  };

  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && stack.length) { e.stopPropagation(); stack[stack.length - 1].close(); }
  });

  /* ---------- Тосты ---------- */
  var toastWrap;
  NH.toast = function (msg, type, ms) {
    if (!toastWrap) { toastWrap = d.createElement('div'); toastWrap.className = 'nh-toasts'; toastWrap.setAttribute('role', 'status'); toastWrap.setAttribute('aria-live', 'polite'); host().appendChild(toastWrap); }
    var t = d.createElement('div');
    type = type || 'info';
    var ic = type === 'success' ? 'check-circle' : type === 'error' ? 'alert' : 'info';
    t.className = 'nh-toast nh-toast--' + type;
    t.innerHTML = NH.icon(ic) + '<span>' + u.esc(msg) + '</span>';
    toastWrap.appendChild(t);
    w.requestAnimationFrame(function () { t.classList.add('is-in'); });
    setTimeout(function () { t.classList.remove('is-in'); setTimeout(function () { t.remove(); }, 400); }, ms || 3200);
  };
})(window, document, window.NH);
