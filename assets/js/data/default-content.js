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
      cursor: false,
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
