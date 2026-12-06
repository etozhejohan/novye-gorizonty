const root = document.documentElement;
const mobile = window.matchMedia('(max-width: 880px)');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

function setMenu(open) {
  nav.hidden = mobile.matches && !open;
  menu.setAttribute('aria-expanded', String(mobile.matches && open));
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  if (mobile.matches && nav.contains(document.activeElement)) menu.focus();
  setMenu(false);
}

menu.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (mobile.matches && link) {
    setMenu(false);
    document.querySelector(link.hash)?.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.key !== 'Escape' || !mobile.matches || nav.hidden ||
      document.querySelector('#gallery-dialog').open) return;
  setMenu(false);
  menu.focus();
});
mobile.addEventListener('change', syncMenu);
syncMenu();

const filters = [...document.querySelectorAll('[data-filter]')];
const activityCards = [...document.querySelectorAll('#activity-cards [data-season]')];
const status = document.querySelector('#activity-status');

function showActivities(season) {
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === season)));
  activityCards.forEach(card => {
    card.hidden = season !== 'all' && card.dataset.season !== season;
  });
  const visible = activityCards.filter(card => !card.hidden).length;
  status.textContent = 'Показано направлений: ' + visible + ' из ' + activityCards.length + '.';
}

filters.forEach(button => button.addEventListener('click', () => showActivities(button.dataset.filter)));
document.querySelectorAll('[data-season-link]').forEach(link => {
  link.addEventListener('click', () => showActivities(link.dataset.seasonLink));
});
document.querySelector('.hero-actions a[href="#activities"]').addEventListener('click', () => showActivities('all'));
document.querySelector('.section-about a[href="#activities"]').addEventListener('click', () => showActivities('all'));

const gallery = [...document.querySelectorAll('[data-gallery]')];
const dialog = document.querySelector('#gallery-dialog');
const preview = dialog.querySelector('.gallery-preview');
const caption = dialog.querySelector('#gallery-dialog-title');
let current = 0;
let trigger;

function showPicture(index) {
  current = (index + gallery.length) % gallery.length;
  const tile = gallery[current];
  const image = tile.querySelector('img');
  preview.src = image.currentSrc || image.src;
  caption.textContent = tile.querySelector('.gallery-caption').textContent;
}

gallery.forEach((tile, index) => {
  tile.disabled = false;
  tile.addEventListener('click', () => {
    trigger = tile;
    showPicture(index);
    dialog.showModal();
  });
});
dialog.querySelector('[data-gallery-close]').addEventListener('click', () => dialog.close());
dialog.querySelector('[data-gallery-prev]').addEventListener('click', () => showPicture(current - 1));
dialog.querySelector('[data-gallery-next]').addEventListener('click', () => showPicture(current + 1));
dialog.addEventListener('keydown', event => {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  showPicture(current + direction);
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));

root.classList.add('enhanced');
