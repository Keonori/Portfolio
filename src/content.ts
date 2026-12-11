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
  | 'influence'
  | 'smm'
  | 'neurostream'
export type ProjectCategory = 'AI' | 'Контент' | 'Инфлюенс'
export type InfluenceTopic = 'atlas' | 'zorka' | 'advy'
export type SmmTopic = 'atlas' | 'fungi' | 'brawlhalla' | 'skybreakers'
export type ProjectTarget =
  | { id: ProjectId }
  | { id: 'influence'; topic: InfluenceTopic }
  | { id: 'smm'; topic: SmmTopic }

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

export const atlasReelPoster = {
  asset: 'atlas-reel-cover',
  width: 360,
  height: 640,
  alt: 'Кадр из интеграции «Атласа» с ludasmokot',
}

export const atlasRoute: ProjectImage = {
  asset: 'smm-atlas-route',
  width: 528,
  height: 660,
  alt: 'Автобус «Атлас» на фоне иллюстрации Санкт-Петербурга',
  caption: 'Анонс нового маршрута до Санкт-Петербурга',
}

export const fungiSummer: ProjectImage = {
  asset: 'smm-fungi-summer',
  width: 600,
  height: 600,
  alt: 'Оранжевая карточка летней акции с иллюстрацией персонажа',
  caption: 'Летняя акция FUNGI Studio',
}

export type ProjectFact = { title: string; text: string }

export interface Project {
  id: ProjectId
  title: string
  category: ProjectCategory
  summary: string
  evidence: string
  details?: ProjectFact[]
  tags?: string[]
  videos?: ProjectVideo[]
  funnel?: string[]
  demo?: ProjectImage
}

export const projects: Project[] = [
  {
    id: 'ai-video',
    title: 'AI-видеопродакшн',
    category: 'AI',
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
    id: 'influence',
    title: 'Influence Marketing',
    category: 'Инфлюенс',
    summary: 'Подбор авторов, медиапланы и сопровождение интеграций.',
    evidence: 'Атлас, Zorka.Agency, Advy AI',
  },
  {
    id: 'smm',
    title: 'SMM и сообщества',
    category: 'Контент',
    summary: 'Контент для брендов и игровых сообществ, от сторис до локализации патчноутов.',
    evidence: 'Посты «Атласа» и FUNGI Studio, перевод для Brawlhalla RU',
  },
  {
    id: 'neurostream',
    title: 'Нейростример',
    category: 'AI',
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
  projects?: ProjectTarget[]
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
    projects: [{ id: 'ai-video' }, { id: 'telegram-funnels' }],
  },
  {
    period: 'Ноя 2024 — авг 2025',
    company: 'Атлас',
    role: 'SMM-менеджер',
    tasks: [
      'Планировал и адаптировал контент для Instagram и Telegram, снимал и монтировал короткие видео.',
      'Готовил отчёты по контенту и координировал интеграции с блогерами для продвижения маршрутов.',
    ],
    projects: [{ id: 'influence', topic: 'atlas' }, { id: 'smm', topic: 'atlas' }],
  },
  {
    period: 'Авг 2024 — апр 2025',
    company: 'Advy AI',
    role: 'Influencer Marketing Manager · Part-time',
    tasks: [
      'Подбирал блогеров и составлял медиапланы для проектов в медицине, FMCG и напитках.',
      'Готовил ТЗ, проверял креативы и контролировал сроки выхода.',
    ],
    projects: [{ id: 'influence', topic: 'advy' }],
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
    projects: [{ id: 'influence', topic: 'zorka' }],
  },
  {
    period: 'Фев 2023 — сен 2023',
    company: 'FUNGI Studio',
    role: 'Content Manager',
    tasks: [
      'Вёл соцсети школы 2D/3D-графики и геймдева, писал посты и анонсы курсов.',
      'Готовил экспертные материалы и визуалы с преподавателями и художниками.',
    ],
    projects: [{ id: 'smm', topic: 'fungi' }],
  },
  {
    period: 'Сен 2022 — авг 2023',
    company: 'AltWolf',
    role: 'Community Manager · Part-time',
    tasks: [
      'Вёл русско- и англоязычные сообщества SkyBreakers.io в Discord и Telegram.',
      'Составлял контент-планы, писал патчноуты и гайды, передавал отзывы и баг-репорты разработчикам.',
    ],
    projects: [{ id: 'smm', topic: 'skybreakers' }],
  },
]

export const skills = {
  'Тексты и дистрибуция': [
    'Локализация контента',
    'Копирайтинг для push и in-app',
    'A/B-тестирование текстов',
    'Контент-планы для соцсетей',
    'Визуалы в Figma',
  ],
  Автоматизация: [
    'Salebot',
    'n8n',
    'Google Apps Script',
    'JavaScript',
    'Telegram-воронки',
    'Конверсия по источникам',
    'UTM-метки',
  ],
  'AI-видео и разработка': [
    'Claude Code',
    'Codex',
    'Remotion',
    'Python',
    'ElevenLabs',
    'LiteLLM',
    'OCR',
    'OpenRouter API',
  ],
  'Influence Marketing': [
    'Медиапланирование',
    'Подбор авторов',
    'Анализ географии аудитории',
    'Вовлечённость и CPM',
    'Адаптация брифов',
    'Координация интеграций',
  ],
}
