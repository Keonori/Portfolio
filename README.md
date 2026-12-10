# Портфолио Артура Гутникова

Одностраничный сайт на React, Vite, TypeScript, Tailwind CSS и Motion. Для запуска нужен Node.js 24.

```sh
npm ci
npm run dev
```

Открой http://localhost:5173/Portfolio/. Чтобы проверить production-сборку, выполни `npm run build` и `npm run preview`, затем открой http://localhost:4173/Portfolio/.

## GitHub Pages

В репозитории Portfolio выбери **Settings → Pages → Build and deployment → Source → GitHub Actions**. После push в `main` workflow проверит TypeScript, соберёт сайт и опубликует содержимое `dist/`. Его также можно запустить вручную через Actions. Путь публикации `/Portfolio/` задан в `vite.config.ts`.

## Содержимое

Кейсы, опыт, стек и контакты находятся в `src/content.ts`. Образование и языки указаны в `src/Career.tsx`. Оригинал резюме лежит в `public/artur-gutnikov-cv.pdf`, извлечённый из него портрет — в `public/media/artur.webp`. Обложки кейсов — иллюстрации.

## PostHog EU Cloud

Сборка по умолчанию использует публичный Project API Key проекта `393707` из `src/analytics.ts`. При необходимости ключ можно переопределить через `VITE_POSTHOG_PROJECT_KEY` в окружении сборки или в локальном `.env`. На loopback-адресах SDK не загружается.

В проекте PostHog включи **Session Replay**. После публикации открой сайт, переключи фильтр и вкладку навыков, открой кейс и выбери вкладку внутри него, нажми контакт и скачай PDF. В **Activity** проверь `$pageview`, `$autocapture`, `case_opened`, `project_filter_changed`, `skills_tab_changed`, `case_tab_changed`, `contact_clicked` и `resume_download_clicked`. Кнопки копирования отправляют `contact_copy_clicked`. Запись посещения появится в **Session Replay**, данные кликов для карты — в **Heatmaps**.

Для выгрузки задай личный ключ с правом `query:read` и доступом к проекту в Secrets Codex или в локальном `.env` как `POSTHOG_PERSONAL_API_KEY`. Скрипт печатает сводный JSON.

```sh
python3 scripts/fetch_analytics.py --days 7
```
