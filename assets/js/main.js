/* =========================================================================
   Новые Горизонты · запуск сайта (владелец: ядро)
   Порядок: прелоадер → загрузка контента → отрисовка → эффекты → модули →
   страница-специфичная логика (NH.pages[page].init) → скрытие прелоадера.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;

  function safe(label, fn) { try { return fn(); } catch (e) { console.error('[NH] ' + label, e); } }

  function scrollToHash(hash, instant) {
    if (!hash || hash.length < 2 || hash === '#lead') return;
    var el; try { el = d.querySelector(hash); } catch (e) { return; }
    if (!el) return;
    var y = el.getBoundingClientRect().top + w.scrollY - (parseInt(getComputedStyle(d.documentElement).getPropertyValue('--header-h'), 10) || 70);
    w.scrollTo({ top: Math.max(0, y), behavior: instant || NH.motion === 'off' || u.reducedMotion() ? 'instant' : 'smooth' });
  }
  NH.scrollTo = scrollToHash;

  function focusDestination(target) {
    if (!target) return;
    if (!target.hasAttribute('tabindex') && target.tabIndex < 0) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }

  function boot() {
    NH.store.init().then(function (content) {
      safe('render', function () { NH.render.all({ force: true }); });
      safe('fx.init', function () { if (NH.fx && NH.fx.init) NH.fx.init(); });
      safe('ny.init', function () { if (NH.ny && NH.ny.init) NH.ny.init(content); });
      safe('page.init', function () { var p = NH.pages[NH.page]; if (p && p.init) p.init(content); });
      d.documentElement.classList.add('is-ready');
      var finish = function () {
        NH.emit('ready', content);
        var hash = w.location.hash;
        if (!hash) return;
        // Шрифты меняют высоту карточек и положение якоря после первой отрисовки.
        w.requestAnimationFrame(function () {
          (d.fonts ? d.fonts.ready : Promise.resolve()).then(function () {
            var target = d.getElementById(hash.slice(1));
            if (!target || w.location.hash !== hash || (d.activeElement !== d.body && d.activeElement !== target)) return;
            scrollToHash(hash, true);
            focusDestination(target);
          });
        });
      };
      finish();
    }).catch(function (e) {
      console.error('[NH] сбой запуска', e);
    });
  }

  /* ---------- Якорные ссылки ---------- */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    var href = a.getAttribute('href');
    if (href === '#' || href === '#lead' || a.hasAttribute('data-lead')) return;
    var target; try { target = d.querySelector(href); } catch (er) { return; }
    if (!target) return;
    e.preventDefault();
    scrollToHash(href);
    if (e.detail === 0) focusDestination(target);
    if (w.history && w.history.replaceState && !NH.isPreview) w.history.replaceState(null, '', href);
  });

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', boot); else boot();
})(window, document, window.NH);
