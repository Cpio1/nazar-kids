# НАЗАР — лендинг детского сада (МКД Smart Group «Назар»)

Статический сайт на Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion + Lucide.
Языки: **Қазақша (по умолчанию)** и **Русский**. Язык меняется только переключателем KZ/RU и запоминается в `localStorage`.

## Команды

```bash
npm install        # установка зависимостей
npm run dev        # разработка: http://localhost:3000
npm run build      # статическая сборка → папка out/
npm run typecheck  # проверка TypeScript
```

## Где что редактировать

| Что | Файл |
| --- | --- |
| Все тексты KZ / RU | `src/i18n/dictionaries.ts` |
| Телефон, WhatsApp, Instagram, 2ГИС, режим работы | `src/lib/site.ts` |
| Фотографии галереи | `src/data/content.ts` → `galleryImages` + файлы в `public/images/gallery/` |
| Документы (PDF, Google Drive, Облако Mail.ru) | `src/data/content.ts` → `documents`, `documentsFolderUrl` |

### Добавить фотографии
1. Положите **реальное** фото в `public/images/gallery/` (например `image13.jpeg`) и его уменьшенную копию
   в `public/images/gallery/thumbs/` (≈680 px по длинной стороне, например `sips -Z 680 -s formatOptions 70 image13.jpeg --out thumbs/image13.jpeg`).
2. Добавьте в `galleryImages` в `src/data/content.ts`:
   ```ts
   photo(13, "Топ бөлмесі", "Групповая комната"),
   ```
Галерея — горизонтальная карусель (высокие и сдвоенные плитки), фото открываются в lightbox (клавиши ← → Esc, свайпы на телефоне, счётчик).
Фото главного экрана — `heroImage` (`main-page.jpeg`).

### Добавить документы
```ts
export const documents = [
  { title: { kk: "Лицензия", ru: "Лицензия" }, url: "/documents/license.pdf", type: "pdf" },      // файл в public/documents/
  { title: { kk: "...", ru: "..." }, url: "https://drive.google.com/...", type: "drive" },
  { title: { kk: "...", ru: "..." }, url: "https://cloud.mail.ru/public/...", type: "mailru" },
];
export const documentsFolderUrl = ""; // ссылка на целую папку (необязательно)
```
Пока ничего не указано, показывается сообщение «Документы скоро появятся».

### Ссылка 2ГИС
Сейчас используется поиск по адресу. Когда появится точная ссылка на организацию — замените `twoGis` в `src/lib/site.ts`.

## Публикация

### GitHub Pages
1. Загрузите проект в репозиторий GitHub (ветка `main`).
2. Settings → Pages → Source: **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` сам соберёт сайт. Подпапка (`/имя-репозитория`) определяется автоматически;
   при подключении собственного домена basePath становится пустым.

Ручная сборка под подпапку: `NEXT_PUBLIC_BASE_PATH=/имя-репозитория npm run build`.

### Обычный хостинг (в т.ч. в Казахстане)
```bash
npm run build
```
Загрузите **содержимое** папки `out/` в корень сайта (`public_html`, `www` и т.п.). Node.js на сервере не нужен.

## Технические заметки
- `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true` — `next.config.ts`.
- Тёмная тема отключена: `color-scheme: light`, вариант `dark:` в Tailwind нейтрализован.
- Шрифт Nunito (подмножества cyrillic + cyrillic-ext) — полная поддержка Ә Ғ Қ Ң Ө Ұ Ү Һ І.
- Якоря открываются ниже фиксированной шапки (`scroll-margin-top` + `--header-h`: 64px / 72px на десктопе).
- `prefers-reduced-motion` поддерживается (CSS + `MotionConfig reducedMotion="user"`).
