(() => {
  'use strict';

  const players = document.querySelectorAll('#videos .video-frame video');

  for (const player of players) {
    const card = player.closest('.video-card');

    player.addEventListener('play', () => {
      for (const other of players) {
        if (other !== player && !other.paused) other.pause();
      }
      card.classList.add('is-playing');
    });

    player.addEventListener('pause', () => card.classList.remove('is-playing'));

    function showError() {
      card.classList.remove('is-playing');
      if (card.querySelector('.video-error')) return;
      const message = document.createElement('p');
      message.className = 'video-error';
      message.setAttribute('role', 'status');
      message.textContent = 'Браузеру не удалось воспроизвести ролик. ';
      const link = document.createElement('a');
      link.href = player.src;
      link.download = '';
      link.textContent = 'Скачать видео';
      message.append(link);
      player.after(message);
    }

    player.addEventListener('error', showError);
    player.addEventListener('loadeddata', () => card.querySelector('.video-error')?.remove());
    if (player.error) showError();
  }
})();

