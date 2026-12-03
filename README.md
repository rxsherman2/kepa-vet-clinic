# Ķepa Vet Clinic

Многостраничный (SPA) сайт ветеринарной клиники в Риге. Лабораторная работа: **Vite + React + TypeScript + React Router + Tailwind CSS + SCSS**.

Адрес клиники на карте: Brīvības iela 61, Centra rajons, Riga.

## Запуск

```bash
npm install        # установка зависимостей
npm run dev        # режим разработки, http://localhost:5173
npm run build      # проверка типов (tsc) и production-сборка в dist/
npm run preview    # локальный просмотр собранного сайта
```

Требуется Node.js 20+.

## Страницы

| URL | Страница | Что на ней |
|---|---|---|
| `/` | Home | Hero с фото собаки, три основные услуги, часы работы, кнопка звонка |
| `/services` | Services | Аккордеон: клик по услуге раскрывает описание, состав, цену в евро, длительность и кнопку записи |
| `/doctors` | Doctors | Фото команды, ниже карточки врачей: специальность, стаж, график, языки |
| `/tips` | Tips | 6 карточек (2 столбца × 3 строки), каждая ведёт на статью FEDIAF в новой вкладке |
| `/contacts` | Contacts | Форма записи с валидацией, под ней карта Google с адресом клиники |
| `*` | NotFound | Страница 404 |

Все переходы выполняются на клиенте через React Router, без перезагрузки страницы.

## Структура проекта

```
├── index.html
├── vite.config.ts            # плагины react() и tailwindcss()
├── tsconfig*.json
├── public/favicon.svg
└── src/
    ├── main.tsx              # точка входа, <RouterProvider router={router} />
    ├── index.css             # единственная строка: @import "tailwindcss";
    ├── styles/               # SCSS-препроцессор
    │   ├── _variables.scss   # токены: цвета, шрифты, брейкпоинты
    │   ├── _mixins.scss      # миксины up($bp), reduced-motion
    │   └── main.scss         # hero, аккордеон, базовая типографика
    ├── router/index.tsx      # createBrowserRouter, все страницы - children RootLayout
    ├── components/
    │   ├── RootLayout/       # Header + <Outlet /> + Footer (min-h-screen flex flex-col)
    │   ├── Header/  Footer/  Main/
    │   ├── Logo/  Menu/  MenuItem/  Link/
    │   ├── Button/  Title/  Text/  Image/  Icon/  Avatar/  Tooltip/
    │   └── Section/  Card/
    ├── pages/
    │   ├── Home/  Services/ (+ ServiceItem.tsx)  Doctors/  Tips/
    │   ├── Contacts/ (+ Field.tsx)  NotFound/
    ├── models/               # ООП: классы предметной области
    ├── data/                 # экземпляры моделей: услуги, врачи, советы, клиника, меню
    ├── types/                # общие типы TypeScript
    └── hooks/useDocumentTitle.ts
```

### Компоненты

| Компонент | Назначение |
|---|---|
| `RootLayout` | Каркас: `<Header />`, `<Outlet />` внутри `<Main>`, `<Footer />` |
| `Header` | Логотип, `Menu`, кнопка «Book a visit», бургер-меню на мобильных |
| `Footer` | Копирайт, `Menu` с другим набором ссылок, контакты и соцсети |
| `Main` | Обёртка контента страницы (`flex-1`) |
| `Button` | `children`, `onClick`, `variant` (primary / secondary / outline / light) |
| `Logo` | Принимает текст и ссылку |
| `Menu` | Принимает массив `items`, рендерит `MenuItem` через `.map()`; используется в Header и Footer |
| `MenuItem` | `<li><NavLink>`; активная ссылка получает `text-cyan-400 font-bold` через `isActive` |
| `Section` | Смысловой блок с заголовком |
| `Card` | Карточка: картинка/иконка, заголовок, текст |
| `Title` | Заголовок h1-h6 по свойству `level` |
| `Text` | Текст с вариантами body / lead / muted / small |
| `Image` | `alt` обязателен, `loading="lazy"`, заглушка при ошибке загрузки |
| `Link` | Стилизованная ссылка: внутренняя (router) или внешняя (новая вкладка) |
| `Icon` | Встроенные SVG-иконки |
| `Avatar` | Круглый аватар с инициалами или фото |
| `Tooltip` | Подсказка при наведении и фокусе с клавиатуры |

## ООП и TypeScript

Данные описаны классами (`src/models`):

- `Entity` - абстрактный базовый класс с `id`.
- `Service extends Entity` - услуга; геттеры `formattedPrice` (формат в евро через `Intl.NumberFormat`) и `formattedDuration`.
- `Doctor extends Entity` - врач; содержит объект `WorkSchedule`; геттеры `initials`, `experienceLabel`.
- `Tip extends Entity` - совет со ссылкой на статью.
- `Clinic` - адрес, контакты, часы работы; геттеры `fullAddress`, `phoneHref`, `mapEmbedUrl`.
- `ContactRequest` - неизменяемая заявка с методами `with()`, `validate()` и `isValid`.

Данные из `src/data` - это экземпляры этих классов. Пропсы компонентов и общие типы описаны в TypeScript (`src/types`, интерфейсы `...Props`).

## Стили: Tailwind CSS и SCSS

- **Tailwind CSS v4** подключён плагином `@tailwindcss/vite`; в `index.css` единственная строка `@import "tailwindcss";`. Вся вёрстка компонентов выполнена утилитами.
- **SCSS** (пакет `sass`) используется там, где утилит мало: переменные и миксины, градиент hero, плавное раскрытие аккордеона (`grid-template-rows: 0fr -> 1fr`), уважение `prefers-reduced-motion`.

Палитра: тёмно-бирюзовый (teal-950) для шапки и текста, янтарный (amber-300) для кнопок, голубой cyan-400 для активной ссылки меню. Шрифты: Bricolage Grotesque (заголовки), Figtree (текст).

## Источники и замечания

- Статьи для страницы Tips: https://europeanpetfood.org/pet-food-facts/fact-sheets/ (Home Made Diets, Vegetarian diets, Can I feed dog food to my cat?, The importance of water in your pet’s diet, Chews and treats for dogs, The Environmental Impact of Keeping a Pet).
- Карта: встраивание Google Maps без API-ключа (`maps?q=...&output=embed`).
- Фото собаки и команды загружаются с Unsplash (`src/data/images.ts`). Чтобы использовать свои файлы, положите их в `public/images/` и измените пути. Если фото не загрузилось, показывается заглушка.
- Цены, имена врачей, телефон и e-mail вымышленные.
- Форма записи работает без сервера: после проверки данных показывается сообщение об успехе.
- При размещении на хостинге включите перенаправление всех путей на `index.html` (SPA fallback), иначе прямой заход на `/services` вернёт 404.

## Git и Git Flow

### Ветки

| Ветка | Назначение |
|---|---|
| `main` | Только стабильные релизы, каждый помечен тегом (`v1.0.0`) |
| `develop` | Интеграционная ветка, из неё создаются feature-ветки |
| `feature/*` | Одна задача - одна ветка (`feature/ui-kit`, `feature/pages`) |
| `release/*` | Подготовка релиза: проверка, README, правки версии |
| `hotfix/*` | Срочное исправление из `main`, затем слияние в `main` и `develop` |

Порядок работы:

```bash
git switch develop
git switch -c feature/название        # новая задача
git add <файлы> && git commit -m "feat: описание"
git switch develop && git merge --no-ff feature/название
git switch -c release/1.0.0           # подготовка релиза
git switch main && git merge --no-ff release/1.0.0 && git tag -a v1.0.0 -m "Release 1.0.0"
git switch develop && git merge --no-ff release/1.0.0
```

`--no-ff` сохраняет в истории факт существования feature-ветки.

### Сообщения коммитов (Conventional Commits)

`feat:` новая функциональность, `fix:` исправление, `docs:` документация, `style:` оформление, `refactor:` рефакторинг, `chore:` служебные изменения (конфигурация, зависимости).

### .gitignore

Каждая группа правил объяснена комментарием прямо в файле `.gitignore`. Кратко: не хранятся `node_modules/` и `dist/` (воспроизводимы командами), `.env*` (секреты), кэши TypeScript/Vite, логи, файлы IDE и ОС. `package-lock.json` наоборот коммитится, чтобы версии зависимостей были одинаковыми у всех.
