/* Контент демонстрационной витрины турклуба. */
(function (NH) {
  'use strict';
  var IMG = 'assets/img/photo/';

  function service(id, season, icon, title, text, file, options) {
    return Object.assign({ id: id, season: season, icon: icon, title: title, text: text, image: IMG + file }, options);
  }

  function tour(id, title, place, note, file) {
    return { id: id, title: title, place: place, season: 'winter', note: note, image: IMG + file, published: true };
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
      booking: { url: '', label: '' },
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
      docsUpdated: '2026-12-06',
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
      order: ['hero', 'marquee', 'about', 'services', 'tours', 'corporate', 'steps', 'gallery', 'videos', 'team', 'reviews', 'faq', 'cta', 'contacts'],
      hidden: ['team', 'reviews']
    },

    sections: {
      header: {
        cta: { text: 'Контакты', href: '#contacts' },
        showPhone: false
      },

      hero: {
        eyebrow: 'Турклуб в Кемерово',
        title: 'Новые Горизонты',
        lead: 'Открываем Кузбасс',
        rotating: ['на мотосноуборде', 'на сапборде на закате', 'на большом рафте', 'в многодневном сплаве', 'всей командой'],
        text: 'Зимой — на мотосноуборде. Летом — на сапборде на закате или на большом рафте. Круглый год — новые маршруты.',
        ctaPrimary: { text: 'Выбрать приключение', href: '#services' },
        ctaSecondary: { text: 'Смотреть маршруты', href: '#tours' },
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
        text: '<p>«Новые Горизонты» — турклуб из Кемерова. От закатной прогулки на озере Красном до выезда к Пещёрским скалам — здесь собраны идеи для отдыха на воде и на снегу.</p><p>Маршруты приведены для примера. Даты, стоимость и условия участия уточняйте у организатора.</p>',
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
        subtitle: 'Выберите сезон и посмотрите, как могут выглядеть карточки направлений.',
        seasons: [
          { id: 'winter', title: 'Зима', icon: 'snowflake' },
          { id: 'summer', title: 'Лето', icon: 'sun' },
          { id: 'all', title: 'Круглый год', icon: 'compass' }
        ],
        defaultSeason: 'auto',
        items: [
          service('moto-rent', 'winter', 'board', 'Мотосноуборды', 'Катание по снегу на доске с мотором и гусеницей.', 'winter.webp', { featured: true }),
          service('moto-peshchery', 'winter', 'mountain', 'Мотосноуборд-тур «Пещёрские скалы»', 'Пример маршрута к заснеженным скалам Кузбасса.', 'winter-valley.webp'),
          service('moto-zubya', 'winter', 'route', 'Поднебесные Зубья', 'Идея зимнего выезда в горы.', 'valley-dawn.webp', { featured: true }),
          service('moto-makarak', 'winter', 'house', 'Мотосноуборды на Макараке', 'Пример выезда с катанием на мотосноубордах.', 'winter.webp'),
          service('moto-corp', 'winter', 'users', 'Корпоратив на снегу', 'Мотосноуборды и совместный отдых за городом.', 'team.webp', { link: '#corporate' }),
          service('sup-rent', 'summer', 'sup', 'Сапборды на Красном', 'Прогулка на сапборде по озеру Красному в Кемерове.', 'sup.webp'),
          service('sup-sunset', 'summer', 'sunset', 'Закат на Красном', 'Вечерняя прогулка на сапбордах.', 'summer-hero.webp', { featured: true }),
          service('sup-bridges', 'summer', 'wave', 'Томь с воды', 'Идея маршрута по Томи под городскими мостами.', 'river.webp'),
          service('raft-big', 'summer', 'raft', 'Сплав на большом рафте', 'Речное путешествие для компании на надувной лодке.', 'raft.webp'),
          service('raft-multi', 'summer', 'tent', 'Многодневные сплавы', 'Речной маршрут с остановками у воды.', 'sunset-lake.webp'),
          service('raft-corp', 'summer', 'trophy', 'Корпоративный сплав', 'Идея для команды, которая хочет провести день на воде.', 'raft.webp', { link: '#corporate' }),
          service('tours', 'all', 'compass', 'Туры по Кузбассу', 'Поездки на природу, от однодневных выездов до многодневных путешествий.', 'trail.webp', { link: '#tours' }),
          service('quest', 'all', 'flag', 'Квесты на природе', 'Командный маршрут с заданиями и поиском подсказок под открытым небом.', 'trail.webp')
        ]
      },

      tours: {
        menuTitle: 'Маршруты',
        eyebrow: 'Примеры маршрутов',
        title: 'Куда поехать зимой',
        subtitle: 'Три идеи для зимних выездов по Кузбассу.',
        hidePast: true,
        items: [
          tour('peshchery', 'Мотосноуборд-тур «Пещёрские скалы»', 'Пещёрские скалы, Кузбасс', 'Снег, лес и заснеженные скалы.', 'winter-valley.webp'),
          tour('makarak', 'Мотосноуборды на Макараке', 'Макарак', 'Выезд с катанием на мотосноубордах.', 'winter.webp'),
          tour('zubya', 'Поднебесные Зубья', 'Кузбасс', 'Зимняя поездка в горы.', 'valley-dawn.webp')
        ]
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
        cta: { text: 'Контакты', href: '#contacts' }
      },

      steps: {
        eyebrow: 'Перед выездом',
        title: 'Как выбрать приключение',
        items: [
          { icon: 'compass', title: 'Выберите формат', text: 'Сапборды, сплав, мотосноуборды или тур.' },
          { icon: 'calendar', title: 'Посмотрите маршрут', text: 'Оцените место, сезон и подходящий формат для своей компании.' },
          { icon: 'backpack', title: 'Уточните условия', text: 'Спросите у организатора о датах, снаряжении и требованиях к участникам.' },
          { icon: 'sparkles', title: 'Соберите компанию', text: 'Подберите маршрут, который подходит всем участникам.' }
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
          { q: 'Как выбрать первый маршрут?', a: 'Посмотрите описания направлений. Уровень подготовки и ограничения для выбранного маршрута уточните у организатора.' },
          { q: 'Где узнать даты и стоимость?', a: 'На витрине показаны примеры маршрутов. Даты, стоимость и условия участия сообщает организатор.' },
          { q: 'Что взять с собой?', a: 'Список вещей зависит от маршрута, сезона и погоды. Уточните у организатора, какое снаряжение понадобится.' },
          { q: 'Что можно выбрать для компании?', a: 'Примеры командных программ собраны в разделе «Корпоративы».' }
        ]
      },

      cta: {
        title: 'Готовы к новым горизонтам?',
        text: 'Выберите сезон и посмотрите, куда можно отправиться.',
        primary: { text: 'Все направления', href: '#services' },
        secondary: { text: 'Адрес клуба', href: '#contacts' }
      },

      contacts: {
        menuTitle: 'Контакты',
        eyebrow: 'Контакты',
        title: 'Озеро Красное',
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
