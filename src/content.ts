export const contacts = [
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@artur_smminsk',
    href: 'https://t.me/artur_smminsk',
  },
  {
    id: 'email',
    label: 'Почта',
    value: 'ortur28@gmail.com',
    href: 'mailto:ortur28@gmail.com',
  },
  {
    id: 'phone',
    label: 'Телефон',
    value: '+375 (25) 683-87-82',
    href: 'tel:+375256838782',
  },
] as const

export type ProjectCategory = 'Контент' | 'AI' | 'Influence'

export interface Project {
  title: string
  category: ProjectCategory
  label: string
  brand: string
  metric: string
  summary: string
  role: string
  date: string
  details: string[]
  tags: string[]
  url?: string
}

export const projects: Project[] = [
  {
    title: 'Контент для iGaming',
    category: 'Контент',
    label: 'iGaming',
    brand: 'Международный продукт · NDA',
    metric: '12 рынков ЕС',
    summary: 'Контент-стратегия и локализация на десять языков.',
    role: 'Content Lead / Copywriter',
    date: 'С сентября 2025',
    details: [
      'Курирую контент для PWA, Telegram Mini App и Chrome-расширения. Веду Telegram, X, Instagram, TikTok, YouTube Shorts и Reddit. Адаптирую тексты под локальный сленг и правила сообществ.',
      'Пишу сценарии турниров, квизов и цепочек возврата через push, in-app и Telegram. Тестирую тексты в пушах и попапах для роста Reg2Dep и LTV.',
      'С помощью AI и Google Apps Script ускорил выпуск визуалов и раскадровок в три раза. Ролики собирают 50 000+ органических просмотров, отдельный кейс с Claude Code — более 60 000.',
    ],
    tags: ['Retention', 'SMM', 'Локализация'],
  },
  {
    title: 'AI-стример',
    category: 'AI',
    label: 'AI / R&D',
    brand: 'Собственный прототип',
    metric: 'OpenRouter × ElevenLabs',
    summary: 'Генерация живых реакций и голоса для игровых стримов.',
    role: 'Автор прототипа',
    date: 'В рамках iGaming-продукта',
    details: [
      'Разработал и запустил прототип AI-стримера с нуля. Скрипт формирует реакции для прямых эфиров и предзаписанных роликов.',
      'OpenRouter API генерирует текст реакции, а ElevenLabs превращает его в озвучку для игрового контента.',
    ],
    tags: ['OpenRouter API', 'ElevenLabs', 'AI-продакшн'],
  },
  {
    title: 'Reels для «Атласа»',
    category: 'Контент',
    label: 'Social media',
    brand: 'Atlasbus.by',
    metric: '×1,5 просмотры и вовлечённость',
    summary: 'Видео и интеграции с блогерами для продвижения маршрутов.',
    role: 'SMM-менеджер',
    date: 'Ноябрь 2024 — август 2025',
    details: [
      'Разработал контент-стратегию Instagram. Писал сценарии, снимал и монтировал Reels, собирал визуалы бренда в Figma.',
      'Запустил интеграции с блогерами для продвижения маршрутов и прямых продаж билетов. Просмотры Reels и вовлечённость профиля выросли в 1,5 раза.',
    ],
    tags: ['Instagram', 'Figma', 'Reels'],
    url: 'https://atlasbus.by',
  },
  {
    title: 'Кампании с блогерами',
    category: 'Influence',
    label: 'Influence',
    brand: 'Advy AI',
    metric: '4 рынка',
    summary: 'От медиаплана до выхода рекламной интеграции.',
    role: 'Influencer Marketing Manager',
    date: 'Август 2024 — апрель 2025',
    details: [
      'Подбирал блогеров для медицины, FMCG и брендов напитков в России, Беларуси, Казахстане и Узбекистане.',
      'Вёл переговоры, согласовывал стоимость, ставил задачи и проверял креативы. Подбор площадок и торги снизили среднюю стоимость привлечённого лида.',
      '100% курируемых интеграций вышли в согласованные сроки.',
    ],
    tags: ['Media Planning', 'Influence Marketing', 'CPL'],
    url: 'https://advy.ai',
  },
]

export const history = [
  {
    period: 'Сен 2025 — сейчас',
    company: 'Международная IT / iGaming-компания',
    role: 'Content Lead / Copywriter · NDA',
    description:
      'Веду контент и соцсети на 12 рынках ЕС. Проектирую retention-воронки, ставлю задачи дизайнерам и тестирую креативы. Автоматизирую работу отдела через Apps Script, JavaScript и системные промпты.',
  },
  {
    period: 'Ноя 2024 — авг 2025',
    company: 'Атлас',
    role: 'SMM-менеджер',
    description:
      'Вёл Instagram, снимал и монтировал Reels, работал с блогерами. Визуалы в Figma и регулярные интеграции помогали продвигать маршруты и продавать билеты. Просмотры Reels и вовлечённость профиля выросли в 1,5 раза.',
  },
  {
    period: 'Авг 2024 — апр 2025',
    company: 'Advy AI',
    role: 'Influencer Marketing Manager · Part-time',
    description:
      'Планировал и вёл кампании с блогерами на четырёх рынках. Собирал медиапланы, договаривался об условиях и контролировал выход креативов. Снизил средний CPL, все релизы вышли в срок.',
  },
  {
    period: 'Окт 2023 — янв 2024',
    company: 'Zorka.Agency',
    role: 'Influencer Marketing Manager · Trainee',
    description:
      'Сопровождал интеграции у Twitch- и YouTube-стримеров для PUBG Mobile, Mobile Legends, Yandex и Dragonheir на рынках Tier-1 и СНГ. Согласовывал условия, проверял выполнение ТЗ и собирал аналитику.',
  },
  {
    period: 'Фев 2023 — сен 2023',
    company: 'FUNGI Studio',
    role: 'Content Manager',
    description:
      'Развивал Instagram, Telegram, TikTok и VK школы 2D/3D-графики и геймдева. Вместе с художниками и преподавателями готовил визуалы и экспертные материалы. Игровые механики увеличили вовлечённость, а единый архив работ студентов ускорил выпуск публикаций.',
  },
  {
    period: 'Сен 2022 — авг 2023',
    company: 'AltWolf',
    role: 'Community Manager · Part-time',
    description:
      'Вёл русско- и англоязычные сообщества SkyBreakers.io в Discord и Telegram. Готовил патчноуты и гайды, проводил турниры, собирал баг-репорты для разработки. Сформировал активное ядро сообщества.',
  },
]

export const skills = {
  'AI и продакшн': [
    'Claude Code',
    'OpenRouter API',
    'ElevenLabs',
    'Prompt Engineering',
    'ChatGPT',
    'Gemini',
    'Claude',
    'Google Apps Script',
    'JavaScript',
    'Figma',
    'Tilda',
    'Видеомонтаж',
  ],
  Маркетинг: [
    'SMM',
    'Контент-маркетинг',
    'Influence Marketing',
    'Media Planning',
    'Retention',
    'A/B-тесты',
    'ORM',
    'Копирайтинг',
    'Геймификация',
    'Reddit',
  ],
  Инструменты: ['AppsFlyer', 'Keitaro', 'Asana', 'Notion'],
}
