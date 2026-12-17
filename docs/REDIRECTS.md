# План редиректов (301) при переезде на новый сайт

Старый сайт — одна страница на `lorplus.uz` и её узбекская копия на `uz.lorplus.uz`. В старом sitemap указан один URL (`https://lorplus.uz/`). Поэтому редиректов немного. Главное — не потерять узбекский поддомен и убрать дубли хостов.

Все правила уже есть в `next.config.ts` (`redirects()`), next-intl и настройках домена в Vercel.

| Старый адрес | Новый адрес | Код | Где настроено |
|---|---|---|---|
| `http://lorplus.uz/*` | `https://lorplus.uz/*` | 308/301 | Vercel (HTTPS по умолчанию) |
| `https://www.lorplus.uz/*` | `https://lorplus.uz/*` | 308 | `next.config.ts` (правило по host) + домен `www` в Vercel как redirect |
| `https://uz.lorplus.uz/*` | `https://lorplus.uz/uz` | 308 | `next.config.ts` (правило по host). Поддомен нужно направить на Vercel |
| `/index.html`, `/index.php` | `/` | 308 | `next.config.ts` |
| `/ru`, `/ru/...` | `/`, `/...` | 307 | next-intl: русский — язык по умолчанию, без префикса |
| `/img/l1.jpg`, `/img/v1.png` и др. (старые картинки) | — | 404 | Не нужны. Если старые картинки есть в Google Images, их можно оставить в `public/img/` под старыми путями на 2–3 месяца |

> Next.js для `permanent: true` отдаёт **308**. Поисковики обрабатывают его так же, как 301.

## Новые адреса (для справки)

| Страница | RU | UZ |
|---|---|---|
| Главная | `/` | `/uz` |
| Услуги | `/uslugi` | `/uz/xizmatlar` |
| Услуга | `/uslugi/udalenie-sernoy-probki` | `/uz/xizmatlar/quloq-tiqinini-olish` |
| Детский ЛОР | `/detskiy-lor` | `/uz/bolalar-lor` |
| Врачи | `/vrachi` | `/uz/shifokorlar` |
| Клиники | `/kliniki`, `/kliniki/yunusabad` | `/uz/klinikalar`, `/uz/klinikalar/yunusobod` |
| Цены | `/ceny` | `/uz/narxlar` |
| Статьи | `/stati/...` | `/uz/maqolalar/...` |
| Контакты | `/kontakty` | `/uz/aloqa` |
| Политика | `/privacy` | `/uz/maxfiylik` |

Полный список — в `/sitemap.xml` рабочей версии.

## Порядок переключения

1. В Vercel: Project → Settings → Domains. Добавить `lorplus.uz` (основной), `www.lorplus.uz` (redirect на основной), `uz.lorplus.uz`.
2. Выставить переменные окружения рабочей версии: `NEXT_PUBLIC_DEMO=false`, `NEXT_PUBLIC_SITE_URL=https://lorplus.uz`, Telegram и аналитику (см. README).
3. В DNS: `A @ → 76.76.21.21`, `CNAME www → cname.vercel-dns.com`, `CNAME uz → cname.vercel-dns.com`. Актуальные значения Vercel покажет на шаге 1.
4. Проверить вручную:
   ```bash
   curl -sI https://www.lorplus.uz/     | grep -i location   # → https://lorplus.uz/
   curl -sI https://uz.lorplus.uz/      | grep -i location   # → https://lorplus.uz/uz
   curl -sI https://lorplus.uz/ru/uslugi | grep -i location  # → /uslugi
   curl -s  https://lorplus.uz/robots.txt                    # Allow + Sitemap
   ```
5. Google Search Console и Яндекс Вебмастер: подтвердить домен, отправить `https://lorplus.uz/sitemap.xml`, для `uz.lorplus.uz` использовать инструмент смены адреса (если поддомен был добавлен как отдельный ресурс).
6. Отправить тестовую заявку с каждого языка и проверить, что она пришла в Telegram.
