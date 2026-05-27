export const personal = {
  name: 'Роман Минин',
  role: 'Frontend-разработчик',
  tagline:
    'Создаю быстрые, доступные интерфейсы с чистой вёрсткой и продуманной архитектурой.',
  email: 'dev@mininroman.ru',
  location: 'Москва, Россия',
  stats: [
    { value: '3+', label: 'года в вебе' },
    { value: '20+', label: 'проектов' },
    { value: '100%', label: 'BEM & a11y' },
  ],
}

export const navItems = [
  { label: 'Главная', href: '/#hero' },
  { label: 'Обо мне', href: '/#about' },
  { label: 'Навыки', href: '/#skills' },
  { label: 'Проекты', href: '/#projects' },
  { label: 'Контакты', href: '/#contact' },
]

export const skills = [
  {
    title: 'HTML & семантика',
    description: 'Доступная разметка, SEO и микроразметка.',
    tags: ['HTML5', 'a11y', 'SEO'],
  },
  {
    title: 'SCSS & BEM',
    description: 'Модульные стили, дизайн-токены и адаптив.',
    tags: ['SCSS', 'BEM', 'PostCSS'],
  },
  {
    title: 'JavaScript',
    description: 'Интерактив без лишних зависимостей.',
    tags: ['ES6+', 'DOM API', 'Vite'],
  },
  {
    title: 'React & экосистема',
    description: 'Компоненты, хуки и интеграция с API.',
    tags: ['React', 'TypeScript', 'REST'],
  },
  {
    title: 'Инструменты',
    description: 'Сборка, линтинг и командная работа.',
    tags: ['Git', 'Figma'],
  },
  {
    title: 'Производительность',
    description: 'Оптимизация загрузки и Core Web Vitals.',
    tags: ['Lighthouse', 'Lazy load', 'SVG'],
  },
]

export const projects = [
  {
    slug: 'dreamkont',
    title: 'DreamKont',
    description:
      'Сайт производственной компании: дизайн в Figma, вёрстка и сбор заявок через удобные формы.',
    tags: ['Figma', 'Vite', 'SCSS', 'JavaScript'],
    href: '/projects/dreamkont',
    year: '2025',
    role: 'Дизайн и frontend-разработка',
    duration: '2.5 месяца',
    overview:
      'Спроектировал интерфейс в Figma и разработал корпоративный сайт DreamKont с многостраничной структурой: главная, каталог продукции, кейсы, новости и контакты. Целью было повысить понятность услуг и увеличить количество целевых обращений с сайта.',
    tasks: [
      'Разработать макеты ключевых страниц и UI-компонентов в Figma',
      'Собрать многостраничную структуру на Vite с переиспользуемыми partials',
      'Реализовать адаптивное меню, модальные окна и плавный скролл',
      'Подключить интерактив: Swiper, Fancybox, AOS, галерею и спойлеры',
      'Настроить формы с маской телефона и уведомлениями через Toast',
    ],
    results: [
      'Увеличили конверсионный потенциал сайта за счет заметных CTA и быстрых форм',
      'Стабильная работа ключевых пользовательских сценариев на mobile и desktop',
      'Сократили время запуска новых страниц благодаря шаблонной структуре и переиспользуемым блокам',
    ],
    liveUrl: 'https://dreamkont.ru',
    repoUrl: null,
  },
  {
    slug: 'helpmycar',
    title: 'HelpMyCar',
    description:
      'SPA для взаимопомощи автомобилистов: дизайн в Figma, заявки на карте, чат и личный кабинет.',
    tags: ['Figma', 'Vue 3', 'TypeScript', 'Laravel API'],
    href: '/projects/helpmycar',
    year: '2026',
    role: 'Дизайн и frontend-разработка',
    duration: '3 месяца',
    overview:
      'Разработал UI в Figma и клиентскую часть HelpMyCar — сервиса помощи на дороге. На Vue 3 и TypeScript собраны главная, создание и просмотр заявок, профиль, сообщения и авторизация. Интерфейс с тёмной темой, адаптивом и интеграцией с REST API Laravel.',
    tasks: [
      'Собрать дизайн-систему и экраны сервиса в Figma',
      'Спроектировать SPA на Vue Router: главная, заявки, чат, профиль, auth',
      'Сверстать UI-компоненты и страницы с SCSS и переключением темы',
      'Подключить карту и геокодер для указания точки поломки',
      'Интегрировать REST API: заявки, чат, вложения и уведомления',
    ],
    results: [
      'Рабочие пользовательские сценарии от регистрации до закрытия заявки',
      'Единая дизайн-система на переиспользуемых Vue-компонентах',
      'Удобный mobile-first интерфейс для срочных обращений с дороги',
    ],
    liveUrl: 'https://helpmycar.ru/',
    repoUrl: null,
  },
  {
    slug: 'blackpanthers',
    title: 'Black Panthers',
    description:
      'Лендинг мото-клуба: дизайн в Figma, атмосфера бренда, мероприятия и быстрый контакт с клубом.',
    tags: ['Figma', 'Vite', 'SCSS', 'JavaScript'],
    href: '/projects/blackpanthers',
    year: '2025',
    role: 'Дизайн и frontend-разработка',
    duration: '3 недели',
    overview:
      'Разработал макет в Figma и сверстал промо-сайт мото-клуба Black Panthers: hero с ключевыми метриками, блок ценностей, афиша выездов, галерея и CTA на вступление. Интерфейс выдержан в тёмной клубной стилистике и адаптирован под mobile-first.',
    tasks: [
      'Сверстать концепт лендинга и UI-kit в Figma',
      'Собрать одностраничный лендинг на Vite с Handlebars-partials',
      'Реализовать адаптивную навигацию, якорные секции и модальное окно заявки',
      'Сверстать сетки мероприятий и галереи с lazy-load изображений',
      'Подключить маску телефона и базовые a11y-паттерны для форм и меню',
    ],
    results: [
      'Единый визуальный стиль клуба на всех ключевых секциях лендинга',
      'Удобные сценарии «узнать о клубе → посмотреть события → оставить заявку»',
      'Готовая frontend-база для расширения разделов без пересборки архитектуры',
    ],
    liveUrl: 'https://blackpanthers.ru/',
    repoUrl: null,
  },
]

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug)

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/romanminin' },
  { label: 'Email', href: 'mailto:dev@mininroman.ru' },
]
