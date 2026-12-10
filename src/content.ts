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

export const shortViews = '115,7 тыс.'

export type ProjectId =
  | 'ai-video'
  | 'telegram-funnels'
  | 'atlas-integration'
  | 'zorka-campaigns'
  | 'neurostream'
export type ProjectCategory = 'AI' | 'Контент' | 'Инфлюенс'

export type ProjectImage = {
  asset: string
  width: number
  height: number
  alt: string
  caption: string
}

export type ProjectVideo = {
  youtubeId: string
  title: string
  poster: string
  proof?: ProjectImage
}

export interface Project {
  id: ProjectId
  title: string
  category: ProjectCategory
  art: number
  summary: string
  evidence: string
  details: { title: string; text: string }[]
  tags?: string[]
  videos?: ProjectVideo[]
  funnel?: string[]
  demo?: ProjectImage
  link?: { href: string; label: string; poster: string }
}

export const projects: Project[] = [
  {
    id: 'ai-video',
    title: 'AI-видеопродакшн',
    category: 'AI',
    art: 1,
    summary: 'Короткие видео для YouTube. От сценария и визуалов до озвучки, субтитров и сборки.',
    evidence: `${shortViews} просмотров у одного YouTube Short`,
    details: [
      {
        title: 'Задача',
        text: 'Подготовить короткие ролики для YouTube Shorts.',
      },
      {
        title: 'Мой вклад',
        text: 'Писал сценарии, готовил визуалы и озвучку, добавлял субтитры и собирал ролики с Claude Code и Codex.',
      },
      {
        title: 'Результат',
        text: `Один опубликованный YouTube Short набрал ${shortViews} просмотров.`,
      },
      {
        title: 'Пилот и система продакшна',
        text: 'Собрал пилот на Remotion с версиями IT, DE и ES. Участвую в создании системы видеопродакшна, которая ещё в разработке.',
      },
    ],
    tags: ['Claude Code', 'Codex', 'Remotion'],
    videos: [
      {
        youtubeId: '5sl3B5qGnkc',
        title: `${shortViews} просмотров`,
        poster: 'short-main-cover',
        proof: {
          asset: 'short-views',
          width: 176,
          height: 96,
          alt: `Просмотры — ${shortViews}`,
          caption: 'YouTube Studio',
        },
      },
      {
        youtubeId: 'c6sy-aiNXQI',
        title: 'Пример визуала',
        poster: 'short-visual-1-cover',
      },
      {
        youtubeId: 'bjBYADCHgmY',
        title: 'Второй пример визуала',
        poster: 'short-visual-2-cover',
      },
    ],
  },
  {
    id: 'telegram-funnels',
    title: 'Telegram-воронки и аналитика',
    category: 'Контент',
    art: 2,
    summary: 'Тексты для цепочек и сверка подписок, лидов и конверсии по гео и источникам.',
    evidence: 'Демо-калькулятор конверсии по источникам',
    details: [
      {
        title: 'Задача',
        text: 'Подготовить тексты для воронок и разобраться, из каких источников подписчики доходят до лида.',
      },
      {
        title: 'Мой вклад',
        text: 'Писал и локализовал посты, push, in-app и сообщения ботов. Проверял цепочки и сверял подписки, лиды и конверсию по гео и источникам.',
      },
      {
        title: 'Что сделал для аналитики',
        text: 'Предложил считать конверсию отдельно по источникам и сделал демо-калькулятор.',
      },
    ],
    tags: ['Salebot', 'n8n', 'Grok'],
    funnel: ['Источник', 'Подписка', 'Сообщение бота', 'Лид'],
  },
  {
    id: 'atlas-integration',
    title: 'Атлас × ludasmokot',
    category: 'Инфлюенс',
    art: 3,
    summary: 'Интеграция для «Атласа» в Instagram.',
    evidence: 'Reel в Instagram',
    details: [
      {
        title: 'Мой вклад',
        text: 'Курировал интеграцию «Атласа» с ludasmokot.',
      },
    ],
    link: {
      href: 'https://www.instagram.com/reel/DI0of5SIzoZ/',
      label: 'Смотреть Reel',
      poster: 'atlas-reel-cover',
    },
  },
  {
    id: 'zorka-campaigns',
    title: 'Игровые кампании Zorka.Agency',
    category: 'Инфлюенс',
    art: 4,
    summary: 'На позиции trainee собирал медиапланы, подбирал авторов и локализовал брифы для игровых интеграций.',
    evidence: 'Медиаплан MONOPOLY GO! и бриф Dragonheir',
    details: [
      {
        title: 'Медиапланы',
        text: 'На позиции trainee собирал медиапланы для MONOPOLY GO! и PUBG Mobile. Сравнивал площадки, форматы и аудиторию авторов.',
      },
      {
        title: 'Подбор авторов',
        text: 'Искал блогеров для коллаборации Mobile Legends: Bang Bang × «Магическая битва». В работе с авторами согласовывал условия и проверял выполнение ТЗ.',
      },
      {
        title: 'Локализация брифов',
        text: 'Адаптировал брифы для русскоязычных авторов, в том числе презентацию Dragonheir: Silent Gods для интеграции на YouTube.',
      },
    ],
  },
  {
    id: 'neurostream',
    title: 'Нейростример',
    category: 'AI',
    art: 0,
    summary: 'Голосовые ответы на чат, автоматические реплики и реакции на выигрыши в записанном демо.',
    evidence: 'Кадр из записи',
    details: [
      {
        title: 'Записанное демо',
        text: 'Собрал нейростримера и показал его работу на записи. Он отвечает голосом на сообщения чата, примерно раз в минуту озвучивает призыв к действию и реагирует на крупные выигрыши.',
      },
      {
        title: 'Как работает',
        text: 'Python-бот читает чат и через OCR распознаёт текст на экране. LiteLLM передаёт события модели, ElevenLabs озвучивает реплики, а виртуальное аудиоустройство выводит звук в стрим.',
      },
    ],
    tags: ['Python', 'OCR', 'LiteLLM', 'ElevenLabs'],
    demo: {
      asset: 'neurostream-demo',
      width: 1089,
      height: 617,
      alt: 'Аватар нейростримера и игровая сцена с чатом',
      caption: 'Кадр из демо. Сообщения в чате сгенерированы ботом',
    },
  },
]

type WorkEntry = {
  period: string
  company: string
  role: string
  tasks: string[]
  projectIds?: ProjectId[]
}

export const history: WorkEntry[] = [
  {
    period: 'С конца сентября 2025',
    company: 'Международная IT / iGaming-компания',
    role: 'Копирайтер',
    tasks: [
      'Пишу и локализую посты, push, in-app и сообщения для ботов.',
      'Проверяю Telegram-цепочки и сверяю конверсию по гео и источникам.',
      'Делаю короткие видео и участвую в разработке системы видеопродакшна.',
    ],
    projectIds: ['ai-video', 'telegram-funnels'],
  },
  {
    period: 'Ноя 2024 — авг 2025',
    company: 'Атлас',
    role: 'SMM-менеджер',
    tasks: [
      'Планировал и адаптировал контент для Instagram и Telegram, снимал и монтировал короткие видео.',
      'Готовил отчёты по контенту и координировал интеграции с блогерами для продвижения маршрутов.',
    ],
    projectIds: ['atlas-integration'],
  },
  {
    period: 'Авг 2024 — апр 2025',
    company: 'Advy AI',
    role: 'Influencer Marketing Manager · Part-time',
    tasks: [
      'Подбирал блогеров, составлял медиапланы и согласовывал условия интеграций.',
      'Готовил ТЗ, проверял креативы и контролировал сроки выхода.',
    ],
  },
  {
    period: 'Окт 2023 — янв 2024',
    company: 'Zorka.Agency',
    role: 'Influencer Marketing Manager · Trainee',
    tasks: [
      'Собирал медиапланы для MONOPOLY GO! и PUBG Mobile.',
      'Подбирал инфлюенсеров для Mobile Legends × «Магическая битва» и сопровождал интеграции.',
      'Адаптировал брифы на русский язык, в том числе для Dragonheir: Silent Gods, и собирал первичную аналитику.',
    ],
    projectIds: ['zorka-campaigns'],
  },
  {
    period: 'Фев 2023 — сен 2023',
    company: 'FUNGI Studio',
    role: 'Content Manager',
    tasks: [
      'Вёл соцсети школы 2D/3D-графики и геймдева, писал посты и анонсы курсов.',
      'Готовил экспертные материалы и визуалы с преподавателями и художниками.',
    ],
  },
  {
    period: 'Сен 2022 — авг 2023',
    company: 'AltWolf',
    role: 'Community Manager · Part-time',
    tasks: [
      'Вёл русско- и англоязычные сообщества SkyBreakers.io в Discord и Telegram.',
      'Составлял контент-планы, писал патчноуты и гайды, передавал отзывы и баг-репорты разработчикам.',
    ],
  },
]

export const skills = {
  'Тексты и дистрибуция': [
    'Копирайтинг',
    'Локализация',
    'Telegram',
    'Push и in-app',
    'ChatGPT',
    'Grok',
  ],
  Автоматизация: [
    'Salebot',
    'n8n',
    'Google Apps Script',
    'JavaScript',
    'Аналитика воронок',
  ],
  'AI-видео и разработка': [
    'Claude Code',
    'Codex',
    'Remotion',
    'ElevenLabs',
    'LiteLLM',
    'OCR',
    'OpenRouter API',
    'Монтаж и субтитры',
  ],
}
