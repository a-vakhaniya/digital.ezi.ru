# digital.ezi.ru

Сайт студии digital.ezi: ИИ и автоматизация для бизнеса. Astro 7 + Tailwind CSS 4, статическая сборка.

## Запуск

```sh
npm install
npm run dev        # http://localhost:4321 (или: npm run dev -- --host 127.0.0.1)
npm run build      # сборка в dist/
```

## Структура

| Путь | Что там |
|---|---|
| `src/config/site.ts` | Название, контакты, реквизиты, меню — в одном месте |
| `src/layouts/Layout.astro` | Общий шаблон, SEO, Open Graph, Schema.org |
| `src/layouts/CaseLayout.astro` | Шаблон страницы кейса |
| `src/components/` | Блоки страниц |
| `src/pages/` | Страницы (адрес = путь файла) |
| `src/assets/images/` | Картинки (сжимаются при сборке) |
| `src/styles/global.css` | Цвета, шрифт, тени |

Правила для работы с проектом (в том числе для Claude Code) — в `CLAUDE.md`.
