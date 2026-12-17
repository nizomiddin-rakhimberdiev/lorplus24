# LOR PLUS 24/7 — концепт нового сайта

Редизайн сайта сети ЛОР-клиник LOR PLUS (Ташкент, Чирчик): RU и UZ, запись через форму с отправкой в Telegram регистратуры, SEO и мобильная версия.

> **Демо-режим** (`NEXT_PUBLIC_DEMO=true`, по умолчанию): сайт закрыт от индексации, сверху баннер «Концепт редизайна · не официальный сайт», непроверенные факты помечены **[УТОЧНИТЬ]**, аналитика выключена.

**Демо:** https://lorplus24.vercel.app (Vercel, проект `lorplus24`; заявки идут в тестовый Telegram-бот).

Документы для клиники: [docs/AUDIT.md](docs/AUDIT.md) (что было → что стало), [docs/TO-CONFIRM.md](docs/TO-CONFIRM.md) (что уточнить), [docs/REDIRECTS.md](docs/REDIRECTS.md), [docs/LIGHTHOUSE.md](docs/LIGHTHOUSE.md), [docs/screenshots/](docs/screenshots/).

## Стек

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · next-intl 4 · react-hook-form + zod (одна схема на клиенте и сервере) · lucide-react · Vitest · Playwright.

Все страницы статические (SSG). Динамический только `POST /api/lead`.

## Быстрый старт

```bash
npm install
cp .env.example .env.local      # без токена форма работает в демо-режиме: заявка «принимается», но никуда не уходит
npm run dev                     # http://localhost:3000
```

| Команда | Что делает |
|---|---|
| `npm run dev` | разработка |
| `npm run build && npm start` | production-сборка и запуск |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm test` | unit-тесты (формат сообщения в Telegram, валидация, rate limit, маска телефона) |
| `npm run test:e2e` | сборка + e2e: форма → `/api/lead` → мок Telegram (десктоп и мобильный) |
| `npm run test:responsive` | 11 размеров экрана (320…1920 и 844×390): нет горизонтального скролла, кнопки ≥ 44 px, поля ≥ 16 px |
| `npm run screenshots` | скриншоты в `docs/screenshots` |
| `npm run seo:check` | обход sitemap на запущенном сервере (`node scripts/seo-check.mjs http://localhost:3000`): title ≤ 60, description ≤ 155, один H1, canonical, hreflang, og:image, валидный JSON-LD, уникальные title, рабочие внутренние ссылки |
| `npm run check` | lint + typecheck + unit + build |

Перед `test:responsive` и `screenshots` нужен `npm run build`: Playwright сам поднимает `next start` на порту 3100 и мок Telegram на 4010.

## Переменные окружения

| Переменная | Где | Описание |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | **только сервер** | Токен бота. **Никогда** не добавлять префикс `NEXT_PUBLIC_`: иначе токен попадёт в браузер |
| `TELEGRAM_CHAT_ID` | сервер | Общий чат или группа для заявок |
| `TELEGRAM_CHAT_ID_YUNUSABAD` / `_MIRABAD` / `_CHIRCHIK` | сервер | Необязательно: отдельный чат филиала. Если пусто, заявка уходит в `TELEGRAM_CHAT_ID` |
| `NEXT_PUBLIC_SITE_URL` | клиент + сервер | Абсолютный адрес сайта для canonical, hreflang, OG, sitemap. Для демо на Vercel — адрес демо (`https://<project>.vercel.app`) |
| `NEXT_PUBLIC_DEMO` | клиент + сервер | `true` (по умолчанию) — демо; `false` — рабочий режим. Применяется при сборке |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_YM_ID` | клиент | Счётчики. Подключаются только при `NEXT_PUBLIC_DEMO=false` |
| `LEAD_RATE_LIMIT` | сервер | Лимит заявок с одного IP за 10 минут (по умолчанию 5) |
| `TELEGRAM_API_BASE` | сервер | Только для тестов (адрес мок-сервера) |

Если токена или chat id нет: в демо API отвечает «успех» с пометкой demo, в рабочем режиме — `503 not_configured`, и форма предлагает позвонить или написать в Telegram.

## Telegram: как подключить заявки

1. В Telegram открыть [@BotFather](https://t.me/BotFather) → `/newbot` → получить токен. Для тестов лучше сделать отдельного бота.
2. Создать группу «Заявки с сайта» (или по группе на филиал) и добавить туда бота.
3. Написать в группу любое сообщение, затем открыть `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и найти `"chat":{"id":-100…}`. Это `TELEGRAM_CHAT_ID`.
4. Прописать переменные в `.env.local` (локально) или в Vercel → Settings → Environment Variables, затем пересобрать.
5. Отправить заявку с сайта. В чат придёт сообщение такого вида:

```
🆕 Новая заявка с сайта

👤 Имя: …
📞 Телефон: +998901234567 (+998 90 123-45-67)
🏥 Филиал: Юнусабад
🩺 Услуга: Удаление серной пробки
🕒 Когда: Сейчас
👶 Для ребёнка: нет
💬 Комментарий: —
🌐 Страница: /uslugi/udalenie-sernoy-probki | Язык: ru
📊 UTM: —
⏱ Время: 17.12.2026 03:12
```

Время — по Ташкенту. Все пользовательские значения экранируются (HTML), токен не пишется в логи. Проверить, что токен не попал в клиентский бандл:

```bash
npm run build && grep -rl "TELEGRAM_BOT_TOKEN\|api.telegram.org" .next/static || echo "OK: в клиентском коде нет"
```

## Защита формы от спама

- скрытое поле-ловушка (`website`);
- форма отправлена быстрее чем за 3 секунды — отклоняется;
- лимит 5 заявок с одного IP за 10 минут.

Лимит хранится в памяти процесса. На Vercel у каждого экземпляра функции свой счётчик, и он сбрасывается при холодном старте. Для демо этого достаточно. Если спам станет проблемой, вынести счётчик в Upstash Redis или Vercel KV (`src/lib/lead/rate-limit.ts`, интерфейс `check(key, now)`).

## Где что лежит

```
src/
  app/[locale]/           страницы (папки — русские пути; узбекские URL переписывает next-intl)
  app/api/lead/route.ts   приём заявки → Telegram
  config/clinic.ts        ЕДИНЫЙ источник NAP: адреса, телефоны, координаты, соцсети
  content/*.ru.ts|uz.ts   тексты: услуги, врачи, FAQ, статьи, страницы, политика
  content/slugs.ts        адреса страниц услуг, филиалов и статей на двух языках
  i18n/routes.ts          карта URL ru ↔ uz, href(), translatePath() для переключателя языка
  messages/*.json         короткие строки интерфейса (кнопки, форма, ошибки)
  lib/lead/               схема zod, маска телефона, формат сообщения, rate limit, Telegram
  lib/seo/                metadata (canonical/hreflang/OG), JSON-LD, OG-картинки
  components/             UI, карточки, секции, форма, шапка/подвал
tests/unit, tests/e2e     Vitest и Playwright
docs/                     аудит, что уточнить, редиректы, Lighthouse, скриншоты
```

### Как править тексты

- Тексты страниц и услуг — в `src/content/*.ru.ts` и `*.uz.ts` (тип `*.uz.ts` повторяет русский файл, поэтому TypeScript не даст забыть поле).
- Неизвестный факт пишется как `[TBC]` или `[TBC: пояснение]`. В демо это жёлтая метка [УТОЧНИТЬ], в рабочем режиме — «уточняйте в регистратуре». Полный список — в `docs/TO-CONFIRM.md`.
- Новая услуга: добавить объект в `services.ru.ts` и `services.uz.ts`, слаг в `content/slugs.ts`. Со статусом `"to-confirm"` страница видна только в демо и не попадает в sitemap. После подтверждения клиникой поставить `"published"`.
- Адреса и телефоны меняются только в `src/config/clinic.ts`. Подвал, страницы филиалов, форма, JSON-LD и сообщение в Telegram берут данные оттуда.

### Шрифт

Onest (OFL) лежит в `src/assets/fonts/onest-{400,600}.woff2`. Он урезан до символов, которые нужны сайту: латиница + Latin-1, русская кириллица, узбекские ʻ/ʼ, типографские знаки. Если в текстах появятся новые символы (например, узбекская кириллица), шрифт нужно пересобрать из исходных TTF:

```bash
pip install fonttools brotli
pyftsubset src/assets/fonts/Onest-400.ttf --flavor=woff2 --output-file=src/assets/fonts/onest-400.woff2 \
  --unicodes="U+0020-007E,U+00A0-00FF,U+02BB-02BC,U+0401,U+0410-044F,U+0451,U+2010-2027,U+2030-203A,U+2116,U+2192,U+2212" \
  --layout-features='kern,liga,calt,tnum,lnum,case'
# то же для Onest-600.ttf
```

TTF-файлы также используются для генерации OG-картинок (`src/lib/seo/og.tsx`).

## Деплой на Vercel

1. Импортировать репозиторий в Vercel (Framework: Next.js, настройки по умолчанию).
2. Переменные для **демо**: `NEXT_PUBLIC_DEMO=true`, `NEXT_PUBLIC_SITE_URL=https://<project>.vercel.app`. Telegram можно подключить тестовым ботом.
3. Для **запуска**: `NEXT_PUBLIC_DEMO=false`, `NEXT_PUBLIC_SITE_URL=https://lorplus.uz`, токен и chat id, ID счётчиков. Затем домены и DNS по [docs/REDIRECTS.md](docs/REDIRECTS.md).

### Чек-лист перед запуском

- [ ] Закрыты пункты «A» из `docs/TO-CONFIRM.md` (юрлицо, лицензия, политика проверена юристом, чат для заявок)
- [ ] `NEXT_PUBLIC_DEMO=false`, баннер демо исчез, `robots.txt` разрешает индексацию
- [ ] Тестовая заявка с RU и UZ пришла в нужный чат
- [ ] Звонок с мобильного по каждому номеру
- [ ] Редиректы `www`, `uz.` и `/ru` работают
- [ ] sitemap отправлен в Google Search Console и Яндекс Вебмастер
- [ ] Lighthouse на боевом адресе (см. `docs/LIGHTHOUSE.md`)
