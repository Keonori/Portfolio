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

export const shortViews = '115 тыс.'

export type ProjectId = 'ai-video' | 'telegram-funnels'
export type ProjectCategory = 'AI' | 'Контент'

export type ProjectVideo = {
  youtubeId: string
  title: string
}

export interface Project {
  id: ProjectId
  title: string
  category: ProjectCategory
  art: number
  summary: string
  evidence: string
  details: { title: string; text: string }[]
  tags: string[]
  videos?: ProjectVideo[]
  funnel?: string[]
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
      { youtubeId: '5sl3B5qGnkc', title: `Short на ${shortViews} просмотров` },
      { youtubeId: 'c6sy-aiNXQI', title: 'Пример визуала' },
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
      'Вёл Instagram, писал сценарии, снимал и монтировал Reels.',
      'Готовил визуалы в Figma и координировал интеграции с блогерами для продвижения маршрутов.',
    ],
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
      'Сопровождал интеграции PUBG Mobile и Mobile Legends у стримеров на Twitch и YouTube.',
      'Согласовывал условия, проверял выполнение ТЗ и собирал первичную аналитику.',
    ],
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
      'Вёл русско- и англоязычные сообщества игры в Discord и Telegram.',
      'Писал патчноуты и гайды, передавал отзывы и баг-репорты разработчикам.',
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
  'AI-видео и прототипы': [
    'Claude Code',
    'Codex',
    'Remotion',
    'ElevenLabs',
    'OpenRouter API',
    'Монтаж и субтитры',
  ],
}
