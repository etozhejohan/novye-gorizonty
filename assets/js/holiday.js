(() => {
  const buttons = [...document.querySelectorAll('.holiday-toggle')];
  if (!buttons.length) return;

  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = matchMedia('(forced-colors: active)');
  const svgNS = 'http://www.w3.org/2000/svg';
  let enabled = false;
  let frame = 0;
  let lastPaint = 0;
  let flakes = [];

  const snow = document.createElement('canvas');
  snow.className = 'holiday-snow';
  snow.setAttribute('aria-hidden', 'true');
  const context = snow.getContext('2d');

  function svgElement(tag, attrs) {
    const element = document.createElementNS(svgNS, tag);
    for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
    return element;
  }

  function addToggleContents(button) {
    const label = document.createElement('span');
    label.className = 'holiday-label';
    label.textContent = button.textContent.trim() || 'Новогодний стиль';
    const icon = svgElement('svg', {
      viewBox: '0 0 24 24', width: 21, height: 21, 'aria-hidden': 'true',
      fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round'
    });
    for (let angle = 0; angle < 360; angle += 60) {
      icon.append(svgElement('path', { d: 'M12 12V2M9 4l3 3 3-3', transform: 'rotate(' + angle + ' 12 12)' }));
    }
    const switchTrack = document.createElement('span');
    switchTrack.className = 'holiday-switch';
    switchTrack.setAttribute('aria-hidden', 'true');
    const compact = document.createElement('span');
    compact.className = 'holiday-compact';
    compact.textContent = 'Новый год';
    compact.setAttribute('aria-hidden', 'true');
    button.replaceChildren(icon, label, compact, switchTrack);
    button.title = label.textContent;
    button.setAttribute('aria-pressed', 'false');
    button.hidden = false;
    button.addEventListener('click', () => toggle(!enabled));
  }

  const lights = document.createElement('div');
  lights.className = 'holiday-lights';
  lights.setAttribute('aria-hidden', 'true');

  function drawLights() {
    const count = Math.max(1, Math.ceil(lights.clientWidth / 330));
    if (lights.childElementCount === count) return;
    lights.replaceChildren();
    for (let arc = 0; arc < count; arc++) {
      const strand = svgElement('svg', { viewBox: '0 0 300 42', preserveAspectRatio: 'none' });
      strand.append(svgElement('path', {
        d: 'M0 0Q150 39 300 0', fill: 'none', stroke: '#44605b', 'stroke-width': 1.5
      }));
      for (let bulb = 0; bulb < 9; bulb++) {
        const position = (bulb + .5) / 9;
        const x = 300 * position;
        const y = 78 * position * (1 - position);
        const pendant = svgElement('g', {
          class: 'holiday-bulb holiday-bulb-' + ((arc + bulb) % 4),
          transform: 'translate(' + x + ' ' + y + ') rotate(' + (position - .5) * 15 + ')'
        });
        pendant.append(
          svgElement('rect', { x: -1.7, y: 0, width: 3.4, height: 4.5, rx: .7, fill: '#9f966b' }),
          svgElement('ellipse', { cx: 0, cy: 7.8, rx: 2.8, ry: 4.3, fill: 'currentColor' }),
          svgElement('circle', { cx: -.5, cy: 7, r: 1.2, fill: '#fffbe1' })
        );
        strand.append(pendant);
      }
      lights.append(strand);
    }
  }

  function resize() {
    if (!enabled || forcedColors.matches) return;
    drawLights();
    if (!context) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2000000 / (width * height)));
    snow.width = Math.round(width * scale);
    snow.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(110, Math.max(32, Math.round(width * height / 11200)));
    flakes = Array.from({ length: count }, (_, index) => {
      const depth = Math.random();
      return {
        x: Math.random() * width, y: Math.random() * height,
        phase: Math.random() * Math.PI * 2, speed: 14 + depth * 44,
        size: .9 + depth * 1.55, opacity: .35 + depth * .46,
        crystal: index % 8 === 0
      };
    });
    paint(0);
  }

  function paint(seconds) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#f4fcff';
    context.strokeStyle = '#e4f9ff';
    context.lineWidth = 1.2;
    context.lineCap = 'round';
    for (const flake of flakes) {
      flake.phase += seconds * .7;
      flake.x += seconds * (5 + 14 * Math.sin(flake.phase));
      flake.y += seconds * flake.speed;
      if (flake.x > width + 8) flake.x = -8;
      if (flake.x < -8) flake.x = width + 8;
      if (flake.y > height + 8) flake.y = -8;
      context.globalAlpha = flake.opacity;
      context.beginPath();
      if (flake.crystal) {
        const radius = flake.size * 2.7;
        for (let arm = 0; arm < 6; arm++) {
          const angle = flake.phase * .4 + arm * Math.PI / 3;
          context.moveTo(flake.x, flake.y);
          context.lineTo(flake.x + radius * Math.cos(angle), flake.y + radius * Math.sin(angle));
        }
        context.stroke();
      } else {
        context.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        context.fill();
      }
    }
  }

  function animate(now) {
    const elapsed = now - lastPaint;
    if (elapsed >= 1000 / 30) {
      paint(Math.min(elapsed, 100) / 1000);
      lastPaint = now;
    }
    frame = requestAnimationFrame(animate);
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    if (!enabled || document.hidden || forcedColors.matches || reducedMotion.matches || !context) return;
    lastPaint = performance.now();
    frame = requestAnimationFrame(animate);
  }

  function toggle(next) {
    enabled = next;
    root.classList.toggle('holiday-active', enabled);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(enabled)));
    if (enabled) {
      document.querySelector('.hero')?.prepend(lights);
      if (context) document.body.append(snow);
      window.addEventListener('resize', resize);
      resize();
    } else {
      window.removeEventListener('resize', resize);
      lights.remove();
      snow.remove();
      flakes = [];
    }
    syncAnimation();
  }

  buttons.forEach(addToggleContents);
  if (root.dataset.startHoliday === 'on') toggle(true);
  document.addEventListener('visibilitychange', syncAnimation);
  reducedMotion.addEventListener('change', syncAnimation);
  forcedColors.addEventListener('change', () => {
    resize();
    syncAnimation();
  });
})();
