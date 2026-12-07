/* =========================================================================
   Новые Горизонты · иконки NH.ICONS и логотип NH.logo() (владелец: assets)
   ФАЙЛ СГЕНЕРИРОВАН: node tools/gen-icons.mjs (правки вносите в генератор).
   Формат: NH.ICONS[name] = { body, vb, fill, sw } · вывод: NH.icon(name, {cls, label}).
   Иконок: 148 (контурных 145, фирменных 3).

   Лицензии и источники
   ---------------------------------------------------------------------------
   Lucide v1.88.0 (https://lucide.dev): интерфейсные и природные иконки.
     Иконки оплаты (card wallet receipt qr percent shield-check lock-keyhole
     calendar-days minus-circle plus-circle snow hourglass) из того же набора Lucide
     (при сборке без сети взяты из пакета react-icons/lu, лицензия та же).
     ISC License. Copyright (c) 2026 Lucide Icons and Contributors.
     Permission to use, copy, modify, and/or distribute this software for any
     purpose with or without fee is hereby granted, provided that the above
     copyright notice and this permission notice appear in all copies.
     THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
     WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
     MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY
     SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER
     RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF
     CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN
     CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
     Part of the Lucide icons are derived from Feather: MIT License,
     Copyright (c) 2013-present Cole Bemis. Permission is hereby granted, free of
     charge, to any person obtaining a copy of this software and associated
     documentation files (the "Software"), to deal in the Software without
     restriction, including without limitation the rights to use, copy, modify,
     merge, publish, distribute, sublicense, and/or sell copies of the Software,
     and to permit persons to whom the Software is furnished to do so, subject to
     the following conditions: The above copyright notice and this permission
     notice shall be included in all copies or substantial portions of the
     Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
   Simple Icons v16.39.0 (https://simpleicons.org): telegram, vk, whatsapp.
     CC0 1.0 Universal (public domain). Товарные знаки принадлежат владельцам.
   Собственная отрисовка проекта: board sup raft paddle quad snowman firework
     ornament max rutube и знак логотипа (max и rutube: обобщённые значки,
     не логотипы сервисов). Логотипов Meta нет: для Instagram используется camera.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH) return;
  var I = NH.ICONS = NH.ICONS || {};

  /* Контурные иконки (viewBox 0 0 24 24, линия 2) */
  var S = {
    'alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'anchor': '<path d="M12 6v16"/><path d="m19 13 2-1a9 9 0 0 1-18 0l2 1"/><path d="M9 11h6"/><circle cx="12" cy="4" r="2"/>',
    'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'award': '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    'backpack': '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 10h8"/><path d="M8 18h8"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
    'bath': '<path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
    'bell': '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    'board': '<circle cx="14" cy="3.8" r="1.6"/><path d="M13.5 6.5 12 10.5l-2.5 3M12 10.5l3 3"/><path d="M13 8l4 1"/><path d="M2 13.5h16.5a2.5 2.5 0 0 0 2.5-2.5"/><path d="M3 13.5V11a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1v2.5"/><rect x="2.5" y="16.5" width="10" height="4.5" rx="2.25"/><path d="M16 18h4.5"/>',
    'briefcase': '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    'calendar': '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
    'calendar-check': '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m9 15 2 2 4-4"/>',
    'calendar-days': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
    'camera': '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
    'car': '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    'card': '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    'chart': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-up': '<path d="m18 15-6-6-6 6"/>',
    'clipboard': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'cloud': '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>',
    'compass': '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'crown': '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    'download': '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    'drag': '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
    'edit': '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    'external': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    'file': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/>',
    'file-text': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'film': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
    'filter': '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"/>',
    'fire': '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
    'firework': '<path d="M14.5 2.5v2.8M14.5 13.7v2.8M21.5 9.5h-2.8M10.3 9.5H7.5M19.5 4.5l-2 2M11.5 12.5l-2 2M19.5 14.5l-2-2M11.5 6.5l-2-2"/><path d="M14.5 9.5h.01"/><path d="M3 21.5c.8-2.4 2.2-4.6 4-6.4"/><path d="M4 6.5h.01M6.5 3h.01M21 19.5h.01"/>',
    'fish': '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/><path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"/><path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"/>',
    'flag': '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
    'gift': '<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'heart': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
    'help': '<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>',
    'home': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'hourglass': '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    'house': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'image': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    'images': '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',
    'inbox': '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
    'layout': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    'life-buoy': '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
    'link': '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/><path d="m9 15 6-6"/>',
    'list': '<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'lock-keyhole': '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
    'log-in': '<path d="m10 17 5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    'log-out': '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
    'mail': '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
    'map': '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    'max': '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20.5l1.4-4.9A8.5 8.5 0 1 1 20.5 11.5z"/><path d="M12 7.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/>',
    'maximize': '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
    'menu': '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
    'message': '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
    'minimize': '<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',
    'minus': '<path d="M5 12h14"/>',
    'minus-circle': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
    'moon': '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
    'mountain': '<path d="m8 3 4 8 5-5 5 15H2z"/><path d="M4.14 15.08q3.93-2.355 7.86.42c2.74 1.94 5.49 2 8.23.19"/>',
    'music': '<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',
    'ornament': '<circle cx="12" cy="14.5" r="7"/><path d="M10 7.5V5h4v2.5"/><path d="M12 5V2.5"/><path d="M5.2 13c2.3 1.6 4.5 1.6 6.8 0s4.5-1.6 6.8 0"/><path d="M9 18h.01M12 17.5h.01M15 18h.01"/>',
    'paddle': '<path d="M19.5 2.5l2 2"/><path d="M20.5 3.5 11.8 12.2"/><path d="M11.8 12.2c-1.4-1.4-4.3-.7-6.4 1.4C3.2 15.8 2.5 21.5 2.5 21.5s5.7-.7 7.9-2.9c2.1-2.1 2.8-5 1.4-6.4z"/><path d="M5.5 18.5l3-3"/>',
    'palette': '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
    'party': '<path d="M10 2.015a3 3 0 0 1 .836 3.216"/><path d="M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2"/><path d="M15 2h.01"/><path d="M21 16h.01"/><path d="M22 11.764a3 3 0 0 0-4.246.247"/><path d="M22 7h.01"/><path d="M3.828 15.828 8.13 20.13"/><path d="m5.46 11.462 7.001 7"/><path d="M6 3h.01"/><path d="M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z"/>',
    'pause': '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    'percent': '<line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    'phone': '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    'play': '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'plus-circle': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
    'qr': '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    'quad': '<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M9.5 17h5"/><path d="M2.5 13.5 4 11h5.5l1.5 2h3l2.5-3h3.5l1.5 3.5"/><path d="M6 11V9.5a1 1 0 0 1 1-1h3.5"/><path d="M17 10l1.5-4.5H21"/>',
    'quote': '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>',
    'raft': '<path d="M4.5 12.5c0-1.4 1.1-2.5 2.5-2.5h10c1.4 0 2.5 1.1 2.5 2.5"/><path d="M2.5 12.5h19a.5.5 0 0 1 .5.6l-.3 1.3a4.5 4.5 0 0 1-4.4 3.6H6.7a4.5 4.5 0 0 1-4.4-3.6L2 13.1a.5.5 0 0 1 .5-.6z"/><circle cx="8.5" cy="4.8" r="1.5"/><circle cx="15.5" cy="4.8" r="1.5"/><path d="M8.5 7.3V10M15.5 7.3V10"/><path d="M11 8 8 21M18 8l-3 13"/>',
    'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 15h5"/><path d="M8 11h5a2 2 0 1 0 0-4h-3v10"/>',
    'refresh': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'rocket': '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/>',
    'route': '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="5" r="3"/>',
    'ruble': '<path d="M4 16h6"/><path d="M7 20V5a1 1 0 0 1 1-1h6a4 4 0 0 1 0 8H4"/>',
    'rutube': '<rect x="2.5" y="4.5" width="19" height="15" rx="4.5"/><path d="M10 9.3v5.4a.6.6 0 0 0 .9.5l4.4-2.7a.6.6 0 0 0 0-1l-4.4-2.7a.6.6 0 0 0-.9.5z"/>',
    'save': '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
    'scale': '<path d="M12 3v18"/><path d="m19 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"/><path d="m5 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M7 21h10"/>',
    'search': '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    'send': '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/><path d="M20.7 3.3 9.34 14.66"/>',
    'settings': '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'sliders': '<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
    'smile': '<path d="M15 10V9"/><path d="M16.472 15a6 6 0 0 1-8.943 0"/><path d="M9 10V9"/><circle cx="12" cy="12" r="10"/>',
    'snow': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 15h.01"/><path d="M8 19h.01"/><path d="M12 17h.01"/><path d="M12 21h.01"/><path d="M16 15h.01"/><path d="M16 19h.01"/>',
    'snowflake': '<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>',
    'snowman': '<circle cx="12" cy="8" r="3"/><circle cx="12" cy="16.5" r="5"/><path d="M8.5 5h7"/><path d="M10 5V2.5h4V5"/><path d="M7.4 14.4 4 12M16.6 14.4 20 12"/><path d="M12 15h.01M12 18h.01"/>',
    'sparkles': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
    'star': '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    'sunset': '<path d="M12 9V3"/><path d="m15 6-3 3-3-3"/><path d="M16 17a4 4 0 0 0-8 0"/><path d="m19.07 9.93-1.41 1.41"/><path d="M2 17h2"/><path d="M20 17h2"/><path d="M22 21H2"/><path d="m4.93 9.93 1.41 1.41"/>',
    'sup': '<circle cx="9" cy="3.8" r="1.6"/><path d="M9 6.5V11l-2.5 4M9 11l2.5 4"/><path d="M9 8.2l5.2-1.4"/><path d="M15.6 2.5 12.4 19.5"/><path d="M2.5 15h17a2.5 2.5 0 0 0 2-1"/><path d="M2 19.5c1.7 0 1.7 1 3.3 1s1.7-1 3.4-1 1.7 1 3.3 1 1.7-1 3.3-1 1.7 1 3.4 1 1.6-1 3.3-1"/>',
    'tag': '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'tent': '<path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/>',
    'thermometer': '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0"/>',
    'ticket': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
    'timer': '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
    'train': '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
    'trash': '<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    'tree': '<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"/><path d="M12 22v-3"/>',
    'trending-up': '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    'trophy': '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>',
    'undo': '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"/>',
    'unlock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    'upload': '<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
    'video': '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    'volume': '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    'volume-off': '<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/>',
    'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    'water': '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"/><path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
    'wave': '<path d="M2 12q2.5 2 5 0t5 0 5 0 5 0"/><path d="M2 19q2.5 2 5 0t5 0 5 0 5 0"/><path d="M2 5q2.5 2 5 0t5 0 5 0 5 0"/>',
    'wind': '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'zap': '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
    'zoom-in': '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>',
    'zoom-out': '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="8" x2="14" y1="11" y2="11"/>'
  };
  /* Фирменные знаки (заливка currentColor) */
  var F = {
    'telegram': { vb: '0 0 24 24', body: '<path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>' },
    'vk': { vb: '0 0 24 24', body: '<path d="m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516.9.9 1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833-.9.9-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516-.9-.9-1.32-2.092-1.516-3.833l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833.9-.9 2.092-1.32 3.833-1.516l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013.915-.009ZM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z"/>' },
    'whatsapp': { vb: '0 0 24 24', body: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>' }
  };
  var k;
  for (k in S) if (Object.prototype.hasOwnProperty.call(S, k)) I[k] = { body: S[k], vb: '0 0 24 24', fill: false, sw: 2 };
  for (k in F) if (Object.prototype.hasOwnProperty.call(F, k)) I[k] = { body: F[k].body, vb: F[k].vb, fill: true, sw: 0 };

  /* Псевдонимы: работают в NH.icon(), но не перечисляются (Object.keys(NH.ICONS) = только имена из контракта) */
  var A = { 'instagram': 'camera', 'email': 'mail', 'close': 'x', 'cross': 'x', 'warning': 'alert', 'error': 'alert', 'success': 'check-circle', 'question': 'help', 'delete': 'trash', 'remove': 'trash', 'pencil': 'edit', 'gear': 'settings', 'cog': 'settings', 'location': 'map-pin', 'pin': 'map-pin', 'address': 'map-pin', 'youtube': 'play', 'dzen': 'play', 'vkvideo': 'vk', 'winter': 'snowflake', 'summer': 'sun', 'all': 'compass', 'motosnowboard': 'board', 'snowboard': 'board', 'kayak': 'paddle', 'atv': 'quad', 'christmas': 'tree', 'new-year': 'tree', 'newyear': 'tree', 'bauble': 'ornament', 'circle-check': 'check-circle', 'triangle-alert': 'alert', 'circle-help': 'help', 'external-link': 'external', 'funnel': 'filter', 'refresh-cw': 'refresh', 'undo-2': 'undo', 'trash-2': 'trash', 'grip-vertical': 'drag', 'lock-open': 'unlock', 'sliders-horizontal': 'sliders', 'layout-grid': 'grid', 'layout-dashboard': 'layout', 'volume-2': 'volume', 'volume-x': 'volume-off', 'message-circle': 'message', 'chart-column': 'chart', 'clipboard-list': 'clipboard', 'party-popper': 'party', 'mountain-snow': 'mountain', 'waves': 'wave', 'droplets': 'water', 'flame': 'fire', 'tree-pine': 'tree', 'train-front': 'train', 'russian-ruble': 'ruble', 'map-marker': 'map-pin', 'credit-card': 'card', 'payment': 'card', 'pay': 'card', 'qr-code': 'qr', 'circle-minus': 'minus-circle', 'circle-plus': 'plus-circle', 'cloud-snow': 'snow', 'lock-keyhole-open': 'unlock', 'calendar-range': 'calendar-days', 'wallet-minimal': 'wallet', 'discount': 'percent' };
  for (k in A) {
    if (Object.prototype.hasOwnProperty.call(A, k) && !Object.prototype.hasOwnProperty.call(I, k) && I[A[k]]) {
      try { Object.defineProperty(I, k, { value: I[A[k]], enumerable: false, configurable: true, writable: true }); } catch (e) { /* старый браузер */ }
    }
  }

  /* ---------- Логотип ----------
     NH.logo({ variant: 'full' | 'mark', cls, name, descriptor, label })
       'mark' → <svg class="nh-logo nh-logo--mark nh-logo__mark {cls}"> (размер задаёт CSS потребителя)
       'full' → <span class="nh-logo nh-logo--full {cls}"><svg class="nh-logo__mark"/>
                  <span class="nh-logo__text"><b>{name}</b><small>{descriptor}</small></span></span>
     name: по умолчанию «Новые Горизонты»; descriptor: по умолчанию «Турклуб · Кемерово»,
     пустая строка скрывает строку. Цвета: гребень = currentColor, солнце и горизонт =
     градиент var(--accent) → var(--accent-3) → var(--accent-2) (тема из админки применяется сразу).
     Базовые стили подключаются один раз с нулевой специфичностью (:where), поэтому
     любые правила шапки/подвала их перекрывают. */
  var LOGO_CSS =
    ':where(.nh-logo--full){display:inline-flex;align-items:center;gap:.7em;color:inherit;line-height:1;text-decoration:none}' +
    ':where(.nh-logo__mark){display:block;flex:none;width:2.6em;height:2.6em;overflow:visible}' +
    ':where(.nh-logo__text){display:grid;gap:.38em;min-width:0}' +
    ':where(.nh-logo__text b){font-family:var(--font-head,var(--a-font-head,inherit));font-weight:700;font-size:1.06em;letter-spacing:-.015em;line-height:1.05;white-space:nowrap}' +
    ':where(.nh-logo__text small){font-family:var(--font-body,var(--a-font,inherit));font-size:.68em;font-weight:650;letter-spacing:.14em;text-transform:uppercase;line-height:1.1;opacity:.66;white-space:nowrap}';
  var cssDone = false;
  function injectCSS() {
    if (cssDone || !d || !d.head) return;
    cssDone = true;
    if (d.getElementById('nh-logo-css')) return;
    var st = d.createElement('style');
    st.id = 'nh-logo-css';
    st.textContent = LOGO_CSS;
    d.head.insertBefore(st, d.head.firstChild);
  }
  var esc = function (s) { return (NH.u && NH.u.esc) ? NH.u.esc(s) : String(s == null ? '' : s).replace(/[&<>"'`]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var n = 0;
  function uid() { n++; return (NH.u && NH.u.uid) ? NH.u.uid('nh-lg') : 'nh-lg-' + n; }

  /** Только знак (SVG-строка). */
  NH.logoMark = function (opts) {
    opts = opts || {};
    var id = uid();
    var a11y = opts.label ? ' role="img" aria-label="' + esc(opts.label) + '"' : ' aria-hidden="true" focusable="false"';
    var g = 'url(#' + id + ')';
    return '<svg class="' + esc(opts.svgClass || 'nh-logo__mark') + '" viewBox="0 0 48 48" width="48" height="48" fill="none"' + a11y + '>' +
      '<defs><linearGradient id="' + id + '" x1="6" y1="10" x2="42" y2="38" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#38e1ff" style="stop-color:var(--accent,var(--a-accent,#38e1ff))"/>' +
      '<stop offset=".5" stop-color="#9b7bff" style="stop-color:var(--accent-3,#9b7bff)"/>' +
      '<stop offset="1" stop-color="#ff8a3d" style="stop-color:var(--accent-2,var(--a-accent-2,#ff8a3d))"/>' +
      '</linearGradient></defs>' +
      '<g stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
      '<path class="nh-logo__sun" d="M7 26a17 17 0 0 1 34 0" stroke="' + g + '"/>' +
      '<path class="nh-logo__horizon" d="M2.5 26h43" stroke="' + g + '"/>' +
      '<path class="nh-logo__ridge" d="M7 26l8.5-9.5 5 5 7.5-9.5 13 14" stroke="currentColor"/>' +
      '<path class="nh-logo__glint" d="M12 32h24" stroke="' + g + '" opacity=".7"/>' +
      '<path class="nh-logo__glint" d="M18 38h12" stroke="' + g + '" opacity=".4"/>' +
      '</g></svg>';
  };

  NH.logo = function (opts) {
    opts = opts || {};
    injectCSS();
    var extra = opts.cls ? ' ' + esc(opts.cls) : '';
    if (opts.variant === 'mark') {
      return NH.logoMark({ label: opts.label, svgClass: 'nh-logo nh-logo--mark nh-logo__mark' + (opts.cls ? ' ' + opts.cls : '') });
    }
    var name = opts.name || 'Новые Горизонты';
    var desc = opts.descriptor == null ? 'Турклуб · Кемерово' : String(opts.descriptor);
    return '<span class="nh-logo nh-logo--full' + extra + '">' + NH.logoMark() +
      '<span class="nh-logo__text"><b>' + esc(name) + '</b>' + (desc ? '<small>' + esc(desc) + '</small>' : '') + '</span></span>';
  };
})(window, document, window.NH);

;
/* Контент демонстрационной витрины турклуба. */
(function (NH) {
  'use strict';
  var IMG = 'assets/img/photo/';

  function service(id, season, icon, title, text, file, options) {
    return Object.assign({ id: id, season: season, icon: icon, title: title, text: text, image: IMG + file }, options);
  }


  NH.DEFAULTS = {
    version: 1,

    brand: {
      name: 'Новые Горизонты',
      descriptor: 'Турклуб · Кемерово',
      slogan: 'Снег, вода и путешествия по Кузбассу',
      logo: ''
    },

    seo: {
      title: 'Новые Горизонты — демонстрационный сайт турклуба',
      description: 'Демонстрационная витрина турклуба в Кемерове. Мотосноуборды, сапборды, сплавы и маршруты по Кузбассу.',
      keywords: '',
      ogImage: 'assets/img/og-image.jpg',
      siteUrl: 'https://etozhejohan.github.io/novye-gorizonty/',
      priceRange: ''
    },

    theme: {
      preset: 'aurora',
      accent: '',
      accent2: '',
      accent3: '',
      bg: '',
      animations: 'full',
      cursor: true,
      preloader: true
    },

    contacts: {
      city: 'Кемерово',
      street: 'Ленинградский проспект, 1А, корпус 4',
      address: 'Кемерово, Ленинградский проспект, 1А, корпус 4',
      place: 'Озеро Красное',
      hours: '',
      phones: [],
      email: '',
      booking: { url: 'https://dikidi.net/ru/profile/novye_gorizonty_1976881/services', label: 'Запись в DIKIDI' },
      map: { url: '', query: '' },
      socials: []
    },

    legal: {
      entityType: 'ИП',
      name: 'Тюрин Александр Сергеевич',
      inn: '425001717650',
      ogrn: '321420500110234',
      kpp: '',
      address: '',
      email: '',
      phone: '',
      site: '',
      rknNumber: '',
      ageMark: '',
      notOffer: true,
      metaDisclaimer: false,
      footerNote: 'Это демоверсия. Реквизиты относятся к оператору записи клуба в DIKIDI. Изображения созданы с помощью ИИ.',
      docsUpdated: '2026-12-07',
      cookieBanner: { text: '' },
      docs: {
        privacy: { title: 'Конфиденциальность демоверсии', body: '' }
      }
    },

    integrations: { metrikaId: '', yandexVerification: '' },
    payments: { enabled: false, showInFooter: false },

    newyear: {
      showToggle: true,
      autoSuggest: false,
      defaultOn: false,
      countdownTo: '2027-01-01T00:00:00+07:00',
      greeting: 'С Новым годом! Пусть впереди будет больше путешествий',
      snow: 'normal',
      garland: true,
      ornaments: true,
      fireworks: true,
      sound: false
    },

    layout: {
      order: ['hero', 'marquee', 'tours', 'services', 'about', 'corporate', 'steps', 'gallery', 'videos', 'team', 'reviews', 'faq', 'cta', 'contacts'],
      hidden: ['team', 'reviews']
    },

    sections: {
      header: {
        cta: { text: 'Запись', href: '#contacts' },
        showPhone: false
      },

      hero: {
        eyebrow: 'Турклуб в Кемерове',
        title: 'Новые Горизонты',
        lead: 'Открываем Кузбасс',
        rotating: ['на мотосноуборде', 'на сапборде на закате', 'на большом рафте', 'в многодневном сплаве', 'всей командой'],
        text: 'Зимой — на мотосноуборде. Летом — на сапборде на закате или на большом рафте. Круглый год — новые маршруты.',
        ctaPrimary: { text: 'Выбрать маршрут', href: '#tours' },
        ctaSecondary: { text: 'Как записаться', href: '#contacts' },
        chips: [
          { icon: 'snowflake', text: 'Зимой: мотосноуборды' },
          { icon: 'sun', text: 'Летом: сплавы и сапборды' },
          { icon: 'compass', text: 'Круглый год: туры' }
        ],
        showNext: false,
        scene: 'auto',
        bg: {
          type: 'image',
          image: IMG + 'hero.webp',
          imageMobile: IMG + 'hero-mobile.webp',
          imageSummer: IMG + 'summer-hero.webp',
          video: ''
        }
      },

      marquee: {
        items: ['Мотосноуборды', 'Сплавы по Томи', 'Сапборды на закате', 'Большой рафт', 'Корпоративы', 'Туры выходного дня', 'Квесты', 'Пещёрские скалы', 'Поднебесные Зубья', 'Макарак'],
        speed: 'normal'
      },

      about: {
        menuTitle: 'О клубе',
        eyebrow: 'О клубе',
        title: 'Выходные, о которых хочется рассказать',
        text: '<p>«Новые Горизонты» — турклуб из Кемерова. От закатной прогулки на озере Красном до выезда к Пещёрским скалам — здесь собраны идеи для отдыха на воде и на снегу.</p><p>В путеводителях собраны программы клуба, условия поездок и списки вещей. Перед выездом сверьте детали с инструктором.</p>',
        image: IMG + 'river.webp',
        features: [
          { icon: 'snowflake', title: 'Снег', text: 'Мотосноуборды и зимние маршруты Кузбасса.' },
          { icon: 'wave', title: 'Вода', text: 'Прогулки на сапбордах и сплавы.' },
          { icon: 'mountain', title: 'Горы', text: 'Маршруты среди скал и лесов.' },
          { icon: 'users', title: 'Команда', text: 'Идеи для совместной поездки за город.' }
        ],
        stats: []
      },

      services: {
        menuTitle: 'Приключения',
        eyebrow: 'Чем заняться',
        title: 'Приключения на любой сезон',
        subtitle: 'Выберите сезон. В каждом описании есть советы по подготовке и подсказки для первой поездки.',
        seasons: [
          { id: 'winter', title: 'Зима', icon: 'snowflake' },
          { id: 'summer', title: 'Лето', icon: 'sun' },
          { id: 'all', title: 'Круглый год', icon: 'compass' }
        ],
        defaultSeason: 'auto',
        items: [
          service('moto-rent', 'winter', 'board', 'Мотосноуборды', 'Катание по снегу на доске с мотором и гусеницей.', 'winter.webp', { featured: true }),
          service('moto-peshchery', 'winter', 'mountain', 'Мотосноуборд-тур «Пещёрские скалы»', 'Тренировка на площадке и поездка к скалам с инструктором.', 'winter-valley.webp'),
          service('moto-zubya', 'winter', 'route', 'Поднебесные Зубья', 'Переправа через Томь и две ночи в горном приюте.', 'valley-dawn.webp', { featured: true }),
          service('moto-makarak', 'winter', 'house', 'Мотосноуборды на Макараке', 'Три дня на Кии с выездами к водопадам и пешими участками.', 'winter.webp'),
          service('moto-corp', 'winter', 'users', 'Корпоратив на снегу', 'Мотосноуборды и совместный отдых за городом.', 'team.webp', { link: '#corporate' }),
          service('sup-rent', 'summer', 'sup', 'Сапборды на Красном', 'Прогулка на сапборде по озеру Красному в Кемерове.', 'sup.webp'),
          service('sup-sunset', 'summer', 'sunset', 'Закат на Красном', 'Вечерняя прогулка на сапбордах.', 'summer-hero.webp', { featured: true }),
          service('sup-bridges', 'summer', 'wave', 'Томь с воды', 'Вечерний сплав на сапах под городскими мостами.', 'river.webp'),
          service('raft-big', 'summer', 'raft', 'Сплав на большом рафте', 'Речное путешествие для компании на надувной лодке.', 'raft.webp'),
          service('raft-multi', 'summer', 'tent', 'Многодневные сплавы', 'Речной маршрут с остановками у воды.', 'sunset-lake.webp'),
          service('raft-corp', 'summer', 'trophy', 'Корпоративный сплав', 'Идея для команды, которая хочет провести день на воде.', 'raft.webp', { link: '#corporate' }),
          service('tours', 'all', 'compass', 'Туры по Кузбассу', 'Поездки на природу, от однодневных выездов до многодневных путешествий.', 'trail.webp', { link: '#tours' }),
          service('quest', 'all', 'flag', 'Квесты на природе', 'Командный маршрут с заданиями и поиском подсказок под открытым небом.', 'trail.webp')
        ]
      },

      tours: {
        menuTitle: 'Маршруты',
        eyebrow: 'Путеводитель по Кузбассу',
        title: 'Куда отправимся?',
        subtitle: 'Сравните нагрузку и время в пути. Внутри каждого маршрута есть программа, расходы и список вещей, который можно забрать с собой.'
      },

      corporate: {
        menuTitle: 'Корпоративы',
        eyebrow: 'Для команд',
        title: 'Корпоратив на природе',
        text: 'Две идеи для команды. Зимой — поездка на снег, летом — сплав по реке.',
        tabs: [
          {
            id: 'winter', label: 'Зимой', title: 'День на снегу', duration: '', group: '',
            includes: ['Заезды на мотосноубордах', 'Командные игры под открытым небом'],
            options: [], prices: [], image: IMG + 'team.webp'
          },
          {
            id: 'summer', label: 'Летом', title: 'День на реке', duration: '', group: '',
            includes: ['Совместный сплав', 'Отдых у воды'],
            options: [], prices: [], image: IMG + 'raft.webp'
          }
        ],
        priceNote: '',
        cta: { text: 'Запись', href: '#contacts' }
      },

      steps: {
        eyebrow: 'Перед выездом',
        title: 'Как выбрать приключение',
        items: [
          { icon: 'compass', title: 'Выберите формат', text: 'Сапборды, сплав, мотосноуборды или тур.' },
          { icon: 'calendar', title: 'Посмотрите маршрут', text: 'Оцените место, сезон и подходящий формат для своей компании.' },
          { icon: 'backpack', title: 'Уточните условия', text: 'Спросите у организатора о датах, снаряжении и требованиях к участникам.' },
          { icon: 'sparkles', title: 'Запишитесь', text: 'Оформите запись в DIKIDI и проверьте подтверждение. Если нужного тура нет в календаре, напишите в клуб.' }
        ]
      },

      gallery: {
        menuTitle: 'Галерея',
        eyebrow: 'Галерея',
        title: 'Снег, реки и закаты',
        subtitle: 'Иллюстрации для демонстрационной версии. Изображения созданы с помощью ИИ.',
        categories: ['Зима', 'Лето', 'События'],
        items: [
          { src: IMG + 'winter.webp', caption: 'Мотосноуборд на снегу', category: 'Зима' },
          { src: IMG + 'summer-hero.webp', caption: 'Сапборд на закате', category: 'Лето' },
          { src: IMG + 'river.webp', caption: 'Река среди лесов', category: 'Лето' },
          { src: IMG + 'valley-dawn.webp', caption: 'Рассвет в горах', category: 'Зима' },
          { src: IMG + 'raft.webp', caption: 'Сплав на рафте', category: 'Лето' },
          { src: IMG + 'trail.webp', caption: 'Прогулка по тропе', category: 'События' },
          { src: IMG + 'team.webp', caption: 'Вечер у костра', category: 'События' },
          { src: IMG + 'sunset-lake.webp', caption: 'Закат над озером', category: 'Лето' },
          { src: IMG + 'winter-valley.webp', caption: 'Зимняя долина', category: 'Зима' }
        ]
      },

      videos: {
        menuTitle: 'Видео',
        eyebrow: 'Видео',
        title: 'Приключения в кадре',
        subtitle: 'Места для будущих роликов клуба. Сейчас показаны иллюстрации.',
        items: [
          { src: '', poster: IMG + 'summer-hero.webp', title: 'Закат на Красном', text: '', duration: '' },
          { src: '', poster: IMG + 'winter.webp', title: 'Первый заезд на снегу', text: '', duration: '' },
          { src: '', poster: IMG + 'raft.webp', title: 'День на рафте', text: '', duration: '' },
          { src: '', poster: IMG + 'team.webp', title: 'Командный выезд', text: '', duration: '' }
        ]
      },

      team: { items: [] },
      reviews: { allowSubmit: false, items: [] },

      faq: {
        menuTitle: '',
        eyebrow: 'Вопросы и ответы',
        title: 'Частые вопросы',
        items: [
          { q: 'Как выбрать первый маршрут?', a: 'Для первого опыта на воде присмотритесь к прогулке на озере Красном. Зимой на Пещёрских скалах начинают с тренировки на площадке. Перед записью проверьте возраст и нагрузку в описании поездки.' },
          { q: 'Где узнать даты и стоимость?', a: 'В описании поездки есть цены из анонсов клуба. Архивные суммы приведены для ориентира. Выберите услугу в DIKIDI и уточните условия своей даты у клуба.' },
          { q: 'Что взять с собой?', a: 'Откройте маршрут и перейдите к разделу «Что взять». Отметьте собранные вещи и скачайте памятку. Список можно распечатать.' },
          { q: 'Когда место забронировано?', a: 'Открытие календаря не занимает место. Завершите оформление в DIKIDI и проверьте статус записи. Для групповой поездки согласуйте с клубом дату и число участников.' },
          { q: 'Что можно выбрать для компании?', a: 'Примеры командных программ собраны в разделе «Корпоративы».' }
        ]
      },

      cta: {
        title: 'Готовы к новым горизонтам?',
        text: 'Выберите сезон и посмотрите, куда можно отправиться.',
        primary: { text: 'Выбрать маршрут', href: '#tours' },
        secondary: { text: 'Запись и контакты', href: '#contacts' }
      },

      contacts: {
        menuTitle: 'Контакты',
        eyebrow: 'Контакты',
        title: 'Запись и контакты',
        subtitle: 'Перед поездкой уточните место встречи у организатора.',
        formTitle: 'Демонстрационная версия',
        formText: 'В демоверсии доступны просмотр направлений, маршрутов и галереи.',
        showMap: true
      },

      footer: {
        text: 'Демонстрационная витрина турклуба «Новые Горизонты».',
        developer: { text: '', url: '' }
      }
    }
  };
})(window.NH);

;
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

;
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

;
/* =========================================================================
   Новые Горизонты · движок отрисовки, темы и SEO (владелец: ядро)

   Контракт модуля секции (регистрируется в своём файле):
     NH.sections.<id> = {
       render(data, ctx) -> string HTML (внутренности <section>),
       mount(el, data, ctx) -> необязательная функция очистки
     }
   data = content.sections[id] (для header/footer тоже content.sections.header/footer)
   ctx  = { id, content, nav, season, motion, root, link(hash), media, u, icon }
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  NH.sections = NH.sections || {};
  NH.pages = NH.pages || {};

  /* ---------- Темы оформления ---------- */
  NH.THEMES = {
    aurora: { label: 'Полярное сияние', accent: '#38e1ff', accent2: '#ff8a3d', accent3: '#9b7bff', bg: '#050912' },
    sunset: { label: 'Закат на Красном', accent: '#ffb547', accent2: '#ff5f6d', accent3: '#c86bff', bg: '#0b0710' },
    taiga: { label: 'Таёжный', accent: '#5ef2a7', accent2: '#ffd166', accent3: '#3ec7ff', bg: '#04100c' },
    ice: { label: 'Ледяной', accent: '#8fd6ff', accent2: '#c3a6ff', accent3: '#6ff7ff', bg: '#060b16' },
    ember: { label: 'Костёр', accent: '#ff7a45', accent2: '#ffd36b', accent3: '#ff4f8b', bg: '#0d0806' }
  };

  NH.motion = 'full';
  NH.theme = {
    apply: function (t) {
      t = t || {};
      var html = d.documentElement;
      var p = NH.THEMES[t.preset] || NH.THEMES.aurora;
      var a1 = t.accent || p.accent, a2 = t.accent2 || p.accent2, a3 = t.accent3 || p.accent3, bg = t.bg || p.bg;
      u.cssVar('--accent', a1); u.cssVar('--accent-rgb', u.hexToRgb(a1));
      u.cssVar('--accent-2', a2); u.cssVar('--accent-2-rgb', u.hexToRgb(a2));
      u.cssVar('--accent-3', a3); u.cssVar('--accent-3-rgb', u.hexToRgb(a3));
      u.cssVar('--bg', bg); u.cssVar('--bg-rgb', u.hexToRgb(bg));
      Object.keys(NH.THEMES).forEach(function (k) { html.classList.remove('theme-' + k); });
      html.classList.add('theme-' + (NH.THEMES[t.preset] ? t.preset : 'aurora'));
      var lvl = t.animations === 'off' || t.animations === 'soft' ? t.animations : 'full';
      if (u.reducedMotion()) lvl = 'off';
      NH.motion = lvl;
      html.classList.remove('motion-full', 'motion-soft', 'motion-off');
      html.classList.add('motion-' + lvl);
      html.classList.toggle('no-cursor', t.cursor === false || u.isTouch() || lvl === 'off');
      var meta = d.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', bg);
    }
  };

  /* ---------- SEO: заголовок, мета-теги, микроразметка ---------- */
  function setMeta(attr, key, val) {
    if (val == null) return;
    var m = d.head.querySelector('meta[' + attr + '="' + key + '"]');
    if (!m) { m = d.createElement('meta'); m.setAttribute(attr, key); d.head.appendChild(m); }
    m.setAttribute('content', val);
  }
  NH.seo = {
    apply: function (c, opts) {
      opts = opts || {};
      var seo = c.seo || {}, brand = c.brand || {};
      var title = opts.title ? opts.title + ' · ' + (brand.name || '') : (seo.title || brand.name || '');
      if (title) d.title = title;
      var desc = opts.description || seo.description || brand.slogan || '';
      setMeta('name', 'description', desc);
      if (seo.keywords) setMeta('name', 'keywords', seo.keywords);
      setMeta('property', 'og:title', title);
      setMeta('property', 'og:description', desc);
      setMeta('property', 'og:type', 'website');
      setMeta('property', 'og:locale', 'ru_RU');
      setMeta('property', 'og:site_name', brand.name || '');
      var site = (seo.siteUrl || '').replace(/\/+$/, '');
      if (seo.ogImage) setMeta('property', 'og:image', /^https?:/.test(seo.ogImage) ? seo.ogImage : (site ? site + '/' + seo.ogImage : seo.ogImage));
      if (c.integrations && c.integrations.yandexVerification) setMeta('name', 'yandex-verification', c.integrations.yandexVerification);
      if (site) {
        var link = d.head.querySelector('link[rel="canonical"]');
        if (!link) { link = d.createElement('link'); link.rel = 'canonical'; d.head.appendChild(link); }
        link.href = site + '/' + (NH.page === 'home' ? '' : (location.pathname.split('/').pop() || ''));
        setMeta('property', 'og:url', link.href);
      }
      
    },
    jsonld: function (c) {
      var ct = c.contacts || {}, brand = c.brand || {}, seo = c.seo || {};
      var phone = (ct.phones && ct.phones[0] && ct.phones[0].number) || '';
      var data = {
        '@context': 'https://schema.org',
        '@type': 'SportsActivityLocation',
        name: brand.name || '',
        description: seo.description || brand.slogan || '',
        telephone: phone,
        email: (c.legal && c.legal.email && c.legal.email.indexOf('@') > 0 && c.legal.email.indexOf('ваш-домен') < 0) ? c.legal.email : undefined,
        address: { '@type': 'PostalAddress', streetAddress: ct.street || '', addressLocality: ct.city || '', addressCountry: 'RU' },
        url: seo.siteUrl || undefined,
        sameAs: (ct.socials || []).filter(function (s) { return s.url && s.type !== 'instagram'; }).map(function (s) { return s.url; }),
        priceRange: seo.priceRange || undefined
      };
      var el = d.getElementById('nh-jsonld');
      if (!el) { el = d.createElement('script'); el.type = 'application/ld+json'; el.id = 'nh-jsonld'; d.head.appendChild(el); }
      el.textContent = JSON.stringify(data);
    }
  };

  /* ---------- Отрисовка ---------- */
  var cleanups = {}, sigs = {};
  var R = NH.render = {};

  /** Видимые секции главной в порядке из админки. */
  R.visible = function (c) {
    c = c || NH.store.content;
    var L = c.layout || {}, hidden = L.hidden || [];
    return (L.order || []).filter(function (id) { return hidden.indexOf(id) < 0 && c.sections && c.sections[id] && c.sections[id].enabled !== false; });
  };
  /** Пункты меню: видимые секции, у которых задан menuTitle. */
  R.nav = function (c) {
    c = c || NH.store.content;
    return R.visible(c).filter(function (id) { return c.sections[id].menuTitle && (NH.page !== 'home' || NH.sections[id]); })
      .map(function (id) { return { id: id, title: c.sections[id].menuTitle, href: R.link('#' + id) }; });
  };
  /** Ссылка на якорь главной с любой страницы. */
  R.link = function (hash) { return (NH.page === 'home' ? '' : NH.root + 'index.html') + hash; };

  R.ctx = function (id) {
    var c = NH.store.content;
    return { id: id, content: c, nav: R.nav(c), season: u.season(), motion: NH.motion, root: NH.root, link: R.link, media: NH.media, u: u, icon: NH.icon, page: NH.page, preview: NH.isPreview };
  };

  function globalsSig(c) { return JSON.stringify([c.brand, c.contacts, c.legal && { e: c.legal.entityType, n: c.legal.name, i: c.legal.inn, o: c.legal.ogrn, a: c.legal.address, m: c.legal.email, f: c.legal.footerNote, ag: c.legal.ageMark, d: c.legal.metaDisclaimer, no: c.legal.notOffer, k: c.legal.kpp, r: c.legal.rknNumber, dc: c.legal.docs }, c.layout, c.theme, c.newyear, c.integrations, c.payments, NH.motion]); }

  function mountInto(id, el, data, gsig, force) {
    var mod = NH.sections[id];
    if (!mod || !el) return false;
    var s = gsig + '|' + JSON.stringify(data || {});
    if (!force && sigs[id] === s) return false;
    sigs[id] = s;
    if (cleanups[id]) { try { cleanups[id](); } catch (e) { console.error('[NH] очистка секции "' + id + '"', e); } cleanups[id] = null; }
    try {
      var ctx = R.ctx(id);
      el.innerHTML = mod.render(data || {}, ctx) || '';
      el.classList.remove('nh-error');
      if (mod.mount) { var c = mod.mount(el, data || {}, ctx); if (typeof c === 'function') cleanups[id] = c; }
    } catch (e) {
      console.error('[NH] ошибка в секции "' + id + '"', e);
      el.innerHTML = ''; el.classList.add('nh-error');
    }
    return true;
  }

  /** Полная (инкрементальная) перерисовка: шапка, секции главной, подвал. */
  R.all = function (opts) {
    opts = opts || {};
    var c = NH.store.content; if (!c) return;
    NH.theme.apply(c.theme);
    var g = globalsSig(c), changed = [];
    var header = d.getElementById('nh-header'), footer = d.getElementById('nh-footer'), main = d.getElementById('main');
    if (mountInto('header', header, (c.sections || {}).header, g, opts.force)) changed.push(header);

    if (NH.page === 'home' && main) {
      var ids = R.visible(c).filter(function (id) { return NH.sections[id]; });
      // удалить исчезнувшие секции
      u.qsa(':scope > section[data-section]', main).forEach(function (sec) {
        var id = sec.getAttribute('data-section');
        if (ids.indexOf(id) < 0) { if (cleanups[id]) { try { cleanups[id](); } catch (e) { /* noop */ } cleanups[id] = null; } sigs[id] = null; sec.remove(); }
      });
      // создать/упорядочить и отрисовать
      ids.forEach(function (id, i) {
        var sec = main.querySelector(':scope > section[data-section="' + id + '"]');
        if (!sec) {
          sec = d.createElement('section');
          sec.id = id; sec.className = 'nh-section nh-section--' + id; sec.setAttribute('data-section', id);
          sec.setAttribute('aria-labelledby', id + '-title');
        }
        var at = main.querySelectorAll(':scope > section[data-section]')[i];
        if (at !== sec) main.insertBefore(sec, at || null);
        if (mountInto(id, sec, c.sections[id], g, opts.force)) changed.push(sec);
      });
    }
    if (mountInto('footer', footer, (c.sections || {}).footer, g, opts.force)) changed.push(footer);

    NH.seo.apply(c);
    if (NH.fx && NH.fx.refresh) changed.forEach(function (el) { try { NH.fx.refresh(el); } catch (e) { console.error('[NH] fx.refresh', e); } });
    NH.emit('rendered', { changed: changed });
  };

  /** Перерисовать одну секцию. */
  R.section = function (id, overrides) {
    var c = NH.store.content, el = id === 'header' ? d.getElementById('nh-header') : id === 'footer' ? d.getElementById('nh-footer') : d.querySelector('#main > section[data-section="' + id + '"]');
    var data = (c.sections || {})[id];
    if (overrides) data = Object.assign({}, data, overrides);
    if (mountInto(id, el, data, globalsSig(c), true) && NH.fx && NH.fx.refresh) NH.fx.refresh(el);
  };

  // Пересоздаём только два холста, зависящих от настройки в момент запуска.
  // Открытые вопросы, фильтры, диалоги и выбранный сезон остаются на месте.
  function motionChanged() {
    var c = NH.store && NH.store.content;
    if (!c) return;
    var before = NH.motion;
    NH.theme.apply(c.theme);
    if (before === NH.motion) return;
    var root = d.querySelector('#hero .hero[data-season]');
    var frame = d.activeElement && d.activeElement.closest('#hero,#cta');
    var focusIndex = frame ? u.qsa('a,button', frame).indexOf(d.activeElement) : -1;
    if (root) R.section('hero', { scene: root.getAttribute('data-season') });
    if (d.getElementById('cta')) R.section('cta');
    if (NH.ny) NH.ny.update(c);
    if (NH.fx) NH.fx.refresh(d.body);
    var focus = frame && u.qsa('a,button', frame)[focusIndex];
    if (focus) focus.focus({ preventScroll: true });
  }
  if (w.matchMedia) {
    var preference = w.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.addEventListener) preference.addEventListener('change', motionChanged);
    else if (preference.addListener) preference.addListener(motionChanged);
  }
})(window, document, window.NH);

;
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

;
/* =========================================================================
   Новые Горизонты · эффекты (fx.js) · владелец: fx
   Декларативные атрибуты (CONTRACT §5.1), обрабатываются NH.fx.refresh(root):
     data-reveal="up|down|left|right|zoom|fade|blur|flip|clip" (+ data-reveal-delay)
     data-reveal-stagger="80"   у родителя: лесенка для [data-reveal] внутри
     data-split="words|chars"   разбивка текста (aria-label + aria-hidden кусочки)
     data-count="1400" (+ data-count-prefix / -suffix / -duration / -from)
     data-tilt="8" (+ data-tilt-glare) · data-magnetic="0.3" · data-spotlight
     data-parallax="0.15" · data-cursor="Смотреть" | "hide"
   Плюс: свой курсор (мышь, motion-full, без html.no-cursor), полоса прогресса
   прокрутки, «волна» на .btn, NH.fx.confetti(x, y, {count, colors, spread, power, shapes}).
   Уровни NH.motion: full = всё · soft = только затухания · off = ничего не скрыто.
   Всё на IntersectionObserver + один rAF-цикл, который засыпает, когда покой.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u, html = d.documentElement;
  var fx = NH.fx = NH.fx || {};

  var REVEALS = { up: 1, down: 1, left: 1, right: 1, zoom: 1, fade: 1, blur: 1, flip: 1, clip: 1 };
  var SEL = '[data-reveal],[data-split],[data-count],[data-tilt],[data-magnetic],[data-parallax]';
  var F_REVEAL = 1, F_SPLIT = 2, F_COUNT = 4, F_GLARE = 8, F_PAR = 16, F_MAG = 32;
  var flags = new WeakMap();
  var hasIO = 'IntersectionObserver' in w;

  var S = {
    inited: false, gate: false, level: 'full', hide: false, hover: false, cursorOn: false,
    vw: w.innerWidth, vh: w.innerHeight, mobile: w.innerWidth < 768
  };
  var now = function () { return (w.performance && performance.now) ? performance.now() : Date.now(); };
  var canHover = function () { return !!(w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches); };
  function num(v, fb) { v = parseFloat(v); return isFinite(v) ? v : fb; }
  function flag(el, f) { return (flags.get(el) || 0) & f; }
  function setFlag(el, f) { flags.set(el, (flags.get(el) || 0) | f); }
  function lerpK(k, dt) { return 1 - Math.pow(1 - k, Math.min(4, dt * 60)); }  // независимо от частоты кадров

  /* =======================================================================
     Уровень анимации и классы на <html>
     ======================================================================= */
  function sync() {
    var lvl = NH.motion === 'soft' || NH.motion === 'off' ? NH.motion : 'full';
    S.level = lvl;
    S.hide = lvl !== 'off' && !NH.isPreview;
    S.hover = lvl === 'full' && canHover();
    html.classList.toggle('fx-on', S.hide);
    var wantCursor = S.hover && !NH.isPreview && !html.classList.contains('no-cursor');
    if (wantCursor !== S.cursorOn) { S.cursorOn = wantCursor; cursor.toggle(); }
    if (lvl === 'off') finishCounts();
  }

  /* =======================================================================
     Ворота: появления ждут конца прелоадера (событие 'ready')
     ======================================================================= */
  function openGate() {
    if (S.gate) return;
    S.gate = true;
    cursor.toggle();
    scheduleFlush();
    countQueue.splice(0).forEach(startCount);
    parallax.update();
  }

  /* =======================================================================
     1. Появление
     ======================================================================= */
  var revealIO = null, queue = [], flushQueued = false, pending = new Set();
  var proxies = new Map();   // горизонтальная карусель → её карточки (появляются вместе с ней)

  function revealEntries(entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var t = en.target, kids = proxies.get(t);
      revealIO.unobserve(t);
      if (kids) { proxies.delete(t); kids.forEach(function (k) { if (pending.delete(k)) queue.push(k); }); }
      if (pending.delete(t)) queue.push(t);
    });
    scheduleFlush();
  }
  /** Ближайший предок с горизонтальной прокруткой (карусели на телефоне). */
  function hScroller(el) {
    for (var p = el.parentElement, i = 0; p && i < 5 && p !== d.body; p = p.parentElement, i++) {
      if (p.classList.contains('nh-section')) break;
      var ox = getComputedStyle(p).overflowX;
      if ((ox === 'auto' || ox === 'scroll') && p.scrollWidth > p.clientWidth + 4) return p;
    }
    return null;
  }
  function scheduleFlush() {
    if (flushQueued || !S.gate || !queue.length) return;
    flushQueued = true;
    w.requestAnimationFrame(flush);
  }
  function staggerOf(el) {
    var p = el.parentElement && el.parentElement.closest('[data-reveal-stagger]');
    if (!p) return null;
    return { el: p, step: u.clamp(num(p.getAttribute('data-reveal-stagger'), 80), 0, 600) };
  }
  /** Пакет элементов, вошедших в кадр одновременно: лесенка в порядке DOM. */
  function flush() {
    flushQueued = false;
    var list = queue.splice(0).filter(function (el) { return el.isConnected; });
    list.sort(function (a, b) { return a === b ? 0 : (a.compareDocumentPosition(b) & 4 ? -1 : 1); });
    var counters = new Map();
    list.forEach(function (el) {
      var delay = u.clamp(num(el.getAttribute('data-reveal-delay'), 0), 0, 4000);
      var st = staggerOf(el);
      if (st && el.hasAttribute('data-reveal')) {
        var k = counters.get(st.el) || 0;
        counters.set(st.el, k + 1);
        delay += Math.min(k * st.step, 1100);
      }
      show(el, delay);
    });
  }
  function show(el, delay) {
    if (el.classList.contains('fx-in')) return;
    el.__fxDelay = delay;
    if (delay) el.style.setProperty('--fx-delay', delay + 'ms');
    el.classList.add('fx-in');
    var total = delay + (el.__fxSpan || 0) + 1700;
    if (el.__fxGrad) layoutGrad(el);
    setTimeout(function () {
      el.classList.add('fx-done');
      el.style.removeProperty('--fx-delay');
    }, total);
  }
  function setupReveal(el) {
    setFlag(el, F_REVEAL);
    if (!S.hide || !revealIO) return;
    var t = el.getAttribute('data-reveal');
    if (!REVEALS[t]) el.setAttribute('data-reveal', 'up');
    if (t === 'clip') {
      var r = getComputedStyle(el).borderTopLeftRadius;
      if (r && r !== '0px') el.style.setProperty('--fx-r', r);
    }
    el.classList.add('fx-r');
    pending.add(el);
    var sc = hScroller(el);
    if (sc) { var l = proxies.get(sc); if (!l) proxies.set(sc, l = []); l.push(el); revealIO.observe(sc); }
    else revealIO.observe(el);
  }

  /* =======================================================================
     2. Разбивка текста
     ======================================================================= */
  var gradHosts = new Set();
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, SVG: 1, IMG: 1, VIDEO: 1, CANVAS: 1, IFRAME: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, BUTTON: 1 };
  var SPACE = /([ \t\n\r\f\v]+)/;  // неразрывные пробелы (7 500) не делят слово

  function isGrad(node) {
    if (node.nodeType !== 1) return false;
    var cs = getComputedStyle(node);
    var clip = cs.webkitBackgroundClip || cs.backgroundClip || '';
    return clip.indexOf('text') > -1 && cs.backgroundImage && cs.backgroundImage !== 'none';
  }
  function setupSplit(el) {
    setFlag(el, F_SPLIT);
    if (!S.hide || !revealIO) return;
    if (S.level !== 'full') {                       // motion-soft: плавное затухание целиком
      el.classList.add('fx-sf', 'fx-r');
      pending.add(el); revealIO.observe(el);
      return;
    }
    var text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    var mode = el.getAttribute('data-split') === 'chars' ? 'chars' : 'words';
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', text);
    var units = [], hosts = [];

    function unitsFor(str, host) {
      var frag = d.createDocumentFragment();
      str.split(SPACE).forEach(function (part) {
        if (!part) return;
        if (SPACE.test(part)) { frag.appendChild(d.createTextNode(part)); return; }
        var wEl = d.createElement('span');
        wEl.className = 'fx-w';
        wEl.setAttribute('aria-hidden', 'true');
        if (mode === 'words') {
          var inner = d.createElement('span');
          inner.className = 'fx-wi' + (host ? ' fx-g' : '');
          inner.textContent = part;
          inner.style.setProperty('--i', units.length);
          if (host) inner.__fxHost = host;
          units.push(inner);
          wEl.appendChild(inner);
        } else {
          Array.from(part).forEach(function (ch) {
            var c = d.createElement('span');
            c.className = 'fx-c' + (host ? ' fx-g' : '');
            c.textContent = ch;
            c.style.setProperty('--i', units.length);
            if (host) c.__fxHost = host;
            units.push(c);
            wEl.appendChild(c);
          });
        }
        frag.appendChild(wEl);
      });
      return frag;
    }
    (function walk(node, host) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          if (!n.nodeValue || !n.nodeValue.trim()) return;
          node.replaceChild(unitsFor(n.nodeValue, host), n);
        } else if (n.nodeType === 1 && !SKIP_TAGS[n.tagName.toUpperCase()] && n.getAttribute('aria-hidden') !== 'true' && !n.classList.contains('visually-hidden')) {
          var h = host;
          if (!h && isGrad(n)) { h = n; hosts.push(n); }
          walk(n, h);
        }
      });
    })(el, isGrad(el) ? (hosts.push(el), el) : null);

    if (!units.length) return;
    hosts.forEach(function (h) {
      h.style.setProperty('--fx-gimg', getComputedStyle(h).backgroundImage);
      h.classList.add('fx-g-host');
      h.__fxUnits = units.filter(function (x) { return x.__fxHost === h; });
      gradHosts.add(h);
    });
    var n = units.length;
    var step = mode === 'chars' ? Math.min(32, 900 / n) : Math.min(75, 850 / n);
    el.style.setProperty('--fx-step', step.toFixed(1) + 'ms');
    el.__fxSpan = step * n;
    el.__fxGrad = hosts.length > 0;
    el.classList.add('fx-s', 'fx-s--' + mode, 'fx-r');
    if (hosts.length) layoutGrad(el);
    if (!el.hasAttribute('data-reveal')) { pending.add(el); revealIO.observe(el); }
  }
  /** Градиент заголовка (.title-grad и т.п.) непрерывно тянется через все кусочки. */
  function layoutGrad(root) {
    gradHosts.forEach(function (h) {
      if (!h.isConnected) { gradHosts.delete(h); return; }
      if (root && root !== h && !root.contains(h)) return;
      var hr = h.getBoundingClientRect();
      if (!hr.width) return;
      var size = Math.round(hr.width) + 'px ' + Math.round(hr.height) + 'px';
      (h.__fxUnits || []).forEach(function (un) {
        var wr = un.parentNode.getBoundingClientRect();
        var x = wr.left - hr.left + un.offsetLeft, y = wr.top - hr.top + un.offsetTop;
        un.style.backgroundSize = size;
        un.style.backgroundPosition = (-x).toFixed(1) + 'px ' + (-y).toFixed(1) + 'px';
      });
    });
  }

  /* =======================================================================
     3. Счётчики
     ======================================================================= */
  var countIO = null, countQueue = [], counts = new Set();

  function countParts(el) {
    var raw = String(el.getAttribute('data-count') || '').replace(/[\s  ]/g, '').replace(',', '.');
    var to = parseFloat(raw);
    if (!isFinite(to)) return null;
    var dec = Math.min(3, (raw.split('.')[1] || '').length);
    return {
      to: to, dec: dec,
      from: num(el.getAttribute('data-count-from'), 0),
      pre: el.getAttribute('data-count-prefix') || '', suf: el.getAttribute('data-count-suffix') || '',
      dur: u.clamp(num(el.getAttribute('data-count-duration'), 1700), 200, 8000)
    };
  }
  function fmtCount(p, v) {
    var s;
    if (p.dec) { var f = Math.abs(v).toFixed(p.dec).split('.'); s = (v < 0 ? '−' : '') + u.num(f[0]) + ',' + f[1]; }
    else s = (v < 0 ? '−' : '') + u.num(Math.abs(Math.round(v)));
    return p.pre + s + p.suf;
  }
  /** Пишем в первый текстовый узел с цифрами, не трогая вложенную разметку. */
  function writeCount(el, text) {
    var tn = el.__fxText;
    if (!tn || !tn.isConnected || tn.parentNode !== el && !el.contains(tn)) {
      tn = null;
      var it = d.createTreeWalker(el, 4, null);
      while (it.nextNode()) { if (/\d/.test(it.currentNode.nodeValue)) { tn = it.currentNode; break; } }
      if (!tn) { if (el.children.length) return; el.textContent = ''; tn = el.appendChild(d.createTextNode('')); }
      el.__fxText = tn;
    }
    tn.nodeValue = text;
  }
  function setupCount(el) {
    setFlag(el, F_COUNT);
    var p = countParts(el);
    if (!p || !S.hide || !countIO) return;
    el.__fxCount = p;
    writeCount(el, fmtCount(p, p.from));
    counts.add(el);
    countIO.observe(el);
  }
  function countEntries(entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      countIO.unobserve(en.target);
      if (S.gate) startCount(en.target); else countQueue.push(en.target);
    });
  }
  function startCount(el) {
    var p = el.__fxCount;
    if (!p || el.__fxCounting || !el.isConnected) return;
    el.__fxCounting = true;
    var host = el.closest('.fx-r:not(.fx-done)');
    var wait = 180 + (host && host.__fxDelay ? host.__fxDelay : 0);
    setTimeout(function () {
      var t0 = now();
      (function step() {
        if (!el.isConnected || !el.__fxCount) return;
        var k = Math.min(1, (now() - t0) / p.dur);
        var e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k);          // expo-out: быстро, с мягкой посадкой
        writeCount(el, fmtCount(p, p.from + (p.to - p.from) * e));
        if (k < 1) w.requestAnimationFrame(step); else { counts.delete(el); el.__fxCount = null; }
      })();
    }, wait);
  }
  function finishCounts() {
    counts.forEach(function (el) { var p = el.__fxCount; if (p && el.isConnected) writeCount(el, fmtCount(p, p.to)); el.__fxCount = null; });
    counts.clear();
  }

  /* =======================================================================
     4. Параллакс (только видимые элементы, чтение-потом-запись за кадр)
     ======================================================================= */
  var parallax = (function () {
    var all = new Set(), active = new Set(), io = null, queued = false;
    if (hasIO) io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) active.add(en.target); else active.delete(en.target); });
      api.update();
    }, { rootMargin: '25% 0px 25% 0px' });
    function frame() {
      queued = false;
      if (S.level !== 'full' || !S.hide) return;
      var vh = S.vh, reads = [];
      active.forEach(function (el) {
        if (!el.isConnected) { active.delete(el); return; }
        var r = el.getBoundingClientRect(), cur = el.__fxPy || 0;
        var sp = el.__fxSpeed * (S.mobile ? 0.6 : 1);
        var c = r.top - cur + r.height / 2 - vh / 2;
        var lim = vh * 0.6 * Math.abs(sp) + 20;
        reads.push([el, u.clamp(-c * sp, -lim, lim)]);
      });
      reads.forEach(function (x) {
        if (Math.abs(x[1] - (x[0].__fxPy || 0)) < 0.1) return;
        x[0].__fxPy = x[1];
        x[0].style.setProperty('--fx-py', x[1].toFixed(1) + 'px');
      });
    }
    var api = {
      add: function (el) {
        setFlag(el, F_PAR);
        el.__fxSpeed = u.clamp(num(el.getAttribute('data-parallax'), 0.15), -1, 1);
        all.add(el);
        if (io) io.observe(el);
      },
      update: function () { if (!queued && active.size) { queued = true; w.requestAnimationFrame(frame); } },
      prune: function () { all.forEach(function (el) { if (!el.isConnected) { all.delete(el); active.delete(el); if (io) io.unobserve(el); } }); }
    };
    return api;
  })();

  /* =======================================================================
     5. Указатель: курсор, наклон, магнит, подсветка (один rAF-цикл)
     ======================================================================= */
  var P = { x: -100, y: -100, has: false, target: null, moved: false };
  var loopOn = false, lastT = 0;
  var tilts = new Map();         // el → {rx, ry, tx, ty}
  var magnets = new Set(), magActive = new Set(), magIO = null;
  var spotEl = null, spotDirty = false;

  if (hasIO) magIO = new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) magActive.add(en.target); else magActive.delete(en.target); });
  }, { rootMargin: '10% 0px' });

  function addMagnet(el) {
    setFlag(el, F_MAG);
    magnets.add(el);
    if (magIO) magIO.observe(el);
  }
  function wake() { if (!loopOn) { loopOn = true; lastT = now(); w.requestAnimationFrame(tick); } }

  function tick(t) {
    var dt = Math.min(0.05, Math.max(0.001, ((t || now()) - lastT) / 1000));
    lastT = t || now();
    var busy = false;

    // подсветка за курсором
    if (spotDirty && spotEl) {
      spotDirty = false;
      var sr = spotEl.getBoundingClientRect();
      spotEl.style.setProperty('--mx', (P.x - sr.left).toFixed(0) + 'px');
      spotEl.style.setProperty('--my', (P.y - sr.top).toFixed(0) + 'px');
    }

    // наклон
    tilts.forEach(function (s, el) {
      var k = lerpK(0.14, dt);
      s.rx += (s.tx - s.rx) * k; s.ry += (s.ty - s.ry) * k;
      var rest = !s.on && Math.abs(s.rx) < 0.02 && Math.abs(s.ry) < 0.02;
      if (rest || !el.isConnected) {
        el.style.transform = ''; el.classList.remove('fx-tilting'); tilts.delete(el); return;
      }
      el.style.transform = 'perspective(1000px) rotateX(' + s.rx.toFixed(2) + 'deg) rotateY(' + s.ry.toFixed(2) + 'deg)';
      busy = true;
    });

    // магниты
    if (S.hover && magActive.size) {
      var reads = [];
      magActive.forEach(function (el) {
        if (!el.isConnected) { magActive.delete(el); return; }
        var m = el.__fxM || (el.__fxM = { x: 0, y: 0, tx: 0, ty: 0 });
        if (el.closest('.fx-r:not(.fx-done)')) return;    // ждёт окончания появления
        var r = el.getBoundingClientRect();
        var cx = r.left - m.x + r.width / 2, cy = r.top - m.y + r.height / 2;
        var pad = Math.min(70, Math.max(r.width, r.height) * 0.45);
        var inside = P.has && P.x > r.left - m.x - pad && P.x < r.right - m.x + pad && P.y > r.top - m.y - pad && P.y < r.bottom - m.y + pad;
        var str = u.clamp(num(el.getAttribute('data-magnetic'), 0.3), 0, 1);
        reads.push([el, m, inside ? (P.x - cx) * str : 0, inside ? (P.y - cy) * str : 0, inside]);
      });
      reads.forEach(function (x) {
        var el = x[0], m = x[1], k = lerpK(0.16, dt);
        m.x += (x[2] - m.x) * k; m.y += (x[3] - m.y) * k;
        el.classList.toggle('is-magnet', x[4]);
        if (Math.abs(m.x) < 0.05 && Math.abs(m.y) < 0.05 && !x[4]) {
          if (m.x || m.y) { m.x = m.y = 0; el.style.removeProperty('--fx-mx'); el.style.removeProperty('--fx-my'); }
          return;
        }
        el.style.setProperty('--fx-mx', m.x.toFixed(2) + 'px');
        el.style.setProperty('--fx-my', m.y.toFixed(2) + 'px');
        if (Math.abs(x[2] - m.x) > 0.05 || Math.abs(x[3] - m.y) > 0.05) busy = true;
      });
    }

    if (cursor.frame(dt)) busy = true;

    if (busy) w.requestAnimationFrame(tick); else loopOn = false;
  }

  function tiltState(el) {
    var s = tilts.get(el);
    if (!s) { s = { rx: 0, ry: 0, tx: 0, ty: 0, on: false, rect: null }; tilts.set(el, s); el.classList.add('fx-tilting'); }
    return s;
  }
  function tiltMove(el) {
    var s = tiltState(el);
    s.on = true;
    if (!s.rect) s.rect = el.getBoundingClientRect();
    var r = s.rect;
    var px = u.clamp((P.x - r.left) / (r.width || 1), 0, 1), py = u.clamp((P.y - r.top) / (r.height || 1), 0, 1);
    var max = u.clamp(num(el.getAttribute('data-tilt'), 8), 0, 25);
    s.ty = (px - 0.5) * 2 * max;
    s.tx = -(py - 0.5) * 2 * max;
    if (el.__fxGlare) { el.style.setProperty('--fx-gx', (px * 100).toFixed(1) + '%'); el.style.setProperty('--fx-gy', (py * 100).toFixed(1) + '%'); }
  }
  function tiltLeave(el) { var s = tilts.get(el); if (s) { s.on = false; s.tx = s.ty = 0; s.rect = null; } }
  function addGlare(el) {
    setFlag(el, F_GLARE);
    if (!el.hasAttribute('data-tilt-glare') || el.querySelector(':scope > .fx-glare')) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    var g = d.createElement('span');
    g.className = 'fx-glare'; g.setAttribute('aria-hidden', 'true');
    el.appendChild(g);
    el.__fxGlare = true;
  }

  var curTilt = null;
  function onPointerMove(e) {
    if (e.pointerType === 'touch') { cursor.touch(); return; }
    P.x = e.clientX; P.y = e.clientY; P.has = true;
    var t = e.target && e.target.nodeType === 1 ? e.target : null;
    // подсветка (motion-full и soft)
    if (S.level !== 'off') {
      var sp = t && t.closest ? t.closest('[data-spotlight]') : null;
      if (sp) { spotEl = sp; spotDirty = true; }
    }
    // наклон: только мышь и motion-full
    if (S.hover) {
      var tl = t && t.closest ? t.closest('[data-tilt]') : null;
      if (tl !== curTilt) { if (curTilt) tiltLeave(curTilt); curTilt = tl; }
      if (tl) tiltMove(tl);
    }
    cursor.move(e);
    wake();
  }
  function onScroll() {
    tilts.forEach(function (s) { s.rect = null; });
    if (curTilt) tiltMove(curTilt);
    parallax.update();
    progress.update();
    if (S.hover && (magActive.size || S.cursorOn)) wake();
  }
  function onResize() {
    S.vw = w.innerWidth; S.vh = w.innerHeight; S.mobile = S.vw < 768;
    progress.measure();
    parallax.update();
    layoutGradSoon();
    var h = canHover();
    if (h !== S.hover && S.level === 'full') sync();
  }
  var layoutGradSoon = u.debounce(function () { layoutGrad(null); }, 160);

  /* =======================================================================
     Курсор: точка (мгновенно) + кольцо с инерцией, морфинг на интерактиве
     ======================================================================= */
  var cursor = (function () {
    var root = null, ring = null, shape = null, dot = null, label = null;
    var rx = -100, ry = -100, mode = '', morphEl = null, morphR = 0, visible = false, lastLabel = '', lastW = '', lastH = '';
    var INTERACTIVE = 'a[href],button,[role="button"],[role="tab"],label,summary,select,[data-magnetic],[data-lead],input[type="checkbox"],input[type="radio"],input[type="range"],input[type="submit"],input[type="button"],[tabindex]:not([tabindex="-1"])';
    var TEXT = 'input:not([type="checkbox"],[type="radio"],[type="range"],[type="button"],[type="submit"],[type="reset"],[type="color"],[type="file"],[type="date"]),textarea,[contenteditable="true"],[contenteditable=""]';

    function build() {
      root = d.createElement('div');
      root.className = 'fx-cursor';
      root.setAttribute('aria-hidden', 'true');
      root.innerHTML = '<div class="fx-cursor__ring"><span class="fx-cursor__shape"></span><span class="fx-cursor__label"></span></div><div class="fx-cursor__dot"></div>';
      ring = root.firstChild; shape = ring.firstChild; label = ring.lastChild; dot = root.lastChild;
      d.body.appendChild(root);
    }
    function setMode(m, el) {
      if (m === mode && el === morphEl) return;
      root.classList.remove('is-' + mode);
      mode = m; morphEl = m === 'morph' ? el : null;
      if (m) root.classList.add('is-' + m);
      lastW = lastH = '';
      if (morphEl) morphR = parseFloat(getComputedStyle(morphEl).borderTopLeftRadius) || 0;
      else { shape.style.removeProperty('--cw'); shape.style.removeProperty('--ch'); shape.style.removeProperty('--cr'); }
      wake();
    }
    function classify(t) {
      if (!t || !t.closest) return ['', null];
      var lab = t.closest('[data-cursor]');
      if (lab) {
        var v = (lab.getAttribute('data-cursor') || '').trim();
        if (v === 'hide' || v === 'none') return ['hidden', null];
        if (v) return ['label', v];
      }
      if (t.closest(TEXT)) return ['text', null];
      if (t.closest('iframe,video[controls]')) return ['hidden', null];
      var it = t.closest(INTERACTIVE);
      if (!it) return ['', null];
      if (it.matches('.btn,[data-magnetic]') && !it.matches(':disabled')) {
        var r = it.getBoundingClientRect();
        if (r.width < 360 && r.height < 140) return ['morph', it];
      }
      return ['hover', null];
    }
    function setLabel(v) {
      if (v === lastLabel) return;
      lastLabel = v;
      label.textContent = v;
      var wdt = Math.ceil(label.scrollWidth || 0);
      shape.style.setProperty('--lw', Math.min(150, Math.max(92, wdt + 30)) + 'px');
    }
    var api = {
      toggle: function () {
        var on = S.cursorOn && S.gate;
        html.classList.toggle('fx-cursor-on', on);
        if (on && !root && d.body) build();
        if (!on && root) { root.classList.remove('is-visible'); visible = false; }
      },
      touch: function () { if (root && visible) { root.classList.remove('is-visible'); visible = false; } },
      move: function (e) {
        if (!root || !html.classList.contains('fx-cursor-on')) return;
        dot.style.translate = e.clientX + 'px ' + e.clientY + 'px';   // translate, не transform: иначе scale умножит смещение
        if (!visible) {
          visible = true; root.classList.add('is-visible');
          if (rx < -50) { rx = e.clientX; ry = e.clientY; }
        }
      },
      over: function (e) {
        if (!root || !html.classList.contains('fx-cursor-on') || e.pointerType === 'touch') return;
        var c = classify(e.target);
        if (c[0] === 'label') { setLabel(c[1]); setMode('label', null); }
        else setMode(c[0], c[1]);
      },
      out: function (e) {
        if (!root) return;
        if (!e.relatedTarget) { root.classList.remove('is-visible'); visible = false; }
      },
      down: function (on) { if (root) root.classList.toggle('is-down', on); },
      /** Шаг анимации кольца; true = ещё движется. */
      frame: function (dt) {
        if (!root || !visible) return false;
        var tx = P.x, ty = P.y, k = lerpK(0.2, dt);
        if (mode === 'morph' && morphEl) {
          if (!morphEl.isConnected) { setMode('hover', null); }
          else {
            var r = morphEl.getBoundingClientRect();
            var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            tx = cx + (P.x - cx) * 0.12; ty = cy + (P.y - cy) * 0.12;
            var cw = Math.round(r.width + 12) + 'px', ch = Math.round(r.height + 12) + 'px';
            if (cw !== lastW || ch !== lastH) {
              lastW = cw; lastH = ch;
              shape.style.setProperty('--cw', cw);
              shape.style.setProperty('--ch', ch);
              shape.style.setProperty('--cr', Math.min(morphR + 6, (r.height + 12) / 2).toFixed(1) + 'px');
            }
            k = lerpK(0.26, dt);
          }
        }
        rx += (tx - rx) * k; ry += (ty - ry) * k;
        ring.style.translate = rx.toFixed(2) + 'px ' + ry.toFixed(2) + 'px';
        return Math.abs(tx - rx) > 0.15 || Math.abs(ty - ry) > 0.15;
      }
    };
    return api;
  })();

  /* =======================================================================
     6. Полоса прогресса прокрутки
     ======================================================================= */
  var progress = (function () {
    var bar = null, max = 1, queued = false, shown = false;
    function frame() {
      queued = false;
      if (!bar) return;
      var y = w.scrollY || w.pageYOffset || 0;
      var p = max > 0 ? u.clamp(y / max, 0, 1) : 0;
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      var on = y > 24 && max > S.vh * 0.5;
      if (on !== shown) { shown = on; bar.classList.toggle('is-on', on); }
    }
    return {
      init: function () {
        if (bar || !d.body) return;
        bar = d.createElement('div');
        bar.className = 'fx-progress';
        bar.setAttribute('aria-hidden', 'true');
        d.body.appendChild(bar);
        this.measure();
        if ('ResizeObserver' in w) new ResizeObserver(u.rafThrottle(this.measure.bind(this))).observe(d.body);
      },
      measure: function () { max = Math.max(0, html.scrollHeight - w.innerHeight); progress.update(); },
      update: function () { if (!queued && bar) { queued = true; w.requestAnimationFrame(frame); } }
    };
  })();

  /* =======================================================================
     7. «Волна» на кнопках
     ======================================================================= */
  function ripple(btn, x, y) {
    if (S.level !== 'full' || !btn || btn.disabled || btn.classList.contains('is-loading')) return;
    var r = btn.getBoundingClientRect();
    if (!r.width) return;
    if (x == null) { x = r.left + r.width / 2; y = r.top + r.height / 2; }
    var size = Math.ceil(Math.hypot(Math.max(x - r.left, r.right - x), Math.max(y - r.top, r.bottom - y)) * 2.2);
    var s = d.createElement('span');
    s.className = 'fx-ripple';
    s.setAttribute('aria-hidden', 'true');
    s.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (x - r.left - size / 2).toFixed(1) + 'px;top:' + (y - r.top - size / 2).toFixed(1) + 'px';
    btn.appendChild(s);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 800);
  }

  /* =======================================================================
     8. Конфетти: NH.fx.confetti(x, y, {count, colors, spread, power, shapes})
     ======================================================================= */
  var confetti = (function () {
    var cv = null, ctx = null, parts = [], running = false, dpr = 1, last = 0, W = 0, H = 0;
    function size() {
      if (!cv) return;
      dpr = Math.min(w.devicePixelRatio || 1, S.mobile ? 1.5 : 2);
      W = w.innerWidth; H = w.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function ensure() {
      if (cv) return true;
      cv = d.createElement('canvas');
      cv.className = 'fx-confetti';
      cv.setAttribute('aria-hidden', 'true');
      ctx = cv.getContext('2d');
      if (!ctx) { cv = null; return false; }
      d.body.appendChild(cv);
      size();
      w.addEventListener('resize', size);
      return true;
    }
    function destroy() {
      w.removeEventListener('resize', size);
      if (cv && cv.parentNode) cv.parentNode.removeChild(cv);
      cv = ctx = null; parts = []; running = false;
    }
    function star(c, r) {
      c.beginPath();
      for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      c.closePath(); c.fill();
    }
    function frame(t) {
      if (!cv) return;
      var real = Math.min(0.25, Math.max(0.001, (t - last) / 1000)); last = t;
      var dt = Math.min(0.04, real);                 // физика устойчива, а «возраст» идёт по реальным часам
      ctx.clearRect(0, 0, W, H);
      var alive = 0;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (p.dead) continue;
        p.age += real;
        if (p.delay > 0) { p.delay -= real; alive++; continue; }
        var drag = Math.pow(p.drag, dt * 60);
        p.vx *= drag; p.vy = p.vy * drag + 1350 * p.grav * dt;
        p.wob += p.wobS * dt;
        p.x += (p.vx + Math.sin(p.wob) * 40) * dt; p.y += p.vy * dt;
        p.rot += p.vr * dt; p.flip += p.flipS * dt;
        var fade = p.age > p.ttl - 0.6 ? Math.max(0, (p.ttl - p.age) / 0.6) : 1;
        if (p.age >= p.ttl || p.y > H + 40) { p.dead = true; continue; }
        alive++;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.flip));
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') { ctx.beginPath(); ctx.arc(0, 0, p.w * 0.45, 0, 6.2832); ctx.fill(); }
        else if (p.shape === 'star') star(ctx, p.w * 0.7);
        else if (p.shape === 'ribbon') ctx.fillRect(-p.w * 0.2, -p.h, p.w * 0.4, p.h * 2);
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (alive) w.requestAnimationFrame(frame); else destroy();
    }
    function palette() {
      var cs = getComputedStyle(html), g = function (n, fb) { return (cs.getPropertyValue(n) || '').trim() || fb; };
      return [g('--accent', '#38e1ff'), g('--accent-2', '#ff8a3d'), g('--accent-3', '#9b7bff'), '#ffffff', '#ffd166'];
    }
    return function (x, y, opts) {
      opts = opts || {};
      if (NH.motion === 'off' || !d.body) return Promise.resolve();
      if (!ensure()) return Promise.resolve();
      x = isFinite(+x) && x !== null ? +x : W / 2; y = isFinite(+y) && y !== null ? +y : H * 0.45;
      var n = Math.round(u.clamp(num(opts.count, 110), 1, 400) * (NH.motion === 'soft' ? 0.5 : 1) * (S.mobile ? 0.75 : 1));
      var colors = Array.isArray(opts.colors) && opts.colors.length ? opts.colors : palette();
      var shapes = Array.isArray(opts.shapes) && opts.shapes.length ? opts.shapes : ['rect', 'rect', 'ribbon', 'circle'];
      var spread = u.clamp(num(opts.spread, 360), 10, 360) * Math.PI / 180;
      var power = u.clamp(num(opts.power, 1), 0.2, 3);
      var full = spread >= 6.2;
      for (var i = 0; i < n; i++) {
        var a = full ? Math.random() * 6.2832 : -Math.PI / 2 + (Math.random() - 0.5) * spread;
        var v = (380 + Math.random() * 720) * power;
        var sz = 6 + Math.random() * 7;
        parts.push({
          x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (full ? 260 * power : 120),
          w: sz, h: sz * (0.45 + Math.random() * 0.5), rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 14,
          flip: Math.random() * 6.28, flipS: 4 + Math.random() * 8, wob: Math.random() * 6.28, wobS: 3 + Math.random() * 5,
          drag: 0.955 + Math.random() * 0.02, grav: 0.55 + Math.random() * 0.35, age: 0, ttl: 2.4 + Math.random() * 1.6,
          delay: Math.random() * 0.08, color: colors[i % colors.length], shape: shapes[(Math.random() * shapes.length) | 0]
        });
      }
      if (!running) { running = true; last = now(); w.requestAnimationFrame(frame); }
      return new Promise(function (res) { setTimeout(res, 4200); });
    };
  })();

  /* =======================================================================
     Сканирование и обновление
     ======================================================================= */
  var mo = null;

  function setup(el) {
    if (el.hasAttribute('data-split') && !flag(el, F_SPLIT)) setupSplit(el);
    if (el.hasAttribute('data-reveal') && !flag(el, F_REVEAL)) setupReveal(el);
    if (el.hasAttribute('data-count') && !flag(el, F_COUNT)) setupCount(el);
    if (el.hasAttribute('data-tilt') && !flag(el, F_GLARE)) addGlare(el);
    if (el.hasAttribute('data-parallax') && !flag(el, F_PAR)) parallax.add(el);
    if (el.hasAttribute('data-magnetic') && !flag(el, F_MAG)) addMagnet(el);
  }
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 1 && root.matches && root.matches(SEL)) setup(root);
    if (root.querySelectorAll) u.qsa(SEL, root).forEach(setup);
  }
  function prune() {
    pending.forEach(function (el) { if (!el.isConnected) { pending.delete(el); if (revealIO) revealIO.unobserve(el); } });
    counts.forEach(function (el) { if (!el.isConnected) { counts.delete(el); if (countIO) countIO.unobserve(el); } });
    magnets.forEach(function (el) { if (!el.isConnected) { magnets.delete(el); magActive.delete(el); if (magIO) magIO.unobserve(el); } });
    parallax.prune();
    gradHosts.forEach(function (h) { if (!h.isConnected) gradHosts.delete(h); });
    proxies.forEach(function (l, sc) { if (!sc.isConnected) { proxies.delete(sc); if (revealIO) revealIO.unobserve(sc); } });
    queue = queue.filter(function (el) { return el.isConnected; });
  }
  /** Элементы, добавленные секциями позже (без refresh), тоже обрабатываются. */
  function onMutations(recs) {
    for (var i = 0; i < recs.length; i++) {
      var add = recs[i].addedNodes;
      for (var j = 0; j < add.length; j++) {
        var n = add[j];
        if (n.nodeType !== 1) continue;
        var c = typeof n.className === 'string' ? n.className : '';
        if (c.indexOf('fx-') === 0) continue;
        scan(n);
      }
    }
  }

  /* =======================================================================
     Публичный API
     ======================================================================= */
  fx.init = function () {
    if (S.inited) { fx.refresh(d.body); return; }
    S.inited = true;
    if (hasIO) {
      revealIO = new IntersectionObserver(revealEntries, { rootMargin: '0px 0px -7% 0px', threshold: 0 });
      countIO = new IntersectionObserver(countEntries, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
      // Приостанавливаем фоновую анимацию за пределами экрана.
      // Небольшой запас позволяет возобновить движение до появления секции.
      var scenery = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('fx-away', !entry.isIntersecting);
        });
      }, { rootMargin: '120px 0px' });
      function watchSections() {
        u.qsa('#main > section').forEach(function (section) { scenery.observe(section); });
      }
      watchSections();
      NH.on('rendered', watchSections);
    }
    sync();
    progress.init();
    scan(d.body);

    var pass = { passive: true };
    d.addEventListener('pointermove', onPointerMove, pass);
    d.addEventListener('pointerover', function (e) { cursor.over(e); }, pass);
    d.addEventListener('pointerout', function (e) {
      cursor.out(e);
      if (curTilt && (!e.relatedTarget || !curTilt.contains(e.relatedTarget))) { tiltLeave(curTilt); curTilt = null; wake(); }
    }, pass);
    d.addEventListener('pointerdown', function (e) {
      cursor.down(true);
      var b = e.target && e.target.closest ? e.target.closest('.btn') : null;
      if (b && e.button === 0) ripple(b, e.clientX, e.clientY);
    }, pass);
    d.addEventListener('pointerup', function () { cursor.down(false); }, pass);
    d.addEventListener('click', function (e) {   // клавиатура (Enter/Пробел): волна из центра
      if (e.detail !== 0) return;
      var b = e.target && e.target.closest ? e.target.closest('.btn') : null;
      if (b) ripple(b);
    }, true);
    w.addEventListener('scroll', onScroll, pass);
    w.addEventListener('resize', u.rafThrottle(onResize), pass);
    d.addEventListener('visibilitychange', function () { if (d.hidden) cursor.touch(); });
    w.addEventListener('blur', function () { cursor.touch(); cursor.down(false); });

    if ('MutationObserver' in w && d.body) {
      mo = new MutationObserver(onMutations);
      mo.observe(d.body, { childList: true, subtree: true });
    }
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { layoutGrad(null); progress.measure(); });

    if (NH.isPreview) openGate();
    else { NH.on('ready', openGate); setTimeout(openGate, 4500); }
  };

  /** Повторная обработка после отрисовки секции (идемпотентно). */
  fx.refresh = function (root) {
    if (!S.inited) return;                   // первая отрисовка идёт до init: init просканирует всё
    sync();
    prune();
    scan(root && root.nodeType ? root : d.body);
    parallax.update();
  };

  /** Показать сразу (например, контент модального окна): el или всё внутри root. */
  fx.reveal = function (root) {
    if (!root) return;
    var list = (root.matches && root.matches('.fx-r') ? [root] : []).concat(u.qsa('.fx-r:not(.fx-in)', root));
    list.forEach(function (el) { if (revealIO) revealIO.unobserve(el); pending.delete(el); show(el, 0); });
  };

  fx.confetti = confetti;
  fx.ripple = function (btn) { ripple(btn); };
  fx.level = function () { return S.level; };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · живой пейзаж NH.HorizonScene и общий набор эффектов
   NH.HorizonFX (полярное сияние, снег / солнечная пыль, мягкие спрайты).
   Владелец: hero. Используется первым экраном и экраном входа в админку.

     var s = new NH.HorizonScene(canvas, { season:'winter'|'summer', interactive:true, quality:1 });
     s.start(); s.stop(); s.setSeason('summer'); s.setScroll(px); s.destroy();

   Небо «ночь → рассвет», звёзды, сияние, слоистые хребты Кузнецкого Алатау
   с тайгой, туман, снег зимой, тёплая пыль и озеро с бликами летом.
   Производительность: DPR не выше 2 (1.5 на телефоне), пауза вне экрана и
   во скрытой вкладке, при NH.motion 'soft' | 'off' рисуется один статичный кадр.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH) return;
  var u = NH.u;
  var TAU = Math.PI * 2;

  /* ---------- Мелкие помощники ---------- */
  function now() { return w.performance && w.performance.now ? w.performance.now() : Date.now(); }
  function cnv(wd, ht) { var c = d.createElement('canvas'); c.width = Math.max(1, wd | 0); c.height = Math.max(1, ht | 0); return c; }
  function mixC(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function rgba(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a == null ? 1 : +a.toFixed(3)) + ')'; }
  function smooth(e0, e1, x) { var t = u.clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
  function dprCap(q) {
    var mob = u.isMobile() || u.isTouch();
    var r = Math.min(w.devicePixelRatio || 1, mob ? 1.5 : 2);
    return Math.max(1, r * (q == null ? 1 : q));
  }
  /** Цвет из CSS-переменной вида '56,225,255' (первая найденная из списка). */
  function rgbVar(names, fb) {
    try {
      var cs = getComputedStyle(d.documentElement);
      for (var i = 0; i < names.length; i++) {
        var v = cs.getPropertyValue(names[i]).trim();
        if (!v) continue;
        if (v.charAt(0) === '#') { v = u.hexToRgb(v); }
        var p = v.split(',').map(function (x) { return parseFloat(x); });
        if (p.length === 3 && p.every(function (x) { return isFinite(x); })) return p;
      }
    } catch (e) { /* нет стилей */ }
    return fb.slice();
  }

  /* ---------- Спрайты (кешируются по цвету) ---------- */
  var spriteCache = {};
  /** Мягкая точка: яркое ядро и ореол. soft=true — ровный диск боке. */
  function dot(c, soft) {
    var key = 'd' + (soft ? 's' : '') + c.map(function (x) { return x | 0; }).join(',');
    if (spriteCache[key]) return spriteCache[key];
    var s = 48, cv = cnv(s, s), x = cv.getContext('2d');
    var g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    if (soft) { g.addColorStop(0, rgba(c, .9)); g.addColorStop(.55, rgba(c, .45)); g.addColorStop(.8, rgba(c, .12)); g.addColorStop(1, rgba(c, 0)); }
    else { g.addColorStop(0, rgba(c, 1)); g.addColorStop(.22, rgba(c, .9)); g.addColorStop(.45, rgba(c, .28)); g.addColorStop(1, rgba(c, 0)); }
    x.fillStyle = g; x.fillRect(0, 0, s, s);
    return (spriteCache[key] = cv);
  }
  /** Широкое свечение (свет за курсором, солнце). */
  function glow(c) {
    var key = 'g' + c.map(function (x) { return x | 0; }).join(',');
    if (spriteCache[key]) return spriteCache[key];
    var s = 256, cv = cnv(s, s), x = cv.getContext('2d');
    var g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, rgba(c, .85)); g.addColorStop(.18, rgba(c, .42)); g.addColorStop(.45, rgba(c, .12)); g.addColorStop(1, rgba(c, 0));
    x.fillStyle = g; x.fillRect(0, 0, s, s);
    return (spriteCache[key] = cv);
  }
  /** Вертикальная «занавесь» сияния: яркий нижний край, растворение вверх. */
  function curtain(c) {
    var cv = cnv(2, 96), x = cv.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, 96);
    g.addColorStop(0, rgba(c, 0)); g.addColorStop(.45, rgba(c, .18)); g.addColorStop(.82, rgba(c, .85)); g.addColorStop(.9, rgba(c, 1)); g.addColorStop(1, rgba(c, 0));
    x.fillStyle = g; x.fillRect(0, 0, 2, 96);
    return cv;
  }

  /* ---------- Полярное сияние ----------
     Рисуется в маленький буфер (≈1/4 размера) и растягивается со сглаживанием:
     мягкое свечение без дорогих фильтров размытия. */
  function Aurora(opts) {
    opts = opts || {};
    var r = u.seeded(opts.seed || 7), n = opts.count || 3;
    this.scale = opts.scale || .25;
    this.step = opts.step || 2;
    this.top = opts.top == null ? .16 : opts.top;
    this.ribbons = [];
    for (var i = 0; i < n; i++) {
      this.ribbons.push({
        y: this.top + i * .085 + r() * .05, amp: .045 + r() * .05, h: .2 + r() * .14,
        f1: 1.2 + r() * 1.6, f2: 2.6 + r() * 2.6, s1: .018 + r() * .025, s2: .012 + r() * .02,
        p: r() * TAU, a: .5 + r() * .35, ci: i % 3
      });
    }
    this.c = cnv(4, 4); this.x = this.c.getContext('2d');
    this.key = ''; this.sprites = [];
  }
  Aurora.prototype.setColors = function (cols) {
    var key = cols.map(function (c) { return c.map(function (v) { return Math.round(v); }).join(','); }).join('|');
    if (key === this.key) return;
    this.key = key; this.sprites = cols.map(curtain);
  };
  Aurora.prototype.resize = function (W, H) {
    this.c.width = Math.max(16, Math.round(W * this.scale));
    this.c.height = Math.max(16, Math.round(H * this.scale));
  };
  Aurora.prototype.render = function (t, intensity) {
    var x = this.x, W = this.c.width, H = this.c.height, step = this.step;
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    x.clearRect(0, 0, W, H);
    if (!this.sprites.length || intensity <= 0) return;
    x.globalCompositeOperation = 'lighter';
    for (var k = 0; k < this.ribbons.length; k++) {
      var rb = this.ribbons[k], sp = this.sprites[rb.ci % this.sprites.length];
      for (var px = -step; px < W + step; px += step) {
        var nx = px / W;
        var wave = Math.sin(nx * rb.f1 * Math.PI + t * rb.s1 * TAU + rb.p) * .65 + Math.sin(nx * rb.f2 * Math.PI - t * rb.s2 * TAU + rb.p * 2) * .35;
        var y = (rb.y + wave * rb.amp) * H;
        var hh = rb.h * H * (.62 + .38 * Math.sin(nx * 6.3 + t * .35 + rb.p));
        var rays = (.58 + .42 * Math.sin(nx * 57 + t * 1.1 + rb.p) * Math.sin(nx * 21 - t * .6)) * (.78 + .22 * Math.sin(nx * 131 + t * 2.1 + rb.p * 3));
        var edge = Math.min(1, nx * 3.2, (1 - nx) * 3.2);
        if (edge <= 0) continue;
        var a = rb.a * intensity * rays * edge * (.55 + .45 * Math.sin(nx * 2.7 + t * .22 + rb.p));
        if (a <= .012) continue;
        x.globalAlpha = a > 1 ? 1 : a;
        x.drawImage(sp, px, y - hh, step + .6, hh);
      }
    }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  };
  Aurora.prototype.draw = function (ctx, dx, dy, dw, dh, alpha, op) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalCompositeOperation = op || 'lighter';
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.c, dx, dy, dw, dh);
    ctx.restore();
  };

  /* ---------- Частицы: снег (зима) и тёплая солнечная пыль (лето) ---------- */
  var DUST = [255, 196, 128], DUST_BOKEH = [255, 160, 92], SNOW = [236, 244, 255];
  function Particles(opts) {
    opts = opts || {};
    this.kind = opts.kind === 'dust' ? 'dust' : 'snow';
    this.density = opts.density || 1;
    this.max = opts.max || 160;
    this.min = opts.min || 18;
    this.list = []; this.W = 0; this.H = 0;
    this.spr = { snow: dot(SNOW), dust: dot(DUST), bokeh: dot(DUST_BOKEH, true), flake: dot(SNOW, true) };
  }
  Particles.prototype.setKind = function (k) { this.kind = k === 'dust' ? 'dust' : 'snow'; };
  Particles.prototype.resize = function (W, H) {
    var first = !this.W;
    this.W = W; this.H = H;
    var target = Math.round(u.clamp(W * H / 8500 * this.density, this.min, this.max));
    while (this.list.length < target) this.list.push(this.spawn({}, true, true));
    if (this.list.length > target) this.list.length = target;
    if (!first) this.list.forEach(function (p) { if (p.x > W + 20) p.x = Math.random() * W; if (p.y > H + 20) p.y = Math.random() * H; });
  };
  Particles.prototype.spawn = function (p, anywhere, visible) {
    var r = Math.random, W = this.W || 1, H = this.H || 1;
    p.k = this.kind; p.z = Math.pow(r(), 1.7); p.ph = r() * TAU; p.f = visible ? 1 : 0;
    if (p.k === 'snow') {
      p.b = r() < .05;                       // крупные близкие хлопья, размытые
      p.s = p.b ? 4 + r() * 5 : .7 + p.z * 2.6;
      p.vy = p.b ? 70 + r() * 40 : 14 + p.z * 56;
      p.vx = (r() - .5) * 10;
      p.sa = 6 + r() * 24; p.sw = .35 + r() * 1.1;
      p.a = p.b ? .22 + r() * .2 : .32 + p.z * .6;
      if (p.b) p.z = 1;
      p.x = r() * W; p.y = anywhere ? r() * H : -12 - r() * 50;
    } else {
      p.b = r() < .08;                       // боке: большие тёплые пятна света
      p.s = p.b ? 7 + r() * 14 : .7 + p.z * 2.2;
      p.vy = -(3 + p.z * 12) * (p.b ? .45 : 1);
      p.vx = (r() - .5) * 9 + 3;
      p.sa = 4 + r() * 14; p.sw = .18 + r() * .55;
      p.a = p.b ? .07 + r() * .09 : .22 + p.z * .62;
      p.x = r() * W; p.y = anywhere ? r() * H : H + 12 + r() * 40;
    }
    return p;
  };
  /** ptr = {x, y, on, r} в пикселях холста: частицы мягко расступаются вокруг курсора. */
  Particles.prototype.update = function (dt, t, ptr) {
    var W = this.W, H = this.H, k = this.kind, L = this.list;
    var push = ptr && ptr.on, R = push ? (ptr.r || 130) : 0, R2 = R * R;
    for (var i = 0; i < L.length; i++) {
      var p = L[i];
      if (p.k !== k) { p.f -= dt * 1.3; if (p.f <= 0) { this.spawn(p, true, false); } }
      else if (p.f < 1) p.f = Math.min(1, p.f + dt * .7);
      var sway = Math.sin(t * p.sw + p.ph) * p.sa;
      p.x += (p.vx + sway) * dt;
      p.y += p.vy * dt;
      if (push) {
        var dx = p.x - ptr.x, dy = p.y - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > .5) {
          var dd = Math.sqrt(d2), f = 1 - dd / R; f = f * f * 210 * dt * (.35 + p.z);
          p.x += dx / dd * f; p.y += dy / dd * f;
        }
      }
      if (p.k === 'snow') { if (p.y > H + 14) this.spawn(p, false, true); }
      else if (p.y < -20) this.spawn(p, false, true);
      if (p.x < -24) p.x += W + 48; else if (p.x > W + 24) p.x -= W + 48;
    }
  };
  Particles.prototype.draw = function (ctx, ox, oy, t, alpha) {
    var L = this.list, s, a, p, i;
    alpha = alpha == null ? 1 : alpha;
    ctx.save();
    // снег: обычное наложение
    ctx.globalCompositeOperation = 'source-over';
    for (i = 0; i < L.length; i++) {
      p = L[i]; if (p.k !== 'snow') continue;
      a = p.a * p.f * alpha; if (a < .01) continue;
      ctx.globalAlpha = a; s = p.s * 3;
      ctx.drawImage(p.b ? this.spr.flake : this.spr.snow, p.x + ox * p.z - s / 2, p.y + oy * p.z - s / 2, s, s);
    }
    // пыль: светится (сложение)
    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < L.length; i++) {
      p = L[i]; if (p.k !== 'dust') continue;
      a = p.a * p.f * alpha * (p.b ? 1 : .5 + .5 * Math.sin(t * 1.9 + p.ph * 3));
      if (a < .01) continue;
      ctx.globalAlpha = a; s = p.s * 3;
      ctx.drawImage(p.b ? this.spr.bokeh : this.spr.dust, p.x + ox * p.z - s / 2, p.y + oy * p.z - s / 2, s, s);
    }
    ctx.restore();
  };

  /* ---------- Палитры ---------- */
  function palettes() {
    var a1 = rgbVar(['--accent-rgb', '--a-accent-rgb'], [56, 225, 255]);
    var a2 = rgbVar(['--accent-2-rgb', '--a-accent-2-rgb'], [255, 138, 61]);
    var a3 = rgbVar(['--accent-3-rgb'], [155, 123, 255]);
    var bg = rgbVar(['--bg-rgb'], [5, 9, 18]);
    return {
      bg: bg,
      winter: {
        sky: [[0, mixC(bg, [2, 4, 12], .3)], [.22, [8, 18, 46]], [.36, [22, 36, 84]], [.45, [62, 62, 132]], [.51, [150, 104, 160]], [.56, [246, 160, 150]], [.6, [255, 204, 166]]],
        aurora: [a1, [96, 255, 186], a3], auroraA: 1,
        sun: [255, 178, 140], sunDisk: false,
        far: [44, 52, 104], near: bg, snow: [206, 222, 255], rim: [255, 196, 176],
        mist: [130, 128, 196], light: mixC(a1, [255, 255, 255], .35), particles: 'snow', stars: 1
      },
      summer: {
        sky: [[0, mixC(bg, [8, 4, 20], .4)], [.22, [34, 18, 66]], [.36, [96, 38, 108]], [.45, [190, 70, 104]], [.51, [248, 120, 84]], [.56, [255, 170, 96]], [.6, [255, 214, 146]]],
        aurora: [a2, [255, 96, 140], a3], auroraA: .38,
        sun: [255, 170, 90], sunDisk: true,
        far: [104, 44, 92], near: bg, snow: [255, 210, 180], rim: [255, 186, 120],
        mist: [214, 110, 120], light: mixC(a2, [255, 230, 190], .35), particles: 'dust', stars: .45,
        water: true
      }
    };
  }

  /* ---------- Хребты ---------- */
  function noise1(seed) {
    var r = u.seeded(seed), v = new Float32Array(512);
    for (var i = 0; i < 512; i++) v[i] = r();
    return function (x) { var i = Math.floor(x), f = x - i, a = v[i & 511], b = v[(i + 1) & 511], s = f * f * (3 - 2 * f); return a + (b - a) * s; };
  }
  function fbm(n, x, oct) { var s = 0, a = .5, f = 1, norm = 0; for (var o = 0; o < oct; o++) { s += a * n(x * f + o * 17.3); norm += a; a *= .5; f *= 2.07; } return s / norm; }
  /** Гребенчатый фрактальный шум: острые скальные пики («Поднебесные Зубья»). */
  function ridged(n, x, oct) {
    var s = 0, a = .5, f = 1, norm = 0, w8 = 1;
    for (var o = 0; o < oct; o++) {
      var v = 1 - Math.abs(n(x * f + o * 31.7) * 2 - 1); v *= v;
      s += v * a * w8; norm += a; w8 = u.clamp(v * 1.8, 0, 1); a *= .52; f *= 2.13;
    }
    return s / norm;
  }
  // base/amp в долях высоты; depth: сила параллакса (0 дальний … 1 ближний)
  var LAYERS = {
    winter: [
      { seed: 3, base: .64, amp: .2, freq: 3.4, oct: 6, ridged: true, pow: 1.25, depth: .12, snow: .55, rim: .55 },
      { seed: 8, base: .69, amp: .13, freq: 4.2, oct: 5, ridged: true, pow: 1.1, depth: .26, snow: .3, rim: .3, mist: true },
      { seed: 13, base: .76, amp: .085, freq: 4.6, oct: 4, depth: .46, trees: .35, treeH: .7, mist: true },
      { seed: 21, base: .845, amp: .07, freq: 5.6, oct: 3, depth: .7, trees: .8, treeH: 1, mist: true },
      { seed: 34, base: .96, amp: .06, freq: 7.2, oct: 3, depth: 1, trees: 1, treeH: 1.5, ground: true }
    ],
    summer: [
      { seed: 3, base: .64, amp: .2, freq: 3.4, oct: 6, ridged: true, pow: 1.25, depth: .12, rim: .6 },
      { seed: 8, base: .69, amp: .13, freq: 4.2, oct: 5, ridged: true, pow: 1.1, depth: .26, rim: .32, mist: true },
      { seed: 13, base: .755, amp: .085, freq: 4.6, oct: 4, depth: .46, trees: .35, treeH: .7, mist: true, waterAfter: true },
      { seed: 34, base: .775, amp: .15, freq: 3.4, oct: 4, depth: 1, trees: 1, treeH: 1.6, shore: [.12, .52] }
    ]
  };
  var WATER_Y = .775;

  function fir(x, cx, by, h) {
    var wd = h * .44;
    x.moveTo(cx, by - h);
    x.lineTo(cx + wd * .2, by - h * .66); x.lineTo(cx + wd * .1, by - h * .64);
    x.lineTo(cx + wd * .36, by - h * .33); x.lineTo(cx + wd * .2, by - h * .31);
    x.lineTo(cx + wd * .5, by);
    x.lineTo(cx - wd * .5, by);
    x.lineTo(cx - wd * .2, by - h * .31); x.lineTo(cx - wd * .36, by - h * .33);
    x.lineTo(cx - wd * .1, by - h * .64); x.lineTo(cx - wd * .2, by - h * .66);
    x.closePath();
  }

  function buildLayers(season, W, H, dpr, pal) {
    var P = pal[season], defs = LAYERS[season], out = [];
    var pad = Math.round(Math.max(36, W * .05));
    var unit = Math.max(W, 980);
    var n = defs.length;
    var sunX = W * (W < 700 ? .62 : .7), sunY = H * .6;
    defs.forEach(function (L, i) {
      var t = n > 1 ? Math.pow(i / (n - 1), .85) : 1;
      var col = mixC(P.far, P.near, t);
      var top = mixC(col, P.sky[P.sky.length - 3][1], (1 - t) * .18);
      var cw = W + pad * 2, c = cnv(Math.ceil(cw * dpr), Math.ceil(H * dpr)), x = c.getContext('2d');
      x.scale(dpr, dpr);
      var nz = noise1(L.seed), pts = [], minY = H, step = W < 700 ? 2.5 : 3;
      for (var px = 0; px <= cw + step; px += step) {
        var nx = (px - pad) / unit * L.freq + L.seed * 3.7;
        var v = L.ridged ? (1 - Math.exp(-2.6 * ridged(nz, nx, L.oct))) / (1 - Math.exp(-2.6)) : fbm(nz, nx, L.oct);
        v = Math.pow(u.clamp(v, 0, 1), L.pow || 1);
        var y = H * (L.base - L.amp * v);
        if (L.shore) { var e = 1 - smooth(L.shore[0], L.shore[1], (px - pad) / W); y = u.lerp(H * WATER_Y + 1, y, e); }
        pts.push(px, y); if (y < minY) minY = y;
      }
      if (i === 0) { // солнце садится в самую низкую седловину дальнего хребта в правой части
        var best = -1;
        for (var k = 0; k < pts.length; k += 2) { var xx = pts[k] - pad; if (xx > W * .52 && xx < W * .82 && pts[k + 1] > best) { best = pts[k + 1]; sunX = xx; } }
        sunY = best > 0 ? best : sunY;
      }
      var bottom = L.shore ? H * WATER_Y + 1.5 : H + 2;   // берег заканчивается у кромки воды
      function ridge() { x.beginPath(); x.moveTo(0, bottom); for (var k = 0; k < pts.length; k += 2) x.lineTo(pts[k], Math.min(pts[k + 1], bottom)); x.lineTo(cw, bottom); x.closePath(); }
      var g = x.createLinearGradient(0, minY, 0, H);
      g.addColorStop(0, rgba(top)); g.addColorStop(u.clamp((L.base * H - minY) / Math.max(1, H - minY) + .15, .05, .95), rgba(col)); g.addColorStop(1, rgba(mixC(col, P.near, .6)));
      ridge(); x.fillStyle = g; x.fill();
      if (L.snow) { // снежные шапки на вершинах
        x.save(); ridge(); x.clip();
        var sg = x.createLinearGradient(0, minY, 0, minY + L.amp * H * .5);
        sg.addColorStop(0, rgba(P.snow, L.snow)); sg.addColorStop(.35, rgba(P.snow, L.snow * .3)); sg.addColorStop(1, rgba(P.snow, 0));
        x.fillStyle = sg; x.fillRect(0, minY - 2, cw, L.amp * H);
        x.restore();
      }
      if (L.rim) { // контровой свет рассвета по гребню
        x.beginPath(); for (var k2 = 0; k2 < pts.length; k2 += 2) { if (k2) x.lineTo(pts[k2], pts[k2 + 1] + .6); else x.moveTo(pts[k2], pts[k2 + 1] + .6); }
        x.strokeStyle = rgba(P.rim, L.rim); x.lineWidth = 1.1; x.stroke();
      }
      if (L.trees) { // тайга по гребню
        var r = u.seeded(L.seed * 31 + 7), sc = (W < 700 ? .75 : 1) * (L.treeH || 1);
        x.beginPath();
        for (var k3 = 0; k3 < pts.length; k3 += 2) {
          if (r() > L.trees * .55) continue;
          if (L.shore && pts[k3 + 1] > H * WATER_Y - 3) continue;
          var th = (5 + r() * r() * 24) * sc;
          fir(x, pts[k3] + r() * 2, pts[k3 + 1] + 2.5, th);
        }
        x.fillStyle = g; x.fill();
      }
      if (L.ground && season === 'winter') { // снежный наст на переднем плане
        x.save(); ridge(); x.clip();
        var gg = x.createLinearGradient(0, minY, 0, minY + H * .08);
        gg.addColorStop(0, rgba(P.snow, .16)); gg.addColorStop(1, rgba(P.snow, 0));
        x.fillStyle = gg; x.fillRect(0, minY, cw, H * .1);
        x.restore();
      }
      out.push({ c: c, pad: pad, depth: L.depth, base: L.base, minY: minY, mist: !!L.mist, waterAfter: !!L.waterAfter, shore: !!L.shore });
    });
    return { layers: out, sunX: sunX, sunY: sunY };
  }

  /* =========================================================================
     NH.HorizonScene
     ========================================================================= */
  function HorizonScene(canvas, opts) {
    if (!(this instanceof HorizonScene)) return new HorizonScene(canvas, opts);
    opts = opts || {};
    this.canvas = canvas;
    this.ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    this.season = opts.season === 'summer' ? 'summer' : 'winter';
    this.interactive = opts.interactive !== false;
    this.quality = u.clamp(opts.quality == null ? 1 : +opts.quality || 1, .3, 1);
    this.motion = opts.motion || NH.motion || 'full';
    if (u.reducedMotion() && this.motion === 'full') this.motion = 'soft';
    this.animated = this.motion === 'full';
    this.pal = palettes();
    this.cache = {};
    this.ptr = { x: .5, y: .35, tx: .5, ty: .35, on: false };
    this.scroll = 0; this.scrollS = 0;
    this.t = 0; this.last = 0; this.raf = 0;
    this.running = false; this.inView = true; this.destroyed = false;
    this.fade = null;
    this.shoot = { on: false, next: 4 + Math.random() * 6 };
    var mob = u.isMobile();
    this.aurora = new Aurora({ count: 3, seed: 11, scale: mob ? .2 : .25, step: 2, top: .1 });
    this.particles = new Particles({ kind: this.pal[this.season].particles, density: (mob ? .75 : 1) * this.quality, max: Math.round((mob ? 80 : 170) * this.quality) });
    this.W = 0; this.H = 0; this.dpr = 1;
    this._frame = this._frame.bind(this);
    this._offs = [];
    if (!this.ctx) return;
    var self = this;
    this.resize();
    // размер холста
    var onResize = u.debounce(function () { if (!self.destroyed) { self.resize(); if (!self.running || !self.animated) self.renderStatic(); } }, 140);
    if ('ResizeObserver' in w) { var ro = new ResizeObserver(onResize); ro.observe(canvas); this._offs.push(function () { ro.disconnect(); }); }
    else this._offs.push(u.on(w, 'resize', onResize));
    // пауза вне экрана и во скрытой вкладке
    if ('IntersectionObserver' in w) {
      var io = new IntersectionObserver(function (en) { self.inView = en[0].isIntersecting; self._kick(); }, { threshold: 0 });
      io.observe(canvas); this._offs.push(function () { io.disconnect(); });
    }
    this._offs.push(u.on(d, 'visibilitychange', function () { self._kick(); }));
    if (this.interactive && this.animated) {
      this._offs.push(u.on(w, 'pointermove', function (e) {
        var r = canvas.getBoundingClientRect();
        if (!r.width) return;
        self.ptr.tx = (e.clientX - r.left) / r.width; self.ptr.ty = (e.clientY - r.top) / r.height;
        self.ptr.on = e.pointerType === 'mouse' || e.pointerType === 'pen';
      }, { passive: true }));
      this._offs.push(u.on(d, 'pointerleave', function () { self.ptr.on = false; self.ptr.tx = .5; self.ptr.ty = .35; }, { passive: true }));
    }
    this.renderStatic();
  }

  HorizonScene.prototype.resize = function () {
    var c = this.canvas; if (!c || !this.ctx) return;
    var W = Math.max(1, Math.round(c.clientWidth || c.width || 1)), H = Math.max(1, Math.round(c.clientHeight || c.height || 1));
    var dpr = dprCap(this.quality < 1 ? Math.max(.75, this.quality) : 1);
    if (W === this.W && H === this.H && dpr === this.dpr && this.cache[this.season]) return;
    this.W = W; this.H = H; this.dpr = dpr;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    this.cache = {};
    this.aurora.resize(W, H);
    this.particles.resize(W, H);
    this._stars();
    this.skyKey = '';
  };

  HorizonScene.prototype._stars = function () {
    var r = u.seeded(99), n = Math.round(u.clamp(this.W * this.H / 5200, 50, 240) * this.quality);
    this.stars = [];
    for (var i = 0; i < n; i++) {
      var y = Math.pow(r(), 1.6) * .62;
      this.stars.push({ x: r(), y: y, s: .45 + Math.pow(r(), 3) * 1.6, ph: r() * TAU, sp: .6 + r() * 2.2, a: .35 + r() * .65, big: r() < .05 });
    }
  };

  HorizonScene.prototype._land = function (s) {
    if (!this.cache[s]) this.cache[s] = buildLayers(s, this.W, this.H, this.dpr, this.pal);
    return this.cache[s];
  };

  HorizonScene.prototype._sky = function (P) {
    var key = this.season + this.H;
    if (this.skyKey !== key) {
      var g = this.ctx.createLinearGradient(0, 0, 0, this.H);
      P.sky.forEach(function (st) { g.addColorStop(st[0], rgba(st[1])); });
      g.addColorStop(1, rgba(P.sky[P.sky.length - 1][1]));
      this.skyG = g; this.skyKey = key;
    }
    return this.skyG;
  };

  /** Один кадр. t в секундах, dt шаг. */
  HorizonScene.prototype.draw = function (t, dt) {
    var x = this.ctx; if (!x || !this.W) return;
    var W = this.W, H = this.H, P = this.pal[this.season], land = this._land(this.season);
    var p = this.ptr, px = (p.x - .5) * 2, py = (p.y - .5) * 2;
    var sc = this.scrollS;
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;

    // небо
    x.fillStyle = this._sky(P); x.fillRect(0, 0, W, H);
    var skyShift = sc * .55;

    // солнце / зарево за хребтами
    var sx = land.sunX - px * 6, sy = land.sunY + skyShift * .3;
    var R = Math.max(W, H) * (P.sunDisk ? .55 : .7);
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = P.sunDisk ? .55 : .5;
    x.drawImage(glow(P.sun), sx - R, sy - R * .55, R * 2, R * 1.1);
    if (P.sunDisk) {
      var sr = Math.min(W, H) * .045;
      x.globalAlpha = .9; x.drawImage(glow([255, 214, 150]), sx - sr * 3, sy - sr * 3 - sr * .3, sr * 6, sr * 6);
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
      x.beginPath(); x.arc(sx, sy - sr * .3, sr, 0, TAU); x.fillStyle = 'rgba(255,232,196,.96)'; x.fill();
    }
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;

    // звёзды
    var st = this.stars, starA = P.stars;
    x.fillStyle = '#fff';
    for (var i = 0; i < st.length; i++) {
      var s = st[i], a = s.a * starA * (.55 + .45 * Math.sin(t * s.sp + s.ph)) * (1 - s.y / .66);
      if (a < .03) continue;
      var X = s.x * W - px * 4, Y = s.y * H + skyShift - py * 3;
      if (s.big) { x.globalAlpha = a * .8; var bs = 7 + s.s * 4; x.drawImage(dot([210, 230, 255]), X - bs / 2, Y - bs / 2, bs, bs); }
      else { x.globalAlpha = a; x.fillRect(X, Y, s.s, s.s); }
    }
    x.globalAlpha = 1;

    // падающая звезда
    if (this.animated && P.stars > .5) this._shooting(x, t, dt, W, H);

    // сияние (движется медленно: буфер обновляется через кадр)
    this.aurora.setColors(P.aurora);
    this._af = ((this._af || 0) + 1) % 2;
    if (this._af === 0 || !dt || this.fade) this.aurora.render(t, 1);
    this.aurora.draw(x, -px * 10, skyShift * .8 - py * 6, W, H, P.auroraA * .95, 'lighter');

    // хребты, туман и вода
    var L = land.layers;
    for (var k = 0; k < L.length; k++) {
      var ly = L[k], ox = -ly.pad - px * ly.pad * .8 * ly.depth, oy = sc * (1 - ly.depth) * .45 - py * 8 * ly.depth;
      x.drawImage(ly.c, ox, oy, ly.c.width / this.dpr, H);
      if (ly.shore) this._reflect(x, ly, ox, H, sc);
      if (ly.mist) this._mist(x, ly, P, t, W, H, oy);
      if (ly.waterAfter) this._water(x, land, P, t, W, H, px, sc);
    }

    // частицы
    this.particles.setKind(P.particles);
    if (this.animated) this.particles.update(dt, t, { x: p.x * W, y: p.y * H, on: p.on, r: 120 });
    this.particles.draw(x, -px * 22, -py * 14, t, 1);

    // свет за курсором
    if (this.animated && this.interactive) {
      var gr = Math.max(W, H) * .32;
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = p.on ? .13 : .06;
      x.drawImage(glow(P.light), p.x * W - gr, p.y * H - gr, gr * 2, gr * 2);
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    }

    // плавная смена сезона: поверх рисуется угасающий снимок прошлого кадра
    if (this.fade) {
      this.fade.k = (now() - this.fade.t0) / (this.fade.dur * 1000);
      if (this.fade.k >= 1 || !this.animated) this.fade = null;
      else {
        x.setTransform(1, 0, 0, 1, 0, 0);
        var e = this.fade.k, ea = 1 - e * e * (3 - 2 * e);
        x.globalAlpha = ea; x.drawImage(this.fade.c, 0, 0);
        x.globalAlpha = 1;
      }
    }
  };

  HorizonScene.prototype._mist = function (x, ly, P, t, W, H, oy) {
    var y0 = H * ly.base + oy, hh = H * .07;
    var g = x.createLinearGradient(0, y0 - hh, 0, y0 + hh * .6);
    var a = .17 + .05 * Math.sin(t * .2 + ly.base * 9);
    g.addColorStop(0, rgba(P.mist, 0)); g.addColorStop(.6, rgba(P.mist, a)); g.addColorStop(1, rgba(P.mist, 0));
    x.fillStyle = g; x.fillRect(0, y0 - hh, W, hh * 1.6);
  };

  HorizonScene.prototype._water = function (x, land, P, t, W, H, px, sc) {
    var wy = H * WATER_Y + sc * .25;
    var g = x.createLinearGradient(0, wy, 0, H);
    g.addColorStop(0, rgba(mixC(P.sky[P.sky.length - 2][1], this.pal.bg, .35), 1));
    g.addColorStop(.35, rgba(mixC(P.sky[3][1], this.pal.bg, .55), 1));
    g.addColorStop(1, rgba(this.pal.bg, 1));
    x.fillStyle = g; x.fillRect(0, wy, W, H - wy + 2);
    // отражение дальних хребтов
    x.save();
    x.beginPath(); x.rect(0, wy, W, H - wy); x.clip();
    x.translate(0, wy * 2); x.scale(1, -1);
    x.globalAlpha = .22;
    var L = land.layers;
    for (var k = 0; k < L.length && !L[k].waterAfter; k++) x.drawImage(L[k].c, -L[k].pad - px * L[k].pad * .8 * L[k].depth, 0, L[k].c.width / this.dpr, H);
    x.restore();
    // солнечная дорожка
    var sx = land.sunX - px * 6, n = 26;
    x.globalCompositeOperation = 'lighter';
    for (var i = 0; i < n; i++) {
      var k2 = i / n, y = wy + 2 + Math.pow(k2, 1.5) * (H - wy) * .9;
      var fl = .5 + .5 * Math.sin(t * 2.6 + i * 1.7) * Math.sin(t * 1.3 + i * .9);
      var wd = (8 + k2 * 90) * (.4 + fl * .8);
      x.globalAlpha = (1 - k2) * .55 * fl;
      x.fillStyle = rgba(P.sun);
      x.fillRect(sx - wd / 2 + Math.sin(t + i) * 6 * k2, y, wd, 1.2 + k2 * 1.6);
    }
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    // тонкая рябь
    x.fillStyle = 'rgba(255,255,255,.05)';
    for (var j = 0; j < 7; j++) { var ry = wy + 6 + j * j * (H - wy) / 52, rx = ((t * 14 * (j % 2 ? 1 : -1) + j * 160) % (W + 200)) - 100; x.fillRect(rx, ry, 120 + j * 22, 1); }
  };

  /** Отражение берега с тайгой в озере. */
  HorizonScene.prototype._reflect = function (x, ly, ox, H, sc) {
    var wy = H * WATER_Y + sc * .25;
    x.save();
    x.beginPath(); x.rect(0, wy, this.W, H - wy); x.clip();
    x.translate(0, wy * 2); x.scale(1, -1);
    x.globalAlpha = .55;
    x.drawImage(ly.c, ox, 0, ly.c.width / this.dpr, H);
    x.restore();
    var g = x.createLinearGradient(0, wy, 0, H);
    g.addColorStop(0, rgba(this.pal.bg, .15)); g.addColorStop(1, rgba(this.pal.bg, .85));
    x.fillStyle = g; x.fillRect(0, wy, this.W, H - wy);
  };

  HorizonScene.prototype._shooting = function (x, t, dt, W, H) {
    var s = this.shoot;
    if (!s.on) {
      s.next -= dt;
      if (s.next <= 0) { s.on = true; s.k = 0; s.x = W * (.15 + Math.random() * .55); s.y = H * (.05 + Math.random() * .18); s.vx = W * (.35 + Math.random() * .2) * (Math.random() < .5 ? -1 : 1); s.vy = H * (.12 + Math.random() * .08); }
      return;
    }
    s.k += dt / .9;
    if (s.k >= 1) { s.on = false; s.next = 7 + Math.random() * 9; return; }
    var hx = s.x + s.vx * s.k, hy = s.y + s.vy * s.k, tx = hx - s.vx * .14, ty = hy - s.vy * .14;
    var a = Math.sin(s.k * Math.PI);
    var g = x.createLinearGradient(tx, ty, hx, hy);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,' + (.85 * a).toFixed(3) + ')');
    x.strokeStyle = g; x.lineWidth = 1.4; x.lineCap = 'round';
    x.beginPath(); x.moveTo(tx, ty); x.lineTo(hx, hy); x.stroke();
  };

  HorizonScene.prototype._frame = function (now) {
    this.raf = 0;
    if (!this.running || this.destroyed) return;
    var dt = this.last ? Math.min(.05, (now - this.last) / 1000) : .016;
    this.last = now; this.t += dt;
    var p = this.ptr, k = Math.min(1, dt * 3.2);
    p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k;
    this.scrollS += (this.scroll - this.scrollS) * Math.min(1, dt * 10);
    this.draw(this.t, dt);
    this._kick();
  };

  HorizonScene.prototype._kick = function () {
    var go = this.running && this.animated && this.inView && !d.hidden && !this.destroyed;
    if (go && !this.raf) { this.last = 0; this.raf = w.requestAnimationFrame(this._frame); }
    else if (!go && this.raf) { w.cancelAnimationFrame(this.raf); this.raf = 0; }
  };

  /** Статичный кадр (мягкий режим, первый кадр до запуска, после смены размера). */
  HorizonScene.prototype.renderStatic = function () {
    if (!this.ctx || this.destroyed) return;
    this.scrollS = this.scroll;
    this.draw(this.t || 12, 0);
  };

  HorizonScene.prototype.start = function () { if (this.destroyed || !this.ctx) return this; this.running = true; if (!this.animated) this.renderStatic(); this._kick(); return this; };
  HorizonScene.prototype.stop = function () { this.running = false; this._kick(); return this; };
  HorizonScene.prototype.setScroll = function (px) { this.scroll = Math.max(0, +px || 0); if (!this.animated) return this; return this; };
  HorizonScene.prototype.setSeason = function (s) {
    s = s === 'summer' ? 'summer' : 'winter';
    if (s === this.season || !this.ctx) { this.season = s; return this; }
    if (this.animated && this.W) {
      var snap = cnv(this.canvas.width, this.canvas.height);
      snap.getContext('2d').drawImage(this.canvas, 0, 0);
      this.fade = { c: snap, k: 0, dur: 1.15, t0: now() };
    }
    this.season = s;
    this.skyKey = '';
    this.particles.setKind(this.pal[s].particles);
    if (!this.animated || !this.running) this.renderStatic();
    return this;
  };
  /** Перечитать цвета темы (после смены оформления). */
  HorizonScene.prototype.refreshColors = function () { this.pal = palettes(); this.cache = {}; this.skyKey = ''; if (!this.running || !this.animated) this.renderStatic(); return this; };
  HorizonScene.prototype.destroy = function () {
    this.stop(); this.destroyed = true;
    this._offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
    this._offs = []; this.cache = {}; this.fade = null;
  };

  NH.HorizonScene = HorizonScene;
  /** Общие строительные блоки для эффектов поверх фото (hero.js). */
  NH.HorizonFX = { Aurora: Aurora, Particles: Particles, dot: dot, glow: glow, palettes: palettes, rgbVar: rgbVar, mix: mixC, dprCap: dprCap };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · лайтбокс NH.lightbox (владелец: gallery)

   NH.lightbox.open(items, index, originEl, opts) → { el, close(), go(i), index() } | null
     items     [{ src, caption, kind?, poster?, category?, ref?, alt? }]
               src: ссылка из контента (assets/…, uploads/…, idb:…) или готовый адрес;
               kind: 'image' | 'video' | 'embed' (по умолчанию NH.media.kind)
     index     с какого кадра открыть
     originEl  миниатюра, из которой фото «вылетает» и в которую возвращается
     opts      { originFor(i) → Element|null   миниатюра для i-го кадра (закрытие после листания),
                 onChange(i), onClose(i) }
   NH.lightbox.close(), NH.lightbox.isOpen()

   Переход «из миниатюры»: сам кадр анимируется transform + clip-path (без искажений,
   кадрирование миниатюры плавно раскрывается). Свайп, стрелки, клавиатура, счётчик,
   подпись, двойное касание для увеличения (без щипка), лента миниатюр на компьютере,
   предзагрузка соседей, ловушка фокуса, Esc, блокировка прокрутки, жест вниз: закрыть.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  var LB = NH.lightbox = NH.lightbox || {};
  var inst = null;

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  var EASE_OPEN = 'cubic-bezier(.2,.86,.24,1)';
  var EASE_CLOSE = 'cubic-bezier(.32,.72,.2,1)';

  function icon(n) { return NH.icon ? NH.icon(n) : ''; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function now() { return w.performance && w.performance.now ? w.performance.now() : Date.now(); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function host() {
    var h = d.getElementById('nh-overlays');
    if (!h) { h = d.createElement('div'); h.id = 'nh-overlays'; d.body.appendChild(h); }
    return h;
  }

  /** Адрес медиа: ссылки контента через NH.media.url, чужие схемы отбрасываются. */
  function resolve(src) {
    src = str(src);
    if (!src) return '';
    var url = src;
    if (/^idb:/i.test(src) || /^(assets|uploads)\//i.test(src)) url = NH.media && NH.media.url ? String(NH.media.url(src) || '') : src;
    if (!url) return '';
    if (/^[a-z][a-z0-9+.\-]*:/i.test(url) && !/^(https?:|blob:|file:|data:image\/|data:video\/)/i.test(url)) return '';
    return url;
  }

  function norm(items) {
    return (Array.isArray(items) ? items : []).map(function (it) {
      if (typeof it === 'string') it = { src: it };
      if (!it || typeof it !== 'object') return null;
      var src = str(it.src || it.url);
      var url = resolve(src);
      if (!url) return null;
      var kind = it.kind;
      if (kind !== 'image' && kind !== 'video' && kind !== 'embed') {
        kind = NH.media && NH.media.kind ? NH.media.kind(str(it.ref) || src) : 'image';
        if (kind === 'empty') kind = 'image';
      }
      var ref = str(it.ref) || src;
      return {
        src: src, url: url, kind: kind, ref: ref,
        caption: str(it.caption || it.title),
        alt: str(it.alt) || str(it.caption || it.title),
        category: str(it.category),
        poster: resolve(it.poster),
        badge: NH.media && NH.media.phLabel ? NH.media.phLabel(ref) : ''
      };
    }).filter(Boolean);
  }

  function noun(it) { return it.kind === 'image' ? 'Фото' : 'Видео'; }

  /* ---------- Разметка ---------- */
  function slideHTML(it, k, n) {
    var media;
    if (it.kind === 'video') {
      media = '<div class="lb-frame lb-frame--video"><video class="lb-media" controls playsinline preload="none"' + (it.poster ? ' poster="' + u.esc(it.poster) + '"' : '') + '></video></div>';
    } else if (it.kind === 'embed') {
      media = '<div class="lb-frame lb-frame--embed">' +
        (it.poster ? '<img class="lb-embed__poster" src="' + u.esc(it.poster) + '" alt="" draggable="false">' : '') +
        '<button type="button" class="lb-embed" data-lb-embed="' + k + '">' +
          '<span class="lb-embed__play" aria-hidden="true">' + PLAY + '</span>' +
          '<span class="lb-embed__text">Смотреть видео</span>' +
        '</button></div>';
    } else {
      media = '<div class="lb-frame lb-frame--image"><img class="lb-media" alt="' + u.esc(it.alt) + '" draggable="false" decoding="async"></div>';
    }
    return '<div class="lb-slide" data-k="' + k + '" role="group" aria-roledescription="слайд" aria-label="' + (k + 1) + ' из ' + n + '">' +
      media + '<span class="lb-spin" aria-hidden="true"></span></div>';
  }

  function thumbHTML(it, k) {
    var inner;
    if (it.kind === 'image') inner = '<img src="' + u.esc(it.url) + '" alt="" loading="lazy" decoding="async" draggable="false">';
    else inner = (it.poster ? '<img src="' + u.esc(it.poster) + '" alt="" loading="lazy" decoding="async" draggable="false">' : '<span class="lb-thumb__art"></span>') +
      '<span class="lb-thumb__play" aria-hidden="true">' + PLAY + '</span>';
    return '<button type="button" class="lb-thumb" data-k="' + k + '" aria-label="' + u.esc(noun(it) + ' ' + (k + 1) + (it.caption ? ': ' + it.caption : '')) + '">' + inner + '</button>';
  }

  function markup(list, o) {
    var n = list.length, multi = n > 1;
    return '<div class="lb' + (multi ? '' : ' lb--single') + '" role="dialog" aria-modal="true" aria-label="Просмотр фото" tabindex="-1">' +
      '<div class="lb-backdrop" aria-hidden="true"></div>' +
      (o.ambient ? '<div class="lb-ambient" aria-hidden="true"><img class="lb-ambient__img" alt=""><img class="lb-ambient__img" alt=""></div>' : '') +
      (multi ? '<div class="lb-progress" aria-hidden="true"><span></span></div>' : '') +
      '<div class="lb-top">' +
        '<div class="lb-counter" aria-hidden="true">' + (multi ? '<span class="lb-counter__cur"></span><span class="lb-counter__sep">/</span><span class="lb-counter__all">' + (n < 10 ? n : n) + '</span>' : '') + '</div>' +
        '<div class="lb-tools">' +
          '<button type="button" class="lb-btn lb-zoom" aria-label="Увеличить" aria-pressed="false">' + icon('zoom-in') + icon('zoom-out') + '</button>' +
          '<button type="button" class="lb-btn lb-close" aria-label="Закрыть просмотр">' + icon('x') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="lb-stage"><div class="lb-track">' + list.map(function (it, k) { return slideHTML(it, k, n); }).join('') + '</div></div>' +
      (multi ? '<button type="button" class="lb-nav lb-nav--prev" aria-label="Предыдущий кадр">' + icon('chevron-left') + '</button>' +
               '<button type="button" class="lb-nav lb-nav--next" aria-label="Следующий кадр">' + icon('chevron-right') + '</button>' : '') +
      '<div class="lb-bottom">' +
        '<div class="lb-caption"></div>' +
        (multi ? '<div class="lb-thumbs">' + list.map(thumbHTML).join('') + '</div>' : '') +
      '</div>' +
      (o.hint ? '<p class="lb-hint" aria-hidden="true"><span class="lb-hint__hand">' + icon('arrow-left') + icon('arrow-right') + '</span>Смахните, чтобы листать. Двойное касание: увеличить</p>' : '') +
      '<div class="visually-hidden lb-live" aria-live="polite" aria-atomic="true"></div>' +
    '</div>';
  }

  /* ---------- Открытие ---------- */
  LB.open = function (items, index, originEl, opts) {
    opts = opts || {};
    var list = norm(items);
    if (!list.length) return null;
    if (inst) inst.destroy();

    var N = list.length;
    var start = u.clamp(Math.round(+index || 0), 0, N - 1);
    var i = start;
    var motion = NH.motion || 'full';
    var full = motion === 'full', off = motion === 'off';
    var touch = u.isTouch();
    var canAnim = !off && typeof Element !== 'undefined' && !!Element.prototype.animate;
    var showHint = touch && N > 1 && !u.ss.get('nh:lb-hint', '');

    var wrap = d.createElement('div');
    wrap.innerHTML = markup(list, { ambient: full, hint: showHint });
    var root = wrap.firstChild;
    var q = function (s) { return root.querySelector(s); };
    var stage = q('.lb-stage'), track = q('.lb-track'), backdrop = q('.lb-backdrop');
    var slides = u.qsa('.lb-slide', root);
    var frames = slides.map(function (s) { return s.querySelector('.lb-frame'); });
    var medias = slides.map(function (s) { return s.querySelector('.lb-media'); });
    var thumbsEl = q('.lb-thumbs'), thumbs = thumbsEl ? u.qsa('.lb-thumb', thumbsEl) : [];
    var capEl = q('.lb-caption'), curEl = q('.lb-counter__cur'), progEl = q('.lb-progress span'), live = q('.lb-live');
    var prevBtn = q('.lb-nav--prev'), nextBtn = q('.lb-nav--next'), zoomBtn = q('.lb-zoom'), closeBtn = q('.lb-close');
    var hintEl = q('.lb-hint');
    var ambImgs = full ? u.qsa('.lb-ambient__img', root) : [], ambIdx = 0, ambToken = 0;

    var nat = [], sizes = [], loaded = [], waiters = [];
    var geo = { SX: 0, SY: 0, SW: w.innerWidth, SH: w.innerHeight, padX: 0, padY: 0 };
    var view = { z: 1, px: 0, py: 0 };
    var offs = [], timers = [], hidden = [];
    var opening = true, settled = false, closed = false, finished = false;
    var prevFocus = d.activeElement;
    var R = 14;

    /* Пропорции стартового кадра берём у миниатюры: переход начинается без ожидания */
    (function () {
      if (!originEl || !originEl.querySelector) return;
      var it = list[start];
      var m = originEl.tagName === 'IMG' || originEl.tagName === 'VIDEO' ? originEl : originEl.querySelector('img, video');
      if (!m) return;
      if (it.kind === 'image' && m.tagName === 'IMG' && m.naturalWidth) nat[start] = { w: m.naturalWidth, h: m.naturalHeight };
      else if (it.kind === 'video' && m.tagName === 'VIDEO' && m.videoWidth) nat[start] = { w: m.videoWidth, h: m.videoHeight };
    })();

    host().appendChild(root);
    u.lockScroll(true);
    root.classList.add('is-mounted');

    function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
    function listen(el, evt, fn, o) { offs.push(u.on(el, evt, fn, o)); }

    /* ---------- Геометрия ---------- */
    function measure() {
      var r = stage.getBoundingClientRect();
      var cs = w.getComputedStyle(root);
      geo.SX = r.left; geo.SY = r.top; geo.SW = r.width || w.innerWidth; geo.SH = r.height || w.innerHeight;
      geo.padX = parseFloat(cs.getPropertyValue('--lb-pad-x')) || 0;
      geo.padY = parseFloat(cs.getPropertyValue('--lb-pad-y')) || 0;
      R = parseFloat(cs.getPropertyValue('--lb-r')) || 0;
    }
    function fitSize(k) {
      var it = list[k], n = nat[k];
      var bw = Math.max(60, geo.SW - geo.padX * 2), bh = Math.max(60, geo.SH - geo.padY * 2);
      var nw, nh, up = 99;
      if (n && n.w && n.h) { nw = n.w; nh = n.h; if (it.kind === 'image') up = 1.6; }
      else if (it.kind === 'image') { nw = 3; nh = 2; }
      else { nw = 16; nh = 9; }
      var s = Math.min(bw / nw, bh / nh, up);
      return { W: Math.max(20, Math.round(nw * s)), H: Math.max(20, Math.round(nh * s)) };
    }
    function fit(k) {
      var sz = fitSize(k);
      sizes[k] = sz;
      frames[k].style.width = sz.W + 'px';
      frames[k].style.height = sz.H + 'px';
    }
    function fitAll() { measure(); for (var k = 0; k < N; k++) fit(k); }
    /** Экранный прямоугольник кадра в покое (лента на месте, без увеличения). */
    function box(k) { var sz = sizes[k]; return { X: geo.SX + (geo.SW - sz.W) / 2, Y: geo.SY + (geo.SH - sz.H) / 2, W: sz.W, H: sz.H }; }

    function placeTrack(dx, anim) {
      track.classList.toggle('is-anim', !!anim && !off);
      track.style.transform = 'translate3d(' + r2(-i * geo.SW + (dx || 0)) + 'px,0,0)';
    }

    /* ---------- Вид кадра: масштаб и сдвиг (transform-origin 0 0) ---------- */
    function vt(z, px, py, k) {
      var sz = sizes[k == null ? i : k];
      return 'translate3d(' + r2(px - sz.W * (z - 1) / 2) + 'px,' + r2(py - sz.H * (z - 1) / 2) + 'px,0) scale(' + (Math.round(z * 10000) / 10000) + ')';
    }
    function applyView(anim) {
      var f = frames[i];
      f.classList.toggle('is-zoom-anim', !!anim && !off);
      var rest = Math.abs(view.z - 1) < 0.001 && !view.px && !view.py;
      f.style.transform = rest ? '' : vt(view.z, view.px, view.py);
      var zoomed = view.z > 1.01;
      root.classList.toggle('is-zoomed', zoomed);
      if (zoomBtn) { zoomBtn.setAttribute('aria-pressed', zoomed ? 'true' : 'false'); zoomBtn.setAttribute('aria-label', zoomed ? 'Уменьшить' : 'Увеличить'); }
    }
    function resetView(k, anim) {
      if (k === i) { view = { z: 1, px: 0, py: 0 }; applyView(anim); }
      else if (frames[k]) { frames[k].classList.remove('is-zoom-anim'); frames[k].style.transform = ''; }
    }
    function clampPan(z, px, py) {
      var sz = sizes[i];
      var mx = Math.max(0, (sz.W * z - geo.SW) / 2), my = Math.max(0, (sz.H * z - geo.SH) / 2);
      return { x: u.clamp(px, -mx, mx), y: u.clamp(py, -my, my) };
    }
    function toggleZoom(x, y) {
      if (list[i].kind !== 'image' || !loaded[i]) return;
      if (view.z > 1.01) { view = { z: 1, px: 0, py: 0 }; applyView(true); return; }
      var sz = sizes[i], n = nat[i];
      var z = u.clamp(n && n.w ? n.w / sz.W : 2, 2, 4);
      var scx = geo.SX + geo.SW / 2, scy = geo.SY + geo.SH / 2;
      if (x == null) { x = scx; y = scy; }
      var lx = (x - (scx + view.px)) / view.z, ly = (y - (scy + view.py)) / view.z;
      var c = clampPan(z, x - scx - lx * z, y - scy - ly * z);
      view = { z: z, px: c.x, py: c.y };
      applyView(true);
    }

    /* ---------- Загрузка кадров и соседей ---------- */
    function markLoaded(k) {
      if (loaded[k] === true) return;
      loaded[k] = true;
      slides[k].classList.add('is-loaded');
      if (!(opening && k === i) && !(k === i && view.z !== 1)) fit(k);
      (waiters[k] || []).splice(0).forEach(function (fn) { fn(); });
    }
    function load(k) {
      if (k < 0 || k >= N || loaded[k] !== undefined) return;
      loaded[k] = false;
      var it = list[k], m = medias[k];
      if (it.kind === 'image' && m) {
        m.addEventListener('load', function () { if (closed) return; nat[k] = { w: m.naturalWidth, h: m.naturalHeight }; markLoaded(k); });
        m.addEventListener('error', function () { if (closed) return; slides[k].classList.add('is-error'); loaded[k] = true; (waiters[k] || []).splice(0).forEach(function (fn) { fn(); }); });
        m.src = it.url;
      } else if (it.kind === 'video' && m) {
        m.addEventListener('loadedmetadata', function () { if (closed) return; if (m.videoWidth) nat[k] = { w: m.videoWidth, h: m.videoHeight }; markLoaded(k); });
        m.addEventListener('error', function () { if (closed) return; slides[k].classList.add('is-error'); });
        m.preload = 'metadata';
        m.src = it.url;
        later(function () { if (!loaded[k]) markLoaded(k); }, 1500);
      } else markLoaded(k);
    }
    function prefetch(k) {
      if (k < 0 || k >= N || list[k].kind !== 'image' || loaded[k] !== undefined) return;
      var im = new Image(); im.decoding = 'async'; im.src = list[k].url;
    }
    function loadAround() { load(i); load(i + 1); load(i - 1); prefetch(i + 2); prefetch(i - 2); }
    function whenReady(k, ms, cb) {
      var done = false;
      function go() { if (done) return; done = true; cb(); }
      if (loaded[k] === true || list[k].kind !== 'image') { go(); return; }
      (waiters[k] = waiters[k] || []).push(go);
      later(go, ms);
    }

    /* ---------- Видео ---------- */
    function pauseAt(k) { var it = list[k], m = medias[k]; if (it && it.kind === 'video' && m) { try { m.pause(); } catch (e) { /* noop */ } } }
    function playActive() {
      if (!settled || closed) return;
      var it = list[i], m = medias[i];
      if (it.kind !== 'video' || !m) return;
      try { var p = m.play(); if (p && p.catch) p.catch(function () { /* автозапуск запрещён: кнопка в плеере */ }); } catch (e) { /* noop */ }
    }

    /* ---------- Фон-«амбилайт» из текущего кадра ---------- */
    function ambientTo(k) {
      if (!ambImgs.length) return;
      var it = list[k], src = it.kind === 'image' ? it.url : it.poster;
      var token = ++ambToken;
      if (!src) { ambImgs.forEach(function (a) { a.classList.remove('is-on'); }); return; }
      var next = ambImgs[ambIdx ^ 1];
      next.onload = function () {
        if (token !== ambToken || closed) return;
        next.classList.add('is-on'); ambImgs[ambIdx].classList.remove('is-on'); ambIdx ^= 1;
      };
      next.src = src;
    }

    /* ---------- Интерфейс текущего кадра ---------- */
    function pad(n) { return N >= 10 && n < 10 ? '0' + n : String(n); }
    function updateUI(dir) {
      var it = list[i];
      if (curEl) curEl.innerHTML = '<span class="lb-tick' + (dir ? (dir > 0 ? ' lb-tick--next' : ' lb-tick--prev') : '') + '">' + pad(i + 1) + '</span>';
      if (progEl) progEl.style.transform = 'scaleX(' + ((i + 1) / N).toFixed(4) + ')';
      var meta = '';
      if (it.category) meta += '<span class="lb-tag">' + u.esc(it.category) + '</span>';
      if (it.kind !== 'image') meta += '<span class="lb-tag lb-tag--video">' + icon('film') + 'Видео</span>';
      if (it.badge) meta += '<span class="lb-tag lb-tag--ai">' + u.esc(it.badge) + '</span>';
      capEl.innerHTML = (it.caption || meta) ? '<div class="lb-cap' + (dir ? (dir > 0 ? ' lb-cap--next' : ' lb-cap--prev') : '') + '">' +
        (it.caption ? '<p class="lb-cap__text">' + u.esc(it.caption) + '</p>' : '') +
        (meta ? '<div class="lb-cap__meta">' + meta + '</div>' : '') + '</div>' : '';
      slides.forEach(function (s, k) {
        var on = k === i;
        s.classList.toggle('is-active', on);
        if (on) { s.removeAttribute('aria-hidden'); s.removeAttribute('inert'); }
        else { s.setAttribute('aria-hidden', 'true'); s.setAttribute('inert', ''); }
      });
      thumbs.forEach(function (t, k) {
        var on = k === i;
        t.classList.toggle('is-active', on);
        if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      });
      if (thumbsEl && thumbs[i] && thumbsEl.scrollWidth > thumbsEl.clientWidth) {
        var t = thumbs[i], left = t.offsetLeft - (thumbsEl.clientWidth - t.offsetWidth) / 2;
        try { thumbsEl.scrollTo({ left: Math.max(0, left), behavior: full && settled ? 'smooth' : 'auto' }); } catch (e) { thumbsEl.scrollLeft = left; }
      }
      if (prevBtn) prevBtn.setAttribute('aria-disabled', i === 0 ? 'true' : 'false');
      if (nextBtn) nextBtn.setAttribute('aria-disabled', i === N - 1 ? 'true' : 'false');
      root.classList.toggle('is-media', it.kind !== 'image');
      root.setAttribute('aria-label', it.kind === 'image' ? 'Просмотр фото' : 'Просмотр видео');
      if (live) live.textContent = noun(it) + ' ' + (i + 1) + ' из ' + N + (it.caption ? '. ' + it.caption : '');
      ambientTo(i);
    }

    function bounce(dir) {
      if (off) return;
      placeTrack(dir * -42, true);
      later(function () { if (!closed) placeTrack(0, true); }, 170);
    }

    function go(k, dir) {
      if (closed) return;
      if (opening) {   // листают во время вылета: завершаем появление сразу
        try { (frames[i].getAnimations ? frames[i].getAnimations() : []).forEach(function (a) { a.cancel(); }); } catch (e) { /* noop */ }
        root.classList.add('is-open');
        settle();
      }
      if (k < 0 || k >= N) { bounce(k < 0 ? -1 : 1); return; }
      if (k === i) { placeTrack(0, true); return; }
      var prev = i;
      resetView(prev, false);
      pauseAt(prev);
      i = k;
      view = { z: 1, px: 0, py: 0 };
      root.classList.remove('is-zoomed', 'is-clean');
      placeTrack(0, true);
      updateUI(dir || (k > prev ? 1 : -1));
      loadAround();
      playActive();
      if (opts.onChange) { try { opts.onChange(i); } catch (e) { console.error(e); } }
    }

    /* ---------- Миниатюра-источник ---------- */
    function originOf(k) {
      var o = null;
      try { o = opts.originFor ? opts.originFor(k) : (k === start ? originEl : null); } catch (e) { o = null; }
      if (!o && k === start && !opts.originFor) o = originEl;
      if (!o || !o.getBoundingClientRect || !o.isConnected) return null;
      var r = o.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > w.innerHeight || r.right < 0 || r.left > w.innerWidth) return null;
      var rad = parseFloat(w.getComputedStyle(o).borderTopLeftRadius) || 0;
      var b = box(k);
      var s = Math.max(r.width / b.W, r.height / b.H);
      var tx = r.left + r.width / 2 - b.W * s / 2 - b.X, ty = r.top + r.height / 2 - b.H * s / 2 - b.Y;
      var cx = Math.max(0, (b.W - r.width / s) / 2), cy = Math.max(0, (b.H - r.height / s) / 2);
      return {
        el: o,
        transform: 'translate3d(' + r2(tx) + 'px,' + r2(ty) + 'px,0) scale(' + (Math.round(s * 10000) / 10000) + ')',
        clip: 'inset(' + r2(cy) + 'px ' + r2(cx) + 'px ' + r2(cy) + 'px ' + r2(cx) + 'px round ' + r2(rad / s) + 'px)'
      };
    }
    function hideOrigin(el) { if (!el || hidden.indexOf(el) > -1) return; hidden.push(el); el.style.visibility = 'hidden'; }
    function showOrigins() { hidden.splice(0).forEach(function (el) { el.style.visibility = ''; }); }

    /* ---------- Появление ---------- */
    function settle() {
      if (closed || settled) return;
      opening = false; settled = true;
      showOrigins();
      frames[i].style.clipPath = '';
      root.classList.add('is-settled');
      if (loaded[i] === true) fit(i);
      playActive();
      if (hintEl) {
        u.ss.set('nh:lb-hint', '1');
        later(function () { hintEl.classList.add('is-on'); }, 350);
        later(function () { hintEl.classList.remove('is-on'); }, 3400);
      }
    }
    function animateOpen() {
      if (closed) return;
      fit(i);
      root.classList.add('is-open');
      var f = frames[i];
      var o = canAnim && full ? originOf(i) : null;
      if (o) {
        hideOrigin(o.el);
        var a = f.animate([
          { transform: o.transform, clipPath: o.clip },
          { transform: 'translate3d(0px,0px,0) scale(1)', clipPath: 'inset(0px 0px 0px 0px round ' + R + 'px)' }
        ], { duration: 640, easing: EASE_OPEN });
        a.onfinish = settle;
        later(settle, 900);
      } else if (canAnim) {
        var sz = sizes[i];
        f.animate([
          { opacity: 0, transform: 'translate3d(' + r2(sz.W * 0.04) + 'px,' + r2(sz.H * 0.04 + 16) + 'px,0) scale(.92)' },
          { opacity: 1, transform: 'translate3d(0px,0px,0) scale(1)' }
        ], { duration: full ? 460 : 280, easing: EASE_OPEN });
        later(settle, full ? 470 : 290);
      } else settle();
    }

    /* ---------- Закрытие ---------- */
    function finish() {
      if (finished) return;
      finished = true;
      showOrigins();
      timers.splice(0).forEach(clearTimeout);
      offs.splice(0).forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      medias.forEach(function (m, k) {
        if (list[k].kind === 'video' && m) { try { m.pause(); } catch (e) { /* noop */ } m.removeAttribute('src'); try { m.load(); } catch (e) { /* noop */ } }
      });
      if (root.parentNode) root.parentNode.removeChild(root);
      u.lockScroll(false);
      var target = null;
      try { target = opts.originFor ? opts.originFor(i) : null; } catch (e) { target = null; }
      if (!target || !target.isConnected) target = prevFocus;
      if (target && target.focus && target.isConnected) { try { target.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
      if (inst === api) inst = null;
      if (opts.onClose) { try { opts.onClose(i); } catch (e) { console.error(e); } }
    }
    function close() {
      if (closed) return;
      closed = true;
      timers.splice(0).forEach(clearTimeout);
      medias.forEach(function (m, k) { pauseAt(k); });
      if (hintEl) hintEl.classList.remove('is-on');
      track.classList.remove('is-anim');
      placeTrack(0, false);
      root.classList.remove('is-open', 'is-dragging');
      root.classList.add('is-closing');
      backdrop.style.opacity = '';
      var f = frames[i];
      if (u.qsa(':focus', root).length) { try { root.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
      if (!canAnim) { finish(); return; }
      try { (f.getAnimations ? f.getAnimations() : []).forEach(function (a) { a.cancel(); }); } catch (e) { /* noop */ }
      f.classList.remove('is-zoom-anim');
      var from = vt(view.z, view.px, view.py);
      var o = full && loaded[i] === true && !slides[i].classList.contains('is-error') ? originOf(i) : null;
      if (o) {
        hideOrigin(o.el);
        var a = f.animate([
          { transform: from, clipPath: 'inset(0px 0px 0px 0px round ' + r2(R / Math.max(view.z, 0.01)) + 'px)' },
          { transform: o.transform, clipPath: o.clip }
        ], { duration: 500, easing: EASE_CLOSE, fill: 'forwards' });
        a.onfinish = finish;
        setTimeout(finish, 800);
      } else {
        var sz = sizes[i], z = view.z * 0.92;
        f.animate([
          { opacity: 1, transform: from },
          { opacity: 0, transform: 'translate3d(' + r2(view.px - sz.W * (z - 1) / 2) + 'px,' + r2(view.py - sz.H * (z - 1) / 2 + 18) + 'px,0) scale(' + z + ')' }
        ], { duration: full ? 320 : 220, easing: EASE_CLOSE, fill: 'forwards' });
        setTimeout(finish, full ? 340 : 240);
      }
    }
    /** Мгновенное закрытие (новое открытие поверх старого). */
    function destroy() { closed = true; finish(); }

    /* ---------- Жесты: свайп, перетаскивание, двойное касание ---------- */
    var P = null, lastTap = null, tapTimer = 0;
    function velocity(p) {
      var s = p.samples, a = s[0], b = s[s.length - 1];
      for (var k = s.length - 1; k >= 0; k--) { if (b[0] - s[k][0] > 90) { a = s[k]; break; } a = s[k]; }
      var dt = Math.max(1, b[0] - a[0]);
      return { x: (b[1] - a[1]) / dt, y: (b[2] - a[2]) / dt };
    }
    function onDown(e) {
      if (closed || opening || P) return;
      if (e.button != null && e.button > 0) return;
      var t = e.target;
      if (t.closest && t.closest('button, a, input, select, textarea')) return;
      P = { id: e.pointerId, type: e.pointerType || 'mouse', x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY,
        mode: '', target: t, onVideo: !!(t.closest && t.closest('video')), px: view.px, py: view.py, samples: [[now(), e.clientX, e.clientY]] };
      if (P.type === 'mouse' && !P.onVideo) e.preventDefault();
    }
    function onMove(e) {
      if (!P || e.pointerId !== P.id) return;
      P.x = e.clientX; P.y = e.clientY;
      P.samples.push([now(), P.x, P.y]);
      if (P.samples.length > 8) P.samples.shift();
      var dx = P.x - P.x0, dy = P.y - P.y0;
      if (!P.mode) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (P.onVideo && P.type === 'mouse') { P = null; return; }
        if (view.z > 1.01) P.mode = 'pan';
        else if (Math.abs(dx) >= Math.abs(dy)) P.mode = N > 1 ? 'swipe' : 'none';
        else P.mode = P.type !== 'mouse' ? 'dismiss' : 'none';
        try { stage.setPointerCapture(P.id); } catch (er) { /* noop */ }
        root.classList.add('is-dragging');
        if (hintEl) hintEl.classList.remove('is-on');
        clearTimeout(tapTimer); lastTap = null;
      }
      if (P.mode === 'swipe') {
        var ddx = ((i === 0 && dx > 0) || (i === N - 1 && dx < 0)) ? dx * 0.32 : dx;
        placeTrack(ddx, false);
      } else if (P.mode === 'dismiss') {
        var p = Math.min(1, Math.abs(dy) / (geo.SH * 0.85));
        view = { z: 1 - p * 0.28, px: dx * 0.35, py: dy };
        applyView(false);
        backdrop.style.opacity = String(1 - p * 0.92);
      } else if (P.mode === 'pan') {
        var c = clampPan(view.z, P.px + dx, P.py + dy);
        view.px = c.x; view.py = c.y;
        applyView(false);
      }
    }
    function onUp(e) {
      if (!P || e.pointerId !== P.id) return;
      var p = P; P = null;
      root.classList.remove('is-dragging');
      try { stage.releasePointerCapture(p.id); } catch (er) { /* noop */ }
      var dx = p.x - p.x0, dy = p.y - p.y0;
      if (e.type === 'pointercancel') {
        if (p.mode === 'swipe') placeTrack(0, true);
        if (p.mode === 'dismiss') { view = { z: 1, px: 0, py: 0 }; applyView(true); backdrop.style.opacity = ''; }
        return;
      }
      if (!p.mode) { tap(p); return; }
      var v = velocity(p);
      if (p.mode === 'swipe') {
        var th = Math.min(110, geo.SW * 0.18);
        if ((dx < -th || v.x < -0.45) && i < N - 1) go(i + 1, 1);
        else if ((dx > th || v.x > 0.45) && i > 0) go(i - 1, -1);
        else placeTrack(0, true);
      } else if (p.mode === 'dismiss') {
        if (Math.abs(dy) > 110 || Math.abs(v.y) > 0.65) close();
        else { view = { z: 1, px: 0, py: 0 }; applyView(true); backdrop.style.opacity = ''; }
      }
    }
    function tap(p) {
      if (p.onVideo) return;
      var it = list[i];
      var onFrame = !!(p.target.closest && p.target.closest('.lb-frame') === frames[i]);
      if (p.type === 'mouse') {
        if (onFrame && it.kind === 'image') toggleZoom(p.x, p.y);
        else if (!onFrame) close();
        return;
      }
      var t = now();
      if (lastTap && t - lastTap.t < 320 && Math.abs(p.x - lastTap.x) < 40 && Math.abs(p.y - lastTap.y) < 40) {
        clearTimeout(tapTimer); lastTap = null;
        if (it.kind === 'image') { root.classList.remove('is-clean'); toggleZoom(p.x, p.y); }
        return;
      }
      lastTap = { t: t, x: p.x, y: p.y };
      clearTimeout(tapTimer);
      tapTimer = later(function () { lastTap = null; if (!closed) root.classList.toggle('is-clean'); }, 320);
    }

    /* ---------- Клавиатура и фокус ---------- */
    function focusables() {
      return u.qsa('button, a[href], video[controls], [tabindex]:not([tabindex="-1"])', root).filter(function (el) {
        return !el.closest('[inert]') && !el.disabled && el.offsetParent !== null && w.getComputedStyle(el).visibility !== 'hidden';
      });
    }
    function onKey(e) {
      if (closed) return;
      if (NH.modal && NH.modal.top && NH.modal.top()) return;   // поверх открыт плеер или другое окно
      var k = e.key, inVideo = e.target && e.target.tagName === 'VIDEO';
      if (k === 'Escape' || k === 'Esc') { e.preventDefault(); close(); return; }
      if (k === 'Tab') {
        var f = focusables();
        if (!f.length) { e.preventDefault(); return; }
        var first = f[0], last = f[f.length - 1], a = d.activeElement;
        if (e.shiftKey && (a === first || !root.contains(a))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (a === last || !root.contains(a))) { e.preventDefault(); first.focus(); }
        return;
      }
      if (inVideo) return;
      if (k === 'ArrowRight') { e.preventDefault(); go(i + 1, 1); }
      else if (k === 'ArrowLeft') { e.preventDefault(); go(i - 1, -1); }
      else if (k === 'Home') { e.preventDefault(); go(0, -1); }
      else if (k === 'End') { e.preventDefault(); go(N - 1, 1); }
      else if (k === '+' || k === '=') { if (view.z <= 1.01) toggleZoom(); }
      else if (k === '-' || k === '_') { if (view.z > 1.01) toggleZoom(); }
    }

    /* ---------- Подписки ---------- */
    listen(stage, 'pointerdown', onDown);
    listen(stage, 'pointermove', onMove);
    listen(stage, 'pointerup', onUp);
    listen(stage, 'pointercancel', onUp);
    listen(stage, 'dragstart', function (e) { e.preventDefault(); });
    listen(d, 'keydown', onKey);
    listen(closeBtn, 'click', function () { close(); });
    listen(zoomBtn, 'click', function () { toggleZoom(); });
    if (prevBtn) listen(prevBtn, 'click', function () { go(i - 1, -1); });
    if (nextBtn) listen(nextBtn, 'click', function () { go(i + 1, 1); });
    if (thumbsEl) offs.push(u.delegate(thumbsEl, 'click', '.lb-thumb', function (e, t) { go(+t.getAttribute('data-k')); }));
    offs.push(u.delegate(root, 'click', '[data-lb-embed]', function (e, b) {
      var it = list[+b.getAttribute('data-lb-embed')];
      if (it && NH.video && NH.video.open) NH.video.open({ src: it.src, title: it.caption, poster: it.poster });
    }));
    listen(w, 'resize', u.rafThrottle(function () {
      if (closed) return;
      resetView(i, false);
      fitAll();
      placeTrack(0, false);
    }));
    listen(d, 'visibilitychange', function () { if (d.hidden) pauseAt(i); });

    /* ---------- Старт ---------- */
    fitAll();
    placeTrack(0, false);
    updateUI(0);
    loadAround();
    try { closeBtn.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    w.requestAnimationFrame(function () {
      if (closed) return;
      root.classList.add('is-showing');
      whenReady(start, 420, function () { if (!closed && opening) w.requestAnimationFrame(animateOpen); });
    });

    var api = {
      el: root,
      close: close,
      destroy: destroy,
      go: function (k) { go(u.clamp(+k || 0, 0, N - 1)); },
      index: function () { return i; }
    };
    inst = api;
    return api;
  };

  LB.close = function () { if (inst) inst.close(); };
  LB.isOpen = function () { return !!inst; };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · кинозал: модальный видеоплеер (владелец: videos)

   NH.video.open({ src, title, poster, text }) → {el, body, close} | null
     src    ссылка из контента: Rutube / VK Видео / YouTube / Дзен / файл (uploads/…, idb:…)
     poster готовый адрес картинки (NH.media.url(poster)); показывается, пока плеер грузится
   NH.video.close(), NH.video.isOpen()

   Файл → <video controls autoplay playsinline>, площадка → <iframe> с автозапуском.
   Внешний плеер загружается только после нажатия «смотреть». При закрытии
   воспроизведение останавливается, iframe удаляется. Пустая ссылка → тост.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH) return;
  var u = NH.u;
  var V = NH.video = NH.video || {};
  var active = null;

  var PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  V.PLAY_SVG = PLAY_SVG;

  var OPEN_AT = { rutube: 'Открыть на Rutube', vk: 'Открыть в VK Видео', youtube: 'Открыть на YouTube', dzen: 'Открыть в Дзене' };

  function icon(name) { return NH.icon ? NH.icon(name) : ''; }
  function noop() {}

  /** Разрешены только http(s), blob:, data:image|video и относительные адреса. */
  function safeMedia(url) {
    url = String(url || '').trim();
    if (!url) return '';
    if (/^(https?:|blob:|file:)/i.test(url) || /^data:(image|video)\//i.test(url)) return url;
    if (/^[a-z][a-z0-9+.\-]*:/i.test(url)) return '';
    return url;
  }
  function resolvePoster(ref) {
    ref = String(ref || '').trim();
    if (/^idb:/i.test(ref)) return NH.media && NH.media.url ? NH.media.url(ref) : '';
    return ref;
  }
  /** Цвет акцента темы для элементов управления плеера Rutube. */
  function accentHex() {
    try {
      var m = /^#?([0-9a-f]{6})$/i.exec(getComputedStyle(d.documentElement).getPropertyValue('--accent').trim());
      return m ? m[1] : '';
    } catch (e) { return ''; }
  }

  function markup(p, o) {
    var poster = o.poster, prov = p ? p.provider : 'none';
    var ext = p && p.type === 'embed' && /^https?:\/\//i.test(p.url) ? u.safeHref(p.url) : '';
    var h = '<div class="vm vm--' + prov + (poster ? ' has-poster' : '') + '">' +
      '<div class="vm-stage">' +
        '<div class="vm-ambient" aria-hidden="true">' +
          (poster ? '<img class="vm-ambient__img" src="' + u.esc(poster) + '" alt="" decoding="async">' : '') +
          (p && p.type === 'file' ? '<canvas class="vm-ambient__cv" width="64" height="36"></canvas>' : '') +
        '</div>' +
        '<div class="vm-frame">' +
          (poster ? '<img class="vm-poster" src="' + u.esc(poster) + '" alt="" decoding="async">' : '') +
          '<div class="vm-player"></div>' +
          '<div class="vm-loader" aria-hidden="true"><span></span></div>' +
          '<span class="vm-curtain vm-curtain--top" aria-hidden="true"></span>' +
          '<span class="vm-curtain vm-curtain--bottom" aria-hidden="true"></span>' +
        '</div>' +
      '</div>';
    if (o.title || o.text || ext || (p && p.type === 'embed')) {
      h += '<div class="vm-caption">' +
        '<div class="vm-caption__main">' +
          (p && p.type === 'embed' ? '<span class="vm-provider vm-provider--' + p.provider + '"><i aria-hidden="true"></i>' + u.esc(p.label) + '</span>' : '') +
          (o.title ? '<h2 class="vm-title">' + u.esc(o.title) + '</h2>' : '') +
          (o.text ? '<p class="vm-text">' + u.esc(o.text) + '</p>' : '') +
        '</div>' +
        (ext ? '<a class="vm-ext" href="' + u.esc(ext) + '" target="_blank" rel="noopener noreferrer">' + u.esc(OPEN_AT[p.provider] || 'Открыть по ссылке') + icon('arrow-up-right') + '</a>' : '') +
      '</div>';
    }
    return h + '</div>';
  }

  /* ---------- Состояние одного открытого плеера ---------- */
  function listen(st, el, evt, fn) { el.addEventListener(evt, fn); st.offs.push(function () { el.removeEventListener(evt, fn); }); }

  function stopMedia(st) {
    ambient(st, false);
    st.offs.splice(0).forEach(function (off) { try { off(); } catch (e) { /* noop */ } });
    st.timers.splice(0).forEach(clearTimeout);
    if (st.video) {
      var v = st.video; st.video = null;
      try { v.pause(); } catch (e) { /* noop */ }
      v.removeAttribute('src');
      try { v.load(); } catch (e) { /* noop */ }
    }
    if (st.iframe) {
      var f = st.iframe; st.iframe = null;
      try { f.src = 'about:blank'; } catch (e) { /* noop */ }
      if (f.parentNode) f.parentNode.removeChild(f);
    }
  }

  /** «Амбилайт» для файлов: кадры видео в крошечный canvas, размытый вокруг сцены. */
  function ambient(st, on) {
    if (st.raf) { w.cancelAnimationFrame(st.raf); st.raf = 0; }
    if (!on || st.closed || !st.video || NH.motion !== 'full' || !st.root || w.innerWidth < 768) return;
    var cv = st.root.querySelector('.vm-ambient__cv'), cx = null, last = -1e9, v = st.video;
    try { cx = cv && cv.getContext('2d'); } catch (e) { cx = null; }
    if (!cx) return;
    (function tick(t) {
      st.raf = w.requestAnimationFrame(tick);
      if (t - last < 90 || d.hidden || !v.videoWidth) return;
      last = t;
      try {
        cx.drawImage(v, 0, 0, cv.width, cv.height);
        if (!st.cvOn) { st.cvOn = true; cv.classList.add('is-on'); }
      } catch (e) { w.cancelAnimationFrame(st.raf); st.raf = 0; }
    })(0);
  }

  function showMessage(st, kind) {
    stopMedia(st);
    var root = st.root; if (!root || st.closed) return;
    root.classList.add('is-loaded', 'has-msg');
    root.classList.remove('is-buffering', 'needs-tap', 'is-playing');
    var frame = root.querySelector('.vm-frame');
    var old = frame.querySelector('.vm-msg'); if (old) old.remove();
    var rb = frame.querySelector('.vm-resume'); if (rb) rb.remove();
    var link = /^https?:\/\//i.test(st.src) ? u.safeHref(st.src) : '';
    var err = kind === 'error';
    var box = d.createElement('div');
    box.className = 'vm-msg';
    box.setAttribute('role', 'status');
    box.innerHTML = '<span class="vm-msg__icon">' + icon(err ? 'alert' : 'film') + '</span>' +
      '<p class="vm-msg__title">' + (err ? 'Не удалось загрузить видео' : 'Это видео сейчас недоступно') + '</p>' +
      '<p class="vm-msg__text">' + (err ? 'Попробуйте обновить страницу чуть позже или посмотрите другие ролики.' : (link ? 'Попробуйте открыть его по ссылке или посмотрите другие ролики.' : 'Посмотрите другие ролики или загляните чуть позже.')) + '</p>' +
      (link ? '<a class="btn btn--glass btn--sm vm-msg__btn" href="' + u.esc(link) + '" target="_blank" rel="noopener noreferrer">Открыть по ссылке' + icon('arrow-up-right') + '</a>' : '');
    frame.appendChild(box);
  }

  function createVideo(st, url) {
    var root = st.root, frame = root.querySelector('.vm-frame'), slot = root.querySelector('.vm-player');
    var v = d.createElement('video');
    var started = false;
    v.className = 'vm-video';
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.setAttribute('controlslist', 'nodownload');
    v.setAttribute('preload', 'auto');
    v.setAttribute('tabindex', '0');
    v.setAttribute('aria-label', st.title ? 'Видео: ' + st.title : 'Видео');
    if (st.poster) v.poster = st.poster;
    st.video = v;

    listen(st, v, 'loadeddata', function () { root.classList.add('is-loaded'); });
    listen(st, v, 'playing', function () {
      started = true;
      root.classList.add('is-loaded', 'is-playing');
      root.classList.remove('is-buffering', 'needs-tap');
      ambient(st, true);
    });
    listen(st, v, 'pause', function () { root.classList.remove('is-playing'); });
    listen(st, v, 'ended', function () { root.classList.remove('is-playing'); ambient(st, false); });
    listen(st, v, 'waiting', function () { if (started) root.classList.add('is-buffering'); });
    listen(st, v, 'canplay', function () {
      root.classList.remove('is-buffering');
      st.timers.push(setTimeout(function () { if (!st.closed && !started && v.paused) root.classList.add('needs-tap'); }, 700));
    });
    listen(st, v, 'error', function () { if (!st.closed) showMessage(st, 'error'); });

    // кнопка на случай, если браузер запретил автозапуск
    var resume = d.createElement('button');
    resume.type = 'button';
    resume.className = 'vm-resume';
    resume.setAttribute('aria-label', 'Воспроизвести');
    resume.innerHTML = PLAY_SVG;
    listen(st, resume, 'click', function () { var r = v.play(); if (r && r.catch) r.catch(noop); });
    frame.appendChild(resume);

    v.src = url;
    slot.appendChild(v);
    var pr = null;
    try { pr = v.play(); } catch (e) { pr = null; }
    if (pr && pr.catch) pr.catch(function () { if (!st.closed && !started) root.classList.add('needs-tap'); });
    // фокус на видео: пробел ставит на паузу, стрелки перематывают
    st.timers.push(setTimeout(function () { if (!st.closed && st.video === v) { try { v.focus({ preventScroll: true }); } catch (e) { /* noop */ } } }, 90));
  }

  function createIframe(st, p) {
    var root = st.root, slot = root.querySelector('.vm-player');
    var f = d.createElement('iframe');
    f.className = 'vm-iframe';
    f.title = st.title ? 'Видео: ' + st.title : 'Видеоплеер';
    f.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write');
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('frameborder', '0');
    listen(st, f, 'load', function () { if (!st.closed) root.classList.add('is-loaded'); });
    st.iframe = f;
    f.src = V.embedSrc ? V.embedSrc(p, { autoplay: true, color: accentHex() }) : p.embedUrl;
    slot.appendChild(f);
  }

  function mountPlayer(st, p) {
    if (!p) { showMessage(st, 'unsupported'); return; }
    if (p.type !== 'file') { createIframe(st, p); return; }
    var url = safeMedia(p.embedUrl);
    if (url) { createVideo(st, url); return; }
    // файл из IndexedDB, для которого ещё не подготовлен blob-адрес
    if (/^idb:/i.test(p.id) && NH.media && NH.media.preload) {
      st.root.classList.add('is-buffering');
      var box = {}; box.v = p.id;
      NH.media.preload(box).then(function () {
        if (st.closed) return;
        var u2 = safeMedia(NH.media.url(p.id));
        if (u2) createVideo(st, u2); else showMessage(st, 'error');
      }, function () { if (!st.closed) showMessage(st, 'error'); });
      return;
    }
    showMessage(st, 'error');
  }

  /* ---------- Публичный API ---------- */
  V.open = function (o) {
    if (typeof o === 'string') o = { src: o };
    o = o || {};
    var src = String(o.src || '').trim();
    if (!src) { if (NH.toast) NH.toast('Видео появится совсем скоро', 'info'); return null; }
    if (!NH.modal || !NH.modal.open) return null;
    if (active) active.close();

    var p = V.parse ? V.parse(src) : null;
    var st = {
      src: src, closed: false, raf: 0, offs: [], timers: [], video: null, iframe: null, root: null, cvOn: false,
      title: String(o.title || '').trim(),
      text: String(o.text || '').trim(),
      poster: safeMedia(resolvePoster(o.poster))
    };
    var m = NH.modal.open({
      html: markup(p, st),
      size: 'full',
      className: 'vm-modal',
      label: st.title ? 'Видео: ' + st.title : 'Видео',
      onOpen: function (body) {
        st.root = body.querySelector('.vm');
        try { mountPlayer(st, p); } catch (e) { console.error('[NH] видеоплеер', e); showMessage(st, 'error'); }
      },
      onClose: function () {
        st.closed = true;
        stopMedia(st);
        if (active === m) active = null;
      }
    });
    active = m;
    if (NH.analytics && NH.analytics.goal) { try { NH.analytics.goal('video'); } catch (e) { /* noop */ } }
    return m;
  };
  V.close = function () { if (active) active.close(); };
  V.isOpen = function () { return !!active; };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · шапка сайта (владелец: header)

   • Фиксированная шапка: прозрачная над первым экраном (мягкий градиент сверху),
     после 40px прокрутки становится «стеклом» и чуть компактнее; прячется при
     прокрутке вниз (после 300px) и возвращается при прокрутке вверх.
     Корень получает классы: is-scrolled, is-hidden, is-menu-open, is-solid
     (не главная), is-tight / is-compact (не хватает ширины), is-in (появилась).
   • Центр (≥1080px): меню со скользящей «пилюлей» (наведение + активная секция
     по IntersectionObserver, только на главной).
   • Справа: телефон (≥1280px), кнопка новогоднего режима, кнопка записи, бургер.
   • Мобильное меню: полноэкранный слой с круговым раскрытием от бургера,
     ловушка фокуса, блокировка прокрутки, закрытие по Esc / ссылке / бургеру.
   • Кнопка «Наверх» с кольцом прогресса прокрутки (живёт в body, класс .nh-totop).
   mount() возвращает очистку: снимает все слушатели, наблюдатели и кнопку.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  var html = d.documentElement;
  NH.sections = NH.sections || {};

  var MENU_ID = 'nh-menu';
  var SCROLLED_AT = 40;      // px: шапка становится «стеклом»
  var HIDE_AFTER = 300;      // px: ниже этой отметки шапка может прятаться
  var SOC_ICON = { telegram: 'telegram', vk: 'vk', max: 'max', whatsapp: 'whatsapp', instagram: 'camera', rutube: 'rutube', phone: 'phone', email: 'mail', link: 'link' };
  var META_NOTE = '* Instagram принадлежит компании Meta Platforms Inc., деятельность которой признана экстремистской и запрещена на территории Российской Федерации.';
  var mqNav = w.matchMedia ? w.matchMedia('(min-width: 1080px)') : null;

  var readyFired = false;    // событие 'ready' уже было (прелоадер ушёл)
  NH.on('ready', function () { readyFired = true; });

  /* ---------- Вспомогательные ---------- */
  function ic(name, opts) { try { return NH.icon ? NH.icon(name, opts) : ''; } catch (e) { return ''; } }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function isExternal(href) { return /^https?:\/\//i.test(href); }
  function extAttrs(href) { return isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : ''; }
  function navSig(nav) { return JSON.stringify((nav || []).map(function (n) { return [n.id, n.title, n.href]; })); }
  function focusVisible(node) {
    if (!node) return false;
    try { return node.matches(':focus-visible'); } catch (e) { return true; }
  }

  function phonesOf(c) {
    var list = (c.contacts && Array.isArray(c.contacts.phones)) ? c.contacts.phones : [];
    return list.filter(function (p) { return p && u.digits(p.number).length >= 6; });
  }

  /** Ссылка из контента: якорь главной работает и с юр. страниц, #lead открывает форму. */
  function linkHref(href, ctx) {
    href = String(href || '').trim();
    if (!href) return '';
    if (href === '#lead') return href;
    if (href.charAt(0) === '#') return (ctx && ctx.link) ? ctx.link(href) : (NH.render && NH.render.link ? NH.render.link(href) : href);
    var s = u.safeHref(href);
    return s === '#' ? '' : s;
  }

  function socialHref(s) {
    var url = String(s.url || '').trim();
    if (!url) return '';
    if (s.type === 'phone' && !/^tel:/i.test(url)) url = u.phoneHref(url);
    else if (s.type === 'email' && !/^mailto:/i.test(url) && url.indexOf('@') > 0) url = 'mailto:' + url;
    else if (s.type === 'telegram' && /^@\w{3,}$/.test(url)) url = 'https://t.me/' + url.slice(1);
    url = u.safeHref(url);
    return url === '#' ? '' : url;
  }

  /* ---------- Логотип ---------- */
  function markSVG() {
    var g = u.uid('hdr-g');
    return '<svg class="hdr-mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + g + '" x1="6" y1="6" x2="38" y2="38" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-2)"/></linearGradient></defs>' +
      '<circle cx="22" cy="22" r="20.6" fill="none" stroke="url(#' + g + ')" stroke-width="1.4" opacity=".65"/>' +
      '<circle class="hdr-mark__sun" cx="27.4" cy="16.6" r="5.2" style="fill:var(--accent-2)"/>' +
      '<path d="M5.6 31.6 15.6 19l5.8 7.1 5.7-6.7 11.3 12.2Z" style="fill:var(--bg)"/>' +
      '<path d="M5.6 31.6 15.6 19l5.8 7.1 5.7-6.7 11.3 12.2" fill="none" stroke="url(#' + g + ')" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M10.5 35.6h23" stroke="currentColor" stroke-opacity=".42" stroke-width="1.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function logoInner(c) {
    var brand = c.brand || {};
    var name = String(brand.name || ''), desc = String(brand.descriptor || '');
    var src = brand.logo ? NH.media.url(brand.logo) : '';
    if (src) return '<img class="hdr-logo__img" src="' + u.esc(src) + '" alt="' + u.esc(name || 'Логотип') + '" decoding="async">';
    if (typeof NH.logo === 'function') {
      try {
        var s = NH.logo({ variant: 'full', cls: 'hdr-logo__art', name: name, descriptor: desc });
        if (s) return s;
      } catch (e) { /* запасной вариант ниже */ }
    }
    return markSVG() + '<span class="hdr-logo__text">' +
      (name ? '<span class="hdr-logo__name">' + u.esc(name) + '</span>' : '') +
      (desc ? '<span class="hdr-logo__desc">' + u.esc(desc) + '</span>' : '') +
      '</span>';
  }

  /* ---------- Мобильное меню ---------- */
  function menuHTML(c, nav, cta, ctx) {
    var contacts = c.contacts || {}, legal = c.legal || {};
    var phones = phonesOf(c).slice(0, 3);
    var socials = (Array.isArray(contacts.socials) ? contacts.socials : []).filter(function (s) { return s && socialHref(s); });
    var hasInsta = socials.some(function (s) { return s.type === 'instagram'; });
    var booking = contacts.booking || {};
    var bookHref = booking.url ? linkHref(booking.url, ctx) : '';
    var h = '<div class="hdr-menu" id="' + MENU_ID + '" inert>';

    // атмосфера: сияние, звёзды, слои гор
    h += '<div class="hdr-menu__bg" aria-hidden="true">' +
      '<span class="hdr-menu__aurora"></span><span class="hdr-menu__stars"></span>' +
      '<svg class="hdr-menu__ridges" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" focusable="false">' +
      '<path class="hdr-ridge hdr-ridge--3" d="M0 214 92 168l86 34 108-82 104 66 96-48 120 76 112-104 118 82 98-44 114 66 126-92 110 70 156-50V360H0Z"/>' +
      '<path class="hdr-ridge hdr-ridge--2" d="M0 262 120 214l96 30 122-58 112 62 104-34 124 52 118-70 120 54 110-30 116 46 132-58 166 52V360H0Z"/>' +
      '<path class="hdr-ridge hdr-ridge--1" d="M0 306 140 270l120 22 138-42 132 40 128-26 140 32 136-38 132 30 124-20 150 34 100-14V360H0Z"/>' +
      '</svg></div>';

    h += '<div class="hdr-menu__scroll"><div class="hdr-menu__inner">';

    if (nav.length) {
      h += '<nav class="hdr-menu__nav" aria-label="Разделы сайта"><ul class="hdr-menu__list">';
      nav.forEach(function (n, i) {
        h += '<li class="hdr-menu__item" style="--i:' + i + '">' +
          '<a class="hdr-menu__link" href="' + u.esc(n.href) + '" data-nav="' + u.esc(n.id) + '">' +
          '<span class="hdr-menu__num" aria-hidden="true">' + pad2(i + 1) + '</span>' +
          '<span class="hdr-menu__mask"><span class="hdr-menu__text">' + u.esc(n.title) + '</span></span>' +
          '<span class="hdr-menu__arrow" aria-hidden="true">' + ic('arrow-up-right') + '</span>' +
          '</a></li>';
      });
      h += '</ul></nav>';
    }

    h += '<div class="hdr-menu__aside" style="--i:' + nav.length + '">';
    if ((cta.text && cta.href) || bookHref) {
      h += '<div class="hdr-menu__actions">';
      if (cta.text && cta.href) h += '<a class="btn btn--primary btn--lg btn--block hdr-menu__cta" href="' + u.esc(cta.href) + '"' + extAttrs(cta.href) + cta.lead + '>' + u.esc(cta.text) + ic('arrow-right') + '</a>';
      if (bookHref) h += '<a class="hdr-menu__book" href="' + u.esc(bookHref) + '"' + extAttrs(bookHref) + '>' + ic('calendar-check') + '<span>' + u.esc(booking.label || 'Онлайн-запись') + '</span>' + ic('arrow-up-right', { cls: 'hdr-menu__book-go' }) + '</a>';
      h += '</div>';
    }
    if (phones.length || contacts.address) {
      h += '<div class="hdr-menu__contacts"><p class="hdr-menu__label">Связаться с нами</p>';
      phones.forEach(function (p) {
        h += '<p class="hdr-menu__tel"><a class="hdr-menu__phone" href="' + u.esc(u.phoneHref(p.number)) + '">' + ic('phone') + '<span>' + u.esc(u.formatPhone(p.number)) + '</span></a>' +
          (p.label ? '<span class="hdr-menu__who">' + u.esc(p.label) + '</span>' : '') + '</p>';
      });
      if (contacts.address) h += '<p class="hdr-menu__addr">' + ic('map-pin') + '<span>' + u.esc(contacts.address) + '</span></p>';
      h += '</div>';
    }
    if (socials.length) {
      h += '<ul class="hdr-menu__socials" aria-label="Мы в соцсетях">';
      socials.forEach(function (s) {
        var href = socialHref(s);
        var label = s.label || (s.type === 'instagram' ? 'Instagram*' : s.type === 'vk' ? 'ВКонтакте' : s.type === 'telegram' ? 'Telegram' : 'Ссылка');
        h += '<li><a class="hdr-soc hdr-soc--' + u.esc(s.type || 'link') + '" href="' + u.esc(href) + '"' + extAttrs(href) + '>' + ic(SOC_ICON[s.type] || 'link') + '<span>' + u.esc(label) + '</span></a></li>';
      });
      h += '</ul>';
    }
    if (hasInsta && legal.metaDisclaimer !== false) h += '<p class="hdr-menu__note">' + u.esc(META_NOTE) + '</p>';
    h += '</div>';

    h += '</div></div></div>';
    return h;
  }

  /* =======================================================================
     Модуль секции
     ======================================================================= */
  NH.sections.header = {
    render: function (data, ctx) {
      data = data || {}; ctx = ctx || {};
      var c = ctx.content || (NH.store && NH.store.content) || {};
      var home = NH.page === 'home';
      var nav = Array.isArray(ctx.nav) ? ctx.nav : [];
      var phones = phonesOf(c);
      var ctaData = data.cta || {};
      var cta = {
        text: String(ctaData.text || '').trim(),
        href: linkHref(ctaData.href || '#lead', ctx),
        lead: ctaData.lead ? ' data-lead="' + u.esc(ctaData.lead) + '"' : ''
      };
      var nyOn = false;
      try { nyOn = !!(NH.ny && NH.ny.isOn && NH.ny.isOn()); } catch (e) { nyOn = false; }
      var h = '';

      h += '<div class="hdr-bar"><div class="hdr-inner"><span class="hdr-glass" aria-hidden="true"></span>';

      // логотип
      h += '<a class="site-logo hdr-logo" href="' + (home ? '#top' : u.esc(NH.root + 'index.html')) + '">' + logoInner(c) + '<span class="visually-hidden">На главную</span></a>';

      // меню (десктоп)
      if (nav.length) {
        h += '<nav class="hdr-nav" aria-label="Основное меню"><ul class="hdr-nav__list">';
        nav.forEach(function (n) {
          h += '<li><a class="hdr-nav__link" href="' + u.esc(n.href) + '" data-nav="' + u.esc(n.id) + '">' + u.esc(n.title) + '</a></li>';
        });
        h += '</ul><span class="hdr-nav__pill" aria-hidden="true"></span></nav>';
      } else {
        h += '<span class="hdr-nav hdr-nav--empty" aria-hidden="true"></span>';
      }

      // действия
      h += '<div class="hdr-actions">';
      if (data.showPhone !== false && phones[0]) {
        var num = u.formatPhone(phones[0].number);
        h += '<a class="hdr-phone" href="' + u.esc(u.phoneHref(phones[0].number)) + '" aria-label="' + u.esc('Позвонить: ' + num) + '">' +
          '<span class="hdr-phone__ic" aria-hidden="true">' + ic('phone') + '</span><span class="hdr-phone__num">' + u.esc(num) + '</span></a>';
      }
      if (c.newyear && c.newyear.showToggle) {
        h += '<span class="hdr-ny"><button type="button" class="ny-toggle" data-ny-toggle aria-pressed="' + (nyOn ? 'true' : 'false') + '" aria-label="Новогодний режим">' + ic('tree') + '</button></span>';
      }
      if (cta.text && cta.href) {
        h += '<a class="btn btn--primary btn--sm hdr-cta" href="' + u.esc(cta.href) + '"' + extAttrs(cta.href) + cta.lead + ' data-magnetic="0.1">' + u.esc(cta.text) + '</a>';
      }
      h += '<button type="button" class="hdr-burger" aria-controls="' + MENU_ID + '" aria-expanded="false" aria-label="Открыть меню">' +
        '<span class="hdr-burger__box" aria-hidden="true"><span class="hdr-burger__line"></span><span class="hdr-burger__line"></span></span></button>';
      h += '</div>';

      h += '</div></div>';
      h += menuHTML(c, nav, cta, ctx);
      return h;
    },

    mount: function (el, data, ctx) {
      if (!el) return function () {};
      var home = NH.page === 'home';
      var nav = (ctx && Array.isArray(ctx.nav)) ? ctx.nav : [];
      var navIds = nav.map(function (n) { return n.id; });
      var mySig = navSig(nav);
      function Q(s) { return el.querySelector(s); }
      var inner = Q('.hdr-inner'), logo = Q('.hdr-logo'), navEl = Q('nav.hdr-nav'), list = Q('.hdr-nav__list'),
        pill = Q('.hdr-nav__pill'), actions = Q('.hdr-actions'), burger = Q('.hdr-burger'), menu = Q('.hdr-menu');
      var linksDesk = u.qsa('.hdr-nav__link', el), linksMenu = u.qsa('.hdr-menu__link', el), linksAll = linksDesk.concat(linksMenu);

      var offs = [], destroyed = false;
      var st = { y: 0, anchor: 0, hidden: el.classList.contains('is-hidden'), menu: false, active: null, hover: null, hold: false, lock: null, top: false };
      var raf = 0, raf0 = 0, idleT = 0, inT = 0, afT = 0;
      var release = null, locked = false, maxScroll = 0, spy = null, ro = null, spyState = {}, inertEls = [];
      var topBtn = null, topBar = null;

      function on(t, e, f, o) { offs.push(u.on(t, e, f, o)); }
      function cls(name, v) { v = !!v; if (el.classList.contains(name) !== v) el.classList.toggle(name, v); }
      function curY() { return Math.max(0, w.pageYOffset || html.scrollTop || 0); }
      function behavior() { return NH.motion === 'off' ? 'auto' : 'smooth'; }

      /* ---- Состояние прокрутки ---- */
      function setHidden(v) { if (st.hidden === v) return; st.hidden = v; cls('is-hidden', v); }
      function keyboardFocusInside() {
        var a = d.activeElement;
        return !!(a && a !== d.body && el.contains(a) && focusVisible(a));
      }
      function measure() { maxScroll = Math.max(0, (html.scrollHeight || 0) - w.innerHeight); }

      function applyScroll() {
        raf = 0;
        if (destroyed) return;
        var y = curY();
        if (maxScroll > 0 && y > maxScroll) y = maxScroll;   // «резинка» iOS у нижнего края
        cls('is-scrolled', y > SCROLLED_AT);
        if (y < HIDE_AFTER || st.menu || st.hold || keyboardFocusInside()) { setHidden(false); st.anchor = y; }
        else if (st.hidden) {
          if (y > st.anchor) st.anchor = y;
          else if (st.anchor - y > 16) { setHidden(false); st.anchor = y; }
        } else {
          if (y < st.anchor) st.anchor = y;
          else if (y - st.anchor > 12) { setHidden(true); st.anchor = y; }
        }
        st.y = y;
        updateTop(y);
      }
      function req() { if (!raf && !destroyed) raf = w.requestAnimationFrame(applyScroll); }

      /* Удержание шапки на время плавной прокрутки по якорю */
      function armIdle(ms) { clearTimeout(idleT); idleT = setTimeout(releaseHold, ms); }
      function releaseHold() { st.hold = false; st.lock = null; st.anchor = st.y; computeActive(); }
      function hold(id) {
        st.hold = true;
        setHidden(false);
        if (id && navIds.indexOf(id) > -1) { st.lock = null; setActive(id); st.lock = id; }
        armIdle(1200);
      }
      function onScroll() { req(); if (st.hold) armIdle(180); }

      /* ---- Кнопка «Наверх» ---- */
      function updateTop(y) {
        if (!topBtn) return;
        var vis = y > w.innerHeight && !st.menu;
        if (vis !== st.top) { st.top = vis; topBtn.classList.toggle('is-visible', vis); }
        if (vis && topBar) {
          var p = maxScroll > 0 ? Math.min(1, y / maxScroll) : 0;
          topBar.style.strokeDashoffset = (100 - p * 100).toFixed(2);
        }
      }
      function createTop() {
        u.qsa('.nh-totop').forEach(function (x) { x.remove(); });   // страховка от «сирот»
        var g = u.uid('nh-totop-g');
        topBtn = d.createElement('button');
        topBtn.type = 'button';
        topBtn.className = 'nh-totop';
        topBtn.setAttribute('aria-label', 'Наверх');
        topBtn.innerHTML =
          '<svg class="nh-totop__ring" viewBox="0 0 52 52" aria-hidden="true" focusable="false">' +
          '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="nh-totop__s1"/><stop offset="1" class="nh-totop__s2"/></linearGradient></defs>' +
          '<circle class="nh-totop__track" cx="26" cy="26" r="24"/>' +
          '<circle class="nh-totop__bar" cx="26" cy="26" r="24" pathLength="100" stroke="url(#' + g + ')"/></svg>' +
          '<span class="nh-totop__icon" aria-hidden="true">' + ic('arrow-up') + '</span>';
        topBar = topBtn.querySelector('.nh-totop__bar');
        var y = curY();
        if (y > w.innerHeight) { st.top = true; topBtn.classList.add('is-visible'); }
        d.body.appendChild(topBtn);
        on(topBtn, 'click', function () {
          var kb = focusVisible(topBtn);
          hold(null);
          w.scrollTo({ top: 0, behavior: behavior() });
          if (kb && logo) { try { logo.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
        });
      }

      /* ---- Активная секция (scrollspy) ---- */
      function findLink(id) {
        for (var i = 0; i < linksDesk.length; i++) if (linksDesk[i].getAttribute('data-nav') === id) return linksDesk[i];
        return null;
      }
      function setActive(id) {
        if (st.lock || st.active === id) return;
        st.active = id;
        linksAll.forEach(function (a) {
          var is = id != null && a.getAttribute('data-nav') === id;
          a.classList.toggle('is-active', is);
          if (is) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
        placePill();
      }
      function computeActive() {
        if (st.lock) return;
        var act = null;
        for (var i = 0; i < navIds.length; i++) if (spyState[navIds[i]]) act = navIds[i];
        setActive(act);
      }
      function setupSpy() {
        if (spy) { spy.disconnect(); spy = null; }
        spyState = {};
        if (!home || !navIds.length || !('IntersectionObserver' in w)) { computeActive(); return; }
        var targets = [];
        navIds.forEach(function (id) {
          var t = d.getElementById(id);
          if (t && !el.contains(t)) targets.push(t);
        });
        if (!targets.length) { computeActive(); return; }
        spy = new IntersectionObserver(function (entries) {
          if (destroyed) return;
          entries.forEach(function (en) { spyState[en.target.id] = en.isIntersecting; });
          computeActive();
        }, { rootMargin: '-38% 0px -58% 0px', threshold: 0 });
        targets.forEach(function (t) { spy.observe(t); });
      }

      /* ---- «Пилюля» меню: «жидкий» перелёт, передний край тянется первым ---- */
      var pillX = null, pillW = null, pillAnim = null;
      function navShown() { return !!(navEl && navEl.offsetParent !== null); }
      function pillTr(x) { return 'translate3d(' + x.toFixed(1) + 'px,-50%,0)'; }
      function placePill(instant) {
        if (!pill) return;
        var target = st.hover || (st.active ? findLink(st.active) : null);
        if (!target || !navShown()) { pill.classList.remove('is-on'); return; }
        var x1 = target.offsetLeft, w1 = target.offsetWidth;
        var wasOn = pill.classList.contains('is-on');
        var jump = instant || !wasOn || NH.motion !== 'full' || typeof pill.animate !== 'function' || pillX == null;
        pill.classList.toggle('is-active', target.classList.contains('is-active'));
        pill.classList.add('is-on');
        if (!jump && pillX === x1 && pillW === w1) return;
        var x0 = pillX, w0 = pillW;
        if (pillAnim) {   // перелёт прерван: стартуем с текущего положения
          try {
            var cs = w.getComputedStyle(pill), m = new w.DOMMatrixReadOnly(cs.transform);
            x0 = m.m41; w0 = parseFloat(cs.width) || w0;
          } catch (e) { /* noop */ }
          try { pillAnim.cancel(); } catch (e) { /* noop */ }
          pillAnim = null;
        }
        pill.style.width = w1 + 'px';
        pill.style.transform = pillTr(x1);
        pillX = x1; pillW = w1;
        if (jump || x0 == null || (x0 === x1 && w0 === w1)) return;
        var l0 = x0, r0 = x0 + w0, r1 = x1 + w1, right = x1 > x0;
        var ml = right ? l0 + (x1 - l0) * 0.1 : l0 + (x1 - l0) * 0.94;
        var mr = right ? r0 + (r1 - r0) * 0.94 : r0 + (r1 - r0) * 0.1;
        try {
          pillAnim = pill.animate([
            { transform: pillTr(l0), width: w0 + 'px', easing: 'cubic-bezier(.45,0,.25,1)' },
            { transform: pillTr(ml), width: Math.max(w1, mr - ml) + 'px', offset: 0.45, easing: 'cubic-bezier(.2,.8,.2,1)' },
            { transform: pillTr(x1), width: w1 + 'px' }
          ], { duration: 640 });
          pillAnim.onfinish = function () { pillAnim = null; };
        } catch (e) { pillAnim = null; }
      }

      /* ---- Ширина: сначала прячем номер телефона, затем сворачиваем меню в бургер ---- */
      function fit() {
        if (destroyed || !inner) return;
        el.classList.remove('is-tight', 'is-compact');
        if ((mqNav && !mqNav.matches) || !navEl || !list) return;
        var cs = w.getComputedStyle(inner);
        // поля в «капсуле» и без неё разные: считаем по большему (поля в покое ≈ clamp(16px, 2.8vw, 40px))
        var pads = Math.max((parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0), 2 * u.clamp(w.innerWidth * 0.028, 16, 40));
        var avail = inner.clientWidth - pads;
        var gap = parseFloat(cs.columnGap) || 0;
        function need() { return (logo ? logo.offsetWidth : 0) + list.offsetWidth + (actions ? actions.offsetWidth : 0) + gap * 2 + 8; }
        if (need() <= avail) return;
        el.classList.add('is-tight');
        if (need() <= avail) return;
        el.classList.add('is-compact');
        st.hover = null;
      }

      /* ---- Мобильное меню ---- */
      function burgerShown() { return !!(burger && burger.offsetParent !== null); }
      function origin() {
        if (!burger || !menu) return;
        var r = burger.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dx = Math.max(cx, w.innerWidth - cx), dy = Math.max(cy, w.innerHeight - cy);
        menu.style.setProperty('--cx', Math.round(cx) + 'px');
        menu.style.setProperty('--cy', Math.round(cy) + 'px');
        menu.style.setProperty('--r', Math.ceil(Math.sqrt(dx * dx + dy * dy)) + 24 + 'px');
      }
      function setPageInert(v) {
        if (v) {
          inertEls = ['main', 'nh-footer'].map(function (id) { return d.getElementById(id); })
            .filter(function (x) { return x && !el.contains(x) && !x.hasAttribute('inert'); });
          inertEls.forEach(function (x) { x.setAttribute('inert', ''); });
        } else {
          inertEls.forEach(function (x) { x.removeAttribute('inert'); });
          inertEls = [];
        }
      }
      function openMenu() {
        if (st.menu || !menu || destroyed) return;
        st.menu = true;
        origin();
        void menu.offsetWidth;                // зафиксировать центр круга до анимации
        menu.removeAttribute('inert');
        setHidden(false);
        cls('is-menu-open', true);
        html.classList.add('nh-menu-open');
        if (burger) { burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Закрыть меню'); }
        u.lockScroll(true); locked = true;
        if (d.body.style.paddingRight) el.style.paddingRight = d.body.style.paddingRight;
        setPageInert(true);
        updateTop(st.y);
        var first = menu.querySelector('.hdr-menu__link') || menu.querySelector('a[href],button');
        if (first) first.setAttribute('autofocus', '');
        release = u.focusTrap(el);
        clearTimeout(afT);
        afT = setTimeout(function () { if (first) first.removeAttribute('autofocus'); }, 160);
      }
      function closeMenu() {
        if (!st.menu) return;
        st.menu = false;
        cls('is-menu-open', false);
        html.classList.remove('nh-menu-open');
        if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Открыть меню'); }
        if (menu) {
          menu.setAttribute('inert', '');
          u.qsa('[autofocus]', menu).forEach(function (x) { x.removeAttribute('autofocus'); });
        }
        clearTimeout(afT);
        setPageInert(false);
        var r = release; release = null;
        if (r) { try { r(); } catch (e) { /* noop */ } }   // фокус возвращается на бургер
        if (locked) { locked = false; u.lockScroll(false); }
        el.style.paddingRight = '';
        st.anchor = st.y;
        updateTop(st.y);
      }

      /* ---- Обработчики ---- */
      var onResize = u.rafThrottle(function () {
        if (destroyed) return;
        measure(); fit(); placePill(true);
        if (st.menu) { if (!burgerShown()) closeMenu(); else origin(); }
        req();
      });

      on(w, 'scroll', onScroll, { passive: true });
      on(w, 'resize', onResize);
      on(w, 'orientationchange', onResize);

      // клики по якорям (в любом месте страницы): шапка не прячется во время плавной прокрутки
      on(d, 'click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (href.length < 2 || href === '#lead' || a.hasAttribute('data-lead')) return;
        if (href === '#top') { hold(null); return; }
        var id = href.slice(1), t = null;
        try { t = d.getElementById(decodeURIComponent(id)); } catch (er) { t = null; }
        if (t) hold(t.id);
      }, true);

      on(d, 'keydown', function (e) {
        if (!st.menu || (e.key !== 'Escape' && e.key !== 'Esc')) return;
        if (NH.modal && NH.modal.top && NH.modal.top()) return;   // сначала закрывается модалка
        closeMenu();
      });

      on(el, 'focusin', function () { if (st.hidden) setHidden(false); });

      if (burger) on(burger, 'click', function () { if (st.menu) closeMenu(); else openMenu(); });

      if (menu) on(menu, 'click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (a && menu.contains(a)) closeMenu();
      });

      if (logo) on(logo, 'click', function (e) {
        if (st.menu) closeMenu();
        if (!home) return;
        e.preventDefault();
        w.scrollTo({ top: 0, behavior: behavior() });
        if (!NH.isPreview && w.location.hash && w.history && w.history.replaceState) {
          try { w.history.replaceState(null, '', w.location.pathname + w.location.search); } catch (er) { /* noop */ }
        }
      });

      if (navEl) {
        on(navEl, 'pointerover', function (e) {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          var a = e.target.closest && e.target.closest('.hdr-nav__link');
          if (a && a !== st.hover) { st.hover = a; placePill(); }
        });
        on(navEl, 'pointerleave', function () { if (st.hover) { st.hover = null; placePill(); } });
        on(navEl, 'focusin', function (e) {
          var a = e.target.closest && e.target.closest('.hdr-nav__link');
          if (a && focusVisible(a)) { st.hover = a; placePill(); }
        });
        on(navEl, 'focusout', function (e) {
          if (!e.relatedTarget || !navEl.contains(e.relatedTarget)) { st.hover = null; placePill(); }
        });
      }

      // после каждой отрисовки: секции могли появиться/смениться, пункты меню могли измениться
      offs.push(NH.on('rendered', function () {
        if (destroyed) return;
        if (NH.render && NH.render.nav && NH.store && NH.store.content) {
          var fresh = null;
          try { fresh = navSig(NH.render.nav(NH.store.content)); } catch (e) { fresh = null; }
          if (fresh !== null && fresh !== mySig) { NH.render.section('header'); return; }
        }
        setupSpy(); measure(); fit(); placePill(true); req();
      }));

      // появление шапки после ухода прелоадера
      function reveal() { cls('is-in', true); }
      if (!el.classList.contains('is-in')) {
        if (readyFired || NH.isPreview || NH.motion === 'off') reveal();
        else { offs.push(NH.on('ready', reveal)); inT = setTimeout(reveal, 4000); }
      }

      if ('ResizeObserver' in w) {
        ro = new ResizeObserver(function () { if (!destroyed) { measure(); req(); } });
        ro.observe(d.body);
      }
      if (d.fonts && d.fonts.ready && d.fonts.ready.then) {
        d.fonts.ready.then(function () { if (!destroyed) { fit(); placePill(true); } }, function () {});
      }

      /* ---- Старт ---- */
      cls('is-solid', !home);
      cls('is-menu-open', false);
      st.y = st.anchor = curY();
      cls('is-scrolled', st.y > SCROLLED_AT);
      if (st.hidden && st.y < HIDE_AFTER) setHidden(false);
      createTop();
      raf0 = w.requestAnimationFrame(function () {
        raf0 = 0;
        if (destroyed) return;
        measure(); fit(); setupSpy(); placePill(true); applyScroll();
      });

      return function cleanup() {
        if (st.menu) closeMenu();
        destroyed = true;
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        offs = [];
        if (spy) { spy.disconnect(); spy = null; }
        if (ro) { ro.disconnect(); ro = null; }
        if (raf) w.cancelAnimationFrame(raf);
        if (raf0) w.cancelAnimationFrame(raf0);
        raf = raf0 = 0;
        clearTimeout(idleT); clearTimeout(inT); clearTimeout(afT);
        if (pillAnim) { try { pillAnim.cancel(); } catch (e) { /* noop */ } pillAnim = null; }
        if (topBtn) { topBtn.remove(); topBtn = null; topBar = null; }
        html.classList.remove('nh-menu-open');
        el.style.paddingRight = '';
      };
    }
  };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · первый экран (владелец: hero)
   Фон (sections.hero.bg.type):
     'image' — фото с медленным наездом (Ken Burns), параллаксом от мыши и
               прокрутки и живыми эффектами поверх: сияние, снег зимой или
               тёплая пыль летом, свет за курсором;
     'scene' — анимированный пейзаж NH.HorizonScene;
     'video' — фоновое видео (без звука) с теми же эффектами.
   Контент: надзаголовок, крупный заголовок с градиентом и побуквенным
   появлением, лид с меняющимися словами, текст, две кнопки, чипы, карточка
   «Ближайший выезд» с обратным отсчётом, переключатель «Зима / Лето»,
   подсказка прокрутки. Появление синхронизировано с уходом прелоадера.
   Событие: NH.emit('hero:season', 'winter'|'summer') при смене сезона.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.sections) return;
  var u = NH.u;

  var IMG = 'assets/img/photo/';
  /* Точка фокуса встроенных иллюстраций на узком экране (если нет мобильной версии). */
  var FOCUS_M = {};
  FOCUS_M[IMG + 'hero.webp'] = '66% 50%';
  FOCUS_M[IMG + 'summer-hero.webp'] = '76% 50%';

  function str(v) { return v == null ? '' : String(v).trim(); }
  function esc(s) { return u.esc(s); }
  function icon(n, cls) { return NH.icon ? NH.icon(n, cls ? { cls: cls } : null) : ''; }
  function day0(dt) { return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function chars(s) { return Array.from ? Array.from(s) : String(s).split(''); }

  /* ---------- Данные ---------- */
  function initialSeason(data, ctx) {
    var s = str(data.scene);
    if (s === 'winter' || s === 'summer') return s;
    return (ctx && ctx.season === 'summer') ? 'summer' : 'winter';
  }

  function bgOf(data, motion) {
    var bg = u.isObj(data.bg) ? data.bg : {};
    var type = ['image', 'scene', 'video'].indexOf(bg.type) >= 0 ? bg.type : 'image';
    var o = { type: type, image: str(bg.image), imageMobile: str(bg.imageMobile), imageSummer: str(bg.imageSummer), video: str(bg.video) };
    if (type === 'video') {
      var ok = !!(o.video && NH.media.kind(o.video) === 'video' && NH.media.url(o.video));
      var hasImg = !!(o.image || o.imageSummer);
      // ссылка на Rutube/VK не годится для фона; в щадящем режиме вместо видео постер
      if (!ok) o.type = hasImg ? 'image' : 'scene';
      else if (motion !== 'full' && hasImg) o.type = 'image';
    }
    if (o.type === 'image' && !o.image && !o.imageSummer) o.type = 'scene';
    return o;
  }

  /** Фото для сезона: своё или фото другого сезона с цветовой тонировкой. */
  function photoFor(bg, s) {
    if (s === 'summer') return bg.imageSummer ? { ref: bg.imageSummer, mob: '', tint: '' } : { ref: bg.image, mob: bg.imageMobile, tint: 'warm' };
    return bg.image ? { ref: bg.image, mob: bg.imageMobile, tint: '' } : { ref: bg.imageSummer, mob: '', tint: 'cool' };
  }

  /** Ближайший опубликованный выезд, который ещё не начался (или стартует сегодня). */
  function nextTour(c) {
    var items = u.get(c, 'sections.tours.items', []);
    if (!Array.isArray(items)) return null;
    var t0 = day0(new Date()), best = null;
    items.forEach(function (it) {
      if (!u.isObj(it) || it.published === false || !str(it.title)) return;
      var s = u.parseDate(str(it.date));
      if (!s || day0(s) < t0) return;
      if (!best || s < best.s) best = { it: it, s: s };
    });
    return best;
  }
  function startAt(it, s) {
    var m = /(\d{1,2})[:.](\d{2})/.exec(str(it.time));
    var h = m ? +m[1] : 0, mi = m ? +m[2] : 0;
    if (h > 23 || mi > 59) { h = 0; mi = 0; }
    return new Date(s.getFullYear(), s.getMonth(), s.getDate(), h, mi, 0, 0);
  }
  function isNum(v) { return typeof v === 'number' ? isFinite(v) : /^\s*\d+(\.\d+)?\s*$/.test(str(v)); }

  /* ---------- Разметка ---------- */
  function photoHTML(ph, season, current) {
    var url = NH.media.url(ph.ref), murl = ph.mob ? NH.media.url(ph.mob) : '';
    if (!url) return '';
    var pos = !murl && FOCUS_M[ph.ref] ? ' style="--pos-m:' + FOCUS_M[ph.ref] + '"' : '';
    var img = '<img class="hero-photo__img" alt="" decoding="async" draggable="false"' +
      (current ? ' src="' + esc(url) + '" fetchpriority="high" data-critical' : ' data-src="' + esc(url) + '"') + '>';
    var media = murl
      ? '<picture class="hero-photo__pic"><source media="(max-width: 760px)" ' + (current ? 'srcset' : 'data-srcset') + '="' + esc(murl) + '">' + img + '</picture>'
      : img;
    return '<div class="hero-photo' + (current ? ' is-on' : '') + (ph.tint ? ' hero-photo--' + ph.tint : '') + (murl ? ' has-mobile' : '') + '" data-photo="' + season + '"' + pos + '>' + media + '</div>';
  }

  function bgHTML(bg, season, motion) {
    var full = motion === 'full';
    if (bg.type === 'scene') return '<canvas class="hero-scene" aria-hidden="true"></canvas>';
    var media = '';
    if (bg.type === 'video') {
      var poster = NH.media.url(bg.image || bg.imageSummer);
      media = '<video class="hero-video" src="' + esc(NH.media.url(bg.video)) + '"' + (poster ? ' poster="' + esc(poster) + '"' : '') +
        ' muted loop playsinline preload="auto"' + (full ? ' autoplay' : '') + ' aria-hidden="true" tabindex="-1" disablepictureinpicture></video>';
    } else {
      var other = season === 'winter' ? 'summer' : 'winter';
      media = photoHTML(photoFor(bg, season), season, true) + photoHTML(photoFor(bg, other), other, false);
    }
    return '<div class="hero-media"><div class="hero-stage">' + media + '</div></div>' +
      '<div class="hero-aura"></div>' +
      (full ? '<canvas class="hero-fx" aria-hidden="true"></canvas>' : '');
  }

  function titleHTML(t, full) {
    var words = t.split(/\s+/).filter(Boolean);
    if (!words.length) return '';
    var gi = words.length - 1;
    if (!full) return words.map(function (wd, i) { return i === gi ? '<span class="hero-grad">' + esc(wd) + '</span>' : esc(wd); }).join(' ');
    var ci = 0;
    var art = words.map(function (wd, i) {
      var inner = chars(wd).map(function (ch) { return '<span class="hero-ch" style="--i:' + (ci++) + '">' + esc(ch) + '</span>'; }).join('');
      return '<span class="hero-w' + (i === gi ? ' hero-w--grad' : '') + '">' + inner + '</span>';
    }).join(' ');
    return '<span class="visually-hidden">' + esc(t) + '</span><span class="hero-title__art" aria-hidden="true">' + art + '</span>';
  }
  function titleFit(t) {
    var words = t.split(/\s+/).filter(Boolean), longest = 0, total = t.length;
    words.forEach(function (wd) { longest = Math.max(longest, chars(wd).length); });
    var f = Math.min(1, 10 / Math.max(1, longest));
    if (total > 34) f *= .72; else if (total > 24) f *= .84;
    return Math.max(.42, f).toFixed(3);
  }

  function leadHTML(data, motion) {
    var lead = str(data.lead);
    var rot = (Array.isArray(data.rotating) ? data.rotating : []).map(str).filter(Boolean);
    if (!lead && !rot.length) return '';
    var rotHTML = '', sr = '';
    if (rot.length === 1 || (rot.length && motion === 'off')) {
        rotHTML = '<span class="hero-rot hero-rot--static"><span class="hero-rot__w is-on">' + esc(rot.length > 1 ? 'круглый год' : rot[0]) + '</span></span>';
    } else if (rot.length) {
      var split = motion === 'full';
      rotHTML = '<span class="hero-rot' + (split ? '' : ' hero-rot--fade') + '" aria-hidden="true">' + rot.map(function (r, i) {
        var inner = split
            ? r.split(/\s+/).map(function (word, k) { return '<span class="hero-rot__c" style="--i:' + (k * 3) + '">' + esc(word) + '</span>'; }).join(' ')
          : esc(r);
        return '<span class="hero-rot__w' + (i === 0 ? ' is-on' : '') + '">' + inner + '</span>';
      }).join('') + '</span>';
      sr = '<span class="visually-hidden">' + (lead ? ': ' : '') + esc(rot.join(', ')) + '</span>';
    }
    return '<p class="hero-lead hero-a" style="--d:620ms">' + (lead ? '<span class="hero-lead__static">' + esc(lead) + '</span> ' : '') + rotHTML + sr + '</p>';
  }

  function ctaHTML(c, cls, ic, ctx) {
    if (!u.isObj(c) || !str(c.text)) return '';
    var href = u.safeHref(str(c.href) || '#lead');
    if (href.charAt(0) === '#' && href !== '#lead' && ctx && ctx.link) href = ctx.link(href);
    var ext = /^https?:/i.test(href);
    return '<a class="btn btn--lg ' + cls + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + ' data-magnetic="0.28">' +
      '<span>' + esc(c.text) + '</span>' + (ic ? icon(ic) : '') + '</a>';
  }

  function chipsHTML(data) {
    var chips = (Array.isArray(data.chips) ? data.chips : []).filter(function (c) { return u.isObj(c) && str(c.text); });
    if (!chips.length) return '';
    return '<ul class="hero-chips hero-a" style="--d:1000ms">' + chips.map(function (c, i) {
      return '<li class="chip hero-chip" style="--ci:' + i + '">' + (str(c.icon) ? icon(str(c.icon)) : '') + '<span>' + esc(c.text) + '</span></li>';
    }).join('') + '</ul>';
  }

  function nextHTML(data, ctx) {
    if (data.showNext === false) return '';
    var nt = nextTour(ctx.content);
    if (!nt) return '';
    var it = nt.it;
    var toursOn = NH.render && NH.render.visible ? NH.render.visible(ctx.content).indexOf('tours') >= 0 : true;
    var when = u.dateRange(it.date, it.dateEnd);
    var t1 = /(\d{1,2}[:.]\d{2})/.exec(str(it.time));
    if (when && t1 && !str(it.dateEnd)) when += ', ' + t1[1].replace('.', ':');
    var price = isNum(it.price) && +it.price > 0 ? u.price(+it.price) : str(it.price);
    var note = str(it.priceNote);
    var season = it.season === 'summer' || it.season === 'winter' ? it.season : u.season(nt.s);
    var target = startAt(it, nt.s), tl = u.timeLeft(target);
    var pay = '';
    try { if (NH.pay && NH.pay.can && NH.pay.button && NH.pay.can(it, 'tour')) pay = NH.pay.button(it, 'tour', { cls: 'btn--sm hero-next__pay' }); } catch (e) { pay = ''; }
    var link = toursOn
      ? '<a class="hero-next__link" href="' + esc(ctx.link ? ctx.link('#tours') : '#tours') + '"><span>Все выезды</span>' + icon('arrow-right') + '</a>'
      : '<a class="hero-next__link" href="#lead" data-lead="' + esc(it.title) + '"><span>Записаться</span>' + icon('arrow-right') + '</a>';
    var timer = tl.total > 0
      ? '<div class="hero-timer" role="timer" data-target="' + (+target) + '">' +
          '<span class="visually-hidden">До старта ' + tl.d + ' ' + u.plural(tl.d, ['день', 'дня', 'дней']) + ' ' + tl.h + ' ' + u.plural(tl.h, ['час', 'часа', 'часов']) + '</span>' +
          '<span class="hero-timer__cell" aria-hidden="true"><b data-u="d">' + tl.d + '</b><small>' + u.plural(tl.d, ['день', 'дня', 'дней']) + '</small></span>' +
          '<span class="hero-timer__cell" aria-hidden="true"><b data-u="h">' + pad2(tl.h) + '</b><small>ч</small></span>' +
          '<span class="hero-timer__cell" aria-hidden="true"><b data-u="m">' + pad2(tl.m) + '</b><small>мин</small></span>' +
          '<span class="hero-timer__cell" aria-hidden="true"><b data-u="s">' + pad2(tl.s) + '</b><small>сек</small></span>' +
        '</div>'
      : '<div class="hero-timer is-now"><span class="hero-timer__now">' + icon('zap') + 'Старт сегодня</span></div>';
    var priceHTML = price
      ? '<div class="hero-next__price"><span class="price">' + esc(price) + '</span>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</div>'
      : (note ? '<div class="hero-next__price"><small class="hero-next__note">' + esc(note) + '</small></div>' : '');
    return '<aside class="hero-aside hero-a" style="--d:1240ms" aria-label="Ближайший выезд">' +
      '<div class="hero-next" data-season="' + season + '" data-spotlight>' +
        '<div class="hero-next__top">' +
          '<span class="hero-next__label"><i class="hero-next__pulse" aria-hidden="true"></i>Ближайший выезд</span>' +
          (when ? '<span class="hero-next__when">' + icon('calendar') + esc(when) + '</span>' : '') +
        '</div>' +
        '<p class="hero-next__title">' + esc(it.title) + '</p>' +
        '<div class="hero-next__row">' + timer + priceHTML + '</div>' +
        '<div class="hero-next__actions">' + pay + link + '</div>' +
      '</div>' +
    '</aside>';
  }

  function seasonSwitchHTML(season) {
    function b(s, ic, label) {
      return '<button type="button" class="hero-season__btn" data-set-season="' + s + '" aria-pressed="' + (s === season) + '">' + icon(ic) + '<span class="hero-season__txt">' + label + '</span></button>';
    }
    return '<div class="hero-season hero-a" style="--d:1120ms" role="group" aria-label="Сезон на первом экране">' +
      '<span class="hero-season__thumb" aria-hidden="true"></span>' + b('winter', 'snowflake', 'Зима') + b('summer', 'sun', 'Лето') + '</div>';
  }

  function scrollHTML(ctx) {
    var ids = NH.render && NH.render.visible ? NH.render.visible(ctx.content).filter(function (id) { return NH.sections[id]; }) : [];
    var i = ids.indexOf('hero'), next = i >= 0 ? ids[i + 1] : ids[0];
    if (!next || next === 'hero') return '';
    return '<a class="hero-scroll hero-a" style="--d:1180ms" href="#' + esc(next) + '" aria-label="Листайте к следующему разделу">' +
      '<span class="hero-scroll__mouse" aria-hidden="true"><i></i></span><span class="hero-scroll__txt" aria-hidden="true">Листайте</span></a>';
  }

  function badgesHTML(bg) {
    if (bg.type !== 'image' || !NH.media.badge) return '';
    var bw = NH.media.badge(photoFor(bg, 'winter').ref), bs = NH.media.badge(photoFor(bg, 'summer').ref);
    if (!bw && !bs) return '';
    return '<div class="hero-badges">' + (bw ? '<span class="hero-badge" data-for="winter">' + bw + '</span>' : '') + (bs ? '<span class="hero-badge" data-for="summer">' + bs + '</span>' : '') + '</div>';
  }

  /* =========================================================================
     Эффекты поверх фото/видео: сияние, снег / пыль, свет за курсором
     ========================================================================= */
  function Overlay(canvas, season, opts) {
    var FX = NH.HorizonFX;
    this.cv = canvas; this.ctx = canvas.getContext('2d');
    this.mob = u.isMobile();
    this.pal = FX.palettes();
    this.aur = new FX.Aurora({ count: 3, seed: 5, scale: .2, step: this.mob ? 2 : 1, top: .07 });
    this.fc = 0;
    this.parts = new FX.Particles({ kind: season === 'summer' ? 'dust' : 'snow', density: this.mob ? .75 : 1, max: this.mob ? 70 : 150, min: 24 });
    this.mix = season === 'summer' ? 1 : 0; this.target = this.mix;
    this.video = !!(opts && opts.video);
    this.lx = -1; this.ly = -1;
    this.W = 0; this.H = 0; this.dpr = 1;
    this.resize();
  }
  Overlay.prototype.resize = function () {
    var W = Math.round(this.cv.clientWidth), H = Math.round(this.cv.clientHeight);
    if (!W || !H || !this.ctx) return;
    // Мягкое сияние не требует полноразмерного буфера на экранах Retina.
    var dpr = Math.min(NH.HorizonFX.dprCap(1), this.mob ? 1 : 1.25, 1152 / W);
    if (W === this.W && H === this.H && dpr === this.dpr) return;
    this.W = W; this.H = H; this.dpr = dpr;
    this.cv.width = Math.round(W * dpr); this.cv.height = Math.round(H * dpr);
    this.aur.resize(W, H); this.parts.resize(W, H);
  };
  Overlay.prototype.setSeason = function (s) { this.target = s === 'summer' ? 1 : 0; this.parts.setKind(s === 'summer' ? 'dust' : 'snow'); };
  Overlay.prototype.render = function (dt, t, ptr, mx, my, rdt) {
    var x = this.ctx, W = this.W, H = this.H, FX = NH.HorizonFX;
    if (!x || !W) return;
    this.mix += (this.target - this.mix) * Math.min(1, (rdt || dt) * 2.2);
    if (Math.abs(this.target - this.mix) < .002) this.mix = this.target;
    var m = this.mix, PW = this.pal.winter, PS = this.pal.summer;
    var key = this.aur.key;
    this.aur.setColors([0, 1, 2].map(function (i) { return FX.mix(PW.aurora[i], PS.aurora[i], m); }));
    // сияние плывёт медленно: буфер перерисовывается раз в 3 кадра (и сразу при смене цвета)
    this.fc = (this.fc + 1) % 3;
    if (this.fc === 0 || key !== this.aur.key || !this.drawn) { this.aur.render(t, 1); this.drawn = true; }
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    x.clearRect(0, 0, W, H);
    // сияние в верхней части неба
    this.aur.draw(x, -mx * 12, -my * 8, W, H * .82, (this.video ? .4 : .62) * (1 - m) + .4 * m, 'lighter');
    // свет за курсором (на сенсорных экранах медленно блуждает сам)
    var tx = ptr.on ? ptr.x : W * (.66 + .16 * Math.sin(t * .11)), ty = ptr.on ? ptr.y : H * (.32 + .1 * Math.sin(t * .17 + 1));
    if (this.lx < 0) { this.lx = tx; this.ly = ty; }
    var k = Math.min(1, dt * (ptr.on ? 5 : 1.5));
    this.lx += (tx - this.lx) * k; this.ly += (ty - this.ly) * k;
    var R = Math.max(W, H) * (this.mob ? .5 : .3);
    x.globalCompositeOperation = 'lighter';
    if (m < 1) { x.globalAlpha = .2 * (1 - m); x.drawImage(FX.glow(PW.light), this.lx - R, this.ly - R, R * 2, R * 2); }
    if (m > 0) { x.globalAlpha = .24 * m; x.drawImage(FX.glow(PS.light), this.lx - R, this.ly - R, R * 2, R * 2); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    // снег / пыль с глубиной
    this.parts.update(dt, t, ptr);
    this.parts.draw(x, -mx * 28, -my * 18, t, 1);
  };

  /* =========================================================================
     Модуль секции
     ========================================================================= */
  NH.sections.hero = {
    render: function (data, ctx) {
      data = data || {};
      ctx = ctx || {};
      var motion = u.reducedMotion() ? 'off' : ctx.motion || NH.motion || 'full', full = motion === 'full';
      var season = initialSeason(data, ctx), bg = bgOf(data, motion);
      var brand = u.get(ctx.content, 'brand.name', '');
      var title = str(data.title) || str(brand);
      var demo = '<p class="demo-badge">Демонстрационная версия</p>';
      var eyebrow = str(data.eyebrow) ? '<p class="eyebrow hero-eyebrow hero-a" style="--d:80ms">' + esc(data.eyebrow) + '</p>' : '';
      var h1 = title ? '<h1 id="hero-title" class="hero-title' + (full ? '' : ' hero-a') + '" style="--fit:' + titleFit(title) + ';--d:200ms">' + titleHTML(title, full) + '</h1>' : '<h1 id="hero-title" class="visually-hidden">' + esc(brand) + '</h1>';
      var text = str(data.text) ? '<p class="hero-text hero-a" style="--d:760ms">' + u.nl2br(str(data.text)) + '</p>' : '';
      var ctas = ctaHTML(data.ctaPrimary, 'btn--primary hero-cta', 'arrow-right', ctx) + ctaHTML(data.ctaSecondary, 'btn--glass hero-cta hero-cta--2', '', ctx);
      var foot = scrollHTML(ctx) + seasonSwitchHTML(season);
      return '<div class="hero hero--' + bg.type + '" data-bg="' + bg.type + '" data-season="' + season + '">' +
        '<div class="hero-bg" aria-hidden="true">' + bgHTML(bg, season, motion) + '<div class="hero-scrim"></div></div>' +
        badgesHTML(bg) +
        '<div class="hero-inner container container--wide">' +
          '<div class="hero-content">' +
            demo + eyebrow + h1 + leadHTML(data, motion) + text +
            (ctas ? '<div class="hero-ctas hero-a" style="--d:880ms">' + ctas + '</div>' : '') +
            chipsHTML(data) +
          '</div>' +
          '<div class="hero-foot">' +
            '<div class="hero-foot__left">' + foot + '</div>' +
            nextHTML(data, ctx) +
          '</div>' +
        '</div>' +
      '</div>';
    },

    mount: function (el, data, ctx) {
      var root = el.querySelector('.hero');
      if (!root) return function () {};
      var motion = u.reducedMotion() ? 'off' : NH.motion || 'full', full = motion === 'full';
      var touch = u.isTouch();
      var bgType = root.getAttribute('data-bg');
      var alive = true, offs = [], timers = [], intervals = [];
      var S = { season: root.getAttribute('data-season') || 'winter', tx: 0, ty: 0, mx: 0, my: 0, sy: w.scrollY || 0, h: 1, top: 0, inView: true, raf: 0, last: 0, vars: '', swap: 0, ptr: { x: 0, y: 0, on: false, r: 140 } };
      var overlay = null, scene = null, video = root.querySelector('video.hero-video');
      function later(fn, ms) { var t = setTimeout(function () { if (alive) fn(); }, ms); timers.push(t); return t; }

      /* --- размеры --- */
      function measure() { var r = root.getBoundingClientRect(); S.h = r.height || w.innerHeight; S.top = r.top + (w.scrollY || 0); }
      function measureTitle() {
        u.qsa('.hero-w--grad', root).forEach(function (wd) {
          wd.style.setProperty('--tw', wd.offsetWidth + 'px');
          wd.style.setProperty('--th', wd.offsetHeight + 'px');
          u.qsa('.hero-ch', wd).forEach(function (ch) { ch.style.setProperty('--cx', ch.offsetLeft + 'px'); ch.style.setProperty('--cy', ch.offsetTop + 'px'); });
        });
      }
      measure(); measureTitle();
      if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (alive) { measureTitle(); measure(); } });
      offs.push(u.on(w, 'resize', u.debounce(function () { if (!alive) return; measure(); measureTitle(); if (overlay) overlay.resize(); }, 160)));

      /* --- фон --- */
      if (bgType === 'scene' && NH.HorizonScene) {
        var sc = root.querySelector('.hero-scene');
        if (sc) { try { scene = new NH.HorizonScene(sc, { season: S.season, interactive: !touch, quality: u.isMobile() ? .8 : 1, motion: motion }); scene.start(); } catch (e) { console.error('[NH] hero scene', e); scene = null; } }
      }
      if ((bgType === 'image' || bgType === 'video') && full && NH.HorizonFX) {
        var fc = root.querySelector('.hero-fx');
        if (fc && fc.getContext) { try { overlay = new Overlay(fc, S.season, { video: bgType === 'video' }); root.classList.add('has-fx'); } catch (e) { console.error('[NH] hero fx', e); overlay = null; } }
      }
      function playVideo() { if (!video || !full) return; video.muted = true; var p = video.play && video.play(); if (p && p.catch) p.catch(function () { /* автозапуск запрещён: остаётся постер */ }); }

      /* --- цикл кадра: параллакс + эффекты --- */
      function tick(now) {
        S.raf = 0;
        if (!alive) return;
        var dt = S.last ? Math.min(.05, (now - S.last) / 1000) : .016;
        S.last = now;
        var k = Math.min(1, dt * 3.2);
        S.mx += (S.tx - S.mx) * k; S.my += (S.ty - S.my) * k;
        var sp = u.clamp(((S.sy || 0) - S.top) / Math.max(1, S.h), 0, 1);
        var vars = S.mx.toFixed(3) + '|' + S.my.toFixed(3) + '|' + sp.toFixed(3);
        if (vars !== S.vars) {
          S.vars = vars;
          root.style.setProperty('--hx', S.mx.toFixed(3));
          root.style.setProperty('--hy', S.my.toFixed(3));
          root.style.setProperty('--hs', sp.toFixed(3));
        }
        if (scene) scene.setScroll(Math.max(0, S.sy - S.top));
        // переходы (смена сезона) идут по реальному времени, физика частиц по ограниченному шагу
        // Один слой частиц за раз. Параллакс остаётся плавным, сияние обновляем до 30 раз в секунду.
        var drawSky = overlay && !(NH.ny && NH.ny.isOn());
        if (drawSky && (!S.lastReal || now - S.lastReal >= 32)) {
          var rdt = S.lastReal ? Math.min(.25, (now - S.lastReal) / 1000) : .033;
          S.lastReal = now;
          overlay.render(Math.min(.06, rdt), now / 1000, S.ptr, S.mx, S.my, rdt);
        }
        var busy = drawSky || Math.abs(S.tx - S.mx) > .002 || Math.abs(S.ty - S.my) > .002;
        if (busy) schedule(); else { S.last = 0; S.lastReal = 0; }
      }
      function schedule() { if (full && alive && !S.raf && S.inView && !d.hidden) S.raf = w.requestAnimationFrame(tick); }
      function onVis() {
        var on = S.inView && !d.hidden;
        if (video) { if (on) playVideo(); else { try { video.pause(); } catch (e) { /* noop */ } } }
        if (scene) { if (on) scene.start(); else scene.stop(); }
        if (!on && S.raf) { w.cancelAnimationFrame(S.raf); S.raf = 0; S.last = 0; }
        schedule();
      }
      if ('IntersectionObserver' in w) {
        var io = new IntersectionObserver(function (en) { S.inView = en[0].isIntersecting; onVis(); }, { threshold: 0 });
        io.observe(root); offs.push(function () { io.disconnect(); });
      }
      offs.push(u.on(d, 'visibilitychange', onVis));
      offs.push(NH.on('ny', onVis));
      if (full) {
        offs.push(u.on(w, 'scroll', function () { S.sy = w.scrollY || 0; schedule(); }, { passive: true }));
        if (!touch) {
          offs.push(u.on(w, 'pointermove', function (e) {
            if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
            var iw = w.innerWidth || 1, ih = w.innerHeight || 1;
            S.tx = u.clamp((e.clientX / iw - .5) * 2, -1, 1);
            S.ty = u.clamp((e.clientY / ih - .5) * 2, -1, 1);
            S.ptr.x = e.clientX; S.ptr.y = e.clientY + (w.scrollY || 0) - S.top; S.ptr.on = true;
            schedule();
          }, { passive: true }));
          offs.push(u.on(d.documentElement, 'mouseleave', function () { S.ptr.on = false; S.tx = 0; S.ty = 0; schedule(); }));
        }
      }
      onVis();

      /* --- меняющиеся слова --- */
      var rotTimer = 0;
      function startRotator() {
        var box = root.querySelector('.hero-rot:not(.hero-rot--static)');
        if (!box || rotTimer) return;
        var words = u.qsa('.hero-rot__w', box);
        if (words.length < 2) return;
        var i = 0;
        rotTimer = setInterval(function () {
          if (!alive || !S.inView || d.hidden) return;
          var cur = words[i]; i = (i + 1) % words.length; var nx = words[i];
          cur.classList.remove('is-on'); cur.classList.add('is-out');
          nx.classList.remove('is-out'); nx.classList.add('is-on');
          later(function () { cur.classList.remove('is-out'); }, 900);
        }, motion === 'full' ? 3000 : 3600);
        intervals.push(rotTimer);
      }

      /* --- обратный отсчёт --- */
      var timerEl = root.querySelector('.hero-timer[data-target]');
      if (timerEl) {
        var target = +timerEl.getAttribute('data-target');
        var cells = {}, prev = {};
        ['d', 'h', 'm', 's'].forEach(function (k) { cells[k] = timerEl.querySelector('[data-u="' + k + '"]'); prev[k] = cells[k] ? cells[k].textContent : ''; });
        var tickTimer = function () {
          if (!alive || !S.inView || d.hidden) return;
          var tl = u.timeLeft(new Date(target));
          if (tl.total <= 0) {
            timerEl.classList.add('is-now');
            timerEl.innerHTML = '<span class="hero-timer__now">' + icon('zap') + 'Старт сегодня</span>';
            intervals.forEach(function (x) { if (x === tId) clearInterval(x); });
            return;
          }
          var vals = { d: String(tl.d), h: pad2(tl.h), m: pad2(tl.m), s: pad2(tl.s) };
          Object.keys(vals).forEach(function (k) {
            var c = cells[k]; if (!c || prev[k] === vals[k]) return;
            prev[k] = vals[k]; c.textContent = vals[k];
            if (full && c.animate) { try { c.animate([{ transform: 'translateY(-45%)', opacity: .15 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }); } catch (e) { /* noop */ } }
          });
          if (cells.d && cells.d.nextElementSibling) cells.d.nextElementSibling.textContent = u.plural(tl.d, ['день', 'дня', 'дней']);
        };
        var tId = setInterval(tickTimer, 1000);
        intervals.push(tId);
      }

      /* --- сезоны --- */
      function loadPhoto(ph) {
        var img = ph && ph.querySelector('img');
        if (!img) return Promise.resolve();
        var src = ph.querySelector('source[data-srcset]');
        if (src) { src.setAttribute('srcset', src.getAttribute('data-srcset')); src.removeAttribute('data-srcset'); }
        if (img.getAttribute('data-src')) { img.setAttribute('src', img.getAttribute('data-src')); img.removeAttribute('data-src'); }
        if (img.complete && img.naturalWidth) return Promise.resolve();
        return new Promise(function (res) {
          img.addEventListener('load', res, { once: true }); img.addEventListener('error', res, { once: true });
          setTimeout(res, 1800);
        });
      }
      var clipOK = !!(w.CSS && CSS.supports && CSS.supports('clip-path', 'circle(10px at 0 0)'));
      function swapPhoto(a, b, btn) {
        var A = root.querySelector('.hero-photo[data-photo="' + a + '"]'), B = root.querySelector('.hero-photo[data-photo="' + b + '"]');
        if (!A || !B) return;
        var token = ++S.swap;
        // завершить прошлую анимацию мгновенно
        u.qsa('.hero-photo', root).forEach(function (p) { p.classList.remove('is-enter', 'is-go'); p.classList.toggle('is-on', p === A); });
        root.classList.add('is-swapping');
        loadPhoto(B).then(function () {
          if (!alive || token !== S.swap) return;
          if (full && btn && clipOK) {
            var r = root.getBoundingClientRect(), br = btn.getBoundingClientRect();
            var cx = br.left + br.width / 2 - r.left, cy = br.top + br.height / 2 - r.top;
            var rr = Math.sqrt(Math.pow(Math.max(cx, r.width - cx), 2) + Math.pow(Math.max(cy, r.height - cy), 2)) + 60;
            B.style.setProperty('--rx', cx.toFixed(0) + 'px'); B.style.setProperty('--ry', cy.toFixed(0) + 'px'); B.style.setProperty('--rr', rr.toFixed(0) + 'px');
            B.classList.add('is-enter');
            void B.offsetWidth;
            B.classList.add('is-go');
            later(function () {
              if (token !== S.swap) return;
              A.classList.remove('is-on'); B.classList.remove('is-enter', 'is-go'); B.classList.add('is-on');
              root.classList.remove('is-swapping');
            }, 1300);
          } else {
            A.classList.remove('is-on'); B.classList.add('is-on');
            later(function () { if (token === S.swap) root.classList.remove('is-swapping'); }, 1100);
          }
        });
      }
      function setSeason(s, btn) {
        if ((s !== 'winter' && s !== 'summer') || s === S.season) return;
        var prevS = S.season; S.season = s;
        root.setAttribute('data-season', s);
        u.qsa('[data-set-season]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-season') === s)); });
        if (overlay) overlay.setSeason(s);
        if (scene) scene.setSeason(s);
        if (bgType === 'image') swapPhoto(prevS, s, btn);
        NH.emit('hero:season', s);
      }
      offs.push(u.delegate(root, 'click', '[data-set-season]', function (e, btn) { setSeason(btn.getAttribute('data-set-season'), btn); }));
      // фото второго сезона подгружается заранее, когда браузер свободен
      function preloadOther() {
        if (bgType !== 'image') return;
        var other = root.querySelector('.hero-photo:not(.is-on)');
        if (!other) return;
        var go = function () { if (alive) loadPhoto(other); };
        if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 3000 }); else go();
      }
      offs.push(u.on(root.querySelector('.hero-season') || root, 'pointerenter', function () { preloadOther(); }, { once: true }));

      /* --- появление --- */
      var introDone = false;
      function intro() {
        if (introDone || !alive) return;
        introDone = true;
        measureTitle();
        root.classList.add('is-in');
        later(startRotator, full ? 2200 : 1200);
        later(function () { root.classList.add('is-settled'); }, 2800);
        later(preloadOther, 2600);
      }
      if (NH.isPreview || motion === 'off') {
        root.classList.add('is-in', 'is-settled');
        startRotator();
      } else {
        root.classList.add('is-intro');
        var pre = NH.preloader;
        if (pre && pre.active && pre.active()) {
          offs.push(NH.on('preloader:exit', intro));
          later(intro, 4800);
        } else {
          w.requestAnimationFrame(function () { w.requestAnimationFrame(intro); });
        }
      }

      return function cleanup() {
        alive = false;
        if (S.raf) { w.cancelAnimationFrame(S.raf); S.raf = 0; }
        timers.forEach(clearTimeout); intervals.forEach(clearInterval);
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        if (scene) { try { scene.destroy(); } catch (e) { /* noop */ } }
        if (video) { try { video.pause(); } catch (e) { /* noop */ } }
      };
    }
  };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · секция «Бегущая строка» (владелец: about)
   Две пересекающиеся ленты сразу после главного экрана: тёмная стеклянная
   с крупными словами и светящаяся «полярная» лента, едущая навстречу.
   Бесконечная прокрутка: содержимое продублировано, CSS-анимация сдвигает
   дорожку на -50%. JS (mount) только тонко настраивает уже идущую анимацию
   через Web Animations API: одинаковая скорость при любой длине текста,
   плавная остановка под курсором, ускорение и разворот от скорости скролла.
   Без JS, при motion soft/off и prefers-reduced-motion строка статична.
   data = { items: string[], speed: 'slow'|'normal'|'fast' }
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;

  var ICONS = ['snowflake', 'sun', 'compass'];
  /* Скорость в «высотах шрифта» верхней ленты в секунду */
  var SPEED = { slow: 0.75, normal: 1.25, fast: 2.1 };
  var MIN_PX = 34;          // нижняя граница скорости (px/с) для узких экранов
  var B_FACTOR = 0.8;       // нижняя лента чуть медленнее верхней

  /** Нормализация пунктов: строки или объекты {text}, пустые отбрасываются. */
  function cleanItems(data) {
    var src = Array.isArray(data && data.items) ? data.items : [];
    return src.map(function (it) {
      if (it && typeof it === 'object') it = it.text || it.title || it.label || '';
      return it == null ? '' : String(it).replace(/\s+/g, ' ').trim();
    }).filter(Boolean);
  }

  /** Список для одной половины дорожки: достаточно длинный и чётный (для чередования). */
  function fillList(list) {
    var chars = list.reduce(function (s, t) { return s + t.length; }, 0) || 1;
    var reps = Math.max(1, Math.ceil(8 / list.length), Math.ceil(110 / chars));
    if ((list.length * reps) % 2) reps++;
    var out = [];
    for (var r = 0; r < reps; r++) out = out.concat(list);
    return out;
  }

  function speedOf(v) { return Object.prototype.hasOwnProperty.call(SPEED, v) ? v : 'normal'; }

  function rotate(list, k) { k = k % list.length; return list.slice(k).concat(list.slice(0, k)); }

  function groupHTML(list, phase) {
    var html = '';
    list.forEach(function (text, i) {
      var kind = (i + phase) % 2 ? 'outline' : 'fill';
      var ic = ICONS[(i + phase) % ICONS.length];
      html += '<span class="mq-item"><span class="mq-word mq-word--' + kind + '">' + u.esc(text) + '</span>' +
        '<span class="mq-sep mq-sep--' + ic + '">' + NH.icon(ic) + '</span></span>';
    });
    return html;
  }

  function trackHTML(list, phase, dir, estSec) {
    var g = groupHTML(list, phase);
    return '<div class="mq-track mq-track--' + dir + '" style="--mq-dur:' + estSec.toFixed(1) + 's">' +
      '<div class="mq-group">' + g + '</div><div class="mq-group">' + g + '</div></div>';
  }

  /** Грубая оценка длительности до замера в mount (на случай, если mount не сработает). */
  function estimate(list, speed) {
    var chars = list.reduce(function (s, t) { return s + t.length; }, 0);
    var em = chars * 0.72 + list.length * 1.9;          // ширина половины в em
    return Math.max(12, em / SPEED[speedOf(speed)]);
  }

  NH.sections.marquee = {
    render: function (data, ctx) {
      var items = cleanItems(data);
      if (!items.length) return '';
      var speed = speedOf(data.speed);
      var listA = fillList(items);
      var listB = fillList(rotate(items, Math.ceil(items.length / 2)));
      var animated = (ctx && ctx.motion ? ctx.motion : NH.motion) === 'full';
      var sr = items.map(function (t) { return '<li>' + u.esc(t) + '</li>'; }).join('');

      return '<h2 id="marquee-title" class="visually-hidden">Направления клуба</h2>' +
        '<ul class="visually-hidden">' + sr + '</ul>' +
        '<div class="mq mq--' + speed + (animated ? '' : ' mq--static') + '" data-speed="' + speed + '">' +
          '<div class="mq-stage" aria-hidden="true">' +
            '<div class="mq-band mq-band--a">' + trackHTML(listA, 0, 'fwd', estimate(listA, speed)) + '</div>' +
            '<div class="mq-band mq-band--b">' + trackHTML(listB, 1, 'rev', estimate(listB, speed) * 0.45 / B_FACTOR) + '</div>' +
          '</div>' +
          (animated ? '<button type="button" class="mq-toggle" aria-pressed="false" aria-label="Остановить бегущую строку">' +
            '<span class="mq-toggle__ic mq-toggle__ic--pause">' + NH.icon('pause') + '</span>' +
            '<span class="mq-toggle__ic mq-toggle__ic--play">' + NH.icon('play') + '</span></button>' : '') +
        '</div>';
    },

    mount: function (el, data) {
      var root = el.querySelector('.mq');
      if (!root || root.classList.contains('mq--static')) return function () {};
      var offs = [], raf = 0, inView = true, dead = false;
      var speedK = SPEED[speedOf(data && data.speed)];

      var bands = u.qsa('.mq-band', root).map(function (b, i) {
        return { el: b, track: b.querySelector('.mq-track'), group: b.querySelector('.mq-group'), factor: i ? B_FACTOR : 1, dur: 0, norm: 1, rate: 1, hover: false, anim: null };
      });
      if (!bands.length || !bands[0].group) return function () {};

      /* 1. Замер: длительность под реальную ширину половины дорожки */
      function pxSpeed() {
        var fs = parseFloat(w.getComputedStyle(bands[0].el).fontSize) || 48;
        return Math.max(MIN_PX, speedK * fs);
      }
      function measure(first) {
        var v = pxSpeed();
        bands.forEach(function (b) {
          var wdt = b.group ? b.group.offsetWidth : 0;
          if (!wdt) return;
          var want = wdt / (v * b.factor);
          if (first || !b.dur) { b.dur = want; b.track.style.setProperty('--mq-dur', want.toFixed(2) + 's'); b.norm = 1; }
          else b.norm = b.dur / want;           // дальше скорость правим только playbackRate (без рывков)
        });
      }
      measure(true);

      /* 2. Доступ к CSS-анимациям (Web Animations API). Без него остаётся чистый CSS.
         На сенсорных экранах скорость от скролла не подмешиваем: смена playbackRate
         в каждом кадре во время инерционной прокрутки заставляет браузер заново
         синхронизировать анимацию с композитором (рывки на iOS/Android). Там лента
         едет чистой CSS-анимацией на GPU, JS только подгоняет длительность. */
      var touch = u.isTouch();
      var waapi = !touch && !!(bands[0].track && bands[0].track.getAnimations);
      if (waapi) {
        bands.forEach(function (b) {
          var a = b.track.getAnimations()[0] || null;
          if (a && b.dur) {
            // запас «назад» на сотни циклов: отрицательная скорость при скролле вверх не упрётся в начало
            try { a.currentTime = (a.currentTime || 0) + b.dur * 1000 * 400; } catch (e) { /* noop */ }
          }
          b.anim = a;
        });
        waapi = bands.some(function (b) { return b.anim; });
      }
      if (waapi) root.classList.add('mq-js');

      /* 3. Контроллер скорости: пауза под курсором (плавно), импульс от скролла */
      var vel = 0, lastY = w.scrollY || w.pageYOffset || 0, lastT = 0;
      function setRate(b, r) {
        if (!b.anim) return;
        try { if (b.anim.updatePlaybackRate) b.anim.updatePlaybackRate(r); else b.anim.playbackRate = r; } catch (e) { /* noop */ }
      }
      var lastFrame = 0;
      function frame(now) {
        raf = 0;
        if (dead) return;
        // сглаживание по времени, а не по кадрам: одинаково на 60 и 120 Гц
        var f = lastFrame && now > lastFrame ? Math.min(4, (now - lastFrame) / 16.67) : 1;
        lastFrame = now;
        vel *= Math.pow(0.9, f);
        if (Math.abs(vel) < 0.004) vel = 0;
        var boost = u.clamp(vel * 2.4, -3, 3.2);
        var busy = vel !== 0;
        bands.forEach(function (b) {
          var target = b.hover ? 0 : b.norm * (1 + boost);
          var k = 1 - Math.pow(b.hover ? 0.9 : 0.84, f);
          var next = b.rate + (target - b.rate) * k;
          if (Math.abs(target - next) < 0.003) next = target; else busy = true;
          if (next !== b.rate) { b.rate = next; setRate(b, next); }
        });
        if (busy) raf = w.requestAnimationFrame(frame);
        else lastFrame = 0;
      }
      function kick() { if (!raf && !dead) raf = w.requestAnimationFrame(frame); }

      if (waapi) {
        offs.push(u.on(w, 'scroll', function () {
          var now = w.performance && w.performance.now ? w.performance.now() : Date.now();
          var y = w.scrollY || w.pageYOffset || 0;
          var dt = lastT ? Math.max(8, now - lastT) : 16;
          var v = (y - lastY) / dt;              // px/мс
          lastY = y; lastT = now;
          if (!inView || !isFinite(v)) return;
          vel = vel * 0.55 + u.clamp(v, -6, 6) * 0.45;
          kick();
        }, { passive: true }));

        bands.forEach(function (b) {
          b.el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { b.hover = true; kick(); } });
          b.el.addEventListener('pointerleave', function () { if (b.hover) { b.hover = false; kick(); } });
        });
      }

      /* 4. Пересчёт при смене ширины (адаптивный шрифт, загрузка Unbounded) */
      // без управления скоростью (сенсорный экран) просто задаём новую длительность
      var remeasure = u.debounce(function () { if (dead) return; measure(!waapi); kick(); }, 120);
      if ('ResizeObserver' in w) {
        var ro = new ResizeObserver(remeasure);
        ro.observe(bands[0].group);
        offs.push(function () { ro.disconnect(); });
      } else {
        offs.push(u.on(w, 'resize', remeasure));
      }
      if (d.fonts && d.fonts.ready && d.fonts.ready.then) d.fonts.ready.then(remeasure, function () {});

      /* 5. Вне экрана анимация стоит */
      if ('IntersectionObserver' in w) {
        var io = new IntersectionObserver(function (en) {
          en.forEach(function (e) {
            inView = e.isIntersecting;
            root.classList.toggle('is-offscreen', !inView);
            if (!inView) vel = 0;
          });
        }, { rootMargin: '80px 0px' });
        io.observe(root);
        offs.push(function () { io.disconnect(); });
      }

      /* 6. Кнопка паузы: для клавиатуры и сенсорных экранов (WCAG 2.2.2) */
      var btn = root.querySelector('.mq-toggle');
      if (btn) {
        btn.addEventListener('click', function () {
          var on = !root.classList.contains('is-paused');
          root.classList.toggle('is-paused', on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          btn.setAttribute('aria-label', on ? 'Запустить бегущую строку' : 'Остановить бегущую строку');
        });
      }

      return function cleanup() {
        dead = true;
        if (raf) w.cancelAnimationFrame(raf);
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      };
    }
  };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · секция «О клубе» (владелец: about)
   Слева: надзаголовок, заголовок (раскрытие по словам), богатый текст.
   Справа: фото в высокой рамке со «стопкой» декоративных подложек,
   параллаксом и вращающимся круглым знаком «турклуб · с 2023 года ·».
   Ниже: стеклянные карточки преимуществ и строка цифр со счётчиками.
   Фон: мягкое сияние и топографические горизонтали (генерируются по зерну,
   каждая четвёртая линия «утолщённая», как на настоящей карте).
   data = content.sections.about
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var TAU = Math.PI * 2;

  function str(v) { return v == null ? '' : String(v).trim(); }
  function arr(v) { return Array.isArray(v) ? v : []; }

  /* ---------- Топографические горизонтали ---------- */
  var topoCache = {};
  /** Замкнутая гладкая кривая через точки (Catmull-Rom → кубические Безье). */
  function closedCurve(p) {
    var n = p.length, r = Math.round, out = 'M' + r(p[0][0]) + ' ' + r(p[0][1]);
    for (var i = 0; i < n; i++) {
      var a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
      out += 'C' + r(b[0] + (c[0] - a[0]) / 6) + ' ' + r(b[1] + (c[1] - a[1]) / 6) + ' ' +
        r(c[0] - (e[0] - b[0]) / 6) + ' ' + r(c[1] - (e[1] - b[1]) / 6) + ' ' + r(c[0]) + ' ' + r(c[1]);
    }
    return out + 'Z';
  }
  /** Семейство вложенных горизонталей вокруг вершины. Линии не пересекаются:
      форма общая, неровность растёт к краю медленнее шага между линиями. */
  function topoPaths(seed, o) {
    var key = seed + '|' + o.rings + '|' + o.step + '|' + o.cx + '|' + o.cy;
    if (topoCache[key]) return topoCache[key];
    var rnd = u.seeded(seed);
    var H = [[2, 0.085], [3, 0.06], [5, 0.034], [7, 0.016]].map(function (h) { return { k: h[0], a: h[1] * (0.6 + rnd() * 0.8), p: rnd() * TAU }; });
    var sx = 1 + rnd() * 0.3, sy = 0.8 + rnd() * 0.14, rot = rnd() * TAU, cr = Math.cos(rot), sr = Math.sin(rot);
    var dx = (rnd() - 0.5) * o.step * 0.4, dy = (rnd() - 0.5) * o.step * 0.4;
    var out = '';
    for (var i = 1; i <= o.rings; i++) {
      var R = o.step * (i + 0.35), s = 0.35 + 0.65 * i / o.rings, cx = o.cx + dx * i, cy = o.cy + dy * i, pts = [];
      for (var j = 0; j < 30; j++) {
        var t = j / 30 * TAU, f = 0;
        for (var h = 0; h < H.length; h++) f += H[h].a * Math.sin(H[h].k * t + H[h].p + i * 0.05);
        var rr = R * (1 + s * f), x = Math.cos(t) * rr * sx, y = Math.sin(t) * rr * sy;
        pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
      }
      out += '<path' + (i % 4 === 0 ? ' class="is-index"' : '') + ' d="' + closedCurve(pts) + '"/>';
    }
    return (topoCache[key] = out);
  }
  function topoSVG(mod, seed, o) {
    return '<svg class="about-topo about-topo--' + mod + '" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' + topoPaths(seed, o) + '</svg>';
  }

  /* ---------- Иллюстрация «ночь на озере» (когда фото нет или не загрузилось) ---------- */
  var sceneCache = '';
  function sceneSVG() {
    if (sceneCache) return sceneCache;
    var r = u.seeded(2023), stars = '', glints = '', trees = '';
    for (var i = 0; i < 54; i++) {
      stars += '<circle cx="' + Math.round(r() * 400) + '" cy="' + Math.round(r() * 250) + '" r="' + (r() < 0.14 ? 1.5 : 0.8) + '" opacity="' + (0.3 + r() * 0.65).toFixed(2) + '"/>';
    }
    for (var g = 0; g < 9; g++) {
      var gy = 388 + g * 11 + Math.round(r() * 4), gw = 70 - g * 5 + Math.round(r() * 14);
      glints += '<rect x="' + Math.round(262 - gw / 2 + (r() - 0.5) * 14) + '" y="' + gy + '" width="' + gw + '" height="2" rx="1" opacity="' + (0.75 - g * 0.07).toFixed(2) + '"/>';
    }
    var x = -6;
    while (x < 410) {
      var th = 14 + Math.round(r() * 22), tw = 7 + Math.round(r() * 6);
      trees += 'M' + x + ' 378L' + (x + tw / 2) + ' ' + (378 - th) + 'L' + (x + tw) + ' 378Z';
      x += tw - 2 + Math.round(r() * 6);
    }
    sceneCache = '<svg class="about-sc" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<linearGradient id="about-sc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sc-s1"/><stop offset=".5" class="sc-s2"/><stop offset=".76" class="sc-s3"/></linearGradient>' +
        '<linearGradient id="about-sc-aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="sc-a1"/><stop offset=".55" class="sc-a2"/><stop offset="1" class="sc-a3"/></linearGradient>' +
        '<radialGradient id="about-sc-sun" cx=".5" cy=".5" r=".5"><stop offset="0" class="sc-sun1"/><stop offset=".55" class="sc-sun2"/><stop offset="1" class="sc-sun3"/></radialGradient>' +
        '<linearGradient id="about-sc-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sc-l1"/><stop offset="1" class="sc-l2"/></linearGradient>' +
      '</defs>' +
      '<rect width="400" height="500" fill="url(#about-sc-sky)"/>' +
      '<g class="sc-stars">' + stars + '</g>' +
      '<path class="sc-aurora" d="M-30 168C60 96 140 210 232 132S370 96 440 58" stroke="url(#about-sc-aur)"/>' +
      '<path class="sc-aurora sc-aurora--2" d="M-30 210C90 150 170 236 262 176S380 150 440 120" stroke="url(#about-sc-aur)"/>' +
      '<circle cx="262" cy="338" r="70" fill="url(#about-sc-sun)"/>' +
      '<path class="sc-m1" d="M0 338L36 304L70 320L118 262L156 300L206 238L250 296L292 270L340 312L400 284V380H0Z"/>' +
      '<path class="sc-m2" d="M0 356L46 326L92 346L146 306L192 342L236 318L286 350L334 326L400 348V382H0Z"/>' +
      '<path class="sc-trees" d="' + trees + '"/>' +
      '<rect class="sc-lake" y="376" width="400" height="124" fill="url(#about-sc-lake)"/>' +
      '<g class="sc-glints">' + glints + '</g>' +
    '</svg>';
    return sceneCache;
  }

  /* ---------- Круглый знак ---------- */
  function markHTML(brand) {
    if (str(brand.logo)) {
      var src = NH.media.url(brand.logo);
      if (src) return '<img class="about-badge__img" src="' + u.esc(src) + '" alt="" loading="lazy" decoding="async">';
    }
    if (typeof NH.logo === 'function') {
      try { var m = NH.logo({ variant: 'mark', cls: 'about-badge__logo' }); if (m) return m; } catch (e) { /* запасной знак ниже */ }
    }
    return '<svg class="about-badge__logo" viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M6 34 17 19l7 9 5-6 13 12"/><path d="M10 40h28" opacity=".55"/><circle cx="33" cy="12" r="4"/></svg>';
  }
  function badgeHTML(c) {
    var brand = c.brand || {}, since = str(brand.since);
    var name = str(brand.name);
    var phrase = since ? 'турклуб · с ' + since + ' года · ' : 'турклуб · ' + (name ? name.toLowerCase() + ' · ' : '');
    var label = since ? 'Турклуб с ' + since + ' года' : (name ? 'Турклуб «' + name + '»' : 'Турклуб');
    var ring = phrase.length < 20 ? phrase + phrase + phrase : phrase + phrase;
    var R = 38, C = (TAU * R).toFixed(2);
    return '<div class="about-badge" role="img" aria-label="' + u.esc(label) + '" data-reveal="zoom" data-reveal-delay="420">' +
      '<svg class="about-badge__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
        '<defs><path id="about-badge-path" d="M50 50m-' + R + ' 0a' + R + ' ' + R + ' 0 1 1 ' + (R * 2) + ' 0a' + R + ' ' + R + ' 0 1 1 -' + (R * 2) + ' 0"/></defs>' +
        '<text><textPath href="#about-badge-path" xlink:href="#about-badge-path" textLength="' + C + '" lengthAdjust="spacing">' + u.esc(ring) + '</textPath></text>' +
      '</svg>' +
      '<span class="about-badge__mark" aria-hidden="true">' + markHTML(brand) + '</span>' +
    '</div>';
  }

  /* ---------- Фото ---------- */
  function visualHTML(data, c) {
    var ref = str(data.image), src = NH.media.url(ref), brand = c.brand || {};
    var alt = str(data.imageAlt) || (str(brand.name) ? 'Турклуб «' + str(brand.name) + '»' : 'Турклуб');
    var ph = NH.media.isPlaceholder(ref);
    var kind = NH.media.kind(ref);
    var media = '';
    if (src && kind === 'image') media = '<img class="about-frame__img" src="' + u.esc(src) + '" alt="' + u.esc(alt) + '" loading="lazy" decoding="async">';
    else if (src && kind === 'video') media = '<video class="about-frame__img" src="' + u.esc(src) + '" muted loop playsinline autoplay preload="metadata" aria-hidden="true"></video>';
    /* Слои глубины (.about-layer) двигает mount: от курсора и от прокрутки, с разной силой.
       Анимации появления (data-reveal) висят на вложенных элементах, чтобы их transform
       не спорил со сдвигом слоя. */
    return '<div class="about-visual">' +
      '<div class="about-deco" aria-hidden="true" data-reveal="fade">' +
        '<span class="about-layer about-layer--glow"><span class="about-glow"></span></span>' +
        '<span class="about-layer about-layer--back"><span class="about-plate about-plate--tilt"></span></span>' +
        '<span class="about-layer about-layer--line"><span class="about-plate about-plate--line"></span></span>' +
      '</div>' +
      '<div class="about-layer about-layer--frame">' +
        '<figure class="about-frame' + (media ? '' : ' is-empty') + '" data-reveal="clip">' +
          '<div class="about-frame__parallax" data-parallax="0.06">' + sceneSVG() + media + '</div>' +
          '<span class="about-frame__shade" aria-hidden="true"></span>' +
          '<span class="about-frame__shine" aria-hidden="true"></span>' +
          (ph ? NH.media.badge(ref) : '') +
        '</figure>' +
      '</div>' +
      '<div class="about-layer about-layer--badge">' + badgeHTML(c) + '</div>' +
    '</div>';
  }

  /** Колонки на десктопе: до 4 в ряд, 5–6 → по 3 (без «сирот»), дальше по 4. */
  function cols(n) { return n <= 4 ? n : (n <= 6 ? 3 : 4); }

  /* ---------- Преимущества ---------- */
  function featuresHTML(list) {
    if (!list.length) return '';
    var n = list.length;
    return '<ul class="about-features about-features--n' + Math.min(n, 9) + (n % 2 ? ' is-odd' : '') + '" style="--about-cols:' + cols(n) + '" data-reveal-stagger="90">' +
      list.map(function (f, i) {
        var title = str(f.title), text = str(f.text);
        return '<li class="about-feature-cell" data-reveal="up">' +
          '<div class="about-feature about-feature--c' + (i % 3) + '" data-spotlight data-tilt="5">' +
            '<span class="about-feature__icon">' + NH.icon(str(f.icon) || 'sparkles') + '</span>' +
            '<div class="about-feature__body">' +
              (title ? '<h3 class="about-feature__title">' + u.esc(title) + '</h3>' : '') +
              (text ? '<p class="about-feature__text">' + u.nl2br(text) + '</p>' : '') +
            '</div>' +
          '</div></li>';
      }).join('') + '</ul>';
  }

  /* ---------- Цифры ---------- */
  function affix(t, k) {
    if (!t) return '';
    var sym = t.length <= 2 && !/[a-zа-яё]/i.test(t);
    return '<span class="about-stat__affix about-stat__affix--' + k + (sym ? ' is-sym' : '') + '">' + u.esc(t) + '</span>';
  }
  function valueHTML(s) {
    var v = s.value, raw = str(v), pre = str(s.prefix), suf = str(s.suffix), num = null, core = '';
    if (typeof v === 'number' && isFinite(v)) num = v;
    else if (/^-?\d+(?:[.,]\d+)?$/.test(raw.replace(/[\s ]/g, ''))) num = parseFloat(raw.replace(/[\s ]/g, '').replace(',', '.'));
    if (num !== null && Math.round(num) === num) core = '<span class="about-stat__num" data-count="' + num + '" data-count-duration="1800">' + u.num(num) + '</span>';
    else if (num !== null) core = '<span class="about-stat__num">' + u.esc(String(num).replace('.', ',')) + '</span>';
    else if (raw) core = '<span class="about-stat__num">' + u.esc(raw) + '</span>';
    if (!core && !pre && !suf) return '';
    return '<span class="about-stat__value">' + affix(pre, 'pre') + core + affix(suf, 'suf') + '</span>';
  }
  function statsHTML(list) {
    if (!list.length) return '';
    var n = list.length, dc = cols(n), mc = n === 1 ? 1 : 2;
    return '<ul class="about-stats" style="--about-stat-cols:' + dc + '" data-reveal-stagger="110">' +
      list.map(function (s, i) {
        var cls = 'about-stat' + (i % dc === 0 ? ' is-dstart' : '') + (i < dc ? ' is-dtop' : '') + (i % mc === 0 ? ' is-mstart' : '') + (i < mc ? ' is-mtop' : '');
        var label = str(s.label);
        return '<li class="' + cls + '" data-reveal="up">' + valueHTML(s) +
          (label ? '<span class="about-stat__label">' + u.esc(label) + '</span>' : '') + '</li>';
      }).join('') + '</ul>';
  }

  NH.sections.about = {
    render: function (data, ctx) {
      data = data || {};
      var c = (ctx && ctx.content) || (NH.store && NH.store.content) || {};
      var eyebrow = str(data.eyebrow), title = str(data.title), text = u.rich(data.text || '');
      var feats = arr(data.features).filter(function (f) { return f && (str(f.title) || str(f.text)); });
      var stats = arr(data.stats).filter(function (s) { return s && (str(s.value) || str(s.label)); });
      var hTitle = title || str(data.menuTitle) || 'О клубе';
      var solo = !eyebrow && !title && !text;           // текста нет: фото по центру

      return '<div class="about-bg" aria-hidden="true">' +
          '<div class="about-bg__aurora"></div>' +
          topoSVG('a', 7, { rings: 13, step: 34, cx: 500, cy: 500 }) +
          topoSVG('b', 23, { rings: 15, step: 31, cx: 330, cy: 690 }) +
        '</div>' +
        '<div class="container about">' +
          '<div class="about-split' + (solo ? ' about-split--solo' : '') + '">' +
            '<div class="about-copy">' +
              (eyebrow ? '<p class="eyebrow about-eyebrow" data-reveal="up">' + u.esc(eyebrow) + '</p>' : '') +
              '<h2 id="about-title" class="title about-title' + (title ? '' : ' visually-hidden') + '"' + (title ? ' data-split="words"' : '') + '>' + u.esc(hTitle) + '</h2>' +
              (text ? '<div class="rich lead about-text" data-reveal="up" data-reveal-delay="140">' + text + '</div>' : '') +
            '</div>' +
            '<div class="about-media">' + visualHTML(data, c) + '</div>' +
          '</div>' +
          featuresHTML(feats) +
          statsHTML(stats) +
        '</div>';
    },

    mount: function (el) {
      var offs = [], live = false, dead = false;
      var visual = el.querySelector('.about-visual');
      var frame = el.querySelector('.about-frame'), img = frame && frame.querySelector('img.about-frame__img');

      /* ---- Глубина: слои рамки смещаются от курсора (мышь) и от прокрутки ---- */
      var depth = null;
      if (visual && NH.motion === 'full') {
        var hover = !u.isTouch();
        var cur = { x: 0, y: 0, s: 0 }, tgt = { x: 0, y: 0, s: 0 }, raf = 0, last = '';
        var tick = function () {
          raf = 0;
          if (dead) return;
          var k = 0.085, busy = false;
          ['x', 'y', 's'].forEach(function (p) {
            var dlt = tgt[p] - cur[p];
            if (Math.abs(dlt) > 0.0015) { cur[p] += dlt * k; busy = true; } else cur[p] = tgt[p];
          });
          var sig = cur.x.toFixed(3) + cur.y.toFixed(3) + cur.s.toFixed(3);
          if (sig !== last) {
            last = sig;
            visual.style.setProperty('--px', cur.x.toFixed(3));
            visual.style.setProperty('--py', cur.y.toFixed(3));
            visual.style.setProperty('--sy', cur.s.toFixed(3));
          }
          if (busy) raf = w.requestAnimationFrame(tick);
        };
        var kick = function () { if (!raf && !dead) raf = w.requestAnimationFrame(tick); };
        var readScroll = u.rafThrottle(function () {
          if (dead || !live) return;
          var r = visual.getBoundingClientRect(), vh = w.innerHeight || 1;
          // −1, когда рамка внизу экрана, 0 — по центру, +1 — вверху
          tgt.s = u.clamp(((vh / 2) - (r.top + r.height / 2)) / (vh / 2 + r.height / 2), -1, 1);
          kick();
        });
        offs.push(u.on(w, 'scroll', readScroll, { passive: true }));
        offs.push(u.on(w, 'resize', readScroll));
        if (hover) {
          var media = el.querySelector('.about-media') || visual;
          offs.push(u.on(media, 'pointermove', function (e) {
            if (e.pointerType && e.pointerType !== 'mouse') return;
            var r = visual.getBoundingClientRect();
            tgt.x = u.clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1.2, 1.2);
            tgt.y = u.clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1.2, 1.2);
            visual.classList.add('is-hover');
            kick();
          }));
          offs.push(u.on(media, 'pointerleave', function () { tgt.x = 0; tgt.y = 0; visual.classList.remove('is-hover'); kick(); }));
        }
        visual.classList.add('about-visual--depth');
        depth = { read: readScroll, stop: function () { if (raf) w.cancelAnimationFrame(raf); raf = 0; } };
        offs.push(function () {
          depth.stop();
          visual.classList.remove('about-visual--depth', 'is-hover');
          ['--px', '--py', '--sy'].forEach(function (p) { visual.style.removeProperty(p); });
        });
      }

      // анимации фона, знака и слоёв идут, только пока секция на экране
      function setLive(v) {
        live = v;
        el.classList.toggle('about-live', v);
        if (v && depth) depth.read();
      }
      if ('IntersectionObserver' in w) {
        var io = new IntersectionObserver(function (en) {
          en.forEach(function (e) { setLive(e.isIntersecting); });
        }, { rootMargin: '120px 0px' });
        io.observe(el);
        offs.push(function () { io.disconnect(); el.classList.remove('about-live'); });
      } else {
        setLive(true);
      }

      // блик по фото: когда рамка впервые появилась на экране и при наведении мыши
      if (frame && NH.motion === 'full') {
        var shineT = 0;
        var shine = function () {
          if (dead || frame.classList.contains('is-shine')) return;
          frame.classList.add('is-shine');
          clearTimeout(shineT);
          shineT = setTimeout(function () { frame.classList.remove('is-shine'); }, 1800);   // длительность блика
        };
        offs.push(u.inView(frame, function () { shineT = setTimeout(shine, 650); }, { rootMargin: '0px 0px -25% 0px' }));
        offs.push(u.on(frame, 'pointerenter', function (e) { if (e.pointerType === 'mouse') shine(); }));
        offs.push(function () { clearTimeout(shineT); frame.classList.remove('is-shine'); });
      }

      // фото: мягкое появление поверх иллюстрации; битая ссылка → остаётся иллюстрация
      if (frame && img) {
        if (!(img.complete && img.naturalWidth)) frame.classList.add('is-waiting');
        offs.push(u.on(img, 'load', function () { frame.classList.remove('is-waiting'); }));
        offs.push(u.on(img, 'error', function () { frame.classList.remove('is-waiting'); frame.classList.add('is-broken'); }));
      }
      return function cleanup() {
        dead = true;
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        offs = [];
      };
    }
  };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · секция «Приключения» (услуги) · владелец: services
   NH.sections.services = { render(data, ctx), mount(el, data, ctx) }

   - переключатель сезонов: role=tablist, стрелки/Home/End, «жидкая» плашка
   - смена сезона: карточки уходят и появляются со сдвигом, высота меняется
     плавно (без прыжка страницы), цвет фонового сияния перетекает
   - карточки: объём (data-tilt), подсветка, зум фото; раскладка без «дыр»:
     последний ряд всегда заполнен (выделенные карточки занимают 2 колонки)
   - широкие карточки (выделенные, растянутые на ряд) перестраиваются через
     container queries и показывают краткий состав программы
   - телефон (<760px): карусель со scroll-snap, выглядывающей следующей
     карточкой и точками прогресса
   - «Подробнее»: модальное окно с фото, составом программы, ценой,
     «Посмотреть контакты» и «Оплатить онлайн» (если NH.pay.can(item,'service'))
   - кнопки оплаты рисует NH.pay.button; все вызовы NH.pay защищены
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  NH.sections = NH.sections || {};

  var SEASON_TITLES = { winter: 'Зима', summer: 'Лето', all: 'Круглый год' };
  var SEASON_ICONS = { winter: 'snowflake', summer: 'sun', all: 'compass' };
  var LINK_LABELS = { tours: 'Сравнить маршруты', corporate: 'Программы для команд', contacts: 'Контакты и запись' };
  // Несколько форматов могут вести на одну программу. Детали маршрута берём
  // из общего каталога, чтобы на карточке и на странице поездки они совпадали.
  var routes = {
    'moto-peshchery': 'peshchery', 'moto-makarak': 'makarak', 'moto-zubya': 'zubya',
    'sup-rent': 'krasnoe', 'sup-sunset': 'krasnoe', 'sup-bridges': 'tom', 'raft-multi': 'rafting'
  };
  var tips = {
    'moto-rent': ['Первый заезд', 'Если вы впервые на доске с мотором, обсудите с инструктором короткий заезд на ровном участке. Узнайте, где проходит обучение и выдаёт ли клуб шлем вашего размера.'],
    'moto-peshchery': ['Дорога к скалам', 'Уточните, какую часть пути группа проходит пешком. Для остановок у скал пригодятся тёплый слой и запасные варежки.'],
    'moto-makarak': ['Время на снегу', 'Сравните общее время поездки и время на доске. Если едете компанией, уточните, сколько досок будет у группы и где можно согреться между заездами.'],
    'moto-zubya': ['Зимний выезд в горы', 'До покупки билетов согласуйте с клубом точку сбора, обратную дорогу и запас времени на случай непогоды. От формата ночёвки зависит вес рюкзака.'],
    'moto-corp': ['Если у всех разный опыт', 'Посчитайте, сколько человек хочет кататься и сколько предпочитает остаться у места сбора. Обсудите очередность заездов, тёплое укрытие и общий трансфер.'],
    'sup-rent': ['Первая прогулка', 'На озере можно начать недалеко от берега. При выборе времени учитывайте ветер. Заранее уточните, как подобрать спасательный жилет и где оставить сухие вещи.'],
    'sup-sunset': ['Вечер у воды', 'После заката на берегу быстро холодает. Возьмите сухую одежду и тёплую кофту, уточните время возвращения на берег и как добраться домой.'],
    'sup-bridges': ['Чем река отличается от озера', 'На Томи на темп влияют течение и ветер. Спросите, нужен ли опыт на сапборде, где заканчивается маршрут и как вернуться к месту старта.'],
    'raft-big': ['Одна лодка на компанию', 'Перед записью назовите число взрослых и детей. Сверьте вместимость рафта, возрастные ограничения, размеры жилетов и способ возвращения с финиша.'],
    'raft-multi': ['Несколько дней на воде', 'Обсудите ночёвки, питание и распределение общего снаряжения. Для сухой одежды и спальника понадобится защита от воды. Уточните, выдаёт ли клуб гермомешки.'],
    'raft-corp': ['Как собрать команду', 'Согласуйте с клубом состав группы, время на воде и место общего финиша. Узнайте, как организовать трансфер и какую программу выбрать при плохой погоде.'],
    tours: ['Как сравнить поездки', 'Сначала решите, сколько времени готовы провести в дороге и нужна ли ночёвка. Затем сравните нагрузку и список снаряжения для каждого варианта.'],
    quest: ['Для разновозрастной группы', 'Сообщите организатору возраст участников и сколько времени все готовы идти пешком. Уточните длину маршрута, сложность заданий и запасной план на случай дождя.']
  };

  function routeLink(it, cls, label) {
    if (!it.guide) return '';
    return '<a class="btn ' + cls + '" href="trip-' + esc(it.guide.id) + '.html" aria-label="' +
      esc(label + ' — ' + it.guide.title) + '">' + esc(label) + ico('arrow-right') + '</a>';
  }

  function rentalLink(cls) {
    return '<a class="btn ' + cls + '" href="https://dikidi.net/ru/record/1976881?st_m=2&amp;ss_s=21238366" target="_blank" rel="noopener noreferrer">Прокат в DIKIDI' + ico('external') + '</a>';
  }
  var MQ_CAROUSEL = '(max-width: 759.98px)';
  var NBSP = ' ';

  /* Длительности анимаций смены сезона (совпадают с services.css) */
  var OUT_MS = 340, OUT_MS_M = 260, OUT_STAG = 30, IN_MS = 780, IN_STAG = 70;

  /* Память модуля между перерисовками (предпросмотр в админке) */
  var memo = { season: null, def: null, sigs: null, modal: null, paySig: null };

  /* ---------- помощники ---------- */
  function str(v) { return v == null ? '' : String(v).trim(); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function esc(s) { return u.esc(s); }
  function ico(name) { return typeof NH.icon === 'function' ? NH.icon(name || 'compass') : ''; }
  function motion() { return NH.motion === 'off' || NH.motion === 'soft' ? NH.motion : 'full'; }
  function isCarousel() { return w.matchMedia ? w.matchMedia(MQ_CAROUSEL).matches : w.innerWidth < 760; }
  function mediaUrl(ref) { return NH.media && NH.media.url ? NH.media.url(ref) : ''; }
  function isPh(ref) { return NH.media && NH.media.isPlaceholder ? NH.media.isPlaceholder(ref) : !ref; }
  function programs(n) { return n + ' ' + u.plural(n, ['программа', 'программы', 'программ']); }
  function go(hash) {
    if (NH.scrollTo) { NH.scrollTo(hash); return; }
    var t = null; try { t = d.querySelector(hash); } catch (e) { /* noop */ }
    if (t) t.scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------- модель данных (устойчива к пустым и кривым данным) ---------- */
  function normItem(raw, i) {
    raw = u.isObj(raw) ? raw : {};
    var guide = arr(NH.GUIDES).find(function (g) { return g.id === routes[raw.id]; });
    var price = raw.price == null ? '' : raw.price;
    if (typeof price === 'string') price = price.trim();
    return {
      i: i,
      raw: raw,                          // исходный объект: его получает модуль оплаты
      rawId: str(raw.id),
      id: str(raw.id) || ('svc-' + i),
      season: str(raw.season),
      icon: str(raw.icon) || 'compass',
      title: str(raw.title),
      guide: guide,
      text: guide && raw.id !== 'sup-rent' ? str(guide.summary) || str(raw.text) : str(raw.text),
      price: price,
      priceFrom: !!raw.priceFrom,
      priceNote: str(raw.priceNote),
      duration: str(raw.duration),
      age: str(raw.age),
      tags: arr(raw.tags).concat(guide && raw.id !== 'sup-rent' ? [guide.effort, guide.duration] : []).map(str).filter(Boolean),
      includes: arr(raw.includes).map(str).filter(Boolean),
      image: str(raw.image),
      featured: !!raw.featured,
      link: str(raw.link)
    };
  }

  function model(data) {
    data = u.isObj(data) ? data : {};
    var seasons = [], known = {};
    arr(data.seasons).forEach(function (s) {
      if (!u.isObj(s)) return;
      var id = str(s.id);
      if (!id || known[id]) return;
      known[id] = true;
      seasons.push({ id: id, n: seasons.length, title: str(s.title) || SEASON_TITLES[id] || id, icon: str(s.icon) || SEASON_ICONS[id] || 'compass', count: 0 });
    });
    // услуги с неизвестным сезоном не теряются: попадают в «Круглый год» (или в первый сезон)
    var fallback = known.all ? 'all' : (seasons[0] ? seasons[0].id : '');
    var items = [], groups = {};
    seasons.forEach(function (s) { groups[s.id] = []; });
    arr(data.items).forEach(function (raw, i) {
      var it = normItem(raw, i);
      if (!it.title && !NH.isPreview) return;      // на сайте карточку без названия не показываем
      it.group = known[it.season] ? it.season : fallback;
      it.k = items.length;
      items.push(it);
      (groups[it.group] = groups[it.group] || []).push(it);
    });
    seasons.forEach(function (s) { s.count = groups[s.id].length; });
    return { data: data, seasons: seasons, items: items, groups: groups, tabs: seasons.length > 1 && items.length > 0 };
  }

  function seasonById(m, id) {
    for (var i = 0; i < m.seasons.length; i++) if (m.seasons[i].id === id) return m.seasons[i];
    return null;
  }

  /* ---------- онлайн-оплата (модуль NH.pay пишет другой агент: всё под защитой) ---------- */
  function canPay(it) {
    if (!it || !it.rawId || !NH.pay || typeof NH.pay.can !== 'function' || typeof NH.pay.button !== 'function') return false;
    try { return !!NH.pay.can(it.raw, 'service'); } catch (e) { return false; }
  }
  function payButton(it, cls, label) {
    var html = '';
    try { html = NH.pay.button(it.raw, 'service', { cls: cls, label: label }); } catch (e) { html = ''; }
    return typeof html === 'string' ? html : '';
  }
  function paymentsSig(c) {
    try { return JSON.stringify((c && c.payments) || null); } catch (e) { return ''; }
  }

  /** Какой сезон открыть: выбор посетителя → правка в админке → настройка → по дате. */
  function pickActive(m) {
    var sigs = arr(m.data.items).map(function (x) { try { return JSON.stringify(x); } catch (e) { return ''; } });
    var prev = memo.sigs;
    memo.sigs = sigs;
    if (!m.seasons.length) return '';
    if (!m.tabs) return m.seasons.length === 1 ? m.seasons[0].id : '';
    var def = str(m.data.defaultSeason) || 'auto';
    var chosen = null, i, j;
    // предпросмотр: показываем сезон карточки, которую сейчас редактируют
    if (NH.isPreview && prev) {
      for (i = 0; i < sigs.length && !chosen; i++) {
        if (sigs[i] === prev[i]) continue;
        for (j = 0; j < m.items.length; j++) if (m.items[j].i === i) { chosen = m.items[j].group; break; }
        break;
      }
    }
    if (!chosen && memo.season && memo.def === def && seasonById(m, memo.season)) chosen = memo.season;
    if (!chosen) {
      var want = def === 'auto' ? u.season() : def;
      chosen = seasonById(m, want) ? want : m.seasons[0].id;
      if (!m.groups[chosen].length) {
        for (i = 0; i < m.seasons.length; i++) if (m.seasons[i].count) { chosen = m.seasons[i].id; break; }
      }
    }
    memo.def = def;
    memo.season = chosen;
    return chosen;
  }

  /**
   * Ширина карточек в ряду так, чтобы не оставалось пустых ячеек.
   * U: единиц в ряду, nU/fU: ширина обычной/выделенной карточки.
   * Незаполненный ряд растягивается: поровну, если делится, иначе за счёт
   * выделенной (или последней) карточки.
   */
  function spans(list, U, nU, fU) {
    var out = [], row = [], used = 0;
    function close() {
      var left = U - used;
      if (left > 0 && row.length) {
        var k = row.length, eq = U / k, even = eq === Math.floor(eq), q;
        for (q = 0; even && q < k; q++) if (out[row[q]] > eq) even = false;
        if (even) row.forEach(function (x) { out[x] = eq; });
        else {
          var t = row[row.length - 1];
          for (q = row.length - 1; q >= 0; q--) if (list[row[q]].featured) { t = row[q]; break; }
          out[t] += left;
        }
      }
      row = []; used = 0;
    }
    list.forEach(function (it, x) {
      var s = it.featured ? fU : nU;
      if (used + s > U) close();
      out[x] = s; row.push(x); used += s;
      if (used >= U) close();
    });
    if (row.length) close();
    return out;
  }

  /* ---------- разметка ---------- */
  function titleHTML(t) {
    var i = t.lastIndexOf(' ');
    if (i < 1) return esc(t);
    return esc(t.slice(0, i)) + ' <span class="svc-hl">' + esc(t.slice(i + 1)) + '</span>';
  }

  function headHTML(dd) {
    var eyebrow = str(dd.eyebrow), title = str(dd.title), sub = str(dd.subtitle);
    var main = (eyebrow ? '<p class="eyebrow" data-reveal="up">' + esc(eyebrow) + '</p>' : '') +
      (title ? '<h2 class="title svc-title" id="services-title" data-split="words">' + titleHTML(title) + '</h2>'
        : '<h2 class="visually-hidden" id="services-title">Услуги</h2>');
    return '<div class="section-head' + (sub ? ' section-head--split' : '') + ' svc-head">' +
      '<div class="svc-head__main">' + main + '</div>' +
      (sub ? '<p class="lead svc-head__sub" data-reveal="up" data-reveal-delay="160">' + esc(sub) + '</p>' : '') +
    '</div>';
  }

  function ambientHTML(m, active) {
    var marks = m.seasons.map(function (s) {
      return '<span class="svc-ambient__mark' + (s.id === active ? ' is-active' : '') + '" data-group="' + esc(s.id) + '">' + ico(s.icon) + '</span>';
    }).join('');
    return '<div class="svc-ambient" aria-hidden="true">' +
      '<span class="svc-ambient__orb svc-ambient__orb--a"><span class="svc-ambient__glow"></span></span>' +
      '<span class="svc-ambient__orb svc-ambient__orb--b"><span class="svc-ambient__glow"></span></span>' +
      (marks ? '<span class="svc-ambient__marks">' + marks + '</span>' : '') +
    '</div>';
  }

  function tabsHTML(m, active) {
    return '<div class="svc-switch" role="tablist" aria-label="Сезон">' +
      '<span class="svc-switch__pill" aria-hidden="true"></span>' +
      m.seasons.map(function (s) {
        var on = s.id === active;
        return '<button type="button" class="svc-tab' + (on ? ' is-active' : '') + '" role="tab" id="svc-tab-' + s.n + '"' +
          ' aria-controls="svc-panel" aria-selected="' + (on ? 'true' : 'false') + '" tabindex="' + (on ? '0' : '-1') + '"' +
          ' data-svc-tab="' + s.n + '" data-season="' + esc(s.id) + '">' +
          '<span class="svc-tab__icon">' + ico(s.icon) + '</span>' +
          '<span class="svc-tab__label">' + esc(s.title) + '</span>' +
          '<span class="svc-tab__count" aria-hidden="true">' + s.count + '</span>' +
          '<span class="visually-hidden">, ' + programs(s.count) + '</span>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  /** Цена: число → «7 500 ₽» (через NH.u.price), строка как есть, пусто → только примечание. */
  function priceHTML(it, mod) {
    var p = u.price(it.price, { from: it.priceFrom }), note = it.priceNote;
    mod = mod || '';
    if (p) {
      var mm = /^(от )?(.+?) ₽$/.exec(p);
      var val = mm
        ? (mm[1] ? '<span class="svc-price__from">от</span>' + NBSP : '') + '<span class="svc-price__num">' + esc(mm[2]) + '</span>' + NBSP + '<span class="svc-price__cur">₽</span>'
        : '<span class="svc-price__num">' + esc(p) + '</span>';
      return '<div class="svc-price' + (mm ? '' : ' svc-price--text') + mod + '"><span class="svc-price__value">' + val + '</span>' +
        (note ? '<span class="svc-price__note">' + esc(note) + '</span>' : '') + '</div>';
    }
    if (note) return '<div class="svc-price svc-price--note' + mod + '"><span class="svc-price__value">' + esc(note) + '</span></div>';
    return '';
  }

  function metaHTML(it) {
    var out = '';
    if (it.duration) out += '<li class="svc-meta__item">' + ico('clock') + '<span class="visually-hidden">Длительность: </span>' + esc(it.duration) + '</li>';
    if (it.age) out += '<li class="svc-meta__item">' + ico('user') + '<span class="visually-hidden">Возраст: </span>' + esc(it.age) + '</li>';
    return out ? '<ul class="svc-meta" role="list">' + out + '</ul>' : '';
  }

  function tagsHTML(it) {
    var seen = {};
    function key(s) { return s.toLowerCase().replace(/\s+/g, ' '); }
    if (it.duration) seen[key(it.duration)] = 1;
    if (it.age) seen[key(it.age)] = 1;     // «15+» уже есть в строке с возрастом
    var out = '';
    it.tags.forEach(function (t) { var k = key(t); if (seen[k]) return; seen[k] = 1; out += '<li class="chip svc-chip">' + esc(t) + '</li>'; });
    return out ? '<ul class="svc-card__chips" role="list">' + out + '</ul>' : '';
  }

  function mediaBadge(ref) {
    return mediaUrl(ref) && isPh(ref) && NH.media && NH.media.badge ? NH.media.badge(ref) : '';
  }

  function visualHTML(it, title) {
    var url = mediaUrl(it.image);
    return '<div class="svc-card__visual" data-svc-open="' + it.k + '" data-cursor="Подробнее">' +
      '<span class="svc-art" aria-hidden="true">' + ico(it.icon) + '</span>' +
      (url ? '<img src="' + esc(url) + '" alt="' + esc(title) + '" loading="lazy" decoding="async">' : '') +
      mediaBadge(it.image) +
      (it.featured ? '<span class="svc-badge">' + ico('sparkles') + '<span>Рекомендуем</span></span>' : '') +
      '<span class="svc-card__open" aria-hidden="true">' + ico('arrow-up-right') + '</span>' +
    '</div>';
  }

  /** Короткий состав программы: виден только на широких карточках (container query в CSS). */
  function cardIncludesHTML(it) {
    if (!it.includes.length) return '';
    var max = 5, list = it.includes.slice(0, it.includes.length > max ? max - 1 : max);
    var rest = it.includes.length - list.length;
    return '<ul class="svc-card__incl" role="list">' +
      list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') +
      (rest > 0 ? '<li class="svc-card__incl-more">и ещё ' + rest + '</li>' : '') +
    '</ul>';
  }

  function cardHTML(it, lg, md, on) {
    var key = 'svc-c' + it.k, title = it.title || 'Без названия', pay = canPay(it);
    var actions = pay
      ? payButton(it, 'btn--sm svc-card__pay', 'Оплатить') +
        '<a class="btn btn--glass btn--sm" href="#contacts" data-svc-link="" aria-label="Контакты: ' + esc(title) + '">Контакты</a>'
      : (routeLink(it, 'btn--primary btn--sm', it.id === 'sup-rent' ? 'Прогулка' : 'Маршрут') ||
          (it.id === 'moto-rent' ? rentalLink('btn--primary btn--sm') : '') ||
          '<a class="btn btn--primary btn--sm" href="#contacts" aria-label="Как записаться — ' + esc(title) + '">Как записаться</a>') +
        '<button type="button" class="btn btn--glass btn--sm" data-svc-open="' + it.k + '" aria-haspopup="dialog" aria-label="Подробнее — ' + esc(title) + '">Подробнее</button>';
    return '<li class="svc-item' + (it.featured ? ' svc-item--featured' : '') + '" data-group="' + esc(it.group) + '" style="--lg:' + lg + ';--md:' + md + '"' + (on ? ' data-reveal="up"' : ' hidden') + '>' +
      '<article class="svc-card' + (it.featured ? ' svc-card--featured' : '') + (pay ? ' svc-card--pay' : '') + '" data-tilt="6" data-spotlight aria-labelledby="' + key + '-t">' +
        visualHTML(it, title) +
        '<div class="svc-card__body">' +
          '<span class="svc-card__icon" aria-hidden="true">' + ico(it.icon) + '</span>' +
          '<div class="svc-card__main">' +
            '<h3 class="svc-card__title" id="' + key + '-t"><button type="button" class="svc-card__link" data-svc-open="' + it.k + '" aria-haspopup="dialog">' + esc(title) + '</button></h3>' +
            metaHTML(it) +
            (it.text ? '<p class="svc-card__text">' + esc(it.text) + '</p>' : '') +
            tagsHTML(it) +
          '</div>' +
          '<div class="svc-card__side">' +
            cardIncludesHTML(it) +
            '<div class="svc-card__foot">' + priceHTML(it) +
              '<div class="svc-card__actions">' + actions + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>' +
    '</li>';
  }

  function emptyHTML(m, gid, on) {
    var s = gid == null ? null : seasonById(m, gid);
    var others = s ? m.seasons.filter(function (x) { return x.id !== s.id && x.count > 0; }) : [];
    var title = s ? 'Скоро здесь появятся новые программы' : 'Программы скоро появятся';
    var text = s ? 'Мы готовим маршруты на этот сезон. Выберите другой сезон.'
      : 'Мы обновляем список приключений. Откройте раздел «Контакты» или переключите сезон.';
    return '<li class="svc-item svc-item--empty" data-group="' + esc(gid || '') + '"' + (on ? ' data-reveal="up"' : ' hidden') + '>' +
      '<div class="svc-empty">' +
        '<div class="svc-empty__art" aria-hidden="true">' +
          '<span class="svc-empty__orbit"></span><span class="svc-empty__orbit svc-empty__orbit--2"></span>' +
          '<span class="svc-empty__icon">' + ico(s ? s.icon : 'compass') + '</span>' +
        '</div>' +
        '<h3 class="svc-empty__title">' + title + '</h3>' +
        '<p class="svc-empty__text">' + text + '</p>' +
        '<div class="btn-row svc-empty__actions">' +
          '<a class="btn btn--primary btn--sm" href="#contacts">Посмотреть контакты</a>' +
          others.map(function (o) {
            return '<button type="button" class="btn btn--glass btn--sm svc-empty__go" data-svc-go="' + o.n + '" data-season="' + esc(o.id) + '">' + ico(o.icon) + esc(o.title) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</li>';
  }

  function gridHTML(m, active) {
    var html = '';
    var groups = m.tabs ? m.seasons.map(function (s) { return s.id; }) : [null];
    groups.forEach(function (gid) {
      var list = gid == null ? m.items : (m.groups[gid] || []);
      var on = gid == null || gid === active;
      var lg = spans(list, 6, 2, 4), md = spans(list, 2, 1, 2);
      list.forEach(function (it, j) { html += cardHTML(it, lg[j], md[j], on); });
      if (!list.length) html += emptyHTML(m, gid, on);
    });
    return '<ul class="svc-grid" role="list" data-reveal-stagger="90">' + html + '</ul>';
  }

  /* ---------- подробности (модальное окно) ---------- */
  function factHTML(icon, label, value) {
    return '<div class="svc-fact"><dt>' + ico(icon) + '<span>' + esc(label) + '</span></dt><dd>' + esc(value) + '</dd></div>';
  }

  function linkHTML(it, ctx) {
    var href = it.link;
    if (!href) return '';
    if (href.charAt(0) === '#') {
      var id = href.slice(1);
      if (!/^[A-Za-z][\w-]*$/.test(id) || !d.getElementById(id)) return '';
      var sec = ctx && ctx.content && ctx.content.sections && ctx.content.sections[id];
      var name = sec && str(sec.menuTitle || sec.title);
      var label = LINK_LABELS[id] || (name ? 'Раздел «' + name + '»' : 'Подробнее на странице');
      return '<a class="btn btn--ghost btn--block svc-modal__link" href="#' + esc(id) + '" data-svc-link>' + esc(label) + ico('arrow-right') + '</a>';
    }
    var safe = u.safeHref(href);
    if (safe === '#') return '';
    return '<a class="btn btn--ghost btn--block svc-modal__link" href="' + esc(safe) + '" target="_blank" rel="noopener noreferrer">Подробнее о программе' + ico('external') + '</a>';
  }

  function contactHTML(ctx) {
    var c = (ctx && ctx.content && ctx.content.contacts) || {};
    var ph = arr(c.phones).filter(function (p) { return p && p.number; })[0];
    var out = '';
    if (ph) {
      out += '<a class="svc-modal__contact" href="' + esc(u.phoneHref(ph.number)) + '">' + ico('phone') +
        '<span>' + esc(u.formatPhone(ph.number)) + (ph.label ? '<small>' + esc(ph.label) + '</small>' : '') + '</span></a>';
    }
    out += '<a class="svc-modal__contact" href="https://t.me/new_gorizons" target="_blank" rel="noopener noreferrer">' +
      ico('message') + '<span>Спросить в Telegram</span></a>';
    return '<div class="svc-modal__contacts"><p class="svc-modal__contacts-title">Связаться с клубом</p>' + out + '</div>';
  }

  function payNoteHTML(ctx) {
    var p = (ctx && ctx.content && ctx.content.payments) || {};
    var text = str(p.text), methods = arr(p.methods).map(str).filter(Boolean);
    if (!text && !methods.length) return '';
    return '<div class="svc-paynote">' +
      (text ? '<p class="svc-paynote__text">' + ico('shield-check') + '<span>' + esc(text) + '</span></p>' : '') +
      (methods.length ? '<ul class="svc-paynote__methods" role="list" aria-label="Способы оплаты">' +
        methods.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
    '</div>';
  }

  function detailHTML(it, m, ctx, still) {
    var s = seasonById(m, it.group), title = it.title || 'Без названия', url = mediaUrl(it.image);
    var pay = canPay(it), tip = tips[it.id];
    var advice = tip ? '<h3 class="svc-modal__sub">' + esc(tip[0]) + '</h3><p class="svc-modal__text">' + esc(tip[1]) + '</p>' : '';
    var rental = it.id === 'moto-rent';
    var route = rental ? rentalLink('btn--primary btn--block') :
      routeLink(it, 'btn--primary btn--block', it.id === 'sup-rent' ? 'Прогулка на озере' : 'Открыть маршрут');
    var facts = (it.duration ? factHTML('clock', 'Длительность', it.duration) : '') +
      (it.age ? factHTML('user', 'Возраст', it.age) : '') +
      (s ? factHTML(s.icon, 'Сезон', s.title) : '');
    var includes = it.includes.length
      ? '<h3 class="svc-modal__sub">Что входит</h3><ul class="svc-includes" role="list">' +
        it.includes.map(function (x, i) { return '<li style="--i:' + i + '">' + esc(x) + '</li>'; }).join('') + '</ul>'
      : '';
    var tags = it.tags.length
      ? '<ul class="chip-row svc-modal__tags" role="list">' + it.tags.map(function (t) { return '<li class="chip">' + esc(t) + '</li>'; }).join('') + '</ul>'
      : '';
    var flags = (s ? '<span class="svc-flag">' + ico(s.icon) + esc(s.title) + '</span>' : '') +
      (it.featured ? '<span class="svc-flag svc-flag--accent">' + ico('sparkles') + 'Рекомендуем</span>' : '');
    var ctas = pay
      ? payButton(it, 'btn--block svc-modal__pay', 'Оплатить онлайн') +
        '<a class="btn btn--glass btn--block svc-modal__cta" href="#contacts" data-svc-link="">' + ico('message') + 'Посмотреть контакты</a>' +
        payNoteHTML(ctx)
      : route + '<a class="btn ' + (route ? 'btn--glass' : 'btn--primary') + ' btn--block svc-modal__cta" href="#contacts" data-svc-link>Как записаться' + ico('arrow-right') + '</a>';
    var bar = pay
      ? '<a class="btn btn--glass btn--sm svc-modal__bar-lead" href="#contacts" data-svc-link="" aria-label="Посмотреть контакты">' + ico('message') + '<span>Контакты</span></a>' +
        payButton(it, 'btn--sm svc-modal__bar-cta', 'Оплатить')
      : (rental ? rentalLink('btn--primary btn--sm') : routeLink(it, 'btn--primary btn--sm', 'Маршрут')) +
        '<a class="btn ' + (route ? 'btn--glass' : 'btn--primary') + ' btn--sm svc-modal__bar-cta" href="#contacts" data-svc-link>Как записаться</a>';
    return '<article class="svc-modal' + (still ? ' svc-modal--still' : '') + (pay ? ' svc-modal--pay' : '') + '"' + (s ? ' data-season="' + esc(s.id) + '"' : '') + '>' +
      '<div class="svc-modal__hero">' +
        '<span class="svc-art" aria-hidden="true">' + ico(it.icon) + '</span>' +
        (url ? '<img src="' + esc(url) + '" alt="' + esc(title) + '" decoding="async">' : '') +
        mediaBadge(it.image) +
        (flags ? '<div class="svc-modal__flags">' + flags + '</div>' : '') +
      '</div>' +
      '<div class="svc-modal__content">' +
        '<header class="svc-modal__head"><span class="svc-modal__icon" aria-hidden="true">' + ico(it.icon) + '</span>' +
          '<h2 class="svc-modal__title">' + esc(title) + '</h2></header>' +
        tags +
        '<div class="svc-modal__grid">' +
          '<div class="svc-modal__main">' +
            (it.text ? '<p class="svc-modal__text">' + u.nl2br(it.text) + '</p>' : '') + advice + includes +
          '</div>' +
          '<aside class="svc-modal__aside" aria-label="Запись на программу">' +
            (facts ? '<dl class="svc-facts">' + facts + '</dl>' : '') +
            priceHTML(it, ' svc-price--lg') +
            '<div class="svc-modal__ctas">' + ctas + '</div>' +
            (linkHTML(it, ctx) || (!it.guide ? '<a class="btn btn--ghost btn--block svc-modal__link" href="#tours" data-svc-link>Сравнить маршруты' + ico('arrow-right') + '</a>' : '')) +
            contactHTML(ctx) +
          '</aside>' +
        '</div>' +
      '</div>' +
      '<div class="svc-modal__bar">' + priceHTML(it, ' svc-price--bar') +
        '<div class="svc-modal__bar-actions">' + bar + '</div>' +
      '</div>' +
    '</article>';
  }

  /** Плавное появление фото после загрузки и запасная картинка, если файл не открылся. */
  function markImg(img, ok) {
    var box = img.closest && img.closest('.svc-card__visual, .svc-modal__hero');
    if (!box) return;
    if (ok) img.classList.add('is-loaded'); else box.classList.add('is-broken');
  }
  function checkImages(root) {
    u.qsa('img', root).forEach(function (img) { if (img.complete) markImg(img, img.naturalWidth > 0); });
  }
  function watchImages(root) {
    var a = u.on(root, 'load', function (e) { if (e.target && e.target.tagName === 'IMG') markImg(e.target, true); }, true);
    var b = u.on(root, 'error', function (e) { if (e.target && e.target.tagName === 'IMG') markImg(e.target, false); }, true);
    checkImages(root);
    return function () { a(); b(); };
  }

  /** Запасной путь, если модуль оплаты не загрузился: вместо оплаты открываем заявку. */
  function payFallback(e, btn) {
    if (NH.pay && typeof NH.pay.open === 'function') return false;   // оплату откроет NH.pay (делегирование)
    e.preventDefault();
    var card = btn.closest && btn.closest('[aria-labelledby]');
    var t = card ? d.getElementById(card.getAttribute('aria-labelledby')) : null;
    var interest = t ? str(t.textContent) : '';
    if (NH.lead && NH.lead.open) NH.lead.open({ interest: interest }); else go('#contacts');
    return true;
  }

  function bindDetail(body, close) {
    watchImages(body);
    body.addEventListener('click', function (e) {
      var p = e.target && e.target.closest ? e.target.closest('[data-pay]') : null;
      if (p && body.contains(p)) {
        if (!(NH.pay && typeof NH.pay.open === 'function')) {
          e.preventDefault();
          var t = u.qs('.svc-modal__title', body);
          close();
          if (NH.lead && NH.lead.open) NH.lead.open({ interest: t ? str(t.textContent) : '' }); else go('#contacts');
        }
        return;                          // окно оплаты откроется поверх подробностей
      }
      var a = e.target && e.target.closest ? e.target.closest('[data-svc-link],[data-lead]') : null;
      if (!a || !body.contains(a)) return;
      if (a.hasAttribute('data-svc-link')) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        var destination = d.getElementById(a.hash.slice(1));
        close();
        // Общий обработчик якорей прокрутит страницу и обновит адрес.
        // После закрытия переносим клавиатурный фокус в выбранный раздел.
        if (destination) {
          if (!destination.hasAttribute('tabindex')) destination.tabIndex = -1;
          destination.focus({ preventScroll: true });
        }
      } else if (NH.lead && NH.lead.open) {
        close();                         // форму заявки откроет модуль lead (делегированный обработчик)
      } else {
        e.preventDefault();
        close();
        go('#contacts');
      }
    });
  }

  function openDetails(m, k, ctx) {
    var it = m.items[k];
    if (!it || !NH.modal || !NH.modal.open) return;
    var api = NH.modal.open({
      html: detailHTML(it, m, ctx, false),
      className: 'svc-detail',
      size: 'lg',
      label: it.title || 'Подробнее о программе',
      onOpen: function (body, close) { bindDetail(body, close); },
      onClose: function () { if (memo.modal && memo.modal.api === api) memo.modal = null; }
    });
    memo.modal = { api: api, id: it.id };
  }

  /* ---------- секция ---------- */
  function render(data, ctx) {
    var m = model(data);
    var active = pickActive(m);
    var activeSeason = seasonById(m, active);
    memo.paySig = paymentsSig(ctx && ctx.content);
    return ambientHTML(m, active) +
      '<div class="container svc-wrap">' +
        headHTML(m.data) +
        (m.tabs ? '<div class="svc-bar" data-reveal="up" data-reveal-delay="120">' + tabsHTML(m, active) + '</div>' : '') +
        '<div class="svc-stage">' +
          '<div class="svc-stage__inner"' + (m.tabs && activeSeason ? ' id="svc-panel" role="tabpanel" tabindex="0" aria-labelledby="svc-tab-' + activeSeason.n + '"' : '') + '>' +
            gridHTML(m, active) +
            '<div class="svc-dots" role="group" aria-label="Навигация по карточкам" hidden></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function mount(el, data, ctx) {
    var m = model(data);
    var offs = [], timers = [], ro = null, dead = false;
    var tablist = u.qs('.svc-switch', el), pill = u.qs('.svc-switch__pill', el);
    var tabs = u.qsa('.svc-tab', el);
    var stage = u.qs('.svc-stage', el), inner = u.qs('.svc-stage__inner', el);
    var grid = u.qs('.svc-grid', el), dotsEl = u.qs('.svc-dots', el);
    var marks = u.qsa('.svc-ambient__mark', el);
    var nodes = grid ? u.qsa('.svc-item', grid) : [];
    var activeTab = null, current = '', live = !('IntersectionObserver' in w), stripped = false;
    var leaving = [], entering = [], dotIdx = -1, padCache = null, pillL = null, pillW = null;

    tabs.forEach(function (t) { if (t.getAttribute('aria-selected') === 'true') activeTab = t; });
    if (activeTab) current = (m.seasons[+activeTab.getAttribute('data-svc-tab')] || {}).id || '';
    else if (m.seasons.length === 1) current = m.seasons[0].id;
    if (current) el.setAttribute('data-season', current); else el.removeAttribute('data-season');
    el.classList.add('svc-fade');

    function later(fn, ms) {
      var id = setTimeout(function () { var i = timers.indexOf(id); if (i > -1) timers.splice(i, 1); if (!dead) fn(); }, ms);
      timers.push(id);
    }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    /* --- плашка активного сезона --- */
    function placePill(animate) {
      if (!pill || !activeTab) return;
      var l = activeTab.offsetLeft, wd = activeTab.offsetWidth;
      if (!wd) return;
      if (animate && motion() === 'full' && pill.animate && pillL != null && (l !== pillL || wd !== pillW)) {
        // «жидкий» переход: плашка сначала тянется к новой вкладке, потом догоняет её хвостом
        var mid = l > pillL ? { l: pillL, w: l + wd - pillL } : { l: l, w: pillL + pillW - l };
        try {
          pill.animate([
            { left: pillL + 'px', width: pillW + 'px', easing: 'cubic-bezier(.3,0,.2,1)' },
            { left: mid.l + 'px', width: mid.w + 'px', offset: 0.4, easing: 'cubic-bezier(.16,1,.3,1)' },
            { left: l + 'px', width: wd + 'px' }
          ], { duration: 640 });
        } catch (e) { /* старые браузеры: сработает CSS-переход */ }
      }
      pill.style.left = l + 'px';
      pill.style.width = wd + 'px';
      pill.style.top = activeTab.offsetTop + 'px';
      pill.style.height = activeTab.offsetHeight + 'px';
      pillL = l; pillW = wd;
    }

    /* --- точки карусели (телефон) --- */
    function shownCards() {
      return nodes.filter(function (n) { return !n.hidden && !n.classList.contains('is-leaving') && !n.classList.contains('svc-item--empty'); });
    }
    function updateDots() {
      if (!dotsEl || dotsEl.hidden || !grid || !isCarousel()) return;
      var list = shownCards();
      if (!list.length) return;
      if (padCache == null) padCache = parseFloat(w.getComputedStyle(grid).paddingLeft) || 0;
      var x = grid.scrollLeft, best = 0, bd = Infinity, i;
      if (x + grid.clientWidth >= grid.scrollWidth - 4) best = list.length - 1;
      else for (i = 0; i < list.length; i++) { var dd = Math.abs(list[i].offsetLeft - padCache - x); if (dd < bd) { bd = dd; best = i; } }
      if (best === dotIdx) return;
      dotIdx = best;
      u.qsa('.svc-dot', dotsEl).forEach(function (b, j) { if (j === best) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }
    function refreshDots() {
      if (!dotsEl) return;
      var list = shownCards(), html = '';
      if (list.length < 2) { dotsEl.innerHTML = ''; dotsEl.hidden = true; return; }
      for (var i = 0; i < list.length; i++) html += '<button type="button" class="svc-dot" data-svc-dot="' + i + '" aria-label="Карточка ' + (i + 1) + ' из ' + list.length + '"></button>';
      dotsEl.innerHTML = html;
      dotsEl.hidden = false;
      dotIdx = -1;
      updateDots();
    }

    /* --- смена сезона --- */
    function nodesOf(id) { return nodes.filter(function (n) { return n.getAttribute('data-group') === id; }); }
    function stripReveal() {
      // после первого переключения анимацией карточек управляет секция, а не fx
      if (stripped) return;
      stripped = true;
      if (grid) grid.removeAttribute('data-reveal-stagger');
      nodes.forEach(function (n) {
        n.removeAttribute('data-reveal'); n.removeAttribute('data-reveal-delay');
        var s = n.style;
        s.transitionDelay = s.animationDelay = s.opacity = s.transform = s.filter = s.visibility = s.clipPath = '';
        if (!n.hidden) n.classList.add('is-shown');
      });
    }
    function unfreeze(n) { var s = n.style; s.position = s.left = s.top = s.width = s.height = s.gridColumn = s.margin = ''; }
    function settle(n, show) {
      n.classList.remove('is-leaving', 'is-entering');
      n.style.removeProperty('--svc-d');
      unfreeze(n);
      n.hidden = !show;
      n.classList.toggle('is-shown', !!show);
    }
    function leave(n, i) {
      n.classList.remove('is-entering', 'is-shown');
      n.style.setProperty('--svc-d', Math.min(i, 6) * OUT_STAG + 'ms');
      n.classList.add('is-leaving');
    }
    function enter(n, i, stag) {
      n.classList.remove('is-leaving', 'is-shown');
      unfreeze(n);
      n.hidden = false;
      n.style.setProperty('--svc-d', Math.min(i, 6) * stag + 'ms');
      n.classList.add('is-entering');
    }
    function finishEnter() {
      entering.forEach(function (n) { n.classList.remove('is-entering'); n.classList.add('is-shown'); n.style.removeProperty('--svc-d'); });
      entering = [];
      if (stage) stage.style.height = '';
      el.classList.remove('svc-switching');
    }
    function swap(instant) {
      if (!grid) return;
      stripReveal();
      clearTimers();
      leaving.forEach(function (n) { settle(n, false); });
      leaving = [];
      finishEnter();
      var inc = nodesOf(current);
      var out = nodes.filter(function (n) { return !n.hidden && inc.indexOf(n) < 0; });
      var mo = motion();
      if (instant || mo === 'off' || !live || !stage || !inner) {
        out.forEach(function (n) { settle(n, false); });
        inc.forEach(function (n) { settle(n, true); });
        if (stage) stage.style.height = '';
        el.classList.remove('svc-switching');
        grid.scrollLeft = 0;
        refreshDots();
        return;
      }
      var stag = mo === 'full' ? IN_STAG : 0;
      el.classList.add('svc-switching');
      stage.style.height = stage.offsetHeight + 'px';       // фиксируем высоту: страница не прыгает
      if (!isCarousel()) {
        // FLIP: уходящие карточки замораживаются на своих местах, новые сразу встают в сетку
        var boxes = out.map(function (n) { return [n.offsetLeft, n.offsetTop, n.offsetWidth, n.offsetHeight]; });
        out.forEach(function (n, i) {
          var s = n.style, b = boxes[i];
          s.position = 'absolute'; s.left = b[0] + 'px'; s.top = b[1] + 'px'; s.width = b[2] + 'px'; s.height = b[3] + 'px'; s.gridColumn = 'auto'; s.margin = '0';
          leave(n, i);
        });
        leaving = out;
        inc.forEach(function (n, i) { enter(n, i, stag); });
        entering = inc;
        refreshDots();
        stage.style.height = inner.offsetHeight + 'px';      // плавно к новой высоте
        later(function () { leaving.forEach(function (n) { settle(n, false); }); leaving = []; }, OUT_MS + Math.min(out.length, 6) * OUT_STAG + 60);
        later(finishEnter, IN_MS + Math.min(Math.max(inc.length - 1, 0), 6) * stag + 60);
      } else {
        out.forEach(function (n, i) { leave(n, i); });
        leaving = out;
        later(function () {
          leaving.forEach(function (n) { settle(n, false); });
          leaving = [];
          grid.scrollLeft = 0;
          inc.forEach(function (n, i) { enter(n, i, stag); });
          entering = inc;
          refreshDots();
          stage.style.height = inner.offsetHeight + 'px';
          later(finishEnter, IN_MS + Math.min(Math.max(inc.length - 1, 0), 3) * stag + 60);
        }, OUT_MS_M + Math.min(Math.max(out.length - 1, 0), 2) * OUT_STAG);
      }
    }

    function setSeason(id, opts) {
      opts = opts || {};
      var s = seasonById(m, id);
      if (!m.tabs || !s) return;
      var same = id === current;
      if (!same) {
        current = id;
        memo.season = id;
        tabs.forEach(function (t) {
          var on = t.getAttribute('data-svc-tab') === String(s.n);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          t.classList.toggle('is-active', on);
          if (on) activeTab = t;
        });
        if (inner && activeTab) inner.setAttribute('aria-labelledby', activeTab.id);
        el.setAttribute('data-season', id);
        marks.forEach(function (mk) { mk.classList.toggle('is-active', mk.getAttribute('data-group') === id); });
        placePill(true);
        swap(false);
      }
      if (opts.focus && activeTab) { try { activeTab.focus({ preventScroll: true }); } catch (e) { activeTab.focus(); } }
    }

    /* --- события --- */
    offs.push(watchImages(el));
    offs.push(u.delegate(el, 'click', '[data-svc-tab]', function (e, t) {
      var s = m.seasons[+t.getAttribute('data-svc-tab')];
      if (s) setSeason(s.id);
    }));
    offs.push(u.delegate(el, 'click', '[data-svc-go]', function (e, b) {
      var s = m.seasons[+b.getAttribute('data-svc-go')];
      if (s) setSeason(s.id, { focus: true });
    }));
    offs.push(u.delegate(el, 'click', '[data-svc-open]', function (e, t) {
      e.preventDefault();
      openDetails(m, +t.getAttribute('data-svc-open'), ctx);
    }));
    offs.push(u.delegate(el, 'click', '[data-lead]', function (e) {
      if (NH.lead && NH.lead.open) return;             // форма заявки откроется модулем lead
      e.preventDefault();
      go('#contacts');
    }));
    offs.push(u.delegate(el, 'click', '[data-pay]', function (e, b) { payFallback(e, b); }));

    /* --- фото внутри карточки слегка смещается за курсором (только мышь, полная анимация) --- */
    if (grid && motion() === 'full' && w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var pCard = null, px = 0, py = 0, pRaf = 0;
      var pReset = function (c) { if (c) { c.style.removeProperty('--svc-x'); c.style.removeProperty('--svc-y'); } };
      var pApply = function () {
        pRaf = 0;
        if (pCard && !dead) { pCard.style.setProperty('--svc-x', px.toFixed(3)); pCard.style.setProperty('--svc-y', py.toFixed(3)); }
      };
      offs.push(u.on(grid, 'pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        var c = e.target && e.target.closest ? e.target.closest('.svc-card') : null;
        if (c !== pCard) { pReset(pCard); pCard = c; }
        if (!c) return;
        var r = c.getBoundingClientRect();
        if (!r.width || !r.height) return;
        px = u.clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
        py = u.clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
        if (!pRaf) pRaf = w.requestAnimationFrame(pApply);
      }, { passive: true }));
      offs.push(u.on(grid, 'pointerleave', function () { pReset(pCard); pCard = null; }));
      offs.push(function () { if (pRaf) w.cancelAnimationFrame(pRaf); pRaf = 0; });
    }

    /* --- предпросмотр: настройки оплаты не входят в данные секции, следим за ними сами --- */
    if (NH.isPreview && NH.on) {
      offs.push(NH.on('preview', function (c) {
        if (dead || paymentsSig(c || (NH.store && NH.store.content)) === memo.paySig) return;
        later(function () { if (NH.render && NH.render.section) NH.render.section('services'); }, 0);
      }));
    }
    offs.push(u.delegate(el, 'click', '[data-svc-dot]', function (e, b) {
      var n = shownCards()[+b.getAttribute('data-svc-dot')];
      if (!n || !grid) return;
      if (padCache == null) padCache = parseFloat(w.getComputedStyle(grid).paddingLeft) || 0;
      var left = n.offsetLeft - padCache;
      if (grid.scrollTo) grid.scrollTo({ left: left, behavior: motion() === 'off' ? 'auto' : 'smooth' });
      else grid.scrollLeft = left;
    }));
    if (tablist) offs.push(u.on(tablist, 'keydown', function (e) {
      var cur = tabs.indexOf(d.activeElement), n = tabs.length, j = -1;
      if (cur < 0 || !n) return;
      if (e.key === 'ArrowRight' || e.key === 'Right') j = (cur + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'Left') j = (cur - 1 + n) % n;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = n - 1;
      else return;
      e.preventDefault();
      var s = m.seasons[+tabs[j].getAttribute('data-svc-tab')];
      if (s) setSeason(s.id, { focus: true });
    }));
    if (grid) offs.push(u.on(grid, 'scroll', u.rafThrottle(function () { if (!dead) updateDots(); }), { passive: true }));

    offs.push(u.inView(el, function (en) {
      live = !!en.isIntersecting;
      el.classList.toggle('svc-live', live);
    }, { once: false, both: true, rootMargin: '160px 0px 160px 0px' }));

    var onResize = u.rafThrottle(function () { if (dead) return; padCache = null; placePill(false); updateDots(); });
    if ('ResizeObserver' in w) {
      ro = new w.ResizeObserver(onResize);
      [tablist, grid].concat(tabs).forEach(function (x) { if (x) ro.observe(x); });
    } else {
      offs.push(u.on(w, 'resize', onResize));
    }
    if (d.fonts && d.fonts.ready && d.fonts.ready.then) d.fonts.ready.then(function () { if (!dead) placePill(false); });

    placePill(false);
    if (tablist) w.requestAnimationFrame(function () { if (!dead) tablist.classList.add('is-ready'); });
    refreshDots();

    // предпросмотр: открытое окно «Подробнее» обновляется вместе с данными
    var open = memo.modal;
    if (open && open.api && open.api.el) {
      if (d.contains(open.api.el) && !open.api.el.classList.contains('is-closing')) {
        var fresh = null;
        m.items.forEach(function (x) { if (!fresh && x.id === open.id) fresh = x; });
        if (fresh) { open.api.body.innerHTML = detailHTML(fresh, m, ctx, true); checkImages(open.api.body); }
        else open.api.close();
      } else memo.modal = null;
    }

    return function cleanup() {
      dead = true;
      clearTimers();
      if (ro) { ro.disconnect(); ro = null; }
      offs.forEach(function (off) { try { off(); } catch (e) { /* noop */ } });
      offs = [];
    };
  }

  NH.sections.services = { render: render, mount: mount };
})(window, document, window.NH);

;
/* Карточки и страницы поездок получают данные из одного каталога NH.GUIDES. */
(function (NH) {
  'use strict';
  var u = NH.u, esc = u.esc;
  var seasons = { all: 'Все', winter: 'Зима', summer: 'Лето' };

  function countLabel(n) {
    return n + ' ' + u.plural(n, ['маршрут', 'маршрута', 'маршрутов']);
  }

  function fact(icon, title, value) {
    return '<div><dt>' + NH.icon(icon) + esc(title) + '</dt><dd>' + esc(value) + '</dd></div>';
  }

  // Сравниваем календарные дни в часовом поясе клуба, независимо от устройства гостя.
  function clubDay() {
    var parts = new Intl.DateTimeFormat('en', {
      timeZone: 'Asia/Novokuznetsk', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    var day = {};
    parts.forEach(function (p) { day[p.type] = p.value; });
    return [day.year, day.month, day.day].join('-');
  }

  function departure(guide, today) {
    var next = (guide.dates || []).filter(function (d) {
      return d[0] >= today && d[1];
    }).sort(function (a, b) { return a[0].localeCompare(b[0]); })[0];
    if (!next) return '';
    var price = String(guide.price || '').trim();
    var showPrice = /\d/.test(price) && price.length <= 55 && !/архив|прошл|ранее|историч/i.test(price);
    return fact('calendar', 'По плану', next[1]) + (showPrice ? fact('wallet', 'Цена', price) : '');
  }

  function card(guide, today) {
    var id = encodeURIComponent(guide.id);
    return '<li class="route-card" data-route-season="' + esc(guide.season) + '">' +
      '<div class="route-card__cover">' +
        '<img src="assets/img/photo/' + encodeURIComponent(guide.image) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="route-card__season">' + NH.icon(guide.season) + esc(seasons[guide.season]) + '</span>' +
        '<span class="route-card__place">' + NH.icon('map-pin') + esc(guide.place) + '</span>' +
      '</div>' +
      '<h3 id="route-name-' + id + '">' + esc(guide.title) + '</h3>' +
      '<p class="route-card__summary">' + esc(guide.summary) + '</p>' +
      '<dl class="route-card__facts">' +
        fact('mountain', 'Нагрузка', guide.effort) + fact('clock', 'Время', guide.duration) + departure(guide, today) +
      '</dl>' +
      '<a class="route-card__link" href="trip-' + id + '.html" aria-labelledby="route-open-' + id + ' route-name-' + id + '">' +
        '<span id="route-open-' + id + '">Открыть маршрут</span>' + NH.icon('arrow-right') +
      '</a></li>';
  }

  function render(data) {
    var guides = NH.GUIDES || [];
    var head = '<header class="section-head" data-reveal="up">' +
      (data.eyebrow ? '<span class="eyebrow">' + esc(data.eyebrow) + '</span>' : '') +
      '<h2 class="title" id="tours-title">' + esc(data.title || 'Маршруты') + '</h2>' +
      (data.subtitle ? '<p class="lead">' + esc(data.subtitle) + '</p>' : '') + '</header>';
    if (!guides.length) return '<div class="container">' + head + '<p>Описание маршрутов скоро появится.</p></div>';

    var today = clubDay();
    var filters = Object.keys(seasons).filter(function (key) {
      return key === 'all' || guides.some(function (g) { return g.season === key; });
    }).map(function (key) {
      return '<button type="button" data-route-filter="' + key + '" aria-pressed="' + (key === 'all') +
        '" aria-controls="route-list">' + NH.icon(key) + seasons[key] + '</button>';
    }).join('');

    return '<div class="container route-catalog">' + head +
      '<div class="route-bar"><div class="route-filters" role="group" aria-label="Сезон поездки">' + filters +
        '</div><span class="route-count" role="status" aria-atomic="true">' + countLabel(guides.length) + '</span></div>' +
      '<ul class="route-list" id="route-list" role="list">' +
        guides.map(function (g) { return card(g, today); }).join('') + '</ul></div>';
  }

  function mount(el) {
    var filters = el.querySelectorAll('[data-route-filter]');
    var cards = el.querySelectorAll('[data-route-season]');
    var count = el.querySelector('.route-count');
    return u.delegate(el, 'click', '[data-route-filter]', function (event, selected) {
      var season = selected.dataset.routeFilter, visible = 0;
      filters.forEach(function (button) { button.setAttribute('aria-pressed', button === selected); });
      cards.forEach(function (item) {
        item.hidden = season !== 'all' && item.dataset.routeSeason !== season;
        if (!item.hidden) visible++;
      });
      count.textContent = countLabel(visible);
    });
  }

  NH.sections.tours = { render: render, mount: mount };
})(window.NH);

;
/* =========================================================================
   Новые Горизонты · секция «Корпоративы» (corporate) · владелец: tours

   Две колонки. Слева: заголовок, вкладки сезонов (Зимой / Летом) и
   содержимое вкладки: длительность и размер группы, что входит, что можно
   добавить, ценовые пакеты (самый выгодный на человека подсвечен).
   Справа: большое фото в скруглённой рамке с параллаксом, плавающие
   стеклянные плашки и вращающаяся печать.
   Переключение вкладок: перекрёстное затухание панелей, фото и плашек;
   data-season секции меняет акцентный цвет (он плавно перетекает через
   зарегистрированное CSS-свойство --corp-acc).
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var ICON = { winter: 'snowflake', summer: 'sun', all: 'compass' };
  var lastTab = null; // выбранная вкладка переживает перерисовку в предпросмотре админки

  function ic(name, o) { return NH.icon ? NH.icon(name, o) : ''; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function esc(v) { return u.esc(str(v)); }
  function list(v) {
    if (typeof v === 'string') v = v.split(/\r?\n|;/);
    return Array.isArray(v) ? v.map(str).filter(Boolean) : [];
  }
  function seasonOf(tab) { var id = str(tab && tab.id); return id === 'winter' || id === 'summer' ? id : 'all'; }
  function tabsOf(data) { return (Array.isArray(data.tabs) ? data.tabs : []).filter(u.isObj); }
  function labelOf(t, i) { return str(t.label) || str(t.title) || 'Вариант ' + (i + 1); }
  function pricesOf(t) {
    return (Array.isArray(t.prices) ? t.prices : []).filter(function (p) { return u.isObj(p) && (str(p.label) || str(p.value)); });
  }

  function initialTab(tabs, ctx) {
    if (lastTab != null && lastTab < tabs.length) return lastTab;
    var s = ctx && ctx.season, idx = 0;
    tabs.some(function (t, i) { if (str(t.id) === s) { idx = i; return true; } return false; });
    return idx;
  }

  /** Самый выгодный пакет: минимальная цена; при равенстве или неразборчивых ценах последний. */
  function bestIdx(prices) {
    if (prices.length < 2) return -1;
    var best = -1, bv = Infinity, ok = true;
    prices.forEach(function (p, i) {
      var v = typeof p.value === 'number' ? p.value : NaN;
      if (isNaN(v)) {
        var m = /(\d[\d\s ]*)(?:[.,](\d+))?/.exec(String(p.value == null ? '' : p.value));
        v = m ? parseFloat(m[1].replace(/[\s ]+/g, '') + (m[2] ? '.' + m[2] : '')) : NaN;
      }
      if (isNaN(v)) ok = false;
      else if (v <= bv) { bv = v; best = i; }
    });
    return ok ? best : prices.length - 1;
  }

  /* ---------- Левая колонка ---------- */
  function headHTML(data) {
    var eb = str(data.eyebrow), title = str(data.title), text = str(data.text);
    return '<div class="corp-head">' +
      (eb ? '<span class="eyebrow" data-reveal="up">' + esc(eb) + '</span>' : '') +
      '<h2 class="title corp-title' + (title ? '' : ' visually-hidden') + '" id="corporate-title"' + (title ? ' data-split="words"' : '') + '>' + esc(title || 'Корпоративы') + '</h2>' +
      (text ? '<p class="lead corp-text" data-reveal="up" data-reveal-delay="120">' + esc(text) + '</p>' : '') +
    '</div>';
  }

  function tabsHTML(tabs, act) {
    if (tabs.length < 2) return '';
    return '<div class="corp-tabs-wrap" data-reveal="up"><div class="corp-tabs" role="tablist" aria-label="Сезон">' +
      tabs.map(function (t, i) {
        var on = i === act;
        return '<button type="button" class="corp-tab" role="tab" id="corp-tab-' + i + '" aria-controls="corp-panel-' + i + '"' +
          ' aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-corp-tab="' + i + '">' +
          ic(ICON[seasonOf(t)]) + '<span>' + esc(labelOf(t, i)) + '</span></button>';
      }).join('') +
      '<span class="corp-tabs__ind" aria-hidden="true"></span></div></div>';
  }

  /** 'от 4 500 ₽' → приставка и знак рубля мельче основной цифры. */
  function valueHTML(v) {
    var m = /^((?:от|до)\s+)?(.*?)(\s*₽)?$/i.exec(v) || [];
    if (!m[1] && !m[3]) return u.esc(v);
    return (m[1] ? '<small>' + u.esc(m[1].trim()) + '</small> ' : '') + u.esc(m[2] || '') + (m[3] ? '<small class="corp-rub">₽</small>' : '');
  }
  function pricesHTML(prices) {
    var b = bestIdx(prices);
    return '<div class="corp-block"><p class="corp-label">Стоимость</p><ul class="corp-prices' + (prices.length === 1 ? ' corp-prices--one' : '') + '">' +
      prices.map(function (p, i) {
        var v = str(u.price(p.value)), best = i === b;
        return '<li class="corp-price' + (best ? ' is-best' : '') + '" style="--i:' + i + '" data-tilt="6">' +
          (best ? '<span class="corp-price__best">' + ic('sparkles') + 'Выгоднее всего</span>' : '') +
          (str(p.label) ? '<span class="corp-price__label">' + esc(p.label) + '</span>' : '') +
          (v ? '<span class="corp-price__value"><span>' + valueHTML(v) + '</span></span>' : '') +
          (str(p.note) ? '<span class="corp-price__note">' + esc(p.note) + '</span>' : '') +
        '</li>';
      }).join('') + '</ul></div>';
  }

  function panelHTML(t, i, on, data, multi) {
    var blocks = [];
    if (str(t.title)) blocks.push('<h3 class="corp-ptitle">' + esc(t.title) + '</h3>');
    var pills = [];
    if (str(t.duration)) pills.push('<li class="corp-pill">' + ic('clock') + '<span><span class="visually-hidden">Длительность: </span>' + esc(t.duration) + '</span></li>');
    if (str(t.group)) pills.push('<li class="corp-pill">' + ic('users') + '<span><span class="visually-hidden">Группа: </span>' + esc(t.group) + '</span></li>');
    if (pills.length) blocks.push('<ul class="corp-pills">' + pills.join('') + '</ul>');
    var inc = list(t.includes);
    if (inc.length) {
      blocks.push('<div class="corp-block"><p class="corp-label">Что входит</p><ul class="corp-list">' +
        inc.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>');
    }
    var opts = list(t.options);
    if (opts.length) {
      blocks.push('<div class="corp-block"><p class="corp-label">Можно добавить</p><ul class="corp-opts">' +
        opts.map(function (s) { return '<li>' + ic('plus') + '<span>' + esc(s) + '</span></li>'; }).join('') + '</ul></div>');
    }
    var prices = pricesOf(t);
    if (prices.length) blocks.push(pricesHTML(prices));
    else if (str(data.priceNote)) blocks.push('<p class="corp-note">' + ic('info') + '<span>' + esc(data.priceNote) + '</span></p>');

    var a11y = multi ? ' role="tabpanel" id="corp-panel-' + i + '" aria-labelledby="corp-tab-' + i + '" tabindex="0"' : '';
    return '<div class="corp-panel' + (on ? ' is-active' : '') + '" data-season="' + seasonOf(t) + '"' + a11y + (on ? '' : ' aria-hidden="true" inert') + '>' +
      blocks.map(function (b, n) { return '<div class="corp-anim" style="--i:' + n + '">' + b + '</div>'; }).join('') +
    '</div>';
  }

  function footHTML(data, ctx) {
    var cta = u.isObj(data.cta) ? data.cta : {}, text = str(cta.text), h = '';
    if (text) {
      var raw = str(cta.href) || '#lead', isLead = raw === '#lead';
      var href = isLead ? '#lead' : u.safeHref(raw), ext = /^https?:/i.test(href);
      h += '<a class="btn btn--primary btn--lg corp-cta" href="' + u.esc(href) + '"' +
        (isLead ? ' data-lead="' + esc(str(cta.lead) || 'Корпоратив') + '"' : '') +
        (ext ? ' target="_blank" rel="noopener"' : '') + ' data-magnetic="0.25">' +
        '<span>' + esc(text) + '</span>' + ic(ext ? 'external' : 'arrow-right') + '</a>';
    }
    var c = (ctx && ctx.content) || (NH.store && NH.store.content) || {};
    var phones = u.get(c, 'contacts.phones', []);
    var ph = (Array.isArray(phones) ? phones : []).filter(function (p) { return p && u.digits(p.number).length >= 10; })[0];
    if (ph) {
      var num = u.formatPhone(ph.number);
      h += '<a class="btn btn--glass btn--lg corp-call" href="' + u.esc(u.phoneHref(ph.number)) + '" aria-label="Позвонить ' + esc(num) + '">' +
        ic('phone') + '<span>' + esc(num) + '</span></a>';
    }
    return h ? '<div class="corp-foot" data-reveal="up">' + h + '</div>' : '';
  }

  /* ---------- Правая колонка ---------- */
  function badgeHTML(pos, icon, val, label) {
    return '<div class="corp-badge corp-badge--' + pos + '"><span class="corp-badge__ic">' + ic(icon) + '</span>' +
      '<span class="corp-badge__txt"><b>' + esc(val) + '</b><small>' + label + '</small></span></div>';
  }
  function stampHTML(t, i) {
    var word = (labelOf(t, i) + ' · корпоратив · ').toUpperCase();
    return '<div class="corp-stamp"><svg viewBox="0 0 120 120" focusable="false">' +
      '<defs><path id="corp-ring-' + i + '" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/></defs>' +
      '<text><textPath href="#corp-ring-' + i + '" xlink:href="#corp-ring-' + i + '" textLength="282" lengthAdjust="spacing">' + u.esc(word + word) + '</textPath></text>' +
      '</svg><span class="corp-stamp__ic">' + ic(ICON[seasonOf(t)]) + '</span></div>';
  }
  function mediaHTML(tabs, act) {
    var figs = tabs.map(function (t, i) {
      var s = seasonOf(t), ref = str(t.image), kind = ref ? NH.media.kind(ref) : 'empty', url = ref ? NH.media.url(ref) : '';
      var inner;
      if (url && kind === 'image') {
        inner = '<div class="corp-par" data-parallax="0.08"><img src="' + u.esc(url) + '" alt="' + esc(t.title || labelOf(t, i)) + '" loading="lazy" decoding="async"></div>';
      } else if (url && kind === 'video') {
        inner = '<div class="corp-par" data-parallax="0.08"><video src="' + u.esc(url) + '" muted loop playsinline preload="metadata"' + (NH.motion === 'full' ? ' autoplay' : '') + ' aria-hidden="true"></video></div>';
      } else {
        inner = '<div class="corp-art" aria-hidden="true">' + ic(ICON[s]) + '</div>';
      }
      var ph = url ? NH.media.badge(ref) : '';
      return '<figure class="corp-fig' + (i === act ? ' is-active' : '') + '" data-season="' + s + '">' + inner + ph + '</figure>';
    }).join('');
    var stats = tabs.map(function (t, i) {
      var b = '';
      if (str(t.group)) b += badgeHTML('a', 'users', t.group, 'Группа');
      if (str(t.duration)) b += badgeHTML('b', 'clock', t.duration, 'Длительность');
      b += stampHTML(t, i);
      return '<div class="corp-stats' + (i === act ? ' is-active' : '') + '" aria-hidden="true">' + b + '</div>';
    }).join('');
    return '<div class="corp-media" data-reveal="zoom"><div class="corp-stage">' +
      '<div class="corp-glow" aria-hidden="true"></div>' +
      '<div class="corp-frame">' + figs + '<span class="corp-frame__sheen" aria-hidden="true"></span></div>' +
      stats + '</div></div>';
  }

  /* ---------- Регистрация секции ---------- */
  NH.sections.corporate = {
    render: function (data, ctx) {
      data = u.isObj(data) ? data : {};
      var tabs = tabsOf(data), act = tabs.length ? initialTab(tabs, ctx) : -1;
      var multi = tabs.length > 1;
      return '<div class="container"><div class="corp-grid' + (tabs.length ? '' : ' corp-grid--solo') + '">' +
        headHTML(data) +
        tabsHTML(tabs, act) +
        (tabs.length ? '<div class="corp-panels" data-reveal="up">' + tabs.map(function (t, i) { return panelHTML(t, i, i === act, data, multi); }).join('') + '</div>' : '') +
        footHTML(data, ctx) +
        (tabs.length ? mediaHTML(tabs, act) : '') +
      '</div></div>';
    },

    mount: function (el, data) {
      data = u.isObj(data) ? data : {};
      var T = tabsOf(data);
      var btns = u.qsa('[data-corp-tab]', el), panels = u.qsa('.corp-panel', el);
      var figs = u.qsa('.corp-fig', el), stats = u.qsa('.corp-stats', el);
      var tablist = el.querySelector('.corp-tabs'), ind = el.querySelector('.corp-tabs__ind');
      var offs = [], alive = true, cur = 0, hAnim = null;
      offs.push(function () { if (hAnim) { try { hAnim.cancel(); } catch (e) { /* noop */ } } });
      panels.forEach(function (p, i) { if (p.classList.contains('is-active')) cur = i; });
      el.setAttribute('data-season', T[cur] ? seasonOf(T[cur]) : 'winter');

      function moveInd() {
        var b = btns[cur];
        if (!ind || !b || !alive) return;
        ind.style.setProperty('--x', b.offsetLeft + 'px');
        ind.style.setProperty('--w', b.offsetWidth + 'px');
      }
      function setOn(nodes, i) { nodes.forEach(function (n, k) { n.classList.toggle('is-active', k === i); }); }
      function select(i, focus) {
        if (i === cur || i < 0 || i >= panels.length) return;
        cur = i; lastTab = i;
        var box = el.querySelector('.corp-panels'), h0 = box ? box.offsetHeight : 0;
        btns.forEach(function (b, k) { var on = k === i; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
        panels.forEach(function (p, k) {
          var on = k === i;
          p.classList.toggle('is-active', on);
          if (on) { p.removeAttribute('aria-hidden'); p.removeAttribute('inert'); }
          else { p.setAttribute('aria-hidden', 'true'); p.setAttribute('inert', ''); }
        });
        setOn(figs, i); setOn(stats, i);
        el.setAttribute('data-season', T[i] ? seasonOf(T[i]) : 'winter');
        moveInd();
        // высота блока панелей плавно перетекает к высоте новой панели
        var h1 = box ? box.offsetHeight : 0;
        if (box && h0 && h1 && Math.abs(h1 - h0) > 2 && box.animate && NH.motion !== 'off') {
          if (hAnim) { try { hAnim.cancel(); } catch (e) { /* noop */ } }
          hAnim = box.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' });
          hAnim.onfinish = function () { hAnim = null; };
        }
        if (focus && btns[i]) btns[i].focus();
      }

      btns.forEach(function (b) {
        offs.push(u.on(b, 'click', function () { select(+b.getAttribute('data-corp-tab')); }));
      });
      if (tablist) {
        offs.push(u.on(tablist, 'keydown', function (e) {
          var n = btns.length, i;
          if (e.key === 'ArrowRight') i = (cur + 1) % n;
          else if (e.key === 'ArrowLeft') i = (cur - 1 + n) % n;
          else if (e.key === 'Home') i = 0;
          else if (e.key === 'End') i = n - 1;
          else return;
          e.preventDefault();
          select(i, true);
        }));
        moveInd();
        var raf = w.requestAnimationFrame(function () { if (alive) tablist.classList.add('is-ready'); });
        offs.push(function () { w.cancelAnimationFrame(raf); });
        if ('ResizeObserver' in w) {
          var ro = new ResizeObserver(moveInd);
          ro.observe(tablist);
          offs.push(function () { ro.disconnect(); });
        }
        if (d.fonts && d.fonts.ready && d.fonts.ready.then) d.fonts.ready.then(moveInd, function () {});
      }

      /* Цены и списки появляются каскадом, когда панель впервые попала в кадр
         (до этого их прячет CSS только при работающем JS: html.motion-*). */
      var pnl = el.querySelector('.corp-panels');
      if (pnl) {
        if (NH.isPreview || NH.motion === 'off') pnl.classList.add('is-seen');
        else offs.push(u.inView(pnl, function () { pnl.classList.add('is-seen'); }, { threshold: 0.12 }));
      }

      /* Объём за курсором: рамка слегка поворачивается, плашки смещаются на разную глубину */
      var stage = el.querySelector('.corp-stage');
      if (stage && NH.motion === 'full' && !u.isTouch()) {
        var tx = 0, ty = 0, cx = 0, cy = 0, rafId = 0;
        var loop = function () {
          cx += (tx - cx) * 0.09; cy += (ty - cy) * 0.09;
          stage.style.setProperty('--px', cx.toFixed(3));
          stage.style.setProperty('--py', cy.toFixed(3));
          rafId = (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) ? w.requestAnimationFrame(loop) : 0;
        };
        var kick = function () { if (!rafId) rafId = w.requestAnimationFrame(loop); };
        offs.push(u.on(stage, 'pointermove', function (e) {
          var r = stage.getBoundingClientRect();
          if (!r.width || !r.height) return;
          tx = u.clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
          ty = u.clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
          kick();
        }));
        offs.push(u.on(stage, 'pointerleave', function () { tx = 0; ty = 0; kick(); }));
        offs.push(function () { if (rafId) w.cancelAnimationFrame(rafId); });
      }

      return function () {
        alive = false;
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      };
    }
  };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · секция «Как это работает» (steps) · владелец: steps

   Нумерованные узлы-«вершины» соединены SVG-маршрутом, который
   прорисовывается при прокрутке (stroke-dashoffset ← прогресс секции, rAF):
   на десктопе это горный хребет слева направо к «вершине» (последний шаг),
   на мобильных тропа сверху вниз. Узел загорается, когда линия до него дошла.
   motion 'soft' | 'off' и предпросмотр: маршрут сразу нарисован целиком.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;

  /* Высота узла: 0 у подножия, 1 на вершине. Маршрут набирает высоту к финалу. */
  var ELEV = {
    1: [1],
    2: [0.2, 1],
    3: [0.14, 0.64, 1],
    4: [0.1, 0.68, 0.36, 1],
    5: [0.08, 0.6, 0.3, 0.8, 1],
    6: [0.08, 0.54, 0.26, 0.76, 0.5, 1]
  };
  function elevations(n) {
    if (ELEV[n]) return ELEV[n];
    var out = [];
    for (var i = 0; i < n; i++) out.push(i === n - 1 ? 1 : u.clamp(0.1 + 0.72 * (i / (n - 1)) + (i % 2 ? 0.14 : -0.06), 0.06, 0.9));
    return out;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function f1(v) { return Math.round(v * 10) / 10; }

  /* Цвет узла по положению на маршруте: лёд → сияние → закат (из переменных темы) */
  var MIX = !!(w.CSS && w.CSS.supports && w.CSS.supports('color', 'color-mix(in oklab, red 50%, blue)'));
  function tone(t) {
    if (!MIX) return t < 0.34 ? 'var(--accent)' : t < 0.8 ? 'var(--accent-3)' : 'var(--accent-2)';
    if (t <= 0.5) return 'color-mix(in oklab, var(--accent-3) ' + Math.round(t * 200) + '%, var(--accent))';
    return 'color-mix(in oklab, var(--accent-2) ' + Math.round((t - 0.5) * 200) + '%, var(--accent-3))';
  }

  /** Сглаженный путь через точки (Catmull-Rom → кубические Безье). k: больше = острее изгибы. */
  function spline(p, closed, k) {
    var n = p.length, segs = [];
    k = k || 6;
    if (!n) return { m: '', segs: segs, d: '' };
    var m = 'M' + f1(p[0].x) + ' ' + f1(p[0].y);
    var last = closed ? n : n - 1;
    for (var i = 0; i < last; i++) {
      var p0 = p[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], p1 = p[i], p2 = p[(i + 1) % n];
      var p3 = p[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
      segs.push('C' + f1(p1.x + (p2.x - p0.x) / k) + ' ' + f1(p1.y + (p2.y - p0.y) / k) + ' ' +
        f1(p2.x - (p3.x - p1.x) / k) + ' ' + f1(p2.y - (p3.y - p1.y) / k) + ' ' + f1(p2.x) + ' ' + f1(p2.y));
    }
    return { m: m, segs: segs, d: m + segs.join('') + (closed ? 'Z' : '') };
  }

  /* Топографические изолинии для фона (статичны, считаются один раз) */
  var topoCache = '';
  function topo() {
    if (topoCache) return topoCache;
    var rnd = u.seeded(2023), out = '';
    [{ cx: 210, cy: 610, rings: 9, r0: 38, dr: 46, sx: 1.35, sy: 0.8 }, { cx: 1270, cy: 110, rings: 8, r0: 30, dr: 44, sx: 1.25, sy: 0.85 }].forEach(function (h) {
      var a1 = rnd() * 6.28, a2 = rnd() * 6.28, a3 = rnd() * 6.28;
      for (var k = 0; k < h.rings; k++) {
        var R = h.r0 + k * h.dr, pts = [];
        for (var j = 0; j < 28; j++) {
          var t = j / 28 * Math.PI * 2;
          var r = R * (1 + 0.14 * Math.sin(2 * t + a1 + k * 0.22) + 0.08 * Math.sin(3 * t + a2 - k * 0.17) + 0.04 * Math.sin(5 * t + a3 + k * 0.3));
          pts.push({ x: h.cx + Math.cos(t) * r * h.sx, y: h.cy + Math.sin(t) * r * h.sy });
        }
        out += '<path d="' + spline(pts, true, 6).d + '"/>';
      }
    });
    topoCache = '<svg class="steps-topo" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + out + '</svg>';
    return topoCache;
  }

  function cleanItems(data) {
    return (Array.isArray(data.items) ? data.items : []).filter(function (it) { return it && (String(it.title || '').trim() || String(it.text || '').trim()); });
  }

  function itemHTML(it, i, n, elev) {
    var t = n > 1 ? i / (n - 1) : 1, last = i === n - 1;
    var style = '--i:' + i + ';--elev:' + elev[i] + ';--c:' + tone(t);
    return '<li class="steps-item' + (last ? ' steps-item--summit' : '') + '" style="' + style + '">' +
      '<div class="steps-peak" aria-hidden="true">' +
        '<span class="steps-drop"></span>' +
        '<span class="steps-node"><span class="steps-node__halo"></span><span class="steps-node__num">' + pad(i + 1) + '</span></span>' +
        (last && n > 1 ? '<span class="steps-flag">' + NH.icon('flag') + '</span>' : '') +
      '</div>' +
      '<div class="steps-reveal" data-reveal="up">' +
        '<div class="steps-card">' +
          '<span class="steps-ghost" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '<div class="steps-card__head">' +
            '<span class="steps-badge">' + NH.icon(it.icon || 'sparkles') + '</span>' +
            (it.title ? '<h3 class="steps-card__title">' + u.esc(it.title) + '</h3>' : '') +
          '</div>' +
          (it.text ? '<p class="steps-card__text">' + u.nl2br(it.text) + '</p>' : '') +
        '</div>' +
      '</div>' +
    '</li>';
  }

  /* ---------- Геометрия маршрута ---------- */

  /** Хребет: от подножия слева через все узлы к вершине и спуск вправо (спуск только у заливки). */
  function ridge(pts, top, bottom, W, rnd) {
    var out = [], nodeIdx = [], band = bottom - top, first = pts[0];
    var startY = Math.min(bottom - 8, first.y + band * 0.42);
    out.push({ x: 0, y: startY });
    if (first.x > 90) out.push({ x: first.x * 0.52, y: u.clamp(u.lerp(startY, first.y, 0.5) + (rnd() - 0.2) * band * 0.14, top + 8, bottom - 8) });
    for (var i = 0; i < pts.length; i++) {
      nodeIdx.push(out.length);
      out.push(pts[i]);
      if (i < pts.length - 1) {
        var a = pts[i], b = pts[i + 1];
        [0.34, 0.67].forEach(function (t) {
          var y = u.lerp(a.y, b.y, t) + (rnd() - 0.5) * band * 0.24;
          out.push({ x: u.lerp(a.x, b.x, t), y: u.clamp(y, top + 8, bottom - 8) });
        });
      }
    }
    var L = pts[pts.length - 1], tail = [];
    if (W - L.x > 24) {
      tail.push({ x: u.lerp(L.x, W, 0.5), y: u.clamp(u.lerp(L.y, bottom, 0.42) - rnd() * band * 0.1, top + 8, bottom - 4) });
      tail.push({ x: W, y: u.lerp(L.y, bottom, 0.68) });
    }
    return { pts: out, nodeIdx: nodeIdx, tail: tail };
  }

  /** Тропа: сверху вниз через узлы с мягкими S-изгибами. */
  function trail(pts) {
    var out = [], nodeIdx = [], dir = 1, first = pts[0];
    out.push({ x: first.x, y: Math.max(0, first.y - 46) });
    for (var i = 0; i < pts.length; i++) {
      nodeIdx.push(out.length);
      out.push(pts[i]);
      if (i < pts.length - 1) {
        var a = pts[i], b = pts[i + 1], amp = Math.min(13, Math.abs(b.y - a.y) * 0.08);
        out.push({ x: u.lerp(a.x, b.x, 0.33) + amp * dir, y: u.lerp(a.y, b.y, 0.33) });
        out.push({ x: u.lerp(a.x, b.x, 0.67) - amp * dir, y: u.lerp(a.y, b.y, 0.67) });
        dir = -dir;
      }
    }
    return { pts: out, nodeIdx: nodeIdx, tail: [] };
  }

  /** Координаты элемента относительно корня без учёта transform (анимации появления не сбивают маршрут). */
  function offsetIn(node, root) {
    var x = 0, y = 0, n = node;
    while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x: x, y: y };
  }

  NH.sections.steps = {
    render: function (data, ctx) {
      data = data || {};
      var items = cleanItems(data), n = items.length;
      var head = '<div class="section-head section-head--center steps-head">' +
        (data.eyebrow ? '<span class="eyebrow" data-reveal="up">' + u.esc(data.eyebrow) + '</span>' : '') +
        (String(data.title || '').trim()
          ? '<h2 class="title steps-title" id="steps-title" data-split="words">' + u.esc(data.title) + '</h2>'
          : '<h2 class="visually-hidden" id="steps-title">Как это работает</h2>') +
        (data.subtitle ? '<p class="lead steps-lead" data-reveal="up" data-reveal-delay="120">' + u.esc(data.subtitle) + '</p>' : '') +
      '</div>';
      var bg = '<div class="steps-bg" aria-hidden="true">' + topo() + '</div>';
      if (!n) {
        return bg + '<div class="container">' + head +
          (ctx && ctx.preview ? '<div class="empty-state">' + NH.icon('route') + '<p>Добавьте шаги в админ-панели, и здесь появится маршрут.</p></div>' : '') +
        '</div>';
      }
      var elev = elevations(n), id = u.uid('stp');
      var svg = '<svg class="steps-svg" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="' + id + '-g" class="steps-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">' +
            '<stop offset="0" class="steps-stop-1"/><stop offset=".5" class="steps-stop-2"/><stop offset="1" class="steps-stop-3"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + id + '-f" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" class="steps-fill-1"/><stop offset="1" class="steps-fill-2"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + id + '-mg" class="steps-mgrad" gradientUnits="userSpaceOnUse" x1="-200" y1="0" x2="-20" y2="0">' +
            '<stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<mask id="' + id + '-c" class="steps-mask" maskUnits="userSpaceOnUse" x="-20" y="-20" width="0" height="0"><rect class="steps-clip" x="-20" y="-20" width="0" height="0" fill="url(#' + id + '-mg)"/></mask>' +
        '</defs>' +
        '<path class="steps-area" fill="url(#' + id + '-f)" mask="url(#' + id + '-c)" d="M0 0"/>' +
        '<path class="steps-rail" d="M0 0"/>' +
        '<path class="steps-glow steps-glow--wide" stroke="url(#' + id + '-g)" d="M0 0"/>' +
        '<path class="steps-glow" stroke="url(#' + id + '-g)" d="M0 0"/>' +
        '<path class="steps-line" stroke="url(#' + id + '-g)" d="M0 0"/>' +
        '<path class="steps-scratch" d="M0 0"/>' +
        '<g class="steps-tip is-hidden"><circle class="steps-tip__halo" r="15"/><circle class="steps-tip__dot" r="4.5"/></g>' +
      '</svg>';
      return bg + '<div class="container">' + head +
        '<div class="steps-track' + (n > 6 ? ' steps-track--stack' : '') + '" style="--n:' + n + '">' + svg +
          '<ol class="steps-list" data-reveal-stagger="120">' +
            items.map(function (it, i) { return itemHTML(it, i, n, elev); }).join('') +
          '</ol>' +
        '</div>' +
      '</div>';
    },

    mount: function (el, data, ctx) {
      var track = el.querySelector('.steps-track');
      if (!track) return function () {};
      var svg = track.querySelector('.steps-svg');
      var items = u.qsa('.steps-item', track);
      var nodes = items.map(function (li) { return li.querySelector('.steps-node'); });
      var peak = items[0] && items[0].querySelector('.steps-peak');
      var line = svg.querySelector('.steps-line'), rail = svg.querySelector('.steps-rail'), area = svg.querySelector('.steps-area');
      var scratch = svg.querySelector('.steps-scratch'), clip = svg.querySelector('.steps-clip'), tip = svg.querySelector('.steps-tip');
      var grad = svg.querySelector('.steps-grad'), mgrad = svg.querySelector('.steps-mgrad'), mask = svg.querySelector('.steps-mask');
      var strokes = u.qsa('.steps-glow', svg).concat([line]);
      var live = ctx.motion === 'full' && !ctx.preview && !u.reducedMotion();
      var geo = null, cur = live ? 0 : 1, target = cur, raf = 0, lastT = 0, inView = !('IntersectionObserver' in w), dead = false;
      var lit = items.map(function () { return null; });

      if (live) track.classList.add('is-live');

      function build() {
        var W = track.clientWidth, H = track.clientHeight;
        if (!W || !H || !nodes.length) return false;
        var vertical = (w.getComputedStyle(track).getPropertyValue('--steps-vertical') || '').trim() === '1';
        var pts = nodes.map(function (nd) { var o = offsetIn(nd, track); return { x: o.x + nd.offsetWidth / 2, y: o.y + nd.offsetHeight / 2 }; });
        var rnd = u.seeded(41 + pts.length * 7);
        var route;
        if (vertical || !peak) route = trail(pts);
        else { var top = offsetIn(peak, track).y; route = ridge(pts, top, top + peak.offsetHeight, W, rnd); route.bottom = top + peak.offsetHeight; }
        var all = route.pts.concat(route.tail), sp = spline(all, false, vertical ? 6 : 6.5);
        var lastIdx = route.nodeIdx[route.nodeIdx.length - 1];
        var dLine = sp.m + sp.segs.slice(0, lastIdx).join('');
        if (lastIdx === 0) dLine = sp.m + 'L' + f1(pts[0].x + 0.1) + ' ' + f1(pts[0].y);
        try {
          svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
          grad.setAttribute('x2', vertical ? 0 : W);
          grad.setAttribute('y2', vertical ? H : 0);
          line.setAttribute('d', dLine); rail.setAttribute('d', dLine);
          strokes.forEach(function (s) { s.setAttribute('d', dLine); });
          var len = line.getTotalLength();
          var nodeLen = route.nodeIdx.map(function (k) {
            if (!k) return 0;
            scratch.setAttribute('d', sp.m + sp.segs.slice(0, k).join(''));
            return scratch.getTotalLength();
          });
          scratch.setAttribute('d', 'M0 0');
          if (!vertical && route.bottom) {
            area.setAttribute('d', sp.d + 'L' + W + ' ' + f1(route.bottom) + 'L0 ' + f1(route.bottom) + 'Z');
            [mask, clip].forEach(function (r) { r.setAttribute('width', W + 40); r.setAttribute('height', H + 40); });
          } else {
            area.setAttribute('d', 'M0 0');
          }
          strokes.forEach(function (s) { s.setAttribute('stroke-dasharray', f1(len + 2) + ' ' + f1(len + 2)); });
          var keyY = [all[0].y].concat(route.nodeIdx.map(function (k) { return all[k].y; }));
          var keyL = [0].concat(nodeLen);
          geo = { len: len, nodeLen: nodeLen, vertical: vertical, W: W, summitX: pts[pts.length - 1].x, keyY: keyY, keyL: keyL };
        } catch (e) { geo = null; return false; }
        return true;
      }

      /** Длина маршрута, на которой он проходит высоту y (кусочно-линейно по узлам). */
      function lenAtY(y) {
        var ys = geo.keyY, ls = geo.keyL;
        if (y <= ys[0]) return 0;
        for (var k = 1; k < ys.length; k++) {
          if (y <= ys[k]) return u.lerp(ls[k - 1], ls[k], (y - ys[k - 1]) / Math.max(1, ys[k] - ys[k - 1]));
        }
        return geo.len;
      }

      function measure() {
        if (!geo) return cur;
        var r = track.getBoundingClientRect(), vh = w.innerHeight || d.documentElement.clientHeight;
        if (geo.vertical) return u.clamp(lenAtY(vh * 0.64 - r.top) / geo.len, 0, 1);
        return u.clamp((vh * 0.92 - (r.top + r.height * 0.5)) / (vh * 0.44), 0, 1);
      }

      function paint(p) {
        if (!geo) return;
        var drawn = geo.len * p, off = f1(geo.len + 2 - drawn);
        for (var i = 0; i < strokes.length; i++) strokes[i].setAttribute('stroke-dashoffset', off);
        var pt = null;
        try { pt = line.getPointAtLength(Math.min(geo.len, drawn)); } catch (e) { /* noop */ }
        if (pt) tip.setAttribute('transform', 'translate(' + f1(pt.x) + ' ' + f1(pt.y) + ')');
        tip.classList.toggle('is-hidden', !live || p < 0.004 || p > 0.997);
        if (!geo.vertical && pt) {
          // мягкий край заливки под хребтом следует за кончиком линии
          var edgeX = pt.x + 24 + (geo.W - geo.summitX + 200) * Math.pow(p, 3);
          mgrad.setAttribute('x1', f1(edgeX - 170)); mgrad.setAttribute('x2', f1(edgeX));
        }
        for (var k = 0; k < items.length; k++) {
          var on = drawn >= geo.nodeLen[k] - 1.5;
          if (on !== lit[k]) { lit[k] = on; items[k].classList.toggle('is-lit', on); }
        }
      }

      function frame(now) {
        raf = 0;
        if (dead) return;
        var dt = lastT ? Math.min(64, now - lastT) : 16.7;
        lastT = now;
        target = measure();
        cur += (target - cur) * (1 - Math.pow(0.86, dt / 16.7));
        if (Math.abs(target - cur) < 0.0006) cur = target;
        paint(cur);
        if (cur !== target) raf = w.requestAnimationFrame(frame); else lastT = 0;
      }
      function kick() { if (!raf && !dead && live && geo && inView) raf = w.requestAnimationFrame(frame); }

      var relayout = u.rafThrottle(function () {
        if (dead || !build()) return;
        if (live) { cur = u.clamp(cur, 0, 1); target = measure(); }
        paint(cur);
        kick();
      });

      if (build()) {
        if (live) cur = target = measure();
        paint(cur);
      }

      var io = null, ro = null;
      if ('IntersectionObserver' in w) {
        io = new IntersectionObserver(function (en) {
          inView = en[en.length - 1].isIntersecting;
          if (inView) kick();
        }, { rootMargin: '160px 0px 160px 0px' });
        io.observe(track);
      }
      if ('ResizeObserver' in w) { ro = new ResizeObserver(function () { relayout(); }); ro.observe(track); }
      var offScroll = live ? u.on(w, 'scroll', kick, { passive: true }) : function () {};
      var offResize = u.on(w, 'resize', relayout);
      if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (!dead) relayout(); }).catch(function () {});

      return function cleanup() {
        dead = true;
        if (raf) w.cancelAnimationFrame(raf);
        raf = 0;
        offScroll(); offResize();
        if (io) io.disconnect();
        if (ro) ro.disconnect();
      };
    }
  };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · секция «Фотогалерея» (владелец: gallery)
   data = content.sections.gallery = {eyebrow, title, subtitle, categories:[строки],
          items:[{src, caption, category, poster?, alt?}]}

   Бенто-сетка: раскладку считает свой упаковщик (явные grid-area), рисунок плиток
   свой для 4/3/2 колонок, дыры в конце заполняются растяжением соседей, крупные
   плитки достаются фото с большим разрешением (размеры узнаём заранее).
   Фильтр по категориям с бегущим индикатором и плавной FLIP-перестройкой
   (без искажения фото: внутренний слой масштабируется обратно), «Показать ещё»,
   появление плиток лесенкой, видео-файлы (NH.media.kind) с бейджем «play».
   Клик по плитке: NH.lightbox.open(...) с вылетом из миниатюры.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.sections) return;
  var u = NH.u;

  /* Рисунки плиток [колонки, ряды] по порядку видимых кадров */
  var PATTERNS = {
    4: [[2, 2], [2, 1], [1, 1], [1, 1], [2, 1], [2, 1], [1, 1], [1, 2], [2, 1], [1, 1], [2, 2], [1, 1]],
    3: [[2, 2], [1, 1], [1, 1], [1, 1], [2, 1], [1, 2], [2, 1], [1, 1], [1, 1], [3, 1]],
    2: [[2, 2], [1, 1], [1, 1], [2, 1], [1, 2], [1, 1], [1, 1], [2, 1]]
  };
  var PAGE = { 4: 12, 3: 9, 2: 6 };              // сколько кадров показывать за раз
  var MQ4 = '(min-width: 1024px)', MQ3 = '(min-width: 600px)';
  var TONES = { 'зима': 'winter', 'лето': 'summer' };
  var FLIP_MS = 720;
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';

  var dims = {};                                  // url → {w, h}: настоящие размеры фото
  var state = { filter: '', pages: 1 };           // переживает перерисовку в предпросмотре

  function str(v) { return v == null ? '' : String(v).trim(); }
  function icon(n) { return NH.icon ? NH.icon(n) : ''; }
  function esc(s) { return u.esc(s); }
  function word(n) { return u.plural(n, ['кадр', 'кадра', 'кадров']); }
  function ease(t) { return 1 - Math.pow(1 - t, 4); }

  function colsNow() {
    if (!w.matchMedia) return w.innerWidth >= 1024 ? 4 : w.innerWidth >= 600 ? 3 : 2;
    return w.matchMedia(MQ4).matches ? 4 : (w.matchMedia(MQ3).matches ? 3 : 2);
  }

  /** Адрес медиа из контента; чужие схемы (javascript: и т.п.) отбрасываются. */
  function mediaUrl(ref) {
    ref = str(ref);
    if (!ref) return '';
    var url = String((NH.media && NH.media.url ? NH.media.url(ref) : ref) || '');
    if (/^[a-z][a-z0-9+.\-]*:/i.test(url) && !/^(https?:|blob:|file:|data:image\/|data:video\/)/i.test(url)) return '';
    return url;
  }

  /** Нормализация: строки и мусор не ломают секцию. */
  function items(data) {
    var src = data && Array.isArray(data.items) ? data.items : [], out = [];
    src.forEach(function (it) {
      if (typeof it === 'string') it = { src: it };
      if (!u.isObj(it)) return;
      var ref = str(it.src);
      if (!ref) return;
      var kind = NH.media && NH.media.kind ? NH.media.kind(ref) : 'image';
      if (kind === 'empty') return;
      var url = kind === 'embed' ? '' : mediaUrl(ref);
      if (kind !== 'embed' && !url) return;
      out.push({
        i: out.length, ref: ref, url: url, kind: kind,
        caption: str(it.caption), category: str(it.category), alt: str(it.alt),
        posterRef: str(it.poster), poster: mediaUrl(it.poster)
      });
    });
    return out;
  }

  /** Категории, в которых есть хотя бы один кадр (пустые на сайте не показываем). */
  function categories(data, list) {
    var seen = {}, out = [];
    (data && Array.isArray(data.categories) ? data.categories : []).forEach(function (c) {
      c = str(c);
      var key = c.toLowerCase();
      if (!c || seen[key]) return;
      seen[key] = 1;
      var n = list.filter(function (it) { return it.category.toLowerCase() === key; }).length;
      if (n) out.push({ name: c, key: key, n: n });
    });
    return out;
  }
  function useFilters(cats, list) { return cats.length >= 2 || (cats.length === 1 && cats[0].n < list.length); }
  function filtered(list, f) { return f ? list.filter(function (it) { return it.category.toLowerCase() === f; }) : list; }

  /* ---------- Умное бенто ---------- */
  function dim(it) { return it.kind === 'image' ? dims[it.url] || null : null; }
  function hiRes(it) { var m = dim(it); if (!m || !m.w || !m.h) return false; var r = m.w / m.h; return m.w >= 1100 && r >= 1.15 && r <= 2.1; }
  function portrait(it) { var m = dim(it); return !!m && m.h > m.w * 1.05; }
  function isBig(s) { return s[0] === 2 && s[1] === 2; }
  function isTall(s) { return s[0] === 1 && s[1] === 2; }
  function isStd(s) { return s[0] === 1 && s[1] === 1; }

  /** Размеры плиток по рисунку; в каждом «окне» рисунка крупные плитки отдаются чётким фото, высокие: вертикальным. */
  function spansFor(sel, cols) {
    var pat = PATTERNS[cols] || PATTERNS[2], L = pat.length;
    var sp = sel.map(function (it, k) { return pat[k % L].slice(); });
    function swap(a, b) { var t = sp[a]; sp[a] = sp[b]; sp[b] = t; }
    for (var s = 0; s < sp.length; s += L) {
      var e = Math.min(sp.length, s + L), k, j;
      for (k = s; k < e; k++) {
        if (!isBig(sp[k]) || hiRes(sel[k])) continue;
        for (j = s; j < e; j++) if (!isBig(sp[j]) && hiRes(sel[j])) { swap(k, j); break; }
      }
      for (k = s; k < e; k++) {
        if (!isTall(sp[k]) || portrait(sel[k])) continue;
        for (j = s; j < e; j++) if (isStd(sp[j]) && portrait(sel[j])) { swap(k, j); break; }
      }
    }
    return sp;
  }

  /** Плотная упаковка как у CSS grid dense + заполнение дыр растяжением соседей. */
  function pack(spans, cols) {
    var grid = [], out = [];
    function free(r, c) { return !(grid[r] && grid[r][c] != null); }
    function fits(r, c, wd, h) {
      if (c + wd > cols) return false;
      for (var y = r; y < r + h; y++) for (var x = c; x < c + wd; x++) if (!free(y, x)) return false;
      return true;
    }
    function occupy(p, k) { for (var y = p.r; y < p.r + p.h; y++) { grid[y] = grid[y] || []; for (var x = p.c; x < p.c + p.w; x++) grid[y][x] = k; } }
    function colFree(r0, h, c) { for (var y = r0; y < r0 + h; y++) if (!free(y, c)) return false; return true; }
    function rowFree(c0, wd, r) { for (var x = c0; x < c0 + wd; x++) if (!free(r, x)) return false; return true; }
    spans.forEach(function (s, k) {
      var wd = Math.min(s[0], cols), h = s[1], done = false;
      for (var r = 0; !done && r < 400; r++) for (var c = 0; c < cols && !done; c++) {
        if (fits(r, c, wd, h)) { out[k] = { r: r, c: c, w: wd, h: h }; occupy(out[k], k); done = true; }
      }
    });
    var R = 0;
    out.forEach(function (p) { R = Math.max(R, p.r + p.h); });
    for (var pass = 0, changed = true; changed && pass < 60; pass++) {
      changed = false;
      for (var r = 0; r < R; r++) for (var c = 0; c < cols; c++) {
        if (!free(r, c)) continue;
        var k, p;
        k = c > 0 && !free(r, c - 1) ? grid[r][c - 1] : null;
        if (k != null) { p = out[k]; if (p.c + p.w === c && colFree(p.r, p.h, c)) { p.w++; occupy(p, k); changed = true; continue; } }
        k = c < cols - 1 && !free(r, c + 1) ? grid[r][c + 1] : null;
        if (k != null) { p = out[k]; if (p.c === c + 1 && colFree(p.r, p.h, c)) { p.c--; p.w++; occupy(p, k); changed = true; continue; } }
        k = r > 0 && !free(r - 1, c) ? grid[r - 1][c] : null;
        if (k != null) { p = out[k]; if (p.r + p.h === r && rowFree(p.c, p.w, r)) { p.h++; occupy(p, k); changed = true; continue; } }
        k = r < R - 1 && !free(r + 1, c) ? grid[r + 1][c] : null;
        if (k != null) { p = out[k]; if (p.r === r + 1 && rowFree(p.c, p.w, r)) { p.r--; p.h++; occupy(p, k); changed = true; continue; } }
      }
    }
    return { items: out, rows: R };
  }
  function area(p) { return (p.r + 1) + ' / ' + (p.c + 1) + ' / span ' + p.h + ' / span ' + p.w; }

  /** Полная раскладка текущего состояния. */
  function layout(list, filter, pages, cols) {
    var sel = filtered(list, filter);
    var shown = sel.slice(0, PAGE[cols] * Math.max(1, pages));
    var spans = spansFor(shown, cols);
    var res = pack(spans, cols), pos = {};
    shown.forEach(function (it, k) { pos[it.i] = res.items[k]; });
    return { sel: sel, shown: shown, pos: pos, key: cols + ':' + shown.map(function (it) { return it.i + '=' + area(pos[it.i]); }).join(',') };
  }

  /* ---------- Разметка ---------- */
  function head(data) {
    var t = str(data.title), eb = str(data.eyebrow), sub = str(data.subtitle);
    return '<div class="section-head section-head--split gal-head">' +
      '<div class="gal-head__main">' +
        (eb ? '<span class="eyebrow" data-reveal="up">' + esc(eb) + '</span>' : '') +
        (t ? '<h2 class="title" id="gallery-title" data-split="words">' + esc(t) + '</h2>' : '<h2 class="visually-hidden" id="gallery-title">Фотогалерея</h2>') +
      '</div>' +
      (sub ? '<p class="lead gal-head__lead" data-reveal="up" data-reveal-delay="120">' + esc(sub) + '</p>' : '') +
    '</div>';
  }

  function chip(key, name, n, on) {
    return '<button type="button" class="gal-chip' + (on ? ' is-active' : '') + '" data-filter="' + esc(key) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
      '<span class="gal-chip__t">' + esc(name) + '</span><span class="gal-chip__n" aria-hidden="true">' + n + '</span></button>';
  }

  function bar(cats, withF, filter, total, count) {
    return '<div class="gal-bar' + (withF ? '' : ' gal-bar--plain') + '" data-reveal="up" data-reveal-delay="160">' +
      (withF ? '<div class="gal-filters" role="group" aria-label="Фильтр по категориям"><span class="gal-filters__ind" aria-hidden="true"></span>' +
        chip('', 'Все', total, !filter) + cats.map(function (c) { return chip(c.key, c.name, c.n, filter === c.key); }).join('') + '</div>' : '') +
      '<p class="gal-count" aria-hidden="true"><span class="gal-count__n">' + count + '</span> <span class="gal-count__w">' + word(count) + '</span></p>' +
    '</div>';
  }

  function tile(it, p) {
    var media = it.kind !== 'image';
    var label = media ? 'Смотреть видео' : 'Открыть фото';
    var visual;
    if (it.kind === 'image') {
      visual = '<img class="gal-tile__img" src="' + esc(it.url) + '" alt="' + esc(it.alt || it.caption) + '" loading="lazy" decoding="async" draggable="false">';
    } else if (it.kind === 'video') {
      var vsrc = it.url.indexOf('#') < 0 ? it.url + '#t=0.1' : it.url;
      visual = '<video class="gal-tile__img gal-tile__vid" muted playsinline loop preload="none" tabindex="-1" aria-hidden="true" disablepictureinpicture' +
        (it.poster ? ' poster="' + esc(it.poster) + '"' : '') + ' data-src="' + esc(vsrc) + '"></video>';
    } else {
      visual = it.poster ? '<img class="gal-tile__img" src="' + esc(it.poster) + '" alt="" loading="lazy" decoding="async" draggable="false">' : '<span class="gal-tile__img gal-tile__art"></span>';
    }
    var tone = it.category ? (TONES[it.category.toLowerCase()] || 'other') : '';
    var badge = NH.media && NH.media.badge ? (it.kind === 'image' ? NH.media.badge(it.ref) : (it.posterRef ? NH.media.badge(it.posterRef) : '')) : '';
    return '<li class="gal-item' + (media ? ' gal-item--video' : '') + '" data-i="' + it.i + '"' + (p ? ' style="grid-area:' + area(p) + '"' : ' hidden') + '>' +
      '<button type="button" class="gal-tile" data-cursor="Смотреть">' +
        '<span class="visually-hidden">' + esc(label) + '</span>' +
        '<span class="gal-tile__media"' + (it.caption ? ' aria-hidden="true"' : '') + '>' + visual + '</span>' +
        '<span class="gal-tile__shade" aria-hidden="true"></span>' +
        '<span class="gal-tile__shine" aria-hidden="true"></span>' +
        (media ? '<span class="gal-play" aria-hidden="true"><span class="gal-play__ring"></span>' + PLAY + '</span>' +
                 '<span class="gal-tile__kind" aria-hidden="true">' + icon('film') + 'Видео</span>'
               : '<span class="gal-tile__zoom" aria-hidden="true">' + icon('maximize') + '</span>') +
        ((it.caption || it.category) ? '<span class="gal-tile__cap">' +
          (it.category ? '<span class="gal-tile__cat" data-tone="' + tone + '">' + esc(it.category) + '</span> ' : '') +
          (it.caption ? '<span class="gal-tile__title">' + esc(it.caption) + '</span>' : '') + '</span>' : '') +
        badge +
      '</button></li>';
  }

  function more(selN, shownN, page) {
    var rest = Math.max(0, selN - shownN), pct = selN ? Math.round(shownN / selN * 100) : 100;
    return '<div class="gal-more"' + (rest ? '' : ' hidden') + '>' +
      '<button type="button" class="btn btn--glass gal-more__btn">' + icon('plus') + '<span>Показать ещё</span><span class="gal-more__n">+' + Math.min(rest, page) + '</span></button>' +
      '<p class="gal-more__meta"><span class="gal-more__bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span><span class="gal-more__txt">' + shownN + ' из ' + selN + '</span></p>' +
    '</div>';
  }

  function empty() {
    return '<div class="gal-empty" data-reveal="up">' +
      '<div class="gal-empty__stack" aria-hidden="true"><span></span><span></span><span>' + icon('camera') + '</span></div>' +
      '<h3 class="gal-empty__title">Фотографии скоро появятся</h3>' +
      '<p class="gal-empty__text">Здесь будут снимки с наших выездов, сплавов и праздников клуба.</p>' +
    '</div>';
  }

  /* ---------- Секция ---------- */
  NH.sections.gallery = {
    render: function (data) {
      data = data || {};
      var list = items(data);
      var h = '<div class="container">' + head(data);
      if (!list.length) return h + empty() + '</div>';
      var cats = categories(data, list), withF = useFilters(cats, list);
      if (!withF || !cats.some(function (c) { return c.key === state.filter; })) state.filter = '';
      var cols = colsNow();
      var L = layout(list, state.filter, state.pages, cols);
      h += bar(cats, withF, state.filter, list.length, L.sel.length);
      h += '<ul class="gal-grid" role="list" aria-label="Фотографии">' + list.map(function (it) { return tile(it, L.pos[it.i]); }).join('') + '</ul>';
      h += '<div class="gal-nores"' + (L.sel.length ? ' hidden' : '') + '><p>В этой категории пока нет кадров.</p><button type="button" class="btn btn--ghost btn--sm" data-filter="">Показать все</button></div>';
      h += more(L.sel.length, L.shown.length, PAGE[cols]);
      h += '<p class="visually-hidden gal-live" aria-live="polite"></p>';
      return h + '</div>';
    },

    mount: function (el, data) {
      data = data || {};
      var list = items(data);
      var grid = el.querySelector('.gal-grid');
      if (!list.length || !grid) return;

      var tiles = [];
      u.qsa('.gal-item', grid).forEach(function (li) { tiles[+li.getAttribute('data-i')] = li; });
      var filtersEl = el.querySelector('.gal-filters');
      var ind = filtersEl ? filtersEl.querySelector('.gal-filters__ind') : null;
      var countN = el.querySelector('.gal-count__n'), countW = el.querySelector('.gal-count__w');
      var moreWrap = el.querySelector('.gal-more'), moreBtn = el.querySelector('.gal-more__btn');
      var moreN = el.querySelector('.gal-more__n'), moreTxt = el.querySelector('.gal-more__txt'), moreBar = el.querySelector('.gal-more__bar i');
      var nores = el.querySelector('.gal-nores'), live = el.querySelector('.gal-live');
      var cats = categories(data, list);

      var offs = [], timers = [], anims = [], leaving = [], alive = true;
      var full = NH.motion === 'full';
      var canFlip = full && !!(w.Element && Element.prototype.animate);
      var armed = NH.motion !== 'off' && !NH.isPreview && 'IntersectionObserver' in w;
      var cols = colsNow();
      var cur = layout(list, state.filter, state.pages, cols);

      function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
      function onScreen(node) { var r = node.getBoundingClientRect(); return r.bottom > -40 && r.top < w.innerHeight + 40; }

      /* ---------- Индикатор активной категории ---------- */
      function moveInd(anim) {
        if (!ind) return;
        var a = filtersEl.querySelector('.gal-chip.is-active');
        if (!a || !a.offsetWidth) { ind.style.opacity = '0'; return; }
        ind.classList.toggle('no-anim', !anim || NH.motion === 'off');
        ind.style.width = a.offsetWidth + 'px';
        ind.style.transform = 'translateX(' + a.offsetLeft + 'px)';
        ind.style.opacity = '1';
        if (!anim) { void ind.offsetWidth; ind.classList.remove('no-anim'); }
        // активный чип в зоне видимости горизонтальной ленты (телефон)
        if (filtersEl.scrollWidth > filtersEl.clientWidth + 2) {
          var left = a.offsetLeft - (filtersEl.clientWidth - a.offsetWidth) / 2;
          try { filtersEl.scrollTo({ left: Math.max(0, left), behavior: anim && full ? 'smooth' : 'auto' }); } catch (e) { filtersEl.scrollLeft = left; }
        }
      }

      /* ---------- Счётчик, «Показать ещё», пустой фильтр ---------- */
      function updateChrome(L) {
        u.qsa('.gal-chip', el).forEach(function (b) {
          var on = (b.getAttribute('data-filter') || '') === state.filter;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        if (countN) countN.textContent = String(L.sel.length);
        if (countW) countW.textContent = word(L.sel.length);
        var rest = L.sel.length - L.shown.length;
        if (moreWrap) moreWrap.hidden = rest <= 0;
        if (moreN) moreN.textContent = '+' + Math.min(rest, PAGE[cols]);
        if (moreTxt) moreTxt.textContent = L.shown.length + ' из ' + L.sel.length;
        if (moreBar) moreBar.style.width = (L.sel.length ? Math.round(L.shown.length / L.sel.length * 100) : 100) + '%';
        if (nores) nores.hidden = L.sel.length > 0;
      }
      function announce(text) { if (live) live.textContent = text; }

      /* ---------- Плитки: скрыть, уход, FLIP ---------- */
      function cancelOn(node) {
        if (!node || !node.getAnimations) return;
        node.getAnimations().forEach(function (a) { try { a.cancel(); } catch (e) { /* noop */ } });
      }
      function hideTile(li) {
        var k = leaving.indexOf(li);
        if (k > -1) leaving.splice(k, 1);
        cancelOn(li);
        li.classList.remove('is-leaving', 'is-in', 'is-done', 'is-flipping');
        li.style.position = li.style.left = li.style.top = li.style.width = li.style.height = '';
        li.hidden = true;
        var v = li.querySelector('video');
        if (v) { try { v.pause(); } catch (e) { /* noop */ } }
      }
      function startLeave(li, r, g) {
        leaving.push(li);
        li.classList.add('is-leaving');
        li.classList.remove('is-flipping');
        li.style.gridArea = 'auto';
        li.style.position = 'absolute';
        li.style.left = (r.left - g.left) + 'px';
        li.style.top = (r.top - g.top) + 'px';
        li.style.width = r.width + 'px';
        li.style.height = r.height + 'px';
        var a = li.animate([
          { opacity: 1, transform: 'translate(0px,0px) scale(1)' },
          { opacity: 0, transform: 'translate(' + (r.width * 0.05).toFixed(1) + 'px,' + (r.height * 0.05 + 10).toFixed(1) + 'px) scale(.9)' }
        ], { duration: 340, easing: 'cubic-bezier(.4,0,.7,.2)', fill: 'forwards' });
        a.onfinish = function () { if (alive && leaving.indexOf(li) > -1) hideTile(li); };
      }
      function flip(li, f, l) {
        var dx = f.left - l.left, dy = f.top - l.top, sx = f.width / l.width, sy = f.height / l.height;
        if (!l.width || !l.height || !isFinite(sx) || !isFinite(sy)) return;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) return;
        var media = li.querySelector('.gal-tile__media'), btn = li.querySelector('.gal-tile');
        var rad = parseFloat(w.getComputedStyle(btn).borderTopLeftRadius) || 0;
        var A = [], B = [], C = [], n = 16;
        for (var k = 0; k <= n; k++) {
          var t = k / n, p = ease(t);
          var cx = sx + (1 - sx) * p, cy = sy + (1 - sy) * p, m = Math.max(cx, cy);
          A.push({ offset: t, transform: 'translate(' + (dx * (1 - p)).toFixed(2) + 'px,' + (dy * (1 - p)).toFixed(2) + 'px) scale(' + cx.toFixed(4) + ',' + cy.toFixed(4) + ')' });
          B.push({ offset: t, transform: 'scale(' + (m / cx).toFixed(4) + ',' + (m / cy).toFixed(4) + ')' });
          C.push({ offset: t, borderRadius: (rad / cx).toFixed(2) + 'px / ' + (rad / cy).toFixed(2) + 'px' });
        }
        var o = { duration: FLIP_MS, easing: 'linear' };
        li.classList.add('is-flipping');
        var a = li.animate(A, o);
        anims.push(a);
        if (media) anims.push(media.animate(B, o));
        if (btn && rad) anims.push(btn.animate(C, o));
        a.onfinish = function () { li.classList.remove('is-flipping'); };
      }

      /** Перестроить сетку под текущее состояние (фильтр, страницы, колонки). */
      function apply(animate, after) {
        if (!alive) return;
        cols = colsNow();
        var L = layout(list, state.filter, state.pages, cols);
        var anim = !!animate && canFlip && onScreen(grid);
        var soft = !!animate && !canFlip;

        leaving.slice().forEach(hideTile);
        var first = {}, g0 = null;
        if (anim) {
          g0 = grid.getBoundingClientRect();
          cur.shown.forEach(function (it) { var li = tiles[it.i]; if (li && !li.hidden) first[it.i] = li.getBoundingClientRect(); });
        }
        anims.splice(0).forEach(function (a) { try { a.cancel(); } catch (e) { /* noop */ } });
        tiles.forEach(function (li) { if (li) li.classList.remove('is-flipping'); });

        cur.shown.forEach(function (it) {
          if (L.pos[it.i]) return;
          var li = tiles[it.i];
          if (!li) return;
          if (anim && first[it.i] && li.classList.contains('is-in')) startLeave(li, first[it.i], g0);
          else hideTile(li);
        });
        var entering = [];
        L.shown.forEach(function (it) {
          var li = tiles[it.i];
          if (!li) return;
          li.style.gridArea = area(L.pos[it.i]);
          if (li.hidden) {
            li.hidden = false;
            li.classList.remove('is-in', 'is-done');
            if (!armed) li.classList.add('is-in', 'is-done');
            entering.push(li);
          }
        });
        cur = L;
        updateChrome(L);

        if (anim) {
          var g1 = grid.getBoundingClientRect(), last = {};
          L.shown.forEach(function (it) { if (first[it.i]) last[it.i] = tiles[it.i].getBoundingClientRect(); });
          if (Math.abs(g1.height - g0.height) > 1) {
            anims.push(grid.animate([{ height: g0.height + 'px' }, { height: g1.height + 'px' }], { duration: FLIP_MS, easing: 'cubic-bezier(.25,1,.5,1)' }));
          }
          L.shown.forEach(function (it) {
            var li = tiles[it.i];
            if (first[it.i] && li.classList.contains('is-in')) flip(li, first[it.i], last[it.i]);
          });
        } else if (soft && NH.motion !== 'off') {
          // мягкий режим: только проявление
          L.shown.forEach(function (it) { var li = tiles[it.i]; if (li && entering.indexOf(li) < 0 && li.animate) anims.push(li.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' })); });
        }
        if (after) after(entering);
      }

      /* ---------- Фильтр ---------- */
      offs.push(u.delegate(el, 'click', '[data-filter]', function (e, b) {
        var f = b.getAttribute('data-filter') || '';
        if (f === state.filter) return;
        state.filter = f;
        state.pages = 1;
        apply(true);
        moveInd(true);
        var c = cats.filter(function (x) { return x.key === f; })[0];
        announce(c ? 'Категория «' + c.name + '»: ' + cur.sel.length + ' ' + word(cur.sel.length) : 'Все кадры: ' + cur.sel.length);
      }));

      /* ---------- Показать ещё ---------- */
      if (moreBtn) offs.push(u.on(moreBtn, 'click', function () {
        var before = cur.shown.length;
        state.pages++;
        apply(true, function (entering) {
          announce('Показано ' + cur.shown.length + ' из ' + cur.sel.length);
          if (moreWrap && moreWrap.hidden && entering[0]) {
            var b = entering[0].querySelector('.gal-tile');
            if (b) { try { b.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
          }
        });
        if (cur.shown.length === before) state.pages--;
      }));

      /* ---------- Лайтбокс ---------- */
      offs.push(u.delegate(grid, 'click', '.gal-tile', function (e, btn) {
        var li = btn.closest('.gal-item');
        if (!li || li.classList.contains('is-leaving')) return;
        var it = list[+li.getAttribute('data-i')];
        if (!it) return;
        stopPreviews();
        if (it.kind === 'embed') { if (NH.video && NH.video.open) NH.video.open({ src: it.ref, title: it.caption, poster: it.poster }); return; }
        if (!NH.lightbox || !NH.lightbox.open) return;
        var pool = cur.sel.filter(function (x) { return x.kind !== 'embed'; });
        NH.lightbox.open(pool.map(function (x) {
          return { src: x.url, ref: x.ref, kind: x.kind, caption: x.caption, category: x.category, poster: x.poster, alt: x.alt || x.caption };
        }), Math.max(0, pool.indexOf(it)), btn, {
          originFor: function (j) {
            var x = pool[j], t = x && tiles[x.i];
            return alive && t && !t.hidden && !t.classList.contains('is-leaving') ? t.querySelector('.gal-tile') : null;
          }
        });
      }));

      /* ---------- Появление лесенкой ---------- */
      if (armed) {
        grid.classList.add('is-armed');
        var io = new IntersectionObserver(function (entries) {
          var batch = entries.filter(function (en) { return en.isIntersecting && !en.target.hidden && !en.target.classList.contains('is-in'); })
            .map(function (en) { return { li: en.target, r: en.boundingClientRect }; });
          if (!batch.length) return;
          batch.sort(function (a, b) { return (Math.round(a.r.top / 20) - Math.round(b.r.top / 20)) || (a.r.left - b.r.left); });
          batch.forEach(function (x, k) {
            var delay = Math.min(k, 9) * 85;
            x.li.style.setProperty('--gal-d', delay + 'ms');
            x.li.classList.add('is-in');
            later(function () { if (x.li.classList.contains('is-in')) x.li.classList.add('is-done'); }, delay + 1250);
          });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
        tiles.forEach(function (li) { if (li) io.observe(li); });
        offs.push(function () { io.disconnect(); });
      } else tiles.forEach(function (li) { if (li) li.classList.add('is-in', 'is-done'); });

      /* ---------- Видео: кадр-обложка рядом с экраном, превью при наведении ---------- */
      var vids = u.qsa('video.gal-tile__vid', grid);
      vids.forEach(function (v) {
        offs.push(u.inView(v, function () {
          var s = v.getAttribute('data-src');
          if (!s) return;
          v.removeAttribute('data-src');
          v.muted = true;
          v.preload = 'metadata';
          v.src = s;
        }, { rootMargin: '500px 0px' }));
      });
      function stopPreviews() { vids.forEach(function (v) { try { v.pause(); } catch (e) { /* noop */ } }); }
      var canHover = full && !u.isTouch() && !!(w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches);
      if (canHover) vids.forEach(function (v) {
        var li = v.closest('.gal-item');
        offs.push(u.on(li, 'pointerenter', function (e) {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          if (!v.getAttribute('src')) { var s = v.getAttribute('data-src'); if (s) { v.removeAttribute('data-src'); v.src = s; } }
          v.muted = true;
          try { var p = v.play(); if (p && p.catch) p.catch(function () { /* превью необязательно */ }); } catch (er) { /* noop */ }
          li.classList.add('is-previewing');
        }));
        offs.push(u.on(li, 'pointerleave', function () { li.classList.remove('is-previewing'); try { v.pause(); } catch (er) { /* noop */ } }));
      });
      offs.push(u.on(d, 'visibilitychange', function () { if (d.hidden) stopPreviews(); }));

      /* ---------- Узнаём размеры фото до показа: крупные плитки чётким кадрам ---------- */
      function probe() {
        var pend = list.filter(function (it) { return it.kind === 'image' && !dims[it.url]; });
        if (!pend.length) return;
        var left = pend.length, done = false;
        function fin() {
          if (done || !alive) return;
          done = true;
          var L = layout(list, state.filter, state.pages, colsNow());
          if (L.key === cur.key) return;
          var visible = cur.shown.some(function (it) { var li = tiles[it.i]; return li && li.classList.contains('is-in'); });
          apply(visible);
        }
        pend.forEach(function (it) {
          var im = new Image();
          im.decoding = 'async';
          im.onload = function () { dims[it.url] = { w: im.naturalWidth, h: im.naturalHeight }; if (--left <= 0) fin(); };
          im.onerror = function () { dims[it.url] = { w: 0, h: 0 }; if (--left <= 0) fin(); };
          im.src = it.url;
        });
        later(fin, 5000);
      }
      offs.push(u.inView(el, probe, { rootMargin: '1200px 0px 1200px 0px' }));

      /* ---------- Колонки при смене ширины, индикатор при смене шрифтов ---------- */
      if (w.matchMedia) {
        [MQ4, MQ3].forEach(function (q) {
          var mq = w.matchMedia(q);
          var fn = function () { if (colsNow() !== cols) { apply(true); moveInd(false); } };
          if (mq.addEventListener) { mq.addEventListener('change', fn); offs.push(function () { mq.removeEventListener('change', fn); }); }
          else if (mq.addListener) { mq.addListener(fn); offs.push(function () { mq.removeListener(fn); }); }
        });
      }
      if (ind) {
        offs.push(u.on(w, 'resize', u.rafThrottle(function () { if (alive) moveInd(false); })));
        if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (alive) moveInd(false); });
        later(function () { moveInd(false); }, 600);
        moveInd(false);
      }

      return function cleanup() {
        alive = false;
        anims.splice(0).forEach(function (a) { try { a.cancel(); } catch (e) { /* noop */ } });
        leaving.slice().forEach(hideTile);
        timers.splice(0).forEach(clearTimeout);
        offs.splice(0).forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        vids.forEach(function (v) {
          try { v.pause(); } catch (e) { /* noop */ }
          if (v.getAttribute('src')) { v.removeAttribute('src'); try { v.load(); } catch (e) { /* noop */ } }
        });
      };
    }
  };

  /* Для проверки раскладки из консоли/тестов */
  NH.sections.gallery._pack = pack;
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · секция «Видео» (владелец: videos)
   data = content.sections.videos = {eyebrow, title, subtitle, items:[{src, poster, title, text, duration}]}

   Первый ролик: большая «кинокарточка», остальные: сетка, на телефоне лента
   с прокруткой вбок. Постеры только из контента: превью площадок (Rutube, VK,
   YouTube) не запрашиваются (152-ФЗ, никаких внешних запросов до нажатия).
   Файл без постера: кадр из самого видео (<video preload="metadata">).
   На компьютере при наведении файл проигрывается без звука.
   Пустая ссылка: состояние «Видео скоро появится» с плёнкой и бликом.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.sections) return;
  var u = NH.u;

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  var SOON = 'Видео появится совсем скоро';
  /* Ken Burns: у каждой карточки своя точка и направление наезда */
  var KB = [
    { o: '35% 40%', x: '-2.4%', y: '-1.6%', d: 26 },
    { o: '70% 35%', x: '2.2%', y: '-1.8%', d: 22 },
    { o: '50% 70%', x: '-1.6%', y: '2%', d: 24 },
    { o: '25% 60%', x: '2.6%', y: '1.2%', d: 28 }
  ];

  function str(v) { return v == null ? '' : String(v).trim(); }
  function icon(n) { return NH.icon ? NH.icon(n) : ''; }
  function parse(src) { return src && NH.video && NH.video.parse ? NH.video.parse(src) : null; }

  /** Адрес медиа из контента; чужие схемы (javascript: и т.п.) отбрасываются. */
  function mediaUrl(ref) {
    ref = str(ref);
    if (!ref) return '';
    var url = String((NH.media && NH.media.url ? NH.media.url(ref) : ref) || '');
    if (/^[a-z][a-z0-9+.\-]*:/i.test(url) && !/^(https?:|blob:|file:|data:image\/|data:video\/)/i.test(url)) return '';
    return url;
  }

  /** Нормализация списка: строки и мусор не ломают секцию. */
  function items(data) {
    var list = data && Array.isArray(data.items) ? data.items : [];
    return list.map(function (it) {
      if (typeof it === 'string') it = { src: it };
      if (!u.isObj(it)) return null;
      return { src: str(it.src), poster: str(it.poster), title: str(it.title), text: str(it.text), duration: str(it.duration) };
    }).filter(Boolean);
  }

  function film() {
    return '<span class="vid-film" aria-hidden="true"><span class="vid-film__strip vid-film__strip--top"></span><span class="vid-film__strip vid-film__strip--bottom"></span><span class="vid-film__shine"></span></span>';
  }

  function card(it, i, o) {
    var p = parse(it.src);
    var soon = !it.src;
    var isFile = !!(p && p.type === 'file');
    var poster = mediaUrl(it.poster);
    var fileSrc = isFile ? mediaUrl(p.embedUrl) : '';
    var ph = !!poster && !!(NH.media && NH.media.isPlaceholder && NH.media.isPlaceholder(it.poster));
    var kb = KB[i % KB.length];
    var title = it.title;
    var label = soon ? (title ? title + '. Видео скоро появится' : 'Видео скоро появится') : (title ? 'Смотреть видео: ' + title : 'Смотреть видео');

    var visual;
    if (poster) visual = '<img class="vid-card__poster" src="' + u.esc(poster) + '" alt="" loading="lazy" decoding="async" draggable="false">';
    else if (fileSrc) visual = '<video class="vid-card__poster vid-card__vposter" muted playsinline preload="none" disablepictureinpicture tabindex="-1" aria-hidden="true" data-vid-src="' + u.esc(fileSrc.indexOf('#') < 0 ? fileSrc + '#t=0.1' : fileSrc) + '"></video>';
    else visual = '<span class="vid-card__poster vid-card__art" aria-hidden="true"></span>';

    var chips = '';
    if (p && p.type === 'embed') chips += '<span class="vid-chip vid-chip--' + p.provider + '"><i aria-hidden="true"></i>' + u.esc(p.label) + '</span>';
    if (it.duration) chips += '<span class="vid-chip vid-chip--time">' + icon('clock') + '<span class="visually-hidden">Длительность: </span>' + u.esc(it.duration) + '</span>';

    var cls = 'vid-card' + (o.featured ? ' vid-card--featured' : '') + (soon ? ' is-soon' : ' is-ready') + (isFile ? ' is-file' : '') + (poster ? '' : ' no-poster');
    var style = '--kb-o:' + kb.o + ';--kb-x:' + kb.x + ';--kb-y:' + kb.y + ';--kb-d:' + kb.d + 's';

    return '<article class="' + cls + '" data-vid="' + i + '" data-cursor="' + (soon ? 'Скоро' : 'Смотреть') + '"' + (o.reveal ? ' data-reveal="' + o.reveal + '"' : '') + ' style="' + style + '">' +
      '<div class="vid-card__media">' +
        '<span class="vid-card__zoom">' + visual + '</span>' +
        '<span class="vid-card__shade" aria-hidden="true"></span>' +
        (soon ? film() : '<span class="vid-card__bars" aria-hidden="true"></span>') +
        '<span class="vid-card__center">' +
          '<span class="vid-play' + (soon ? ' vid-play--soon' : '') + '" data-magnetic="' + (o.featured ? '0.4' : '0.3') + '" aria-hidden="true">' +
            '<span class="vid-play__ring"></span><span class="vid-play__ring vid-play__ring--2"></span>' +
            '<span class="vid-play__core">' + PLAY + '</span>' +
          '</span>' +
          (soon ? '<span class="vid-soon" aria-hidden="true"><i></i>Видео скоро появится</span>' : '') +
        '</span>' +
        (ph ? NH.media.badge(it.poster) : '') +
        (chips ? '<span class="vid-card__chips">' + chips + '</span>' : '') +
      '</div>' +
      '<div class="vid-card__body">' +
        '<h3 class="vid-card__title"><button type="button" class="vid-card__btn" aria-label="' + u.esc(label) + '">' +
          (title ? u.esc(title) : '<span class="visually-hidden">' + u.esc(label) + '</span>') +
        '</button></h3>' +
        (it.text ? '<p class="vid-card__text">' + u.esc(it.text) + '</p>' : '') +
      '</div>' +
    '</article>';
  }

  function head(data) {
    var t = str(data.title), eb = str(data.eyebrow), sub = str(data.subtitle);
    return '<div class="section-head section-head--split vid-head">' +
      '<div class="vid-head__main">' +
        (eb ? '<span class="eyebrow" data-reveal="up">' + u.esc(eb) + '</span>' : '') +
        (t ? '<h2 class="title" id="videos-title" data-split="words">' + u.esc(t) + '</h2>' : '<h2 class="visually-hidden" id="videos-title">Видео</h2>') +
      '</div>' +
      (sub ? '<p class="lead vid-head__lead" data-reveal="up" data-reveal-delay="120">' + u.esc(sub) + '</p>' : '') +
    '</div>';
  }

  function empty() {
    return '<div class="vid-empty" data-reveal="up">' + film() +
      '<span class="vid-empty__icon">' + icon('film') + '</span>' +
      '<p class="vid-empty__title">Видео скоро появятся</p>' +
      '<p class="vid-empty__text">Здесь будут ролики с наших выездов и событий клуба.</p>' +
    '</div>';
  }

  NH.sections.videos = {
    render: function (data) {
      data = data || {};
      var list = items(data);
      var mobile = u.isMobile();
      var h = '<div class="container">' + head(data);
      if (!list.length) return h + empty() + '</div>';
      h += '<div class="vid-layout">' + card(list[0], 0, { featured: true, reveal: 'up' });
      var rest = list.slice(1);
      if (rest.length) {
        var cols = rest.length >= 3 && rest.length !== 4 ? 3 : 2;
        h += '<div class="vid-reel" style="--vid-cols:' + cols + '">' +
          '<div class="vid-reel__track"' + (mobile ? ' data-reveal="up"' : ' data-reveal-stagger="90"') + '>' +
            rest.map(function (it, k) { return card(it, k + 1, { reveal: mobile ? '' : 'up' }); }).join('') +
          '</div>' +
          '<div class="vid-reel__bar" aria-hidden="true"><span></span></div>' +
        '</div>';
      }
      return h + '</div></div>';
    },

    mount: function (el, data) {
      var list = items(data || {});
      var offs = [], timers = [], stops = [];
      var lastToast = 0, alive = true;

      function stopAll() { stops.forEach(function (f) { f(); }); }

      /* Нажатие на карточку: плеер или «скоро» */
      function soonFeedback(cardEl) {
        var now = Date.now();
        if (now - lastToast > 1600 && NH.toast) { lastToast = now; NH.toast(SOON, 'info', 2600); }
        cardEl.classList.remove('is-nudged');
        void cardEl.offsetWidth;
        cardEl.classList.add('is-nudged');
        timers.push(setTimeout(function () { cardEl.classList.remove('is-nudged'); }, 700));
      }
      offs.push(u.delegate(el, 'click', '[data-vid]', function (e, cardEl) {
        var it = list[+cardEl.getAttribute('data-vid')];
        if (!it) return;
        if (!it.src) { soonFeedback(cardEl); return; }
        stopAll();
        if (NH.video && NH.video.open) NH.video.open({ src: it.src, title: it.title, text: it.text, poster: mediaUrl(it.poster) });
      }));

      /* Вне экрана и в фоновой вкладке анимации и превью стоят */
      if ('IntersectionObserver' in w) {
        var io = new IntersectionObserver(function (en) {
          var vis = en[en.length - 1].isIntersecting;
          el.classList.toggle('vid-paused', !vis);
          if (!vis) stopAll();
        }, { rootMargin: '160px 0px' });
        io.observe(el);
        offs.push(function () { io.disconnect(); });
      }
      offs.push(u.on(d, 'visibilitychange', function () { if (d.hidden) stopAll(); }));

      /* Постер проявляется мягко, когда картинка готова (класс ставит только JS: без JS всё видно сразу) */
      u.qsa('img.vid-card__poster', el).forEach(function (img) {
        if (img.complete && img.naturalWidth) return;
        img.classList.add('is-pending');
        function done() { img.classList.remove('is-pending'); }
        offs.push(u.on(img, 'load', done));
        offs.push(u.on(img, 'error', done));
      });

      /* Кадр-постер для файлов без постера: грузим метаданные, когда карточка рядом */
      u.qsa('video[data-vid-src]', el).forEach(function (v) {
        offs.push(u.inView(v, function () {
          var s = v.getAttribute('data-vid-src');
          if (!s) return;
          v.removeAttribute('data-vid-src');
          v.muted = true;
          v.preload = 'metadata';
          v.src = s;
        }, { rootMargin: '400px 0px' }));
        offs.push(function () { if (v.getAttribute('src')) { try { v.pause(); } catch (e) { /* noop */ } v.removeAttribute('src'); try { v.load(); } catch (e) { /* noop */ } } });
      });

      /* Превью без звука при наведении (только мышь, только полная анимация) */
      var canHover = NH.motion === 'full' && !u.isTouch() && !!(w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches);
      if (canHover) u.qsa('.vid-card.is-file', el).forEach(function (cardEl) {
        var it = list[+cardEl.getAttribute('data-vid')];
        var p = it && parse(it.src), url = p ? mediaUrl(p.embedUrl) : '';
        if (!url) return;
        var zoom = cardEl.querySelector('.vid-card__zoom');
        var own = cardEl.querySelector('video.vid-card__vposter');
        var pv = null, timer = 0;
        function start() {
          if (!cardEl.classList.contains('is-hover')) return;
          if (own) {
            pv = own;
            var s = own.getAttribute('data-vid-src');
            if (s) { own.removeAttribute('data-vid-src'); own.preload = 'auto'; own.src = s; }
            own.loop = true;
            cardEl.classList.add('is-previewing');
          } else if (!pv) {
            pv = d.createElement('video');
            pv.className = 'vid-card__preview';
            pv.muted = true;
            pv.loop = true;
            pv.playsInline = true;
            pv.setAttribute('muted', '');
            pv.setAttribute('playsinline', '');
            pv.setAttribute('aria-hidden', 'true');
            pv.setAttribute('tabindex', '-1');
            pv.preload = 'auto';
            pv.addEventListener('playing', function () { if (cardEl.classList.contains('is-hover')) cardEl.classList.add('is-previewing'); });
            pv.src = url;
            zoom.appendChild(pv);
          } else cardEl.classList.add('is-previewing');
          pv.muted = true;
          var r = pv.play();
          if (r && r.catch) r.catch(function () { /* превью необязательно */ });
        }
        function stop() {
          clearTimeout(timer);
          cardEl.classList.remove('is-hover', 'is-previewing');
          if (pv) { try { pv.pause(); } catch (e) { /* noop */ } }
        }
        offs.push(u.on(cardEl, 'pointerenter', function (e) {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          cardEl.classList.add('is-hover');
          clearTimeout(timer);
          timer = setTimeout(start, 140);
        }));
        offs.push(u.on(cardEl, 'pointerleave', stop));
        stops.push(stop);
        offs.push(function () {
          stop();
          if (pv && pv !== own) { pv.removeAttribute('src'); try { pv.load(); } catch (e) { /* noop */ } if (pv.parentNode) pv.parentNode.removeChild(pv); }
        });
      });

      /* Наведение мышью: постер чуть смещается за курсором (параллакс), по кадру скользит блик */
      if (canHover) u.qsa('.vid-card', el).forEach(function (cardEl) {
        var media = cardEl.querySelector('.vid-card__media');
        if (!media) return;
        var px = 0.5, py = 0.5;
        var paint = u.rafThrottle(function () {
          if (!alive) return;
          var r = media.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var x = u.clamp((px - r.left) / r.width, 0, 1), y = u.clamp((py - r.top) / r.height, 0, 1);
          cardEl.style.setProperty('--vx', ((x - 0.5) * 2).toFixed(3));
          cardEl.style.setProperty('--vy', ((y - 0.5) * 2).toFixed(3));
          cardEl.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
          cardEl.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        });
        offs.push(u.on(media, 'pointermove', function (e) {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          px = e.clientX; py = e.clientY;
          paint();
        }));
        offs.push(u.on(media, 'pointerleave', function () {
          cardEl.style.setProperty('--vx', '0');
          cardEl.style.setProperty('--vy', '0');
        }));
      });

      /* Лента на телефоне: индикатор прокрутки */
      var track = el.querySelector('.vid-reel__track'), bar = el.querySelector('.vid-reel__bar');
      if (track && bar) {
        var upd = u.rafThrottle(function () {
          var max = track.scrollWidth - track.clientWidth;
          bar.classList.toggle('is-on', max > 4);
          if (max <= 4) return;
          bar.style.setProperty('--vid-w', u.clamp(track.clientWidth / track.scrollWidth, 0.12, 1).toFixed(4));
          bar.style.setProperty('--vid-p', u.clamp(track.scrollLeft / max, 0, 1).toFixed(4));
        });
        offs.push(u.on(track, 'scroll', upd, { passive: true }));
        offs.push(u.on(w, 'resize', upd));
        upd();
      }

      return function cleanup() {
        alive = false;
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        timers.forEach(clearTimeout);
        el.classList.remove('vid-paused');
      };
    }
  };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · секция «Вопросы и ответы» (faq) · владелец: steps

   Доступный аккордеон: <button aria-expanded aria-controls> внутри <h3>,
   ответ в role="region" aria-labelledby. Плавная высота без замеров
   (grid-template-rows 0fr → 1fr), иконка «+» превращается в «×».
   Поиск по вопросам и ответам (ё = е, подсветка совпадений, счётчик в
   aria-live), стрелки ↑/↓/Home/End между вопросами.
   Микроразметка FAQPage: один <script id="nh-faq-jsonld"> в <head>,
   обновляется при каждом монтировании и удаляется в очистке.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var LD_ID = 'nh-faq-jsonld';
  var SEARCH_FROM = 5;   // поле поиска появляется, когда вопросов не меньше

  function str(v) { return v == null ? '' : String(v).trim(); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function cleanItems(data) {
    return (Array.isArray(data && data.items) ? data.items : [])
      .filter(function (it) { return it && str(it.q); })
      .map(function (it) { return { q: str(it.q), a: str(it.a) }; });
  }
  /** Нормализация для поиска: регистр и ё → е (длина строки сохраняется). */
  function norm(s) { return String(s || '').toLowerCase().replace(/ё/g, 'е'); }

  /** Текст с подсветкой совпадений (<mark>), всё экранируется. */
  function highlight(text, q, multiline) {
    var conv = multiline ? u.nl2br : u.esc;
    if (!q) return conv(text);
    var low = norm(text);
    if (low.length !== text.length) return conv(text);
    var out = '', pos = 0, i, n = 0;
    while ((i = low.indexOf(q, pos)) > -1 && n < 50) {
      out += conv(text.slice(pos, i)) + '<mark class="faq-mark">' + conv(text.slice(i, i + q.length)) + '</mark>';
      pos = i + q.length; n++;
    }
    return out + conv(text.slice(pos));
  }

  /* ---------- Микроразметка FAQPage ---------- */
  function setJsonLd(items) {
    var el = d.getElementById(LD_ID);
    var list = items.filter(function (it) { return it.q && it.a; });
    if (!list.length) { if (el) el.remove(); return; }
    if (!el) { el = d.createElement('script'); el.type = 'application/ld+json'; el.id = LD_ID; d.head.appendChild(el); }
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: list.map(function (it) {
        return { '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a.replace(/\s+/g, ' ') } };
      })
    }).replace(/</g, '\\u003c');
  }

  /* ---------- Разметка ---------- */
  function contactBits(c) {
    var ct = (c && c.contacts) || {};
    var phone = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (p) { return p && str(p.number); })[0];
    var tgs = (Array.isArray(ct.socials) ? ct.socials : []).filter(function (s) { return s && s.type === 'telegram' && str(s.url); });
    var tg = tgs.filter(function (s) { return /написат/i.test(s.label || ''); })[0] || tgs[0];
    return { phone: phone, tg: tg };
  }

  function askHTML(c) {
    var b = contactBits(c), links = '';
    if (b.phone) links += '<a class="faq-ask__link" href="' + u.esc(u.phoneHref(b.phone.number)) + '">' + NH.icon('phone') + '<span>' + u.esc(u.formatPhone(b.phone.number)) + '</span></a>';
    if (b.tg) links += '<a class="faq-ask__link" href="' + u.esc(u.safeHref(b.tg.url)) + '" target="_blank" rel="noopener">' + NH.icon('telegram') + '<span>Telegram</span></a>';
    return '<div class="faq-ask" data-reveal="up" data-reveal-delay="160">' +
      '<span class="faq-ask__glow" aria-hidden="true"></span>' +
      '<div class="faq-ask__top">' +
        '<span class="faq-ask__icon" aria-hidden="true">' + NH.icon('message') + '</span>' +
        '<div><p class="faq-ask__title">Не нашли ответ?</p><p class="faq-ask__text">Спросите нас напрямую: подскажем и поможем выбрать программу.</p></div>' +
      '</div>' +
      '<div class="faq-ask__actions">' +
        '<a class="btn btn--primary faq-ask__btn" href="#contacts" data-magnetic="0.2">' + NH.icon('send') + '<span>Контакты</span></a>' +
        (links ? '<div class="faq-ask__links">' + links + '</div>' : '') +
      '</div>' +
    '</div>';
  }

  function itemHTML(it, i, open) {
    var qid = 'faq-q-' + (i + 1), aid = 'faq-a-' + (i + 1);
    return '<div class="faq-item' + (open ? ' is-open' : '') + '" data-faq-i="' + i + '" style="--i:' + i + '" data-reveal="up">' +
      '<h3 class="faq-q">' +
        '<button type="button" class="faq-btn" id="' + qid + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="' + aid + '">' +
          '<span class="faq-num" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '<span class="faq-btn__text">' + u.esc(it.q) + '</span>' +
          '<span class="faq-ico" aria-hidden="true"><i></i><i></i></span>' +
        '</button>' +
      '</h3>' +
      '<div class="faq-a" id="' + aid + '" role="region" aria-labelledby="' + qid + '">' +
        '<div class="faq-a__clip"><div class="faq-a__body">' +
          (it.a ? '<p>' + u.nl2br(it.a) + '</p>' : '<p class="faq-a__empty">Ответ скоро появится.</p>') +
        '</div></div>' +
      '</div>' +
    '</div>';
  }

  NH.sections.faq = {
    render: function (data, ctx) {
      data = data || {};
      var items = cleanItems(data), title = str(data.title), sub = str(data.subtitle);
      var search = items.length >= SEARCH_FROM;
      var head = '<div class="faq-head">' +
        (str(data.eyebrow) ? '<span class="eyebrow" data-reveal="up">' + u.esc(data.eyebrow) + '</span>' : '') +
        (title
          ? '<h2 class="title faq-title" id="faq-title" data-split="words">' + u.esc(title) + '</h2>'
          : '<h2 class="visually-hidden" id="faq-title">Вопросы и ответы</h2>') +
        (sub ? '<p class="lead faq-lead" data-reveal="up" data-reveal-delay="100">' + u.esc(sub) + '</p>' : '') +
        (search
          ? '<div class="faq-search" role="search" data-reveal="up" data-reveal-delay="140">' +
              '<label class="visually-hidden" for="faq-search-input">Поиск по вопросам</label>' +
              '<span class="faq-search__icon" aria-hidden="true">' + NH.icon('search') + '</span>' +
              '<input class="faq-search__input" id="faq-search-input" type="search" placeholder="Например: возраст, погода" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-describedby="faq-status">' +
              '<button type="button" class="faq-search__clear" aria-label="Очистить поиск" hidden>' + NH.icon('x') + '</button>' +
            '</div>' +
            '<p class="faq-status" id="faq-status" role="status" aria-live="polite"></p>'
          : '') +
      '</div>';

      var bg = '<div class="faq-bg" aria-hidden="true"><span class="faq-bg__q">?</span><span class="faq-bg__orb faq-bg__orb--1"></span><span class="faq-bg__orb faq-bg__orb--2"></span></div>';

      if (!items.length) {
        return bg + '<div class="container">' + head.replace('class="faq-head"', 'class="faq-head faq-head--solo"') +
          (ctx && ctx.preview ? '<div class="empty-state">' + NH.icon('help') + '<p>Добавьте вопросы в админ-панели, и здесь появится список.</p></div>' : '') +
        '</div>';
      }
      var openFirst = data.openFirst !== false;
      return bg + '<div class="container">' +
        '<div class="faq-grid">' +
          '<div class="faq-side">' + head + askHTML(ctx && ctx.content) + '</div>' +
          '<div class="faq-list" data-reveal-stagger="70">' +
            items.map(function (it, i) { return itemHTML(it, i, openFirst && i === 0); }).join('') +
            '<div class="faq-empty" hidden>' +
              '<span class="faq-empty__icon" aria-hidden="true">' + NH.icon('search') + '</span>' +
              '<p class="faq-empty__title">Ничего не нашлось</p>' +
              '<p class="faq-empty__text">Попробуйте другое слово или задайте вопрос нам, ответим лично.</p>' +
              '<div class="btn-row"><button type="button" class="btn btn--ghost btn--sm" data-faq-reset>Сбросить поиск</button><a class="btn btn--primary btn--sm" href="#contacts">Контакты</a></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    },

    mount: function (el, data, ctx) {
      var items = cleanItems(data || {});
      setJsonLd(items);
      var offs = [];
      function cleanup() {
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        offs = [];
        var ld = d.getElementById(LD_ID);
        if (ld) ld.remove();
      }
      var list = el.querySelector('.faq-list');
      if (!list) return cleanup;

      var rows = u.qsa('.faq-item', list);
      var input = el.querySelector('.faq-search__input');
      var clearBtn = el.querySelector('.faq-search__clear');
      var status = el.querySelector('.faq-status');
      var empty = list.querySelector('.faq-empty');
      var query = '', snapshot = null, timer = 0;

      function setOpen(row, open) {
        if (!row) return;
        var btn = row.querySelector('.faq-btn');
        row.classList.toggle('is-open', open);
        if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      function isOpen(row) { return row.classList.contains('is-open'); }
      function visibleBtns() { return rows.filter(function (r) { return !r.hidden; }).map(function (r) { return r.querySelector('.faq-btn'); }); }

      /* Клик по вопросу */
      offs.push(u.delegate(list, 'click', '.faq-btn', function (e, btn) {
        var row = btn.closest('.faq-item');
        setOpen(row, !isOpen(row));
        if (isOpen(row) && NH.motion === 'full') {
          row.classList.remove('is-flash'); void row.offsetWidth; row.classList.add('is-flash');
        }
      }));
      /* Стрелки между вопросами (рекомендация WAI-ARIA для аккордеона) */
      offs.push(u.delegate(list, 'keydown', '.faq-btn', function (e, btn) {
        var k = e.key, all = visibleBtns(), i = all.indexOf(btn), to = null;
        if (k === 'ArrowDown') to = all[(i + 1) % all.length];
        else if (k === 'ArrowUp') to = all[(i - 1 + all.length) % all.length];
        else if (k === 'Home') to = all[0];
        else if (k === 'End') to = all[all.length - 1];
        if (to) { e.preventDefault(); to.focus(); }
      }));

      /* ---------- Поиск ---------- */
      function apply() {
        var q = norm(input ? input.value : '').replace(/\s+/g, ' ').trim();
        if (q === query) return;
        if (q && !query) snapshot = rows.map(isOpen);       // запомнить, что было раскрыто до поиска
        query = q;
        var found = 0;
        rows.forEach(function (row, i) {
          var it = items[i] || { q: '', a: '' };
          var inQ = !q || norm(it.q).indexOf(q) > -1, inA = !!q && norm(it.a).indexOf(q) > -1;
          var show = !q || inQ || inA;
          var wasHidden = row.hidden;
          row.hidden = !show;
          if (show) {
            found++;
            if (wasHidden && NH.motion !== 'off') { row.classList.remove('is-appear'); void row.offsetWidth; row.classList.add('is-appear'); }
          }
          var qt = row.querySelector('.faq-btn__text'), body = row.querySelector('.faq-a__body');
          if (qt) qt.innerHTML = highlight(it.q, q, false);
          if (body && it.a) body.innerHTML = '<p>' + highlight(it.a, q, true) + '</p>';
          if (q && inA && !inQ && q.length >= 3) setOpen(row, true);
        });
        if (!q && snapshot) { rows.forEach(function (row, i) { setOpen(row, !!snapshot[i]); }); snapshot = null; }
        if (empty) empty.hidden = !(q && !found);
        if (clearBtn) clearBtn.hidden = !q;
        if (status) status.textContent = q ? (found ? 'Нашли ' + found + ' ' + u.plural(found, ['ответ', 'ответа', 'ответов']) : 'Ничего не нашлось') : '';
        el.classList.toggle('is-searching', !!q);
      }
      function reset(focus) {
        if (!input) return;
        input.value = '';
        apply();
        if (focus) input.focus();
      }
      if (input) {
        offs.push(u.on(input, 'input', function () { clearTimeout(timer); timer = setTimeout(apply, 120); }));
        offs.push(u.on(input, 'search', function () { clearTimeout(timer); apply(); }));
        offs.push(u.on(input, 'keydown', function (e) {
          if (e.key === 'Escape' && input.value) { e.preventDefault(); e.stopPropagation(); reset(true); }
          else if (e.key === 'Enter') { e.preventDefault(); clearTimeout(timer); apply(); }
          else if (e.key === 'ArrowDown') { var b = visibleBtns()[0]; if (b) { e.preventDefault(); b.focus(); } }
        }));
        offs.push(function () { clearTimeout(timer); });
      }
      if (clearBtn) offs.push(u.on(clearBtn, 'click', function () { reset(true); }));
      offs.push(u.delegate(el, 'click', '[data-faq-reset]', function () { reset(true); }));

      return cleanup;
    }
  };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · финальный призыв (cta) · владелец: steps

   «Рассвет над хребтом»: во всю ширину небо с градиентной сеткой (CSS),
   холст с полярным сиянием, звёздами и парящими искрами, восходящее
   зарево и три слоя сибирских гор с тайгой (SVG, параллакс через
   scroll-driven CSS там, где браузер умеет). Крупный заголовок по словам
   поднимается из-под «горизонта», главная кнопка магнитная (data-magnetic,
   fx.js), вторая ведёт в DIKIDI (safeHref, target=_blank rel=noopener).
   Холст: DPR ≤ 2 (≤ 1.5 на телефоне), пауза вне экрана и на скрытой
   вкладке; motion 'soft' | 'off' и reduce → один статичный кадр.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  var u = NH.u;
  var TAU = Math.PI * 2;

  function str(v) { return v == null ? '' : String(v).trim(); }
  function f1(v) { return Math.round(v * 10) / 10; }

  /* ---------- Горы: детерминированные силуэты (считаются один раз) ---------- */
  /** Хребет: опорные вершины + рекурсивное смещение середин. */
  function ridge(seed, keys, disp, rough, levels) {
    var rnd = u.seeded(seed), pts = keys.map(function (k) { return { x: k[0], y: k[1] }; });
    for (var l = 0; l < levels; l++) {
      var next = [pts[0]];
      for (var i = 0; i < pts.length - 1; i++) {
        var a = pts[i], b = pts[i + 1];
        next.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + (rnd() - 0.5) * disp });
        next.push(b);
      }
      pts = next; disp *= rough;
    }
    return pts;
  }
  function polyline(pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + f1(p.x) + ' ' + f1(p.y); }).join(''); }
  function yAt(pts, x) {
    for (var i = 1; i < pts.length; i++) if (pts[i].x >= x) { var a = pts[i - 1], b = pts[i]; return u.lerp(a.y, b.y, (x - a.x) / Math.max(0.001, b.x - a.x)); }
    return pts[pts.length - 1].y;
  }
  /** Ели вдоль переднего склона: двухъярусные силуэты, растут группами. */
  function forest(seed, pts, W) {
    var rnd = u.seeded(seed), out = '', x = 4;
    while (x < W) {
      var grove = 0.5 + 0.5 * Math.sin(x / 120 + 1.3) * Math.sin(x / 47 + 0.4);
      if (grove > 0.32) {
        var h = 9 + grove * 20 + rnd() * 9, wd = h * (0.26 + rnd() * 0.08), y = yAt(pts, x) + 2;
        out += 'M' + f1(x - wd) + ' ' + f1(y) + 'L' + f1(x - wd * 0.42) + ' ' + f1(y - h * 0.42) + 'L' + f1(x - wd * 0.7) + ' ' + f1(y - h * 0.4) +
          'L' + f1(x) + ' ' + f1(y - h) + 'L' + f1(x + wd * 0.7) + ' ' + f1(y - h * 0.4) + 'L' + f1(x + wd * 0.42) + ' ' + f1(y - h * 0.42) + 'L' + f1(x + wd) + ' ' + f1(y) + 'Z';
      }
      x += 5 + rnd() * 9 + (grove > 0.32 ? 0 : 14);
    }
    return out;
  }
  var mountainsCache = '';
  function mountains() {
    if (mountainsCache) return mountainsCache;
    // Дальний хребет: острые «зубья» (как Поднебесные Зубья), подсвечен зарёй
    var back = ridge(7, [[0, 300], [150, 238], [330, 262], [470, 176], [600, 236], [735, 150], [820, 196], [905, 138], [1010, 228], [1150, 190], [1290, 246], [1440, 214]], 46, 0.56, 5);
    // Средний: покатые увалы
    var mid = ridge(19, [[0, 168], [210, 128], [420, 178], [640, 120], [860, 172], [1080, 116], [1270, 160], [1440, 132]], 26, 0.5, 5);
    // Передний: тайга
    var front = ridge(31, [[0, 128], [260, 104], [520, 134], [780, 112], [1040, 136], [1240, 106], [1440, 124]], 14, 0.5, 4);
    var backD = polyline(back), midD = polyline(mid), frontD = polyline(front);
    mountainsCache =
      '<svg class="cta-mtn cta-mtn--back" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="cta-mg-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="cta-ms cta-ms--b1"/><stop offset=".7" class="cta-ms cta-ms--b2"/></linearGradient>' +
        '<linearGradient id="cta-mg-rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="cta-ms cta-ms--r0"/><stop offset=".5" class="cta-ms cta-ms--r1"/><stop offset="1" class="cta-ms cta-ms--r0"/></linearGradient></defs>' +
        '<path class="cta-mtn__fill" fill="url(#cta-mg-back)" d="' + backD + 'L1440 400L0 400Z"/>' +
        '<path class="cta-mtn__rim" stroke="url(#cta-mg-rim)" d="' + backD + '"/>' +
      '</svg>' +
      '<svg class="cta-mtn cta-mtn--mid" viewBox="0 0 1440 290" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="cta-mg-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="cta-ms cta-ms--m1"/><stop offset="1" class="cta-ms cta-ms--m2"/></linearGradient></defs>' +
        '<path fill="url(#cta-mg-mid)" d="' + midD + 'L1440 290L0 290Z"/>' +
      '</svg>' +
      '<svg class="cta-mtn cta-mtn--front" viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<path class="cta-mtn__front" d="' + frontD + 'L1440 170L0 170Z' + forest(53, front, 1440) + '"/>' +
      '</svg>';
    return mountainsCache;
  }

  /* ---------- Разметка ---------- */
  function linkAttrs(href, lead) {
    var h = u.safeHref(href), ext = /^https?:/i.test(h);
    return 'href="' + u.esc(h) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + (str(lead) ? ' data-lead="' + u.esc(lead) + '"' : '');
  }
  function linkIcon(href) {
    if (/dikidi/i.test(href)) return 'calendar-check';
    if (/t\.me|telegram/i.test(href)) return 'telegram';
    if (/^tel:/i.test(href)) return 'phone';
    if (/vk\.(com|ru)/i.test(href)) return 'vk';
    return '';
  }
  /** Заголовок по словам: визуальные слова aria-hidden, полный текст для чтения экраном. */
  function titleHTML(text) {
    var lines = text.split(/\r?\n/), idx = 0, total = text.split(/\s+/).filter(Boolean).length;
    var vis = lines.map(function (line) {
      return line.split(/\s+/).filter(Boolean).map(function (wd) {
        var i = idx++, grad = total > 1 && i === total - 1;
        return '<span class="cta-w' + (grad ? ' cta-w--grad' : '') + '"><span class="cta-w__i" style="--i:' + i + '">' + u.esc(wd) + '</span></span>';
      }).join(' ');
    }).join('<br>');
    return '<span class="visually-hidden">' + u.esc(text.replace(/\s+/g, ' ')) + '</span><span class="cta-title__vis" aria-hidden="true">' + vis + '</span>';
  }

  NH.sections.cta = {
    render: function (data, ctx) {
      data = data || {};
      var c = (ctx && ctx.content) || {}, ct = c.contacts || {};
      var title = str(data.title), text = str(data.text);
      var p = data.primary || {}, s = data.secondary || {};
      var pText = str(p.text), pHref = str(p.href) || '#lead';
      var sText = str(s.text), sHref = str(s.href) || str(ct.booking && ct.booking.url);
      var phone = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (x) { return x && str(x.number); })[0];

      var btns = '';
      if (pText) {
        btns += '<span class="cta-mag" data-magnetic="0.35">' +
          '<span class="cta-halo" aria-hidden="true"></span>' +
          '<a class="btn btn--primary btn--lg cta-btn cta-btn--primary" ' + linkAttrs(pHref, p.lead) + '>' +
            '<span>' + u.esc(pText) + '</span>' + NH.icon('arrow-right') +
          '</a>' +
        '</span>';
      }
      if (sText && sHref) {
        var sIco = linkIcon(sHref), sExt = /^https?:/i.test(u.safeHref(sHref));
        btns += '<a class="btn btn--glass btn--lg cta-btn cta-btn--secondary" ' + linkAttrs(sHref, s.lead) + '>' +
          (sIco ? NH.icon(sIco) : '') + '<span>' + u.esc(sText) + '</span>' + (sExt ? NH.icon('arrow-up-right', { cls: 'cta-btn__ext' }) : '') +
          (sExt ? '<span class="visually-hidden"> (откроется в новой вкладке)</span>' : '') +
        '</a>';
      }

      var sky = '<div class="cta-sky" aria-hidden="true">' +
        '<div class="cta-mesh"><i class="cta-blob cta-blob--1"></i><i class="cta-blob cta-blob--2"></i><i class="cta-blob cta-blob--3"></i><i class="cta-blob cta-blob--4"></i></div>' +
        '<canvas class="cta-canvas"></canvas>' +
        '<div class="cta-dawn"></div>' +
        '<div class="cta-sun"></div>' +
        '<div class="cta-range">' + mountains() + '</div>' +
      '</div>';

      return '<div class="cta-band">' + sky +
        '<div class="container cta-inner">' +
          (str(data.eyebrow) ? '<span class="eyebrow cta-eyebrow" data-reveal="up">' + u.esc(data.eyebrow) + '</span>' : '') +
          (title
            ? '<h2 class="cta-title" id="cta-title">' + titleHTML(title) + '</h2>'
            : '<h2 class="visually-hidden" id="cta-title">Оставить заявку</h2>') +
          (text ? '<p class="cta-text" data-reveal="up" data-reveal-delay="180">' + u.nl2br(text) + '</p>' : '') +
          (btns ? '<div class="cta-actions" data-reveal="up" data-reveal-delay="280">' + btns + '</div>' : '') +
          (phone ? '<p class="cta-alt" data-reveal="fade" data-reveal-delay="420">или позвоните <a class="cta-alt__tel" href="' + u.esc(u.phoneHref(phone.number)) + '">' + u.esc(u.formatPhone(phone.number)) + '</a>' + (str(phone.label) ? ', ' + u.esc(phone.label) : '') + '</p>' : '') +
        '</div>' +
      '</div>';
    },

    mount: function (el, data, ctx) {
      var band = el.querySelector('.cta-band');
      if (!band) return function () {};
      var offs = [], scene = null;
      var live = ctx.motion === 'full' && !u.reducedMotion();
      if (live) {
        band.classList.add('is-live');
        // бесконечные CSS-анимации (пятна, ореол кнопки) работают, только пока секция в кадре
        offs.push(u.inView(band, function (en) { band.classList.toggle('is-playing', !!en.isIntersecting); }, { once: false, both: true, rootMargin: '80px 0px' }));
      }

      /* Заголовок: слова поднимаются из-за «горизонта», когда секция в кадре */
      var title = el.querySelector('.cta-title');
      if (title && title.querySelector('.cta-w') && live && !ctx.preview) {
        title.classList.add('is-armed');
        offs.push(u.inView(title, function () { title.classList.add('is-in'); }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' }));
      }

      var canvas = el.querySelector('.cta-canvas');
      if (canvas && canvas.getContext) {
        try { scene = createScene(canvas, band, live); } catch (e) { scene = null; }
      }
      return function cleanup() {
        offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
        offs = [];
        if (scene) scene.destroy();
        scene = null;
      };
    }
  };

  /* =========================================================================
     Холст: полярное сияние (вертикальные «занавеси» из растянутых
     градиентных полосок, режим наложения lighter), звёзды, искры.
     ========================================================================= */
  function createScene(canvas, host, live) {
    var g = canvas.getContext('2d');
    if (!g) return null;
    var css = w.getComputedStyle(d.documentElement);
    function rgb(name, fb) { var v = (css.getPropertyValue(name) || '').trim(); return /^\d+\s*,\s*\d+\s*,\s*\d+$/.test(v) ? v.replace(/\s+/g, '') : fb; }
    var C1 = rgb('--accent-rgb', '56,225,255'), C3 = rgb('--accent-3-rgb', '155,123,255'), C2 = rgb('--accent-2-rgb', '255,138,61');
    var mobile = u.isMobile();

    function strip(c) {
      var s = d.createElement('canvas'); s.width = 2; s.height = 128;
      var x = s.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 128);
      gr.addColorStop(0, 'rgba(' + c + ',0)');
      gr.addColorStop(0.5, 'rgba(' + c + ',.16)');
      gr.addColorStop(0.84, 'rgba(' + c + ',.7)');
      gr.addColorStop(0.94, 'rgba(' + c + ',1)');
      gr.addColorStop(1, 'rgba(' + c + ',0)');
      x.fillStyle = gr; x.fillRect(0, 0, 2, 128);
      return s;
    }
    function sprite(c) {
      var s = d.createElement('canvas'); s.width = s.height = 32;
      var x = s.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(0.18, 'rgba(' + c + ',.9)');
      gr.addColorStop(0.45, 'rgba(' + c + ',.25)');
      gr.addColorStop(1, 'rgba(' + c + ',0)');
      x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
      return s;
    }
    var ribbons = [
      { img: strip(C1), base: 0.3, amp: 0.07, h: 0.36, f1: 0.9, f2: 2.3, f3: 3.1, s1: 0.16, s2: 0.23, s3: 0.37, ph: 0.2, a: 0.55 },
      { img: strip(C3), base: 0.4, amp: 0.06, h: 0.3, f1: 1.3, f2: 3.1, f3: 2.4, s1: -0.12, s2: 0.19, s3: 0.29, ph: 2.1, a: 0.46 },
      { img: strip(C2), base: 0.5, amp: 0.045, h: 0.2, f1: 0.7, f2: 2.7, f3: 4.2, s1: 0.1, s2: -0.17, s3: 0.43, ph: 4.4, a: 0.3 }
    ];
    var sprites = [sprite(C1), sprite(C2), sprite(C3)];

    var W = 0, H = 0, q = 1, stars = [], motes = [], rnd = u.seeded(77);
    var raf = 0, visible = false, dead = false, last = 0, clock = 18, aur = null;

    function seed() {
      var ns = Math.round(u.clamp(W * H / 7000, 30, 140)), nm = mobile ? 16 : 34;
      stars = []; motes = [];
      for (var i = 0; i < ns; i++) stars.push({ x: rnd() * W, y: Math.pow(rnd(), 1.4) * H * 0.62, r: 0.4 + rnd() * 0.9, a: 0.25 + rnd() * 0.6, sp: 0.6 + rnd() * 2.2, ph: rnd() * TAU });
      for (var j = 0; j < nm; j++) motes.push(mote(true));
    }
    function mote(anywhere) {
      return { x: rnd() * W, y: anywhere ? H * (0.25 + rnd() * 0.75) : H + 10, r: 1 + rnd() * 2.4, vy: 7 + rnd() * 16, sw: 6 + rnd() * 18, sf: 0.3 + rnd() * 0.7, ph: rnd() * TAU, k: rnd() < 0.5 ? 1 : (rnd() < 0.6 ? 0 : 2), a: 0.35 + rnd() * 0.5 };
    }

    function resize() {
      var r = host.getBoundingClientRect();
      var cw = Math.max(1, Math.round(r.width)), ch = Math.max(1, Math.round(r.height));
      var dpr = Math.min(w.devicePixelRatio || 1, mobile ? 1.5 : 2);
      var nq = Math.min(1, dpr * 0.6);
      if (cw === W && ch === H && nq === q && stars.length) return false;
      var reseed = !stars.length || Math.abs(cw - W) > 40 || Math.abs(ch - H) > 40;
      W = cw; H = ch; q = nq;
      canvas.width = Math.max(1, Math.round(W * q));
      canvas.height = Math.max(1, Math.round(H * q));
      if (!aur) aur = d.createElement('canvas');
      aur.width = Math.max(8, Math.round(W / 5));     // буфер сияния: 1/5 ширины
      aur.height = Math.max(8, Math.round(H / 3));
      if (reseed) seed();
      return true;
    }

    function edge(nx) { var a = u.clamp(nx / 0.14, 0, 1), b = u.clamp((1 - nx) / 0.14, 0, 1); return a * a * (3 - 2 * a) * b * b * (3 - 2 * b); }

    function draw(t, dt) {
      g.setTransform(q, 0, 0, q, 0, 0);
      g.globalCompositeOperation = 'source-over';
      g.globalAlpha = 1;
      g.clearRect(0, 0, W, H);

      // звёзды
      g.fillStyle = '#fff';
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i], tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
        g.globalAlpha = s.a * tw;
        g.fillRect(s.x, s.y, s.r * 1.6, s.r * 1.6);
      }

      // сияние: рисуется в маленький буфер и растягивается (мягкие занавеси без «штрихкода»)
      if (aur) {
        var A = aur.getContext('2d'), aw = aur.width, ah = aur.height;
        A.setTransform(1, 0, 0, 1, 0, 0);
        A.globalCompositeOperation = 'source-over';
        A.globalAlpha = 1;
        A.clearRect(0, 0, aw, ah);
        A.globalCompositeOperation = 'lighter';
        for (var k = 0; k < ribbons.length; k++) {
          var rb = ribbons[k];
          for (var x = 0; x < aw; x++) {      // столбцы по 1 px без перекрытий: после растяжения получается гладкий шёлк
            var nx = x / aw, e = edge(nx);
            if (e <= 0.01) continue;
            var y = ah * (rb.base + rb.amp * Math.sin(nx * rb.f1 * TAU + t * rb.s1 + rb.ph) + rb.amp * 0.55 * Math.sin(nx * rb.f2 * TAU - t * rb.s2 + rb.ph * 1.7));
            var br = (0.55 + 0.45 * Math.sin(nx * rb.f3 * TAU + t * rb.s3 + rb.ph)) * (0.8 + 0.2 * Math.sin(x * 1.3 + t * 0.7 + rb.ph) * Math.sin(x * 0.37 - t * 0.4)) * e;
            if (br <= 0.02) continue;
            var hh = ah * rb.h * (0.62 + 0.38 * Math.sin(nx * rb.f2 * 3.3 + t * rb.s3 * 0.6 + rb.ph));
            A.globalAlpha = rb.a * br;
            A.drawImage(rb.img, x, y - hh, 1, hh);
          }
        }
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = 1;
        g.imageSmoothingEnabled = true;
        if ('imageSmoothingQuality' in g) g.imageSmoothingQuality = 'high';
        g.drawImage(aur, 0, 0, aw, ah, 0, 0, W, H);
      }
      g.globalCompositeOperation = 'lighter';

      // искры: поднимаются от горизонта и тают
      for (var m = 0; m < motes.length; m++) {
        var p = motes[m];
        if (dt) {
          p.y -= p.vy * dt;
          if (p.y < H * 0.12) { motes[m] = p = mote(false); }
        }
        var px = p.x + Math.sin(t * p.sf + p.ph) * p.sw;
        var life = u.clamp((p.y - H * 0.12) / (H * 0.3), 0, 1) * u.clamp((H + 10 - p.y) / (H * 0.12), 0, 1);
        if (life <= 0.01) continue;
        var sz = p.r * 6;
        g.globalAlpha = p.a * life * (0.7 + 0.3 * Math.sin(t * 2.3 + p.ph));
        g.drawImage(sprites[p.k], px - sz / 2, p.y - sz / 2, sz, sz);
      }
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
    }

    function frame(now) {
      raf = 0;
      if (dead || !visible || d.hidden) { last = 0; return; }
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      if (mobile && last && now - last < 30) { raf = w.requestAnimationFrame(frame); return; } // ~30 к/с на телефоне
      last = now;
      clock += dt;
      draw(clock, dt);
      raf = w.requestAnimationFrame(frame);
    }
    function play() { if (live && !raf && !dead && visible && !d.hidden) { last = 0; raf = w.requestAnimationFrame(frame); } }
    function stop() { if (raf) w.cancelAnimationFrame(raf); raf = 0; last = 0; }

    resize();
    draw(clock, 0);

    var io = null, ro = null;
    if ('IntersectionObserver' in w) {
      io = new IntersectionObserver(function (en) {
        visible = en[en.length - 1].isIntersecting;
        if (visible) play(); else stop();
      }, { rootMargin: '120px 0px' });
      io.observe(host);
    } else { visible = true; play(); }
    var onResize = u.rafThrottle(function () { if (!dead && resize()) draw(clock, 0); });
    if ('ResizeObserver' in w) { ro = new ResizeObserver(onResize); ro.observe(host); }
    var offResize = u.on(w, 'resize', onResize);
    var offVis = u.on(d, 'visibilitychange', function () { if (d.hidden) stop(); else play(); });

    return {
      destroy: function () {
        dead = true; stop();
        if (io) io.disconnect();
        if (ro) ro.disconnect();
        offResize(); offVis();
      }
    };
  }
})(window, document, window.NH);

;
/* Условная схема и переходы к внешним сервисам клуба. */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  NH.sections = NH.sections || {};

  var SOC = {
    telegram: { icon: 'telegram', label: 'Telegram' },
    vk: { icon: 'vk', label: 'ВКонтакте' },
    max: { icon: 'max', label: 'MAX' },
    whatsapp: { icon: 'whatsapp', label: 'WhatsApp' },
    instagram: { icon: 'camera', label: 'Instagram*' },
    rutube: { icon: 'rutube', label: 'Rutube' },
    phone: { icon: 'phone', label: 'Телефон' },
    email: { icon: 'mail', label: 'Эл. почта' },
    link: { icon: 'link', label: 'Ссылка' }
  };

  function ic(n) { return NH.icon ? NH.icon(n) : ''; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function validEmail(e) { e = str(e); return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e) && e.indexOf('ваш-домен') < 0 ? e : ''; }

  function socialHref(s) {
    var url = str(s.url);
    if (!url) return '';
    if (s.type === 'phone' && !/^tel:/i.test(url)) return u.digits(url).length >= 10 ? u.phoneHref(url) : '';
    if (s.type === 'email' && !/^mailto:/i.test(url)) return validEmail(url) ? 'mailto:' + url : '';
    if (/^(www\.|t\.me\/|vk\.(com|ru)\/|rutube\.ru\/|max\.ru\/|wa\.me\/|instagram\.com\/)/i.test(url)) url = 'https://' + url;
    var h = u.safeHref(url);
    return h === '#' ? '' : h;
  }
  function socials(c) {
    var L = c.legal || {}, list = u.get(c, 'contacts.socials', []);
    return (Array.isArray(list) ? list : []).map(function (s) {
      if (!s) return null;
      var meta = SOC[s.type] || SOC.link, href = socialHref(s);
      if (!href) return null;
      var label = str(s.label) || meta.label;
      if (s.type === 'instagram' && L.metaDisclaimer !== false && label.indexOf('*') < 0) label += '*';
      return { type: SOC[s.type] ? s.type : 'link', icon: meta.icon, label: label, href: href, ext: /^https?:/i.test(href) };
    }).filter(Boolean);
  }
  function extAttr(ext) { return ext ? ' target="_blank" rel="noopener noreferrer"' : ''; }

  /* ---------- Карта ---------- */
  function mapLinks(ct) {
    var q = str(u.get(ct, 'map.query', '')) || str(ct.address);
    if (!q) return null;
    var e = encodeURIComponent(q);
    return {
      open: 'https://yandex.ru/maps/?text=' + e,
      route: 'https://yandex.ru/maps/?rtext=~' + e
    };
  }
  function streetLabel(ct) {
    var s = str(ct.street).split(',')[0].trim() || str(ct.address).replace(/^г\.\s*[^,]+,\s*/i, '').split(',')[0].trim();
    s = s.replace(/(^|\s)проспект(?=\s|$)/i, '$1пр.').replace(/(^|\s)улица(?=\s|$)/i, '$1ул.');
    return s.length > 30 ? s.slice(0, 29) + '…' : s;
  }

  var LAKE = 'M120 110C170 60 270 66 322 108C362 140 374 190 354 228C336 262 292 264 262 288C226 316 168 312 130 284C90 254 70 210 78 170C84 140 96 124 120 110Z';
  var PARK = 'M88 66C180 14 334 22 394 98C432 148 434 226 410 266C386 306 334 318 292 338C232 366 150 356 98 320C48 286 30 222 42 160C50 118 62 86 88 66Z';
  var AVE = 'M-20 360C200 340 420 330 820 280';
  var ROUTE = 'M830 278C700 296 560 316 412 329C408 300 404 272 400 252';
  var treesCache = '';
  function trees() {
    if (treesCache) return treesCache;
    var rnd = u.seeded(7), out = '', n = 0, guard = 0;
    while (n < 34 && guard++ < 600) {
      var x = 40 + rnd() * 380, y = 20 + rnd() * 340;
      var lx = (x - 222) / 158, ly = (y - 190) / 128;       // внутри озера: пропускаем
      var px = (x - 230) / 196, py = (y - 194) / 168;       // вне парка: пропускаем
      if (lx * lx + ly * ly < 1.05 || px * px + py * py > .92) continue;
      if (Math.abs(x - 400) < 30 && Math.abs(y - 236) < 40) continue; // место базы
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (2.6 + rnd() * 3.2).toFixed(1) + '"/>';
      n++;
    }
    return (treesCache = out);
  }

  function mapSVG(street, aria) {
    var waves = '';
    [[150, 142], [236, 128], [286, 168], [132, 214], [200, 246], [300, 222], [176, 176]].forEach(function (p, i) {
      waves += '<path style="animation-delay:-' + (i * .7).toFixed(1) + 's" d="M' + p[0] + ' ' + p[1] + 'q8 -5 16 0t16 0"/>';
    });
    return '<svg class="ct-map__svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + u.esc(aria) + '" focusable="false">' +
      '<defs>' +
        '<linearGradient id="ctm-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c172b"/><stop offset="1" stop-color="#070d1a"/></linearGradient>' +
        '<radialGradient id="ctm-glow" cx="50%" cy="54%" r="42%"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.17"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></radialGradient>' +
        '<linearGradient id="ctm-lake" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.46"/><stop offset=".55" style="stop-color:var(--accent-3);stop-opacity:.3"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:.2"/></linearGradient>' +
        '<linearGradient id="ctm-pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent-2)"/><stop offset="1" style="stop-color:var(--accent-3)"/></linearGradient>' +
        '<pattern id="ctm-blocks" width="48" height="40" patternUnits="userSpaceOnUse"><rect x="5" y="5" width="38" height="30" rx="5"/></pattern>' +
        '<radialGradient id="ctm-fade" cx="60%" cy="48%" r="62%"><stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
        '<mask id="ctm-mask"><rect x="-40" y="-40" width="880" height="530" fill="url(#ctm-fade)"/></mask>' +
        '<path id="ctm-ave-txt" d="M40 341C240 322 440 313 790 266"/>' +
      '</defs>' +
      '<rect class="m-bg" width="800" height="450" fill="url(#ctm-bg)"/>' +
      '<g class="m-l1">' +
        '<rect class="m-blocks" x="-40" y="-40" width="880" height="530" fill="url(#ctm-blocks)" mask="url(#ctm-mask)"/>' +
        '<g class="m-streets"><path d="M512 -20L498 470"/><path d="M640 -20L624 470"/><path d="M764 -20L748 470"/><path d="M436 132L830 110"/><path d="M444 214L830 192"/><path d="M-20 432C300 418 520 410 830 392"/><path d="M36 470C14 330 30 96 186 44C300 8 414 46 444 132"/></g>' +
        '<path class="m-ave-case" d="' + AVE + '"/><path class="m-ave" d="' + AVE + '"/><path class="m-ave-mid" d="' + AVE + '"/>' +
        '<path class="m-access" d="M400 244C403 276 407 304 411 330"/>' +
        (street ? '<text class="m-street-label"><textPath href="#ctm-ave-txt" startOffset="3%">' + u.esc(street) + '</textPath></text>' : '') +
      '</g>' +
      '<g class="m-l2">' +
        '<path class="m-park" d="' + PARK + '"/>' +
        '<g class="m-trees">' + trees() + '</g>' +
        '<path class="m-water" d="' + LAKE + '"/>' +
        '<path class="m-lake" d="' + LAKE + '" fill="url(#ctm-lake)"/>' +
        '<g class="m-waves">' + waves + '</g>' +
        '<text class="m-lake-label" x="224" y="198" text-anchor="middle">озеро Красное</text>' +
      '</g>' +
      '<rect class="m-glow" width="800" height="450" fill="url(#ctm-glow)"/>' +
      '<g class="m-l3">' +
        '<path class="m-route-bg" d="' + ROUTE + '"/>' +
        '<path class="m-route" pathLength="1" d="' + ROUTE + '"/>' +
        '<path class="m-route-flow" d="' + ROUTE + '"/>' +
        '<g transform="translate(400 244)"><g class="m-pin">' +
          '<ellipse class="m-pin__shadow" cx="0" cy="2" rx="11" ry="4"/>' +
          '<circle class="m-pulse" r="9"/><circle class="m-pulse m-pulse--2" r="9"/><circle class="m-pulse m-pulse--3" r="9"/>' +
          '<g class="m-pin__body"><path d="M0 0C-5 -11 -17 -19 -17 -32A17 17 0 1 1 17 -32C17 -19 5 -11 0 0Z" fill="url(#ctm-pin)"/><circle class="m-pin__dot" cx="0" cy="-32" r="7"/></g>' +
        '</g></g>' +
      '</g>' +
      '<g class="m-compass" transform="translate(752 54)"><circle r="19"/><path class="m-compass__n" d="M0 -13L5 0H-5Z"/><path class="m-compass__s" d="M0 13L5 0H-5Z"/><text y="-25" text-anchor="middle">С</text></g>' +
      '</svg>';
  }

  /* ---------- Фон секции: процедурные горизонтали ---------- */
  var topoCache = '';
  function closedCurve(p) {
    var n = p.length, f = function (v) { return v.toFixed(1); }, s = 'M' + f(p[0][0]) + ' ' + f(p[0][1]);
    for (var i = 0; i < n; i++) {
      var p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
      s += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return s + 'Z';
  }
  function topo() {
    if (topoCache) return topoCache;
    var rnd = u.seeded(42), ph = [rnd() * 6.283, rnd() * 6.283, rnd() * 6.283], out = '';
    for (var k = 0; k < 10; k++) {
      var base = 60 + k * 52, pts = [];
      for (var i = 0; i < 22; i++) {
        var a = i / 22 * 6.2832;
        var r = base * (1 + .17 * Math.sin(a * 2 + ph[0] + k * .24) + .09 * Math.sin(a * 3 + ph[1] - k * .19) + .04 * Math.sin(a * 5 + ph[2] + k * .31));
        pts.push([380 + Math.cos(a) * r * 1.5, 560 + Math.sin(a) * r]);
      }
      out += '<path d="' + closedCurve(pts) + '"/>';
    }
    return (topoCache = '<svg class="ct-topo" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + out + '</svg>');
  }

  /* ---------- Отрисовка ---------- */
  function render(data, ctx) {
    data = data || {};
    var c = (ctx && ctx.content) || {}, ct = c.contacts || {}, brand = c.brand || {};
    var phones = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (p) { return p && u.digits(p.number).length >= 10; });
    var soc = socials(c), booking = ct.booking || {}, bookHref = str(booking.url) ? u.safeHref(booking.url) : '';
    var email = validEmail(ct.email);
    var half = [], wide = [];

    if (str(ct.address) || str(ct.place)) {
      half.push('<article class="ct-card ct-card--addr" data-spotlight>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('map-pin') + '</span>' +
        '<div class="ct-card__body"><h3 class="ct-card__label">Адрес</h3>' +
        (str(ct.address) ? '<p class="ct-card__value">' + u.esc(ct.address) + '</p>' : '') +
        (str(ct.place) ? '<p class="ct-card__sub">' + u.esc(ct.place) + '</p>' : '') + '</div></article>');
    }
    if (phones.length) {
      half.push('<article class="ct-card ct-card--phone' + (phones.length === 1 ? ' ct-card--single' : '') + '" data-spotlight>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('phone') + '</span>' +
        '<div class="ct-card__body"><h3 class="ct-card__label">' + (phones.length > 1 ? 'Телефоны' : 'Телефон') + '</h3><ul class="ct-phones">' +
        phones.map(function (p) {
          var t = u.formatPhone(p.number);
          return '<li class="ct-phone"><span class="ct-phone__row"><a class="ct-phone__num" href="' + u.esc(u.phoneHref(p.number)) + '">' + u.esc(t) + '</a>' +
            '<button type="button" class="ct-copy" data-copy="' + u.esc(t) + '" aria-label="Скопировать номер ' + u.esc(t) + '" title="Скопировать номер">' + ic('copy') + ic('check') + '</button></span>' +
            (str(p.label) ? '<span class="ct-phone__who">' + u.esc(p.label) + '</span>' : '') + '</li>';
        }).join('') + '</ul></div></article>');
    }
    if (str(ct.hours)) {
      half.push('<article class="ct-card ct-card--hours" data-spotlight>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('clock') + '</span>' +
        '<div class="ct-card__body"><h3 class="ct-card__label">Режим работы</h3><p class="ct-card__value ct-card__value--sm">' + u.nl2br(ct.hours) + '</p></div></article>');
    }
    if (email) {
      half.push('<article class="ct-card ct-card--mail" data-spotlight>' +
        '<span class="ct-card__icon" aria-hidden="true">' + ic('mail') + '</span>' +
        '<div class="ct-card__body"><h3 class="ct-card__label">Эл. почта</h3><p class="ct-card__value"><a class="ct-link" href="mailto:' + u.esc(email) + '">' + u.esc(email) + '</a></p></div></article>');
    }
    // ячейки сетки несут появление (data-reveal), сами карточки: ховер-эффекты
    half = half.map(function (h, i) { return '<div class="ct-cell' + (i === half.length - 1 && half.length % 2 === 1 ? ' ct-cell--wide' : '') + '" data-reveal="up">' + h + '</div>'; });
    if (soc.length) {
      wide.push('<div class="ct-card ct-card--soc">' +
        '<div class="ct-card__body"><h3 class="ct-card__label">Мессенджеры и соцсети</h3><ul class="ct-socials">' +
        soc.map(function (s) {
          return '<li><a class="ct-social ct-social--' + s.type + '" href="' + u.esc(s.href) + '"' + extAttr(s.ext) + '>' +
            '<span class="ct-social__ic" aria-hidden="true">' + ic(s.icon) + '</span><span class="ct-social__txt">' + u.esc(s.label) + '</span></a></li>';
        }).join('') + '</ul></div></div>');
      wide = wide.map(function (h) { return '<div class="ct-cell ct-cell--wide" data-reveal="up">' + h + '</div>'; });
    }

    // Схема проезда
    var mapHTML = '', links = mapLinks(ct);
    if (data.showMap !== false && links) {
      var street = streetLabel(ct), addr = str(ct.address);
      mapHTML = '<figure class="ct-map" data-reveal="up">' +
        '<div class="ct-map__stage">' +
          mapSVG(street, 'Условная схема. ' + (str(ct.place) || 'база клуба') + (addr ? ', ' + addr : '')) +
          '<span class="ct-map__chip" aria-hidden="true">' + ic('map') + 'Схема базы</span>' +
          '<div class="ct-map__tag" aria-hidden="true"><span class="ct-map__tag-name">' + u.esc(str(ct.place) || str(brand.name) || 'Мы здесь') + '</span>' +
            (street ? '<span class="ct-map__tag-addr">' + u.esc(street) + '</span>' : '') + '</div>' +
        '</div>' +
        '<figcaption class="ct-map__bar"><div class="ct-map__btns">' +
          '<a class="btn btn--glass btn--sm" href="' + u.esc(links.route) + '"' + extAttr(true) + '>' + ic('route') + '<span>Построить маршрут</span></a>' +
          '<a class="btn btn--glass btn--sm" href="' + u.esc(links.open) + '"' + extAttr(true) + '>' + ic('map') + '<span>Открыть в Яндекс Картах</span></a>' +
        '</div><p class="ct-map__note">Схема условная. Точку сбора на выезд уточните у клуба.</p></figcaption></figure>';
    }

    // Запись оформляется в кабинете клуба на внешнем сервисе.
    var hasBooking = /^https:\/\/(?:[a-z0-9-]+\.)*dikidi\.(?:net|ru|online)\//i.test(bookHref);
    var panel = '<div class="ct-bookcol"><article class="ct-book" aria-labelledby="ct-book-title" data-reveal="up">' +
      '<span class="ct-book__orb" aria-hidden="true"></span>' +
      '<div class="ct-book__row"><span class="ct-book__badge" aria-hidden="true">' + ic('calendar-check') + '</span>' +
      '<h3 class="ct-book__title" id="ct-book-title">' + (hasBooking ? 'Запись в клуб' : 'Связаться с клубом') + '</h3></div>' +
      (hasBooking ?
        '<ol class="ct-book__steps">' +
          '<li>Откройте страницу клуба в DIKIDI и выберите услугу.</li>' +
          '<li>Посмотрите доступные даты, стоимость и условия участия.</li>' +
          '<li>Оформите запись в DIKIDI и проверьте, что она подтверждена.</li>' +
        '</ol>' +
        '<a class="btn btn--primary" href="' + u.esc(bookHref) + '"' + extAttr(true) + ' aria-describedby="ct-book-note"><span>Перейти в DIKIDI</span>' + ic('arrow-up-right') + '</a>' +
        '<p class="ct-book__note" id="ct-book-note">Откроется новая вкладка. Сам переход место не бронирует.</p>' : '') +
      '<div class="ct-book__help"><p>' + (hasBooking ? 'Нет нужного выезда или остались вопросы?' : 'Уточните программу, даты и условия участия.') + '</p>' +
      '<a href="https://t.me/new_gorizons"' + extAttr(true) + '>Задать вопрос в Telegram' + ic('arrow-up-right') + '</a></div>' +
      '</article></div>';

    var head = '<div class="section-head ct-head">' +
      (str(data.eyebrow) ? '<span class="eyebrow" data-reveal="up">' + u.esc(data.eyebrow) + '</span>' : '') +
      (str(data.title) ? '<h2 class="title" id="contacts-title" data-split="words">' + u.esc(data.title) + '</h2>' : '<h2 class="visually-hidden" id="contacts-title">Контакты</h2>') +
      (str(data.subtitle) ? '<p class="lead" data-reveal="up" data-reveal-delay="120">' + u.esc(data.subtitle) + '</p>' : '') +
      '</div>';

    var cards = half.concat(wide).join('');
    return '<div class="ct-bg" aria-hidden="true">' + topo() + '</div>' +
      '<div class="container">' + head +
      '<div class="ct-grid' + (mapHTML ? '' : ' ct-grid--nomap') + (cards ? '' : ' ct-grid--noinfo') + '">' + panel +
        (cards ? '<div class="ct-info"><div class="ct-cards" data-reveal-stagger="80">' + cards + '</div></div>' : '') +
        (mapHTML ? '<div class="ct-mapcol">' + mapHTML + '</div>' : '') +
      '</div></div>';
  }

  /* ---------- Поведение ---------- */
  function mount(el, data, ctx) {
    var offs = [], timers = [];
    function add(f) { if (typeof f === 'function') offs.push(f); }

    var card = el.querySelector('.ct-book');
    if (card) {
      add(u.inView(card, function (en) { card.classList.toggle('is-live', !!en.isIntersecting); }, { once: false, both: true, rootMargin: '80px 0px' }));
    }

    // копирование номера
    add(u.delegate(el, 'click', '[data-copy]', function (e, btn) {
      e.preventDefault();
      var text = btn.getAttribute('data-copy') || '';
      Promise.resolve().then(function () { return u.copy(text); }).then(function () {
        btn.classList.add('is-copied');
        if (NH.toast) NH.toast('Номер скопирован', 'success', 2200);
        clearTimeout(btn.__ctT);
        btn.__ctT = setTimeout(function () { btn.classList.remove('is-copied'); }, 1800);
        timers.push(btn.__ctT);
      }, function () { if (NH.toast) NH.toast('Не удалось скопировать номер', 'error'); });
    }));

    // схема проезда
    var map = el.querySelector('.ct-map');
    if (map) {
      var stage = map.querySelector('.ct-map__stage');
      map.classList.add('is-armed');
      add(u.inView(map, function () { map.classList.add('is-inview'); }, { threshold: 0.2 }));
      add(u.inView(map, function (en) { map.classList.toggle('is-live', !!en.isIntersecting); }, { once: false, both: true, rootMargin: '60px 0px' }));
      if (NH.motion === 'full' && !u.isTouch() && stage) {
        var move = u.rafThrottle(function (e) {
          var r = stage.getBoundingClientRect(); if (!r.width) return;
          stage.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          stage.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        });
        add(u.on(stage, 'pointermove', move));
        add(u.on(stage, 'pointerleave', function () { stage.style.setProperty('--px', '0'); stage.style.setProperty('--py', '0'); }));
      }
    }

    return function cleanup() {
      offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      timers.forEach(clearTimeout);
      offs = []; timers = [];
    };
  }

  NH.sections.contacts = { render: render, mount: mount };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · подвал сайта (владелец: contacts)
   Логотип, слоган, разделы, контакты, соцсети, документы, «Настройки cookie»,
   блок онлайн-оплаты, сведения о владельце сайта (ст. 10 Закона № 149-ФЗ),
   сноска про Meta, возрастная маркировка, © и большая надпись-горизонт.
   Работает и на юридических страницах: ссылки строятся через ctx.link / NH.root.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  NH.sections = NH.sections || {};

  var SOC = {
    telegram: { icon: 'telegram', label: 'Telegram' },
    vk: { icon: 'vk', label: 'ВКонтакте' },
    max: { icon: 'max', label: 'MAX' },
    whatsapp: { icon: 'whatsapp', label: 'WhatsApp' },
    instagram: { icon: 'camera', label: 'Instagram*' },
    rutube: { icon: 'rutube', label: 'Rutube' },
    phone: { icon: 'phone', label: 'Телефон' },
    email: { icon: 'mail', label: 'Эл. почта' },
    link: { icon: 'link', label: 'Ссылка' }
  };
  var DOCS = [
    { id: 'privacy', file: 'privacy.html', title: 'Политика обработки персональных данных' },
    { id: 'consent', file: 'consent.html', title: 'Согласие на обработку персональных данных' },
    { id: 'consentPublic', file: 'consent-public.html', title: 'Согласие на распространение персональных данных' },
    { id: 'cookies', file: 'cookies.html', title: 'Политика использования файлов cookie' },
    { id: 'terms', file: 'terms.html', title: 'Пользовательское соглашение' }
  ];
  var META_NOTE = '* Instagram принадлежит компании Meta Platforms Inc., деятельность которой признана экстремистской и запрещена на территории Российской Федерации.';
  var NOT_OFFER = 'Информация на сайте носит справочный характер и не является публичной офертой (ст. 437 ГК РФ).';

  function str(v) { return v == null ? '' : String(v).trim(); }
  /** Иконка; если в наборе её нет (например, card до обновления icons.js), берём запасную. */
  function ic(name, fb, opts) {
    if (!NH.icon) return '';
    var n = (NH.ICONS && !NH.ICONS[name] && fb) ? fb : name;
    return NH.icon(n, opts);
  }
  function validEmail(e) { e = str(e); return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e) && e.indexOf('ваш-домен') < 0 ? e : ''; }
  function ext(href) { return /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''; }
  function isPh(key, val) {
    if (NH.legal && typeof NH.legal.isPlaceholder === 'function') { try { return NH.legal.isPlaceholder(key, val); } catch (e) { /* ниже */ } }
    var s = str(val);
    if (!s) return true;
    if (key === 'inn' || key === 'ogrn' || key === 'kpp') return /^0+$/.test(s.replace(/\D+/g, '') || '0');
    return /фамилия\s+имя\s+отчество|ваш-домен|укажите|заполните/i.test(s);
  }
  function ogrnLabel(c) {
    if (NH.legal && typeof NH.legal.ogrnLabel === 'function') { try { return NH.legal.ogrnLabel(c); } catch (e) { /* ниже */ } }
    var t = str(u.get(c, 'legal.entityType', '')).toLowerCase(), dg = u.digits(u.get(c, 'legal.ogrn', ''));
    if (t === 'ип' || dg.length === 15) return 'ОГРНИП';
    if (t === 'ооо' || dg.length === 13) return 'ОГРН';
    return 'ОГРН/ОГРНИП';
  }

  function socialHref(s) {
    var url = str(s.url);
    if (!url) return '';
    if (s.type === 'phone' && !/^tel:/i.test(url)) return u.digits(url).length >= 10 ? u.phoneHref(url) : '';
    if (s.type === 'email' && !/^mailto:/i.test(url)) return validEmail(url) ? 'mailto:' + url : '';
    if (s.type === 'telegram' && /^@\w{3,}$/.test(url)) url = 'https://t.me/' + url.slice(1);
    if (/^(www\.|t\.me\/|vk\.(com|ru)\/|rutube\.ru\/|max\.ru\/|wa\.me\/|instagram\.com\/)/i.test(url)) url = 'https://' + url;
    var h = u.safeHref(url);
    return h === '#' ? '' : h;
  }
  function socials(c) {
    var meta = u.get(c, 'legal.metaDisclaimer', true) !== false, list = u.get(c, 'contacts.socials', []);
    return (Array.isArray(list) ? list : []).map(function (s) {
      if (!s) return null;
      var m = SOC[s.type] || SOC.link, href = socialHref(s);
      if (!href) return null;
      var label = str(s.label) || m.label;
      if (s.type === 'instagram' && meta && label.indexOf('*') < 0) label += '*';
      return { type: SOC[s.type] ? s.type : 'link', icon: m.icon, label: label, href: href };
    }).filter(Boolean);
  }

  function docs() {
    return [{ title: 'Конфиденциальность демоверсии', href: (NH.root || '') + 'privacy.html', file: 'privacy.html' }];
  }
  /** Пункты меню по контенту (без проверки загруженных модулей секций). */
  function navFromContent(c, ctx) {
    var L = c.layout || {}, hidden = Array.isArray(L.hidden) ? L.hidden : [], S = c.sections || {};
    return (Array.isArray(L.order) ? L.order : []).filter(function (id) {
      return hidden.indexOf(id) < 0 && S[id] && S[id].enabled !== false && str(S[id].menuTitle);
    }).map(function (id) { return { id: id, title: str(S[id].menuTitle), href: ctx.link('#' + id) }; });
  }
  function currentFile() { var p = (w.location && w.location.pathname) || ''; return decodeURIComponent(p.split('/').pop() || ''); }

  /* ---------- Части разметки ---------- */
  function logoHTML(c, ctx) {
    var brand = c.brand || {}, name = str(brand.name), src = brand.logo && NH.media ? NH.media.url(brand.logo) : '';
    var href = (ctx && ctx.page === 'home') || NH.page === 'home' ? '#main' : (NH.root || '') + 'index.html';
    var inner;
    if (src) inner = '<img class="ft-logo__img" src="' + u.esc(src) + '" alt="' + u.esc(name || 'Логотип') + '" loading="lazy" decoding="async">';
    else if (typeof NH.logo === 'function') {
      try { inner = NH.logo({ variant: 'full', cls: 'ft-logo__art', name: name || undefined, descriptor: str(brand.descriptor) }); } catch (e) { inner = ''; }
    }
    if (!inner) inner = '<span class="ft-logo__name">' + u.esc(name || 'Новые Горизонты') + '</span>';
    return '<a class="ft-logo" href="' + u.esc(href) + '">' + inner + '<span class="visually-hidden">На главную</span></a>';
  }

  function contactsHTML(c, ctx) {
    var ct = c.contacts || {}, out = '';
    var phones = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (p) { return p && u.digits(p.number).length >= 10; });
    if (str(ct.address) || str(ct.place)) {
      out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('map-pin') + '</span><span class="ft-ci__txt">' +
        (str(ct.address) ? '<a class="ft-a" href="' + u.esc(ctx.link('#contacts')) + '">' + u.esc(ct.address) + '</a>' : '') +
        (str(ct.place) ? '<small>' + u.esc(ct.place) + '</small>' : '') + '</span></li>';
    }
    phones.forEach(function (p) {
      out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('phone') + '</span><span class="ft-ci__txt">' +
        '<a class="ft-a ft-a--strong" href="' + u.esc(u.phoneHref(p.number)) + '">' + u.esc(u.formatPhone(p.number)) + '</a>' +
        (str(p.label) ? '<small>' + u.esc(p.label) + '</small>' : '') + '</span></li>';
    });
    var mail = validEmail(ct.email);
    if (mail) out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('mail') + '</span><span class="ft-ci__txt"><a class="ft-a" href="mailto:' + u.esc(mail) + '">' + u.esc(mail) + '</a></span></li>';
    if (str(ct.hours)) out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('clock') + '</span><span class="ft-ci__txt"><span>' + u.nl2br(ct.hours) + '</span></span></li>';
    var bk = ct.booking || {}, bh = str(bk.url) ? u.safeHref(bk.url) : '';
    if (bh && bh !== '#') out += '<li class="ft-ci"><span class="ft-ci__ic" aria-hidden="true">' + ic('calendar-check') + '</span><span class="ft-ci__txt"><a class="ft-a ft-a--accent" href="' + u.esc(bh) + '"' + ext(bh) + '>' + u.esc(str(bk.label) || 'Онлайн-запись') + ic('arrow-up-right', null, { cls: 'ft-a__go' }) + '</a></span></li>';
    return out ? '<ul class="ft-contacts">' + out + '</ul>' : '';
  }

  function payHTML(c) {
    var P = c.payments || {};
    if (P.enabled !== true || P.showInFooter === false) return '';
    var methods = (Array.isArray(P.methods) ? P.methods : []).map(str).filter(Boolean);
    return '<div class="ft-pay" data-reveal="up">' +
      '<div class="ft-pay__lead"><span class="ft-pay__ic" aria-hidden="true">' + ic('card', 'ruble') + '</span>' +
        '<div class="ft-pay__txt"><strong>' + u.esc(str(P.title) || 'Онлайн-оплата') + '</strong>' +
        '<span>' + ic('lock-keyhole', 'lock', { cls: 'ft-pay__lock' }) + 'Безопасная оплата через ЮKassa</span></div></div>' +
      (methods.length ? '<ul class="ft-pay__methods" aria-label="Способы оплаты">' + methods.map(function (m) { return '<li class="ft-pay__chip">' + u.esc(m) + '</li>'; }).join('') + '</ul>' : '') +
      '<a class="ft-pay__offer" href="' + u.esc((NH.root || '') + 'offer.html') + '">' + ic('file-text') + '<span>Условия оплаты и возврата</span></a>' +
      '</div>';
  }

  function reqHTML(c) {
    var L = c.legal || {}, brand = c.brand || {};
    var type = str(L.entityType), name = str(L.name), items = [];
    var who = name ? (type && name.toLowerCase().indexOf(type.toLowerCase()) !== 0 ? type + ' ' + name : name) : (type ? type + ' «' + (str(brand.name) || 'Новые Горизонты') + '»' : '');
    function item(label, val, key, html) {
      if (!str(val)) return;
      var ph = isPh(key, val);
      items.push('<span class="ft-req__i' + (ph ? ' ft-req__i--ph' : '') + (/^(inn|ogrn|kpp)$/.test(key) ? ' ft-req__i--nw' : '') + '"' + (ph ? ' title="Заполните в админ-панели: Юр. информация"' : '') + '>' +
        (label ? '<span class="ft-req__k">' + label + '</span>&nbsp;' : '') + (html || u.esc(val)) + '</span>');
    }
    item('', who, 'name', '<b>' + u.esc(who) + '</b>');
    item('ИНН', L.inn, 'inn');
    item(ogrnLabel(c), L.ogrn, 'ogrn');
    if (str(L.kpp) && !isPh('kpp', L.kpp)) item('КПП', L.kpp, 'kpp');
    item('Адрес:', L.address, 'address');
    var mail = validEmail(L.email);
    item('E-mail:', L.email, 'email', mail ? '<a class="ft-a" href="mailto:' + u.esc(mail) + '">' + u.esc(mail) + '</a>' : '');
    if (!items.length) return '';
    return '<section class="ft-req" aria-label="Сведения о владельце сайта"><h2 class="ft-h ft-h--sm">Сведения о владельце сайта</h2>' +
      '<p class="ft-req__list">' + items.join('<span class="ft-req__sep" aria-hidden="true">·</span>') + '</p></section>';
  }

  function notesHTML(c, hasInsta) {
    var L = c.legal || {}, notes = [];
    if (u.get(c, 'payments.enabled', false) === true) {
      notes.push('<p class="ft-note ft-note--offer">Условия оплаты и возврата: <a class="ft-a ft-a--u" href="' + u.esc((NH.root || '') + 'offer.html') + '">договор-оферта</a>.</p>');
    } else if (L.notOffer !== false) {
      notes.push('<p class="ft-note">' + u.esc(NOT_OFFER) + '</p>');
    }
    if (str(L.footerNote)) notes.push('<p class="ft-note">' + u.nl2br(L.footerNote) + '</p>');
    if (str(L.rknNumber)) notes.push('<p class="ft-note">Регистрационный номер в реестре операторов персональных данных: ' + u.esc(L.rknNumber) + '.</p>');
    if (hasInsta) notes.push('<p class="ft-note ft-note--meta">' + u.esc(META_NOTE) + '</p>');
    return notes.length ? '<div class="ft-notes">' + notes.join('') + '</div>' : '';
  }

  /** Большая надпись: буквы поднимаются из-за линии горизонта, ниже отражение в воде. */
  function markHTML(name) {
    var i = 0, words = String(name).split(/\s+/).filter(Boolean);
    var letters = words.map(function (wd) {
      var h = '';
      Array.prototype.forEach.call(wd, function (ch) { h += '<span class="ft-mark__ch" style="--i:' + (i++) + '">' + u.esc(ch) + '</span>'; });
      return '<span class="ft-mark__w">' + h + '</span>';
    }).join('<span class="ft-mark__sp"> </span>');
    return '<div class="ft-mark' + (words.length > 1 ? ' ft-mark--multi' : '') + '" aria-hidden="true" style="--n:' + i + '">' +
      '<div class="ft-mark__clip"><span class="ft-mark__sun"></span><div class="ft-mark__word">' + letters + '</div></div>' +
      '<span class="ft-mark__line"></span>' +
      '<div class="ft-mark__refl"><div class="ft-mark__word">' + letters + '</div></div>' +
      '</div>';
  }

  /* ---------- Отрисовка ---------- */
  function render(data, ctx) {
    data = data || {};
    ctx = ctx || {};
    var c = ctx.content || (NH.store && NH.store.content) || NH.DEFAULTS || {};
    if (typeof ctx.link !== 'function') ctx.link = function (h) { return (NH.page === 'home' ? '' : (NH.root || '') + 'index.html') + h; };
    var brand = c.brand || {}, ct = c.contacts || {}, L = c.legal || {};
    var nav = Array.isArray(ctx.nav) ? ctx.nav : [];
    if (!nav.length && NH.page !== 'home') nav = navFromContent(c, ctx);   // на юр. страницах модули секций не загружены
    var soc = socials(c), hasInsta = soc.some(function (s) { return s.type === 'instagram'; });
    var slogan = str(data.text) || str(brand.slogan);
    var phones = (Array.isArray(ct.phones) ? ct.phones : []).filter(function (p) { return p && u.digits(p.number).length >= 10; });
    var leadHref = NH.lead ? '#lead' : ctx.link('#contacts');
    var cur = currentFile();

    // бренд
    var brandCol = '<div class="ft-brand" data-reveal="up">' + logoHTML(c, ctx) +
      (slogan ? '<p class="ft-slogan">' + u.esc(slogan) + '</p>' : '') +
      '<div class="ft-cta">' +
        '<a class="btn btn--primary btn--sm ft-cta__btn" href="' + u.esc(leadHref) + '">' + ic('send') + '<span>Контакты</span></a>' +
        (phones[0] ? '<a class="ft-cta__tel" href="' + u.esc(u.phoneHref(phones[0].number)) + '">' + u.esc(u.formatPhone(phones[0].number)) + '</a>' : '') +
      '</div>' +
      (soc.length ? '<ul class="ft-socials" aria-label="Мессенджеры и соцсети">' + soc.map(function (s) {
        return '<li><a class="ft-soc ft-soc--' + s.type + '" href="' + u.esc(s.href) + '"' + ext(s.href) + '>' +
          '<span class="ft-soc__ic" aria-hidden="true">' + ic(s.icon) + '</span><span>' + u.esc(s.label) + '</span></a></li>';
      }).join('') + '</ul>' : '') +
      '</div>';

    // колонки
    var navCol = nav.length ? '<nav class="ft-col ft-col--nav" aria-labelledby="ft-h-nav" data-reveal="up" data-reveal-delay="60"><h2 class="ft-h" id="ft-h-nav">Разделы</h2><ul class="ft-list">' +
      nav.map(function (n) { return '<li><a class="ft-a ft-a--nav" href="' + u.esc(n.href) + '">' + u.esc(n.title) + '</a></li>'; }).join('') + '</ul></nav>' : '';
    var cts = contactsHTML(c, ctx);
    var ctCol = cts ? '<div class="ft-col ft-col--contacts" data-reveal="up" data-reveal-delay="120"><h2 class="ft-h">Контакты</h2>' + cts + '</div>' : '';
    var dl = docs(c);
    var docCol = '<div class="ft-col ft-col--docs" data-reveal="up" data-reveal-delay="180"><h2 class="ft-h">Документы</h2>' +
      (dl.length ? '<ul class="ft-list ft-list--docs">' + dl.map(function (x) {
        var here = x.file && cur === x.file;
        return '<li><a class="ft-a ft-a--doc" href="' + u.esc(u.safeHref(x.href)) + '"' + (here ? ' aria-current="page"' : '') + '>' + u.esc(x.title) + '</a></li>';
      }).join('') + '</ul>' : '') +
      '</div>';

    // низ
    var year = new Date().getFullYear(), since = parseInt(brand.since, 10);
    var years = since && since < year ? since + '–' + year : String(year);
    var dev = data.developer || {}, devText = str(dev.text), devUrl = str(dev.url) ? u.safeHref(dev.url) : '';
    var age = str(L.ageMark);
    var bottom = '<div class="ft-bottom">' +
      '<div class="ft-bottom__start">' +
        (age ? '<span class="ft-age" role="img" aria-label="Возрастная категория ' + u.esc(age) + '">' + u.esc(age) + '</span>' : '') +
        '<p class="ft-copy">© ' + years + ' ' + u.esc(str(brand.name) || 'Новые Горизонты') + '. Все права защищены.</p>' +
      '</div>' +
      (devText ? '<p class="ft-dev">' + (devUrl && devUrl !== '#' ? '<a class="ft-a" href="' + u.esc(devUrl) + '"' + ext(devUrl) + '>' + u.esc(devText) + '</a>' : u.esc(devText)) + '</p>' : '') +
      '</div>';

    return '<div class="ft-aura" aria-hidden="true"></div>' +
      '<div class="container ft-wrap">' +
        '<span class="ft-topline" aria-hidden="true"></span>' +
        '<div class="ft-top ft-top--s' + [navCol, ctCol, docCol].filter(Boolean).length + '">' + brandCol + navCol + ctCol + docCol + '</div>' +
        payHTML(c) +
        '<div class="ft-legal">' + reqHTML(c) + notesHTML(c, hasInsta) + '</div>' +
        bottom +
      '</div>' +
      markHTML(str(brand.name) || 'Новые Горизонты');
  }

  /* ---------- Поведение ---------- */
  function sig(c) {
    // то, от чего зависит подвал, но что не входит в «глобальную» подпись движка
    return JSON.stringify([c.payments, u.get(c, 'legal.kpp', ''), u.get(c, 'legal.rknNumber', ''), u.get(c, 'legal.docs', null),
      NH.render && NH.render.nav ? NH.render.nav(c).map(function (n) { return n.title + n.href; }) : '']);
  }

  function mount(el, data, ctx) {
    var offs = [], ro = null, raf = 0;
    function add(f) { if (typeof f === 'function') offs.push(f); }
    var mark = el.querySelector('.ft-mark');

    // подгонка надписи под ширину
    function fit() {
      raf = 0;
      if (!mark) return;
      var word = mark.querySelector('.ft-mark__clip .ft-mark__word');
      if (!word) return;
      var cs = getComputedStyle(mark), avail = mark.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      if (avail <= 0) return;
      mark.style.setProperty('--ft-fs', '100px');
      var wd = word.getBoundingClientRect().width;
      if (!wd) return;
      var fs = Math.max(28, Math.min(300, avail / wd * 100 * 0.995));
      mark.style.setProperty('--ft-fs', fs.toFixed(2) + 'px');
      mark.classList.add('is-fit');
    }
    function schedule() { if (!raf) raf = w.requestAnimationFrame(fit); }
    if (mark) {
      fit();
      if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (el.contains(mark)) schedule(); });
      if ('ResizeObserver' in w) { ro = new ResizeObserver(schedule); ro.observe(mark); }
      else add(u.on(w, 'resize', u.debounce(schedule, 120)));
      mark.classList.add('is-armed');
      add(u.inView(mark, function () { mark.classList.add('is-in'); }, { threshold: 0.2, rootMargin: '0px' }));
      add(u.inView(mark, function (en) { mark.classList.toggle('is-live', !!en.isIntersecting); }, { once: false, both: true, rootMargin: '40px 0px' }));
      // отсвет за курсором (только мышь)
      if (NH.motion === 'full' && !u.isTouch()) {
        add(u.on(mark, 'pointermove', u.rafThrottle(function (e) {
          var r = mark.getBoundingClientRect(); if (!r.width) return;
          mark.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
          mark.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
        })));
        add(u.on(mark, 'pointerleave', function () { mark.style.removeProperty('--mx'); mark.style.removeProperty('--my'); }));
      }
    }

    // «Настройки cookie»: если модуль cookie не загружен, ведём на страницу политики
    add(u.delegate(el, 'click', '[data-cookie-settings]', function (e) {
      if (NH.cookies && typeof NH.cookies.open === 'function') return;
      e.preventDefault();
      w.location.href = (NH.root || '') + 'cookies.html';
    }));

    // предпросмотр: перерисовать подвал, если изменилось то, что движок не отслеживает
    if (NH.isPreview && NH.render && NH.render.section) {
      var s0 = sig((ctx && ctx.content) || NH.store.content || {});
      add(NH.on('preview', function (c) {
        if (sig(c || {}) !== s0) setTimeout(function () { NH.render.section('footer'); }, 0);
      }));
    }

    return function cleanup() {
      if (raf) w.cancelAnimationFrame(raf);
      if (ro) { try { ro.disconnect(); } catch (e) { /* noop */ } }
      offs.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
      offs = [];
    };
  }

  NH.sections.footer = { render: render, mount: mount };
})(window, document, window.NH);

;
/* =========================================================================
   Новые Горизонты · новогодний режим (владелец: newyear)

   NH.ny = { init(c), update(c), on(o), off(o), toggle(o), isOn(),
             fireworks(n), celebrate() }
   • Кнопки-переключатели: любые [data-ny-toggle] (шапка рисует .ny-toggle,
     этот модуль добавляет к ней анимацию: ёлочка, огоньки, «снежный шар»).
   • Включение: волна инея и залп от кнопки (NH.fx.confetti, если есть),
     снегопад на canvas (3 слоя глубины, ветер от мыши и прокрутки, снег
     ложится сугробом над подвалом), гирлянда под шапкой (3 программы
     мигания), шарики на нитках, шапка Деда Мороза на .site-logo, сосульки
     по верхнему краю секций, праздничный сдвиг акцентных цветов,
     плашка обратного отсчёта (сворачивается; клик = салют), поздравление,
     салют в полночь, тихие колокольчики (только после действия гостя и
     только если content.newyear.sound).
   • Состояние: localStorage 'nh:ny' ('1|время' / '0|время'), по умолчанию
     content.newyear.defaultOn. В предпросмотре: postMessage {type:'nh:ny', on}
     без сохранения. Мягкое предложение включить в даты suggestFrom–suggestTo
     (раз за сеанс).
   • Уважает NH.motion: 'off' = только статичное оформление, 'soft' = редкий
     медленный снег без салюта и вспышек. Canvas: DPR ≤ 1.25 (1 на телефоне),
     пауза при скрытой вкладке, адаптивное число снежинок. Выключение
     убирает всё: элементы, слушатели, таймеры, циклы анимации.
   ========================================================================= */
(function (w, d, NH) {
  'use strict';
  if (!NH || !NH.u) return;
  var u = NH.u;
  var html = d.documentElement;

  var LS_KEY = 'nh:ny', LS_SOUND = 'nh:ny-sound';
  var SS_SUGGEST = 'nh:ny-suggest', SS_GREET = 'nh:ny-greet', SS_FOLD = 'nh:ny-fold', SS_PARTY = 'nh:ny-party';
  var STORE_TTL = 75 * 864e5;         // «включено» помнится 75 дней (вне праздничных дат)
  var PARTY_DAYS = 21;                // сколько дней после полуночи показывать «С Новым годом!»
  var COLORS = ['#ffd36b', '#ff5a72', '#6df2b0', '#8fe8ff', '#c9b2ff', '#ffffff'];
  var TIP_ON = 'Выключить новогодний режим', TIP_OFF = 'Включить новогодний режим';

  var cfg = norm(null);
  var state = false, inited = false, readyFired = false, previewForced = null;
  var live = {};                      // активные части: id → { sig, destroy }
  var api = { snow: null, drift: null, cd: null };
  var leaveT = 0, enterT = 0;

  NH.on('ready', function () { readyFired = true; });

  /* ---------- Вспомогательные ---------- */
  function noop() {}
  function safe(label, fn) { try { return fn(); } catch (e) { console.error('[NH.ny] ' + label, e); } }
  function motion() { return NH.motion === 'off' || NH.motion === 'soft' ? NH.motion : 'full'; }
  function mobile() { return w.innerWidth < 768; }
  function ic(name, opts) { try { return NH.icon ? NH.icon(name, opts) : ''; } catch (e) { return ''; } }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }
  function ratio() { return Math.min(w.devicePixelRatio || 1, mobile() ? 1 : 1.25); }
  function vw() { return w.innerWidth || html.clientWidth || 1; }
  function vh() { return w.innerHeight || html.clientHeight || 1; }
  function raf(fn) { return w.requestAnimationFrame(fn); }
  function whenReady(fn) {
    if (readyFired || NH.isPreview) { fn(); return noop; }
    var off = NH.on('ready', function () { off(); fn(); });
    return off;
  }
  function visible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh() && r.right > 0 && r.left < vw();
  }
  function centerOf(el) {
    if (visible(el)) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    var t = toggleEl();
    if (t && t !== el) return centerOf(t);
    return { x: vw() - 70, y: 38 };
  }
  function toggleEl() {
    var list = u.qsa('[data-ny-toggle]');
    for (var i = 0; i < list.length; i++) if (visible(list[i])) return list[i];
    return null;
  }
  function modalOpen() { return !!d.querySelector('.nh-modal'); }

  /* ---------- Настройки ---------- */
  function norm(c) {
    var n = (c && u.isObj(c.newyear)) ? c.newyear : ((NH.DEFAULTS && NH.DEFAULTS.newyear) || {});
    var snow = n.snow === false ? 'off' : String(n.snow == null ? 'normal' : n.snow);
    if (snow === 'none') snow = 'off';
    if (['off', 'light', 'normal', 'blizzard'].indexOf(snow) < 0) snow = 'normal';
    return {
      showToggle: n.showToggle !== false,
      autoSuggest: n.autoSuggest !== false,
      suggestFrom: String(n.suggestFrom || '12-01'),
      suggestTo: String(n.suggestTo || '01-14'),
      defaultOn: !!n.defaultOn,
      countdownTo: String(n.countdownTo || '').trim(),
      greeting: String(n.greeting == null ? '' : n.greeting).trim(),
      snow: snow,
      garland: n.garland !== false,
      ornaments: n.ornaments !== false,
      fireworks: n.fireworks !== false,
      sound: !!n.sound
    };
  }

  function parseMD(s) { var m = /^(\d{1,2})-(\d{1,2})$/.exec(String(s || '').trim()); return m ? (+m[1]) * 100 + (+m[2]) : null; }
  function inWindow() {
    var a = parseMD(cfg.suggestFrom), b = parseMD(cfg.suggestTo);
    if (a == null || b == null) return false;
    var n = new Date(), x = (n.getMonth() + 1) * 100 + n.getDate();
    return a <= b ? (x >= a && x <= b) : (x >= a || x <= b);
  }
  /** Цель отсчёта: { at: ms, year } или null. */
  function target() {
    var s = cfg.countdownTo;
    if (!s) return null;
    var dt = u.parseDate(s);
    if (!dt || isNaN(+dt)) return null;
    var m = /^(\d{4})/.exec(s);
    return { at: +dt, year: m ? +m[1] : dt.getFullYear() };
  }

  /* ---------- Состояние и его хранение ---------- */
  function stored() {
    var v = u.ls.get(LS_KEY, null);
    if (v == null) return null;
    var p = String(v).split('|');
    if (p[0] !== '1' && p[0] !== '0') return null;
    var on = p[0] === '1', at = +p[1] || 0;
    if (on && at && Date.now() - at > STORE_TTL && !inWindow()) return null;
    return on;
  }
  function remember(on) { if (!NH.isPreview) u.ls.set(LS_KEY, (on ? '1' : '0') + '|' + Date.now()); }
  function wanted() {
    if (NH.isPreview) return previewForced != null ? previewForced : cfg.defaultOn;
    if (!cfg.showToggle) return cfg.defaultOn;
    var s = stored();
    return s == null ? cfg.defaultOn : s;
  }

  function set(on, opts) {
    opts = opts || {};
    on = !!on;
    if (opts.persist) remember(on);
    if (on === state) { reconcile(); sync(); return; }
    state = on;
    clearTimeout(leaveT);
    if (on) enable(opts); else disable(opts);
    sync();
    NH.emit('ny', { on: on });
  }

  function enable(opts) {
    closeSuggest();
    html.classList.remove('ny-leaving');
    html.classList.add('ny-on');
    if (api.snow) api.snow.thaw();
    var fancy = !!opts.user && motion() === 'full';
    if (opts.user) {
      html.classList.add('ny-enter');
      clearTimeout(enterT);
      enterT = setTimeout(function () { html.classList.remove('ny-enter'); }, 2600);
    }
    reconcile({ intro: !!opts.user });
    if (opts.user) {
      var o = centerOf(opts.origin);
      if (fancy) {
        if (api.snow) { api.snow.ring(o.x, o.y); api.snow.burst(o.x, o.y, mobile() ? 18 : 32); }
        else FW.spark(o.x, o.y, mobile() ? 18 : 32);
      }
      Sound.chime();
      setTimeout(function () { if (state) greet(); }, fancy ? 650 : 150);
    } else {
      greetOnce();
    }
  }

  function disable(opts) {
    closeGreet();
    if (opts.user && motion() !== 'off') {
      html.classList.add('ny-leaving');
      if (api.snow) api.snow.melt();
      leaveT = setTimeout(finishOff, 700);
    } else finishOff();
  }
  function finishOff() {
    clearTimeout(leaveT);
    clearTimeout(enterT);
    reconcile();
    FW.kill();
    html.classList.remove('ny-on', 'ny-leaving', 'ny-enter');
  }

  /* ---------- Кнопки-переключатели ---------- */
  function enhance(btn) {
    if (btn.getAttribute('data-ny-ready') === '1') return;
    btn.setAttribute('data-ny-ready', '1');
    if (!btn.classList.contains('ny-toggle')) return;
    if (!btn.querySelector('svg')) btn.insertAdjacentHTML('afterbegin', ic('tree'));
    var snow = '';
    for (var i = 0; i < 7; i++) snow += '<i></i>';
    btn.insertAdjacentHTML('afterbegin', '<span class="ny-toggle__ring" aria-hidden="true"></span><span class="ny-toggle__globe" aria-hidden="true">' + snow + '</span>');
    btn.insertAdjacentHTML('beforeend', '<span class="ny-toggle__lights" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="ny-toggle__star" aria-hidden="true"></span>');
  }
  function attr(el, k, v) { if (el.getAttribute(k) !== v) el.setAttribute(k, v); }
  function sync() {
    u.qsa('[data-ny-toggle]').forEach(function (b) {
      enhance(b);
      attr(b, 'aria-pressed', state ? 'true' : 'false');
      attr(b, 'data-ny-tip', state ? TIP_ON : TIP_OFF);
      if (b.classList.contains('is-on') !== state) b.classList.toggle('is-on', state);
    });
  }

  /* ---------- Части эффекта (собираются и разбираются по подписи) ---------- */
  function warmTint() {
    // ледяной акцент → тёплый «золотой» второй акцент; тёплые темы не трогаем
    var rgb = String(w.getComputedStyle(html).getPropertyValue('--accent-rgb') || '').split(',').map(function (x) { return +x; });
    if (rgb.length !== 3 || rgb.some(isNaN)) return false;
    var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0;
    if (mx === mn) return false;
    var dd = mx - mn;
    if (mx === r) h = ((g - b) / dd) % 6; else if (mx === g) h = (b - r) / dd + 2; else h = (r - g) / dd + 4;
    h = (h * 60 + 360) % 360;
    return h > 140 && h < 290;
  }

  var PARTS = [
    { id: 'look',
      sig: function () { return 'l' + cfg.ornaments + warmTint(); },
      make: function () {
        html.classList.toggle('ny-orn', cfg.ornaments);
        html.classList.toggle('ny-warm', warmTint());
        return function () { html.classList.remove('ny-orn', 'ny-warm'); };
      } },
    { id: 'snow',
      sig: function () { return motion() !== 'off' && cfg.snow !== 'off' ? cfg.snow + motion() : null; },
      make: function (o) { return makeSnow(o); } },
    { id: 'garland',
      sig: function () { return cfg.garland ? 'g' + cfg.ornaments + motion() : null; },
      make: function () { return makeGarland(); } },
    { id: 'decor',
      sig: function () { return cfg.ornaments ? 'd' : null; },
      make: function () { return makeDecor(); } },
    { id: 'countdown',
      sig: function () {
        var T = target();
        if (!T || Date.now() > T.at + PARTY_DAYS * 864e5) return null;
        return [cfg.countdownTo, cfg.fireworks, cfg.sound, motion()].join('|');
      },
      make: function () { return makeCountdown(); } }
  ];

  function reconcile(opts) {
    PARTS.forEach(function (p) {
      var want = state ? safe('sig ' + p.id, p.sig) : null;
      if (want === undefined) want = null;
      var cur = live[p.id];
      if (cur && cur.sig === want) return;
      if (cur) { delete live[p.id]; safe('stop ' + p.id, cur.destroy); }
      if (want != null) {
        var stop = safe('start ' + p.id, function () { return p.make(opts || {}); });
        live[p.id] = { sig: want, destroy: typeof stop === 'function' ? stop : noop };
      }
    });
  }

  /* =======================================================================
     Снегопад (canvas)
     ======================================================================= */
  var SNOW = {
    light: { n: 70, wind: 10, speed: .9 },
    normal: { n: 140, wind: 20, speed: 1 },
    blizzard: { n: 300, wind: 85, speed: 1.55 }
  };
  var LAYERS = [
    { z: .36, r: [.9, 1.7], v: [16, 30], a: [.38, .62], share: .52 },
    { z: .68, r: [1.4, 2.5], v: [30, 52], a: [.55, .85], share: .33 },
    { z: 1, r: [2.5, 4.4], v: [54, 88], a: [.75, .98], share: .15, crystal: .55 }
  ];
  var sprites = null;
  function makeSprites() {
    if (sprites) return sprites;
    var s = 64, dot = d.createElement('canvas');
    dot.width = dot.height = s;
    var g = dot.getContext('2d'), gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(.32, 'rgba(255,255,255,.9)');
    gr.addColorStop(.62, 'rgba(220,240,255,.28)');
    gr.addColorStop(1, 'rgba(220,240,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    var cr = d.createElement('canvas');
    cr.width = cr.height = s;
    var c = cr.getContext('2d');
    c.translate(s / 2, s / 2);
    c.strokeStyle = 'rgba(255,255,255,.96)'; c.lineCap = 'round'; c.lineWidth = 3;
    c.shadowColor = 'rgba(190,235,255,.95)'; c.shadowBlur = 5;
    for (var i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(0, 0); c.lineTo(0, -25);
      c.moveTo(0, -11); c.lineTo(-7, -18); c.moveTo(0, -11); c.lineTo(7, -18);
      c.moveTo(0, -18); c.lineTo(-4.5, -23); c.moveTo(0, -18); c.lineTo(4.5, -23);
      c.stroke();
      c.rotate(Math.PI / 3);
    }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 3.2, 0, 6.283); c.fill();
    sprites = { dot: dot, crystal: cr };
    return sprites;
  }

  function makeSnow(opts) {
    var cv = d.createElement('canvas');
    cv.className = 'ny-snow';
    cv.setAttribute('aria-hidden', 'true');
    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return noop;
    d.body.appendChild(cv);
    var S = makeSprites();
    var soft = motion() === 'soft';
    var I = SNOW[cfg.snow] || SNOW.normal;
    var W = 0, H = 0, R = 1, flakes = [], goal = 0, perf = 1, frameId = 0, last = 0, t = 0, alive = true, melting = false;
    var wind = I.wind * .5, lastSY = w.pageYOffset || 0, acc = 0, cnt = 0, fade = 0;
    var mouse = { x: -1e4, y: -1e4, vx: 0, vy: 0, on: false, t: 0 };
    var rings = [], accent = String(w.getComputedStyle(html).getPropertyValue('--accent-rgb') || '').trim() || '56,225,255';
    var offs = [];

    function pickLayer(big) {
      if (big) return Math.random() < .55 ? LAYERS[1] : LAYERS[2];
      var x = Math.random();
      return x < LAYERS[0].share ? LAYERS[0] : (x < LAYERS[0].share + LAYERS[1].share ? LAYERS[1] : LAYERS[2]);
    }
    function spawn(f, where, big) {
      var L = pickLayer(big);
      f.z = L.z; f.r = rnd(L.r[0], L.r[1]); f.v = rnd(L.v[0], L.v[1]) * I.speed * (soft ? .6 : 1); f.a = rnd(L.a[0], L.a[1]);
      f.ph = Math.random() * 6.283; f.fr = rnd(.35, 1.4); f.amp = rnd(5, 20) * L.z * (soft ? .5 : 1);
      f.crystal = !!L.crystal && Math.random() < L.crystal; f.rot = Math.random() * 6.283; f.vr = rnd(-1.2, 1.2);
      f.vx = 0; f.vy = 0; f.land = rnd(0, 1);
      f.x = rnd(-40, W + 40);
      if (where === 'top') f.y = rnd(-30, -6);
      else if (where === 'above') f.y = -rnd(6, H * .9);
      else f.y = rnd(0, H);
      return f;
    }
    function computeGoal() {
      var n = I.n * u.clamp(Math.sqrt((W * H) / (1440 * 900)), .6, 1.35);
      n *= mobile() ? .58 : .82;
      if (soft) n *= .35;
      return Math.max(12, Math.round(Math.min(n * perf, mobile() ? 160 : 340)));
    }
    function resize() {
      var nw = vw(), nh = vh();
      R = ratio();
      if (nw === W && nh === H && cv.width === Math.round(nw * R)) return;
      W = nw; H = nh;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      goal = computeGoal();
    }
    resize();
    // стартовая порция: часть уже в кадре, часть сыплется сверху
    for (var i = 0; i < goal; i++) flakes.push(spawn({}, opts.intro && Math.random() < .35 ? 'above' : 'in'));

    function draw() {
      ctx.setTransform(R, 0, 0, R, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var i, f, s;
      for (i = 0; i < rings.length; i++) {
        var g = rings[i], q = g.life / g.max, e = 1 - Math.pow(1 - q, 3), rad = 10 + e * g.r, al = Math.pow(1 - q, 1.6);
        ctx.beginPath(); ctx.arc(g.x, g.y, rad, 0, 6.283);
        ctx.globalAlpha = al * .1; ctx.lineWidth = 70; ctx.strokeStyle = 'rgb(' + accent + ')'; ctx.stroke();
        ctx.globalAlpha = al * .2; ctx.lineWidth = 18; ctx.strokeStyle = '#e8f8ff'; ctx.stroke();
        ctx.globalAlpha = al * .7; ctx.lineWidth = 1.6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      }
      for (i = 0; i < flakes.length; i++) {
        f = flakes[i];
        if (f.crystal || f.y < -20 || f.y > H + 20) continue;
        ctx.globalAlpha = f.a * fade;
        s = f.r * 2.7;
        ctx.drawImage(S.dot, f.x - s / 2, f.y - s / 2, s, s);
      }
      for (i = 0; i < flakes.length; i++) {
        f = flakes[i];
        if (!f.crystal || f.y < -20 || f.y > H + 20) continue;
        var c = Math.cos(f.rot) * R, sn = Math.sin(f.rot) * R;
        ctx.setTransform(c, sn, -sn, c, f.x * R, f.y * R);
        ctx.globalAlpha = f.a * fade;
        s = f.r * 4.4;
        ctx.drawImage(S.crystal, -s / 2, -s / 2, s, s);
      }
      ctx.setTransform(R, 0, 0, R, 0, 0);
      ctx.globalAlpha = 1;
    }

    function step(now) {
      frameId = 0;
      if (!alive) return;
      if (last && now - last < 32) { schedule(); return; }
      var raw = last ? Math.min(.25, (now - last) / 1000) : .016, dt = Math.min(.05, raw);
      last = now; t += dt;
      acc += raw; cnt++;
      if (cnt >= 90) {            // адаптивность: медленные кадры → меньше снежинок
        if (acc / cnt > .045 && perf > .35) { perf *= .75; goal = computeGoal(); }
        acc = 0; cnt = 0;
      }
      fade = melting ? Math.max(0, fade - dt * 1.8) : Math.min(1, fade + dt * .9);
      if (html.classList.contains('nh-menu-open')) { schedule(); return; }

      // ветер: порывы + положение мыши
      var gust = Math.sin(t * .23) * .55 + Math.sin(t * .071 + 1.3) * .8 + Math.sin(t * .53 + 4) * .25;
      var wt = I.wind * (.4 + .6 * gust) + (cfg.snow === 'blizzard' ? I.wind * .5 : 0) + (mouse.on && !soft ? (mouse.x / W - .5) * 50 : 0);
      wind += (wt - wind) * Math.min(1, dt * 1.1);
      var k = Math.pow(.04, dt);
      mouse.vx *= k; mouse.vy *= k;
      if (mouse.on && now - mouse.t > 2500) mouse.on = false;

      // прокрутка: снежинки «стоят» в пространстве, ближние смещаются сильнее
      var sy = w.pageYOffset || 0, dsy = sy - lastSY;
      lastSY = sy;
      if (Math.abs(dsy) > 500) dsy = 0;
      var par = soft ? 0 : .42;

      // линия сугроба (верх сугроба над подвалом) в координатах экрана
      var pileY = api.drift ? api.drift.line(sy) : -1;

      for (var ri = rings.length - 1; ri >= 0; ri--) {
        var rg = rings[ri];
        rg.life += raw;   // волна живёт по реальным часам даже на медленном устройстве
        if (rg.life >= rg.max) { rings.splice(ri, 1); continue; }
        var rr = 10 + (1 - Math.pow(1 - rg.life / rg.max, 3)) * rg.r;
        // иней: на кромке волны рождаются снежинки и разлетаются наружу
        for (var rk = 0; rk < 2 && flakes.length < goal * 1.6; rk++) {
          var an = Math.random() * 6.283, nf = spawn({}, 'in', true);
          nf.x = rg.x + Math.cos(an) * rr; nf.y = rg.y + Math.sin(an) * rr;
          nf.vx = Math.cos(an) * rnd(40, 140); nf.vy = Math.sin(an) * rnd(40, 140);
          flakes.push(nf);
        }
      }
      var drag = Math.exp(-2.4 * dt), R2 = 130 * 130;
      for (var i = flakes.length - 1; i >= 0; i--) {
        var f = flakes[i];
        f.ph += f.fr * dt;
        f.x += (wind * f.z + Math.cos(f.ph) * f.amp * f.fr + f.vx) * dt;
        f.y += (f.v + f.vy) * dt - dsy * f.z * par;
        if (f.vx !== 0 || f.vy !== 0) {
          f.vx *= drag; f.vy *= drag;
          if (Math.abs(f.vx) < 1 && Math.abs(f.vy) < 1) { f.vx = 0; f.vy = 0; }
        }
        if (f.crystal) f.rot += f.vr * dt;
        if (mouse.on && !soft && f.z > .5) {
          var dx = f.x - mouse.x, dy = f.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            var dd = Math.sqrt(d2) || 1, fall = 1 - dd / 130, kk = fall * dt * 5 * f.z;
            f.vx += (dx / dd * 70 + mouse.vx * .4) * kk;
            f.vy += (dy / dd * 45 + mouse.vy * .3) * kk;
          }
        }
        if (f.x > W + 40) f.x -= W + 80; else if (f.x < -40) f.x += W + 80;
        var landed = pileY > 0 && pileY < H + 30 && f.z > .5 && f.vy === 0 && f.y > pileY + f.land * 10 && f.y < pileY + 60;
        if (landed && api.drift) api.drift.land();
        if (f.y > H + 14 || landed) {
          if (flakes.length > goal || melting) { flakes[i] = flakes[flakes.length - 1]; flakes.pop(); }
          else spawn(f, 'top');
        } else if (f.y < -H * 1.2 && dsy > 0) {
          f.y += H * 1.2;      // быстрая прокрутка вниз: не теряем снег
        }
      }
      if (!melting && flakes.length < goal) for (var n = 0; n < 3 && flakes.length < goal; n++) flakes.push(spawn({}, 'top'));

      draw();
      schedule();
    }
    function schedule() { if (alive && !frameId && !d.hidden) frameId = raf(step); }

    var onResize = u.debounce(function () { if (alive) { resize(); } }, 160);
    offs.push(u.on(w, 'resize', onResize));
    offs.push(u.on(d, 'visibilitychange', function () {
      if (d.hidden) { if (frameId) w.cancelAnimationFrame(frameId); frameId = 0; }
      else { last = 0; lastSY = w.pageYOffset || 0; schedule(); }
    }));
    if (!u.isTouch()) {
      offs.push(u.on(w, 'pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        var now = performance.now(), dtm = Math.max(8, now - (mouse.t || now - 16));
        if (mouse.on) {
          mouse.vx = u.clamp((e.clientX - mouse.x) / dtm * 1000, -1600, 1600);
          mouse.vy = u.clamp((e.clientY - mouse.y) / dtm * 1000, -1600, 1600);
        }
        mouse.x = e.clientX; mouse.y = e.clientY; mouse.t = now; mouse.on = true;
      }, { passive: true }));
      offs.push(u.on(d, 'mouseleave', function () { mouse.on = false; }));
    }

    raf(function () { cv.classList.add('is-in'); });
    schedule();

    api.snow = {
      burst: function (x, y, n) {
        for (var i = 0; i < n; i++) {
          var f = spawn({}, 'in', true), ang = Math.random() * 6.283, sp = rnd(220, 680);
          f.x = x; f.y = y;
          f.vx = Math.cos(ang) * sp; f.vy = Math.sin(ang) * sp * .85 - 90;
          f.a = Math.min(1, f.a + .15);
          flakes.push(f);
        }
        schedule();
      },
      ring: function (x, y) {
        if (soft) return;
        var r = Math.sqrt(Math.pow(Math.max(x, W - x), 2) + Math.pow(Math.max(y, H - y), 2)) + 60;
        rings.push({ x: x, y: y, r: r, life: 0, max: 1.5 });
        schedule();
      },
      melt: function () { melting = true; },
      thaw: function () { melting = false; schedule(); }
    };

    return function () {
      alive = false;
      if (frameId) w.cancelAnimationFrame(frameId);
      frameId = 0;
      offs.forEach(function (f) { f(); });
      offs = []; flakes = [];
      cv.remove();
      api.snow = null;
    };
  }

  /* =======================================================================
     Салют, искры и «волна инея» (canvas по требованию)
     ======================================================================= */
  var FW = (function () {
    var cv = null, ctx = null, W = 0, H = 0, R = 1, frameId = 0, last = 0, idle = 0;
    var parts = [], rockets = [], timers = [], tint = {}, offVis = null, offRes = null;
    var GRAV = 150, RISE = 640;    // гравитация искр и торможение ракеты, px/с²

    function sprite(color) {
      if (tint[color]) return tint[color];
      var s = 32, c = d.createElement('canvas');
      c.width = c.height = s;
      var g = c.getContext('2d'), gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(.22, color);
      gr.addColorStop(.5, color.replace(/^#(..)(..)(..)$/, function (m, a, b, cc) { return 'rgba(' + parseInt(a, 16) + ',' + parseInt(b, 16) + ',' + parseInt(cc, 16) + ',.35)'; }));
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
      tint[color] = c;
      return c;
    }
    function size() {
      W = vw(); H = vh(); R = ratio();
      if (!cv) return;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
    }
    function ensure() {
      if (cv) return true;
      cv = d.createElement('canvas');
      cv.className = 'ny-fw';
      cv.setAttribute('aria-hidden', 'true');
      ctx = cv.getContext && cv.getContext('2d');
      if (!ctx) { cv = null; return false; }
      d.body.appendChild(cv);
      size();
      offRes = u.on(w, 'resize', u.debounce(function () { if (cv) size(); }, 160));
      offVis = u.on(d, 'visibilitychange', function () {
        if (d.hidden) { if (frameId) w.cancelAnimationFrame(frameId); frameId = 0; }
        else { last = 0; go(); }
      });
      return true;
    }
    function cap() { return mobile() ? 520 : 1100; }
    function go() { if (cv && !frameId && !d.hidden) frameId = raf(frame); }

    function explode(x, y, color) {
      var room = cap() - parts.length;
      if (room < 20) return;
      var kind = pick(['peony', 'peony', 'ring', 'willow', 'glitter']);
      var n = Math.min(room, Math.round((mobile() ? 46 : 80) * rnd(.8, 1.2)));
      var c2 = Math.random() < .45 ? pick(COLORS) : color;
      var base = rnd(150, 230) * (mobile() ? .8 : 1);
      for (var i = 0; i < n; i++) {
        var a = (i / n) * 6.283 + rnd(-.05, .05), sp;
        if (kind === 'ring') sp = base * rnd(.95, 1.05);
        else sp = base * Math.pow(Math.random(), .45);
        parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: kind === 'willow' ? rnd(2, 2.8) : rnd(1.1, 1.8),
          drag: kind === 'willow' ? 1.4 : 2.1, g: kind === 'willow' ? .55 : 1, c: i % 3 === 0 ? c2 : color, s: rnd(2.2, 3.6), tw: kind === 'glitter' });
      }
      parts.push({ x: x, y: y, vx: 0, vy: 0, life: 0, max: .28, drag: 0, g: 0, c: '#ffffff', s: 46, flash: true });
      Sound.pop();
    }

    function frame(now) {
      frameId = 0;
      if (!cv) return;
      var dt = last ? Math.min(.05, (now - last) / 1000) : .016;
      last = now;
      ctx.setTransform(R, 0, 0, R, 0, 0);
      // мягкие шлейфы: стираем прошлый кадр не до конца
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,' + (motion() === 'full' ? .26 : .5) + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      var i, p;
      for (i = rockets.length - 1; i >= 0; i--) {
        p = rockets[i];
        p.vy += RISE * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (parts.length < cap()) parts.push({ x: p.x + rnd(-1, 1), y: p.y + 4, vx: rnd(-14, 14), vy: rnd(10, 50), life: 0, max: rnd(.3, .55), drag: 2, g: .4, c: '#ffd9a0', s: 1.8 });
        ctx.globalAlpha = 1;
        ctx.drawImage(sprite(p.c), p.x - 7, p.y - 7, 14, 14);
        if (p.vy >= -40 || p.y <= p.ty) { rockets.splice(i, 1); explode(p.x, p.y, p.c); }
      }
      for (i = parts.length - 1; i >= 0; i--) {
        p = parts[i];
        p.life += dt;
        if (p.life >= p.max) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
        var k = Math.exp(-p.drag * dt);
        p.vx *= k; p.vy = p.vy * k + GRAV * p.g * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        var lf = 1 - p.life / p.max;
        var a = p.flash ? lf * .55 : lf * lf * (p.tw ? (Math.random() < .5 ? 1 : .25) : 1);
        ctx.globalAlpha = a;
        var s = p.flash ? p.s * (1.4 - lf * .4) : p.s * (.6 + lf * .8) * 2.2;
        ctx.drawImage(sprite(p.c), p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      if (!rockets.length && !parts.length && !timers.length) {
        if (++idle > 40) { stop(); return; }
      } else idle = 0;
      go();
    }

    function stop() {
      if (frameId) w.cancelAnimationFrame(frameId);
      frameId = 0;
      if (offVis) offVis(); if (offRes) offRes();
      offVis = offRes = null;
      if (cv) cv.remove();
      cv = ctx = null;
      parts = []; rockets = [];
      idle = 0; last = 0;
    }

    function rocket(x) {
      if (!ensure()) return;
      var tx = x != null ? x : rnd(W * .12, W * .88);
      var ty = rnd(H * .12, H * .42);
      var vy = -Math.sqrt(2 * RISE * (H + 10 - ty)) * rnd(1, 1.04);
      rockets.push({ x: tx + rnd(-30, 30), y: H + 10, vx: rnd(-30, 30), vy: vy, ty: ty, c: pick(COLORS.slice(0, 5)) });
      go();
    }

    return {
      /** Залп: n ракет за spanMs; fromX (необязательно) — ближайшая к месту клика. */
      show: function (n, spanMs, fromX) {
        if (motion() !== 'full' || !ensure()) return;
        n = Math.max(1, Math.min(n || 4, 24));
        for (var i = 0; i < n; i++) {
          (function (i) {
            var id = setTimeout(function () {
              timers.splice(timers.indexOf(id), 1);
              rocket(i === 0 && fromX != null ? fromX : null);
            }, i === 0 ? 0 : rnd(0, spanMs || 1200));
            timers.push(id);
          })(i);
        }
        go();
      },
      spark: function (x, y, n) {
        if (motion() !== 'full' || !ensure()) return;
        for (var i = 0; i < n && parts.length < cap(); i++) {
          var a = Math.random() * 6.283, sp = rnd(80, 420);
          parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, life: 0, max: rnd(.6, 1.3), drag: 2.6, g: .8, c: pick(COLORS), s: rnd(1.6, 3), tw: Math.random() < .3 });
        }
        go();
      },
      kill: function () { timers.forEach(clearTimeout); timers = []; stop(); },
      busy: function () { return !!cv; }
    };
  })();

  /* =======================================================================
     Звук: тихие колокольчики на Web Audio (без файлов), только после
     действия гостя и только если включено в админке.
     ======================================================================= */
  var Sound = (function () {
    var ac = null, master = null, unlocked = false;
    function enabled() { return cfg.sound && u.ls.get(LS_SOUND, '1') !== '0'; }
    function ready() { return enabled() && ac && unlocked && ac.state !== 'closed'; }
    function out() {
      if (master) return master;
      master = ac.createGain();
      master.gain.value = .55;
      var lp = ac.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 7000;
      master.connect(lp); lp.connect(ac.destination);
      return master;
    }
    function bell(freq, at, dur, vol) {
      var t0 = ac.currentTime + (at || 0), o = out();
      [[1, 1], [2.01, .36], [3.02, .16], [4.18, .08], [5.43, .05]].forEach(function (pt) {
        var osc = ac.createOscillator(), g = ac.createGain(), life = dur / (pt[0] * .55 + .45);
        osc.type = 'sine';
        osc.frequency.value = freq * pt[0];
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(vol * pt[1], t0 + .006);
        g.gain.exponentialRampToValueAtTime(.0001, t0 + life);
        osc.connect(g); g.connect(o);
        osc.start(t0); osc.stop(t0 + life + .05);
      });
    }
    var PENTA = [1046.5, 1174.7, 1318.5, 1568, 1760, 2093, 2349.3, 2637];
    return {
      enabled: enabled,
      /** Вызывать только внутри обработчика действия гостя (клик, клавиша). */
      unlock: function () {
        if (!enabled()) return;
        var C = w.AudioContext || w.webkitAudioContext;
        if (!C) return;
        try {
          if (!ac) ac = new C();
          if (ac.state === 'suspended' && ac.resume) ac.resume().catch(noop);
          unlocked = true;
        } catch (e) { ac = null; }
      },
      chime: function (big) {
        if (!ready()) return;
        var notes = big ? [1318.5, 1568, 1975.5, 2637, 1975.5, 2637, 3136] : [1318.5, 1568, 1975.5, 2637];
        bell(659.3, 0, 2.4, .05);
        notes.forEach(function (f, i) { bell(f, .06 + i * .085, 1.5, .045); });
      },
      ding: function (f) { if (ready()) bell(f || pick(PENTA), 0, 1.6, .05); },
      pop: function () { if (ready()) bell(pick(PENTA), 0, 1.1, .03); },
      setOn: function (on) { u.ls.set(LS_SOUND, on ? '1' : '0'); if (!on && ac && ac.suspend) ac.suspend().catch(noop); }
    };
  })();

  /* =======================================================================
     Гирлянда под шапкой + шарики на нитках
     ======================================================================= */
  function makeGarland() {
    var el = null, host = null, mo = null, modeT = 0, mode = 0, pokeT = [];
    var full = motion() === 'full';
    function hostEl() {
      var h = d.getElementById('nh-header');
      return h ? (h.querySelector('.hdr-bar') || h) : null;
    }
    function attach() {
      var hst = hostEl();
      if (!hst) return;
      if (el && el.parentNode === hst) return;
      if (el) el.remove();
      host = hst;
      el = d.createElement('div');
      el.className = 'ny-garland ny-garland--m' + mode;
      el.setAttribute('aria-hidden', 'true');
      host.appendChild(el);
      layout();
      raf(function () { raf(function () { if (el) el.classList.add('is-in'); }); });
    }
    function layout() {
      if (!el || !host) return;
      var W = host.clientWidth || vw(), mob = W < 760;
      var L = mob ? 96 : 148, sag = mob ? 8 : 12, top = 1;
      var n = Math.max(2, Math.round(W / L)), sw = W / n, per = mob ? 3 : 4;
      var rand = u.seeded(77 + n), path = 'M0 ' + top, bulbs = '', k = 0, total = n * per;
      for (var i = 0; i < n; i++) {
        var x0 = i * sw, x1 = x0 + sw;
        path += 'Q' + ((x0 + x1) / 2).toFixed(1) + ' ' + (top + 2 * sag) + ' ' + x1.toFixed(1) + ' ' + top;
        for (var j = 0; j < per; j++) {
          var tt = (j + .5) / per, x = x0 + sw * tt, y = top + 4 * sag * tt * (1 - tt);
          var ang = Math.atan2(4 * sag * (1 - 2 * tt), sw) * 57.3 * .5;
          bulbs += '<i class="ny-bulb ny-bulb--' + (k % 5) + '" style="left:' + x.toFixed(1) + 'px;top:' + y.toFixed(1) + 'px;--rot:' + ang.toFixed(1) +
            'deg;--i:' + k + ';--ri:' + (total - k) + ';--tw:' + (1.3 + rand() * 1.9).toFixed(2) + 's;--dl:-' + (rand() * 3).toFixed(2) + 's"></i>';
          k++;
        }
      }
      var balls = '';
      if (cfg.ornaments && !mob) {
        var spots = [[.022, 44, 0, 3.6], [.978, 70, 1, 4.1]];
        if (W >= 1280) spots.push([.31, 30, 2, 3.2], [.69, 38, 3, 3.9]);
        var BALL = [['#ff5a72', '#a5102f'], ['#ffd36b', '#b8811b'], ['#8fe8ff', '#2a7fa8'], ['#c9b2ff', '#6847c9']];
        spots.forEach(function (s, idx) {
          var bx = Math.round(W * s[0]);
          // шарик висит на проводе: стартуем от его высоты в этой точке
          var pos = (bx % sw) / sw, by = top + 4 * sag * pos * (1 - pos);
          var c = BALL[s[2]];
          balls += '<span class="ny-bauble" style="left:' + bx + 'px;top:' + by.toFixed(1) + 'px;--len:' + s[1] + 'px;--sw:' + s[3] + 's;--c1:' + c[0] + ';--c2:' + c[1] + ';--s:' + (idx < 2 ? 22 : 17) + 'px">' +
            '<span class="ny-bauble__ball" data-ny-ball="' + idx + '"></span></span>';
        });
      }
      var hh = top + 2 * sag + 6;
      el.innerHTML = '<svg class="ny-garland__wire" width="' + W + '" height="' + hh + '" viewBox="0 0 ' + W + ' ' + hh + '" focusable="false"><path d="' + path + '"/></svg>' + bulbs + balls;
      el.style.setProperty('--n', k);
    }
    function poke(ball) {
      var b = ball.parentNode;
      if (!b || b.classList.contains('is-poke')) return;
      b.classList.add('is-poke');
      Sound.ding([1568, 1975.5, 2349.3, 2637][+ball.getAttribute('data-ny-ball') || 0]);
      pokeT.push(setTimeout(function () { b.classList.remove('is-poke'); }, 1500));
    }
    var onOver = function (e) { var b = e.target && e.target.closest ? e.target.closest('[data-ny-ball]') : null; if (b) poke(b); };
    var onResize = u.debounce(layout, 180);

    attach();
    var hdr = d.getElementById('nh-header');
    if (hdr && 'MutationObserver' in w) {
      mo = new MutationObserver(function () { raf(attach); });
      mo.observe(hdr, { childList: true });
    }
    var offs = [u.on(w, 'resize', onResize), u.on(d, 'pointerover', onOver)];
    if (full) {
      modeT = setInterval(function () {
        if (!el || d.hidden) return;
        el.classList.remove('ny-garland--m' + mode);
        mode = (mode + 1) % 3;
        el.classList.add('ny-garland--m' + mode);
      }, 9000);
    }
    return function () {
      if (mo) mo.disconnect();
      clearInterval(modeT);
      pokeT.forEach(clearTimeout);
      offs.forEach(function (f) { f(); });
      if (el) el.remove();
      el = host = null;
    };
  }

  /* =======================================================================
     Сосульки по верхнему краю секций и сугроб над подвалом
     ======================================================================= */
  function makeDecor() {
    var mo = null, drift = null, docBottom = -1, pileH = 0, landed = 0, pile = .38, measureT = 0, pileT = 0, alive = true;
    var rand = u.seeded(2027);
    var observed = [];
    function scan() {
      if (!alive) return;
      var main = d.getElementById('main');
      var secs = main ? u.qsa(':scope > section.nh-section', main) : [];
      secs.forEach(function (s, i) {
        var id = s.getAttribute('data-section') || '';
        var ice = s.querySelector(':scope > .ny-ice');
        if (i === 0 || id === 'hero' || id === 'marquee') { if (ice) ice.remove(); return; }
        if (!ice) {
          ice = d.createElement('div');
          ice.className = 'ny-ice';
          ice.setAttribute('aria-hidden', 'true');
          ice.style.setProperty('--ox', Math.round(rand() * 240) + 'px');
          ice.style.setProperty('--ox2', Math.round(rand() * 170) + 'px');
          ice.style.setProperty('--gd', (rand() * -8).toFixed(2) + 's');
          s.appendChild(ice);
        }
        if (mo && observed.indexOf(s) < 0) { mo.observe(s, { childList: true }); observed.push(s); }
      });
      var lastSec = secs[secs.length - 1];
      if (lastSec && (!drift || drift.parentNode !== lastSec)) {
        if (drift) drift.remove();
        drift = d.createElement('div');
        drift.className = 'ny-drift';
        drift.setAttribute('aria-hidden', 'true');
        drift.innerHTML = '<i class="ny-drift__glint"></i>';
        drift.style.setProperty('--pile', pile.toFixed(3));
        lastSec.appendChild(drift);
        if (mo && observed.indexOf(lastSec) < 0) { mo.observe(lastSec, { childList: true }); observed.push(lastSec); }
      } else if (!lastSec && drift) { drift.remove(); drift = null; }
      measure();
    }
    function measure() {
      if (!drift || !drift.isConnected) { docBottom = -1; return; }
      var r = drift.getBoundingClientRect();
      docBottom = r.bottom + (w.pageYOffset || 0);
      pileH = drift.offsetHeight || 40;
    }
    var schedule = (function () { var q = false; return function () { if (q) return; q = true; raf(function () { q = false; scan(); }); }; })();

    if ('MutationObserver' in w) mo = new MutationObserver(schedule);
    var main = d.getElementById('main');
    if (mo && main) mo.observe(main, { childList: true });
    scan();
    var offs = [u.on(w, 'resize', u.debounce(measure, 200)), NH.on('rendered', schedule)];
    measureT = setInterval(function () { if (!d.hidden) measure(); }, 2500);
    pileT = setInterval(function () {
      if (!drift || d.hidden) return;
      var np = Math.min(1, .38 + landed / 900);
      if (np - pile > .004) { pile = np; drift.style.setProperty('--pile', pile.toFixed(3)); }
    }, 1200);

    api.drift = {
      /** Экранная Y-координата поверхности сугроба (или -1). */
      line: function (sy) { return docBottom < 0 ? -1 : docBottom - sy - pileH * pile * .62; },
      land: function () { landed++; }
    };
    return function () {
      alive = false;
      if (mo) mo.disconnect();
      clearInterval(measureT); clearInterval(pileT);
      offs.forEach(function (f) { f(); });
      u.qsa('.ny-ice').forEach(function (x) { x.remove(); });
      if (drift) drift.remove();
      drift = null; observed = [];
      api.drift = null;
    };
  }

  /* =======================================================================
     Обратный отсчёт: плавающая «пилюля», сворачивается, клик = салют
     ======================================================================= */
  function makeCountdown() {
    var T = target();
    if (!T) return noop;
    var el = d.createElement('div');
    var fw = cfg.fireworks && motion() === 'full';
    var folded = u.ss.get(SS_FOLD, mobile() ? '1' : '0') === '1';
    var mode = '', last = {}, flip = {}, timer = 0, midT = 0, inT = 0, popT = 0, alive = true;
    el.className = 'ny-cd' + (folded ? ' is-folded' : '');
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Обратный отсчёт до Нового года');
    var snd = cfg.sound ? '<button type="button" class="ny-cd__btn ny-cd__snd" data-ny-cd="sound" aria-pressed="' + (Sound.enabled() ? 'true' : 'false') + '" aria-label="Праздничные звуки">' +
      '<span class="ny-cd__ic-on">' + ic('volume') + '</span><span class="ny-cd__ic-off">' + ic('volume-off') + '</span></button>' : '';
    el.innerHTML =
      '<span class="ny-cd__cap" aria-hidden="true"></span>' +
      '<button type="button" class="ny-cd__main" data-ny-cd="main">' +
        '<span class="ny-cd__badge" aria-hidden="true">' + ic('gift') + '<span class="ny-cd__days"></span></span>' +
        '<span class="ny-cd__txt">' +
          '<span class="ny-cd__label">До Нового года</span>' +
          '<span class="ny-cd__time">' +
            '<span class="ny-cd__d"><b data-u="d">0</b><small data-u="dl">дн</small></span>' +
            '<span class="ny-cd__clock"><b data-u="h">00</b><i>:</i><b data-u="m">00</b><i>:</i><b data-u="s">00</b></span>' +
          '</span>' +
          '<span class="ny-cd__year">' + u.esc(String(T.year)) + '</span>' +
          '<span class="visually-hidden">' + (fw ? 'Запустить салют' : 'Показать поздравление') + '</span>' +
        '</span>' +
      '</button>' +
      '<span class="ny-cd__tools">' + snd +
        '<button type="button" class="ny-cd__btn ny-cd__fold" data-ny-cd="fold" aria-label="Свернуть отсчёт" aria-expanded="true">' + ic('chevron-down') + '</button>' +
      '</span>';
    d.body.appendChild(el);
    var mainBtn = el.querySelector('.ny-cd__main'), foldBtn = el.querySelector('.ny-cd__fold');
    var cells = {};
    u.qsa('[data-u]', el).forEach(function (b) { cells[b.getAttribute('data-u')] = b; });
    var daysBadge = el.querySelector('.ny-cd__days'), label = el.querySelector('.ny-cd__label');

    function put(key, val) {
      if (last[key] === val) return;
      var cell = cells[key];
      if (!cell) return;
      cell.textContent = val;
      if (last[key] != null && motion() === 'full' && key !== 'dl') {
        flip[key] = !flip[key];
        cell.classList.remove(flip[key] ? 'is-tick-b' : 'is-tick-a');
        cell.classList.add(flip[key] ? 'is-tick-a' : 'is-tick-b');
      }
      last[key] = val;
    }
    function aria(tl) {
      if (folded) {
        var days = mode === 'count' && tl.d > 0 ? tl.d + ' ' + u.plural(tl.d, ['день', 'дня', 'дней']) + ' до Нового года. ' : '';
        mainBtn.setAttribute('aria-label', days + 'Показать отсчёт');
      } else mainBtn.removeAttribute('aria-label');
      if (foldBtn) {
        foldBtn.setAttribute('aria-expanded', folded ? 'false' : 'true');
        foldBtn.setAttribute('aria-label', folded ? 'Показать отсчёт' : 'Свернуть отсчёт');
      }
    }
    function render(force) {
      var now = Date.now(), tl = u.timeLeft(new Date(T.at));
      var previousDays = daysBadge.textContent;
      var m2 = now >= T.at ? 'party' : 'count';
      if (m2 !== mode) {
        el.classList.toggle('is-party', m2 === 'party');
        label.textContent = m2 === 'party' ? 'С Новым годом!' : 'До Нового года';
        var was = mode;
        mode = m2;
        force = true;
        if (was === 'count' && m2 === 'party') celebrate();
      }
      if (mode === 'count') {
        put('d', String(tl.d)); put('dl', u.plural(tl.d, ['день', 'дня', 'дней']));
        put('h', pad2(tl.h)); put('m', pad2(tl.m)); put('s', pad2(tl.s));
        daysBadge.textContent = tl.d > 0 ? String(tl.d) : '';
      } else daysBadge.textContent = '';
      if (force || daysBadge.textContent !== previousDays) aria(tl);
    }
    function tick() {
      timer = 0;
      if (!alive) return;
      if (!d.hidden) render();
      timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 8);
    }
    function setFold(v) {
      folded = v;
      u.ss.set(SS_FOLD, v ? '1' : '0');
      el.classList.toggle('is-folded', v);
      aria(u.timeLeft(new Date(T.at)));
    }

    var offs = [];
    offs.push(u.delegate(el, 'click', '[data-ny-cd]', function (e, b) {
      var k = b.getAttribute('data-ny-cd');
      if (k === 'fold') { setFold(true); try { mainBtn.focus({ preventScroll: true }); } catch (er) { /* noop */ } return; }
      if (k === 'sound') {
        var on = b.getAttribute('aria-pressed') !== 'true';
        Sound.setOn(on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) { Sound.unlock(); Sound.ding(1975.5); }
        return;
      }
      if (folded) { setFold(false); return; }
      Sound.unlock();
      el.classList.remove('is-pop'); void el.offsetWidth; el.classList.add('is-pop');
      clearTimeout(popT); popT = setTimeout(function () { el.classList.remove('is-pop'); }, 700);
      if (fw) {
        var r = mainBtn.getBoundingClientRect();
        FW.show(mobile() ? 3 : 5, 1100, r.left + r.width / 2);
        Sound.chime();
      } else {
        Sound.chime();
        greet();
      }
    }));

    render(true);
    tick();
    // полночь: салют и поздравление, если вкладка открыта
    var left = T.at - Date.now();
    if (left > 0 && left < 2147000000) midT = setTimeout(function () { render(); }, left + 30);
    // если зашли в первые 10 минут нового года, праздник один раз за сеанс
    if (left <= 0 && left > -6e5 && !u.ss.get(SS_PARTY, '')) whenReady(function () { setTimeout(celebrate, 1500); });
    inT = setTimeout(function () { el.classList.add('is-in'); }, 60);

    api.cd = el;
    return function () {
      alive = false;
      clearTimeout(timer); clearTimeout(midT); clearTimeout(inT); clearTimeout(popT);
      offs.forEach(function (f) { f(); });
      el.remove();
      api.cd = null;
    };
  }

  function celebrate() {
    if (!state) return;
    u.ss.set(SS_PARTY, '1');
    var T = target();
    if (cfg.fireworks && motion() === 'full') FW.show(mobile() ? 8 : 14, 6500);
    Sound.chime(true);
    greet({ title: 'С Новым ' + (T ? T.year + ' ' : '') + 'годом!', text: '' });
  }

  /* =======================================================================
     Поздравление
     ======================================================================= */
  var greetEl = null, greetT = 0, greetOff = [];
  function greet(o) {
    o = o || {};
    var text = o.text != null ? o.text : cfg.greeting;
    var title = o.title || '';
    if (!text && !title) return;
    closeGreet(true);
    u.ss.set(SS_GREET, '1');
    var el = d.createElement('div');
    el.className = 'ny-greet' + (title ? ' ny-greet--party' : '');
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    var words = String(text).split(/\s+/).filter(Boolean).map(function (wd, i) { return '<span class="ny-w" style="--i:' + i + '">' + u.esc(wd) + '</span>'; }).join(' ');
    var lights = '';
    for (var i = 0; i < 11; i++) lights += '<i></i>';
    el.innerHTML = '<div class="ny-greet__card">' +
      '<span class="ny-greet__lights" aria-hidden="true">' + lights + '</span>' +
      '<span class="ny-greet__icon" aria-hidden="true">' + ic(title ? 'party' : 'sparkles') + '</span>' +
      '<p class="ny-greet__body">' +
        (title ? '<strong class="ny-greet__title">' + u.esc(title) + '</strong>' : '<span class="ny-greet__eyebrow">Новогодний режим</span>') +
        (words ? '<span class="ny-greet__text">' + words + '</span>' : '') +
      '</p>' +
      '<button type="button" class="ny-greet__close" aria-label="Закрыть поздравление">' + ic('x') + '</button>' +
      '<span class="ny-greet__bar" aria-hidden="true"></span>' +
      '</div>';
    d.body.appendChild(el);
    greetEl = el;
    var hold = false, ms = title ? 9000 : 7500, started = Date.now(), leftMs = ms;
    el.style.setProperty('--life', ms + 'ms');
    function arm(t) { clearTimeout(greetT); greetT = setTimeout(function () { closeGreet(); }, t); started = Date.now(); leftMs = t; }
    greetOff.push(u.on(el, 'click', function (e) { if (e.target.closest && e.target.closest('.ny-greet__close')) closeGreet(); }));
    greetOff.push(u.on(el, 'pointerenter', function () { hold = true; clearTimeout(greetT); leftMs -= Date.now() - started; el.classList.add('is-hold'); }));
    greetOff.push(u.on(el, 'pointerleave', function () { if (hold) { hold = false; el.classList.remove('is-hold'); arm(Math.max(1500, leftMs)); } }));
    greetOff.push(u.on(d, 'keydown', function (e) { if ((e.key === 'Escape' || e.key === 'Esc') && !modalOpen()) closeGreet(); }));
    raf(function () { raf(function () { el.classList.add('is-in'); }); });
    arm(ms);
  }
  function closeGreet(instant) {
    clearTimeout(greetT);
    greetOff.forEach(function (f) { f(); });
    greetOff = [];
    var el = greetEl;
    greetEl = null;
    if (!el) return;
    if (instant || motion() === 'off') { el.remove(); return; }
    el.classList.remove('is-in');
    el.classList.add('is-out');
    setTimeout(function () { el.remove(); }, 520);
  }
  function greetOnce() {
    if (NH.isPreview || u.ss.get(SS_GREET, '')) return;
    whenReady(function () { setTimeout(function () { if (state && !greetEl) greet(); }, 1400); });
  }

  /* =======================================================================
     Мягкое предложение включить режим (в праздничные даты, раз за сеанс)
     ======================================================================= */
  var sugEl = null, sugT = 0, sugTries = 0, sugOff = [], sugHint = null;
  function suggest() {
    if (NH.isPreview || state || !cfg.autoSuggest || !inWindow()) return;
    if (stored() === false || u.ss.get(SS_SUGGEST, '')) return;
    whenReady(function () { clearTimeout(sugT); sugT = setTimeout(showSuggest, 3800); });
  }
  function showSuggest() {
    if (state || sugEl || NH.isPreview) return;
    if ((modalOpen() || html.classList.contains('nh-menu-open')) && sugTries++ < 4) { sugT = setTimeout(showSuggest, 5000); return; }
    u.ss.set(SS_SUGGEST, '1');
    var tg = toggleEl();
    var el = d.createElement('div');
    el.className = 'ny-suggest';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Новогоднее предложение');
    el.innerHTML =
      '<span class="ny-suggest__cap" aria-hidden="true"></span>' +
      '<div class="ny-suggest__head">' +
        '<span class="ny-suggest__icon" aria-hidden="true">' + ic('snowflake') + '</span>' +
        '<p class="ny-suggest__copy" aria-live="polite"><strong>Включить новогоднее настроение?</strong><span>Снег, огоньки гирлянды и отсчёт до праздника прямо на сайте.</span></p>' +
      '</div>' +
      '<div class="ny-suggest__actions">' +
        '<button type="button" class="btn btn--primary btn--sm ny-suggest__yes" data-ny-sug="yes">' + ic('sparkles') + '<span>Включить</span></button>' +
        '<button type="button" class="ny-suggest__no" data-ny-sug="no">Не сейчас</button>' +
      '</div>' +
      '<button type="button" class="ny-suggest__x" data-ny-sug="no" aria-label="Закрыть">' + ic('x') + '</button>';
    if (tg && vw() >= 560) {
      var r = tg.getBoundingClientRect();
      var right = Math.max(12, vw() - r.right - 8);
      el.classList.add('is-anchored');
      el.style.top = Math.round(r.bottom + 16) + 'px';
      el.style.right = right + 'px';
      el.style.setProperty('--ax', Math.round(vw() - (r.left + r.width / 2) - right - 8) + 'px');
      tg.classList.add('is-hint');
      sugHint = tg;
    }
    d.body.appendChild(el);
    sugEl = el;
    sugOff.push(u.delegate(el, 'click', '[data-ny-sug]', function (e, b) {
      var yes = b.getAttribute('data-ny-sug') === 'yes';
      var origin = sugHint && visible(sugHint) ? sugHint : b;
      closeSuggest();
      if (yes) { Sound.unlock(); set(true, { persist: true, user: true, origin: origin }); }
    }));
    sugOff.push(u.on(d, 'keydown', function (e) { if ((e.key === 'Escape' || e.key === 'Esc') && !modalOpen()) closeSuggest(); }));
    raf(function () { raf(function () { el.classList.add('is-in'); }); });
    clearTimeout(sugT);
    sugT = setTimeout(closeSuggest, 16000);
  }
  function closeSuggest() {
    clearTimeout(sugT);
    sugOff.forEach(function (f) { f(); });
    sugOff = [];
    if (sugHint) { sugHint.classList.remove('is-hint'); sugHint = null; }
    var el = sugEl;
    sugEl = null;
    if (!el) return;
    el.classList.remove('is-in');
    el.classList.add('is-out');
    setTimeout(function () { el.remove(); }, 450);
  }

  /* =======================================================================
     Глобальные слушатели (ставятся один раз при загрузке скрипта)
     ======================================================================= */
  u.delegate(d, 'click', '[data-ny-toggle]', function (e, btn) {
    e.preventDefault();
    if (!inited) return;
    Sound.unlock();
    set(!state, { persist: true, user: true, origin: btn });
  });

  // шапка перерисовалась → новые кнопки нужно оформить и выставить им состояние
  (function () {
    var hdr = d.getElementById('nh-header');
    if (!hdr || !('MutationObserver' in w)) return;
    new MutationObserver(function () { if (inited) sync(); }).observe(hdr, { childList: true });
  })();

  NH.on('rendered', function () { if (!inited) return; sync(); reconcile(); });

  if (NH.isPreview) {
    w.addEventListener('message', function (e) {
      if (e.source !== w.parent) return;
      var m = e.data || {};
      if (m.type !== 'nh:ny' || typeof m.on !== 'boolean') return;
      previewForced = m.on;
      if (inited) set(m.on, { user: true, origin: toggleEl() });
    });
  }

  /* =======================================================================
     Публичный API
     ======================================================================= */
  NH.ny = {
    init: function (c) {
      cfg = norm(c);
      if (inited) { NH.ny.update(c); return; }
      inited = true;
      set(wanted(), {});
      suggest();
    },
    update: function (c) {
      cfg = norm(c || (NH.store && NH.store.content));
      if (!inited) return;
      if (motion() === 'off') FW.kill();
      if (NH.isPreview || !cfg.showToggle) {
        var on = wanted();
        if (on !== state) { set(on, {}); return; }
      }
      reconcile();
      sync();
    },
    on: function (o) { o = o || {}; Sound.unlock(); set(true, { persist: true, user: o.user !== false, origin: o.origin }); },
    off: function (o) { o = o || {}; set(false, { persist: true, user: o.user !== false }); },
    toggle: function (o) { o = o || {}; Sound.unlock(); set(!state, { persist: true, user: o.user !== false, origin: o.origin }); },
    isOn: function () { return state; },
    /** Залп салюта (только в новогоднем режиме и при полной анимации). */
    fireworks: function (n) { if (state && cfg.fireworks) FW.show(n || 5, 1200); },
    celebrate: celebrate
  };
})(window, document, window.NH);

;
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
