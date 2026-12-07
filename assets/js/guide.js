/* Памятка хранится только в открытой странице. Скачать её можно по кнопке. */
(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const text = el => el.textContent.replace(/\s+/g, ' ').trim();

  function routeUrl() {
    const canonical = document.querySelector('link[rel="canonical"]')?.href;
    const url = new URL(canonical || location.href);
    url.hash = '';
    url.search = '';
    return /^https?:$/.test(url.protocol) ? url.href : '';
  }

  function updateDates() {
    const dates = document.querySelectorAll('[data-date]');
    const parts = new Intl.DateTimeFormat('en', {
      timeZone: 'Asia/Novokuznetsk', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const today = ['year', 'month', 'day'].map(key => parts.find(p => p.type === key).value).join('-');
    dates.forEach(el => { el.hidden = el.dataset.date < today; });
    if (byId('dates')) byId('dates').hidden = !byId('dates').querySelector('[data-date]:not([hidden])');
  }

  function downloadList(pack, count) {
    const title = text(document.querySelector('h1'));
    const lines = [title, 'Турклуб «Новые Горизонты» · Кемерово', routeUrl(), '', 'ЧТО ВЗЯТЬ С СОБОЙ', count];
    for (const group of pack.querySelectorAll('fieldset')) {
      lines.push('', text(group.querySelector('legend')).toUpperCase());
      for (const item of group.querySelectorAll('input[type="checkbox"]')) {
        lines.push((item.checked ? '[✓] ' : '[ ] ') + text(item.closest('label')));
      }
    }
    lines.push('', 'Перед поездкой сверьте список с инструктором и прогнозом погоды.', '');
    const file = new Blob(['\uFEFF', lines.join('\r\n')], {type: 'text/plain;charset=utf-8'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'Список вещей — ' + title.replace(/[<>:"/\\|?*]/g, '').slice(0, 80) + '.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }

  function initPacking(pack) {
    const items = [...pack.querySelectorAll('input[type="checkbox"]')];
    const progress = byId('packed');
    const count = byId('count');
    if (!progress.hasAttribute('aria-label') && !progress.hasAttribute('aria-labelledby')) {
      progress.setAttribute('aria-label', 'Сколько вещей собрано');
    }
    progress.max = items.length || 1;
    function update() {
      const total = items.filter(item => item.checked).length;
      progress.value = total;
      count.textContent = 'Собрано ' + total + ' из ' + items.length;
    }
    pack.addEventListener('change', update);
    window.addEventListener('pageshow', update);
    byId('reset').addEventListener('click', () => {
      items.forEach(item => { item.checked = false; });
      update();
    });
    byId('save').addEventListener('click', () => downloadList(pack, count.textContent));
    update();
  }

  function init() {
    if (byId('pack')) initPacking(byId('pack'));
    updateDates();
    document.addEventListener('visibilitychange', () => { if (!document.hidden) updateDates(); });
    window.addEventListener('pageshow', updateDates);
    // Обновляем и вкладку, которая осталась открытой после полуночи.
    setInterval(() => { if (!document.hidden) updateDates(); }, 60000);

    const closed = new Set();
    window.addEventListener('beforeprint', () => {
      document.querySelectorAll('details:not([open])').forEach(el => {
        closed.add(el);
        el.open = true;
      });
    });
    window.addEventListener('afterprint', () => {
      closed.forEach(el => { el.open = false; });
      closed.clear();
    });
    byId('print')?.addEventListener('click', () => window.print());

    const feedback = byId('feedback');
    if (feedback) feedback.setAttribute('aria-live', 'polite');
    byId('share')?.addEventListener('click', async () => {
      const url = routeUrl();
      if (!url) {
        feedback.textContent = 'Откройте опубликованную страницу, чтобы поделиться ссылкой.';
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
        feedback.textContent = 'Ссылка скопирована';
      } catch {
        feedback.textContent = 'Скопируйте ссылку вручную — ' + url;
      }
    });
    document.documentElement.classList.remove('no-js');
    document.documentElement.classList.add('js');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
