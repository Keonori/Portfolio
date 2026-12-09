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
