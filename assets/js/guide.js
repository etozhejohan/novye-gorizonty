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

  // Не опрашиваем страницу во время чтения. Счётчик меняется только при
  // прокрутке или изменении высоты документа (например, при раскрытии FAQ).
  function initReading() {
    const line = document.createElement('div');
    line.className = 'reading-line';
    line.setAttribute('aria-hidden', 'true');
    document.body.append(line);
    let pending = 0;
    function schedule() {
      if (pending || document.hidden) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        const range = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
        line.style.transform = 'scaleX(' + ratio + ')';
      });
    }
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    document.addEventListener('visibilitychange', schedule);
    if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
    schedule();

    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('reached');
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -12% 0px'});
    document.querySelectorAll('#program ol li').forEach(step => observer.observe(step));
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
      const complete = total > 0 && total === items.length;
      count.textContent = 'Собрано ' + total + ' из ' + items.length + (complete ? ' · Рюкзак готов!' : '');
      pack.classList.toggle('is-packed', complete);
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
    // Обновление в полночь по времени Кемерова (UTC+7), только в открытой вкладке.
    let dateTimer;
    function syncDates() {
      clearTimeout(dateTimer);
      if (document.hidden || !byId('dates')) return;
      updateDates();
      const day = 86400000;
      dateTimer = setTimeout(syncDates, day - (Date.now() + 7 * 3600000) % day + 100);
    }
    syncDates();
    document.addEventListener('visibilitychange', syncDates);
    window.addEventListener('pageshow', syncDates);
    window.addEventListener('pagehide', () => clearTimeout(dateTimer));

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
    initReading();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
