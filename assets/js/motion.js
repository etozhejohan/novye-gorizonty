(() => {
  'use strict';

  const main = document.querySelector('main');
  if (!main) return;

  const hero = main.querySelector('.hero');
  const media = hero?.querySelector('.hero-media');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 701px)');
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);

  function connectLandscapes() {
    const switcher = hero?.querySelector('.scene-switch');
    const summer = hero?.querySelector('.summer-scene');
    if (!switcher || !summer) return;

    const buttons = [...switcher.querySelectorAll('[data-scene]')];
    const root = document.documentElement;
    let holiday = root.classList.contains('holiday-active');
    let preferred = root.dataset.startScene === 'summer' ? 'summer' : 'winter';

    function display(scene) {
      hero.dataset.landscape = scene;
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.scene === scene)));
    }

    function enable() {
      if (!summer.naturalWidth) return;
      summer.hidden = false;
      switcher.hidden = false;
      holiday = root.classList.contains('holiday-active');
      display(holiday ? 'winter' : preferred);
      buttons.forEach(button => button.addEventListener('click', () => {
        preferred = button.dataset.scene;
        display(preferred);
      }));

      // Праздничная тема открывается на снегу. Ручной выбор действует и во время праздника.
      new MutationObserver(() => {
        const active = root.classList.contains('holiday-active');
        if (active === holiday) return;
        holiday = active;
        display(holiday ? 'winter' : preferred);
      }).observe(root, { attributes: true, attributeFilter: ['class'] });
    }

    if (summer.complete) enable();
    else summer.addEventListener('load', enable, { once: true });
  }

  connectLandscapes();

  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let observer;

  function paint() {
    frame = 0;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    progress.style.transform = 'scaleX(' + fraction + ')';

    if (!media || !desktop.matches) return;
    const box = hero.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= window.innerHeight) return;

    const scrollShift = Math.min(1, Math.max(0, -box.top / box.height));
    const y = scrollShift * 16 + pointerY * 4;
    hero.style.setProperty('--pan-x', (pointerX * 8).toFixed(1) + 'px');
    hero.style.setProperty('--pan-y', y.toFixed(1) + 'px');
  }

  function schedule() {
    if (!reduced.matches && !frame) frame = requestAnimationFrame(paint);
  }

  function resetPointer() {
    pointerX = 0;
    pointerY = 0;
    schedule();
  }

  hero?.addEventListener('pointermove', event => {
    if (reduced.matches || !desktop.matches || event.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    pointerX = (event.clientX - box.left) / box.width * 2 - 1;
    pointerY = (event.clientY - box.top) / box.height * 2 - 1;
    schedule();
  });
  hero?.addEventListener('pointerleave', resetPointer);

  function configure() {
    observer?.disconnect();
    media?.toggleAttribute('data-depth', !reduced.matches && desktop.matches);
    if (reduced.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      return;
    }

    resetPointer();
    if (!('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('horizon-enter');
        observer.unobserve(entry.target);
      }
    }, { threshold: .06 });

    main.querySelectorAll('.section-heading, .card, .about-image, .gallery-tile, .faq-item').forEach(element => {
      if (!element.classList.contains('horizon-enter')) observer.observe(element);
    });
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  reduced.addEventListener('change', configure);
  desktop.addEventListener('change', configure);
  configure();
})();
