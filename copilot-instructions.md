# Архитектурные правила для Copilot

# Архитектурные правила, подход, структура и глобальный план

## Архитектурная модель

- Domain/Layered Modular: каждый бизнес-домен (users, products, orders, deliveries, auth) — отдельный модуль.
- В каждом модуле: types, services, hooks, queries, mutations, components.
- Shared — только для переиспользуемых UI, утилит, хуков.
- HTTP слой и конфиги — отдельно.
- SSR/SSG поддержка через server actions и React Query prefetch.

## Структура папок (пример)

src/
app/ # Next.js App Router, layouts, страницы
(auth-pages)/
(protected-pages)/
(public-pages)/
modules/ # Доменные модули
users/
index.ts # barrel export
types/
services/
hooks/
queries/
components/
products/
... аналогично users
orders/
... аналогично users
deliveries/
... аналогично users
auth/
... аналогично users
shared/ # Переиспользуемые компоненты и утилиты
ui/
index.ts # barrel export
Button/
Input/
DataTable/
hooks/
index.ts
useDebounce.ts
useResponsive.ts
lib/
index.ts
classNames.ts
sleep.ts
types/
common.ts
http/ # HTTP слой
HttpClient.ts
clients/
external.ts
internal.ts
server-external.ts
error-utils.ts
request-utils.ts
types.ts
configs/ # Конфиги, роуты, env
api.routes.config.ts
app.config.ts
theme.config.ts
react-query.ts
...
constants/ # Константы
app.constant.ts
theme.constant.ts
countries.constant.ts
providers/ # React providers
index.tsx
utils/ # Вспомогательные функции
... (по необходимости)

## 1. Модули

- Создавай новый модуль (`src/modules/[domain]`) только если бизнес-логика требует отдельного слоя.
- Не создавай пустых или искусственно раздутых модулей.

## 2. Shared

- В `src/shared/` размещай только реально переиспользуемые компоненты, хуки и утилиты.
- Не допускай импорт из `modules/` в `shared/`.

## 3. Barrel-файлы

- Создавай `index.ts` только для публичного API модуля или зоны.
- Не barrel-ить приватные/внутренние файлы.
- Следи за отсутствием циклических зависимостей.

## 4. Алиасы

- Используй алиасы для импортов: `@/modules/*`, `@/shared/*`, `@/http/*`.
- Не используй относительные пути типа `../../../`.

## 5. Импорт и зависимости

- Запретить импорт "снизу вверх": `shared` не может импортировать из `modules`, `modules` не может импортировать из `app`.
- Импортируй только из публичных barrel-файлов, не из внутренних файлов напрямую.

## 6. React Query

- Все хуки должны работать только внутри QueryClientProvider.
- Для BFF запросов (Next.js API routes) используй `bffClient`, для прямых клиентских — `apiClient`.
- Для queries и mutations используй фабрики ключей и опций (`keys.ts`, `options.ts`).
- SSR prefetch — только для критичных страниц.
- Не смешивай queryFn с UI-логикой.
- Все хуки должны работать только внутри QueryClientProvider.
- Для BFF запросов (Next.js API routes) используй `bffClient`, для прямых клиентских — `apiClient`.
- Для queries и mutations используй фабрики ключей и опций (`keys.ts`, `options.ts`).
- SSR prefetch — только для критичных страниц (через server actions/HydrationBoundary).
- Не смешивай queryFn с UI-логикой.
- Пример query keys:
  userQueryKeys = {
  all: () => ['users'] as const,
  profile: () => ['users', 'profile'] as const,
  byId: (id: string) => ['users', 'detail', id] as const,
  }

## 7. Hooks

- Доменные хуки — в модуле, утилитарные — в shared.
- Не смешивай side-effects и UI-логику в одном хуке.

## 8. ESLint и TS

- Включи правила на структуру импортов, алиасы, запрет циклических зависимостей.
- Запретить относительные импорты, только алиасы.
- Строгая типизация: не использовать `any`, только явные типы.
- Включи правила на структуру импортов, алиасы, запрет циклических зависимостей.
- Запретить относительные импорты, только алиасы.
- Строгая типизация: не использовать `any`, только явные типы.
- Пример правила import/order:
  "groups": ["builtin", "external", "internal", "parent", "sibling", "index"],
  "pathGroups": [
  { pattern: "@/**", group: "internal" },
  { pattern: "@/modules/**", group: "internal" },
  { pattern: "@/shared/**", group: "internal" },
  { pattern: "@/http/**", group: "internal" },
  { pattern: "@/configs/**", group: "internal" }
  ]

## 9. Безопасность и токены

- Все токены только через cookies.
- Refresh token — httpOnly, access — обычный.
- Не хранить секреты на клиенте.
- Все токены только через cookies.
- Refresh token — httpOnly, access — обычный.
- Не хранить секреты на клиенте.
- Вся авторизация через централизованный модуль auth, BFF слой для безопасности.

## 10. Документирование

- Для каждого архитектурного решения создай короткий ADR (Architecture Decision Record) в docs/ или adr/.
- Для каждого архитектурного решения создай короткий ADR (Architecture Decision Record) в docs/ или adr/.
- Описывать потоки данных, работу с токенами, структуру модулей.

## 11. Ревью

- Регулярно проверяй структуру shared и modules на предмет дублирования и смешения слоёв.
- Упрощай структуру, если она становится избыточной.

---

## Глобальный план перехода

1. Подготовка
   - Зафиксировать архитектурные правила в copilot-instructions.md.
   - Обсудить и согласовать структуру с командой.
   - Включить ESLint/TS правила на алиасы и структуру импортов.

2. Базовая инфраструктура
   - Добавить/настроить алиасы в tsconfig.json (@/modules/_, @/shared/_ и т.д.).
   - Создать папки: modules, shared, http, configs.
   - Ввести barrel-файлы (index.ts) для публичных API зон.

3. Миграция существующего кода
   - Перенести бизнес-логику, сервисы, хуки, типы в соответствующие модули (modules/users, modules/products, и т.д.).
   - Разделить shared и domain: утилиты, UI, хуки — в shared; доменные — в модули.
   - Обновить импорты на алиасы и barrel-файлы.

4. React Query и SSR
   - В каждом модуле создать keys.ts и queries/options.ts для query keys и опций.
   - Вынести queryFn в сервисы, не смешивать с компонентами.
   - Добавить SSR prefetch для критичных страниц (через server actions и HydrationBoundary).

5. Hooks и утилиты
   - Разделить хуки: доменные — в модуле, утилитарные — в shared.
   - Ввести barrel-файлы для хуков.

6. Тесты и документация
   - Добавить тесты для сервисов, хуков, адаптеров.
   - Описать архитектурные решения в ADR (docs/adr/).

7. Ревью и оптимизация
   - Провести архитектурный ревью после миграции.
   - Упростить структуру, если что-то оказалось избыточным.
   - Регулярно поддерживать чистоту слоёв и импортов.

---


## 12. Локализация (i18n)

- **Всегда** добавляй ключи локализации при создании новых UI элементов (кнопки, заголовки, плейсхолдеры, сообщения об ошибках).
- Используй `next-intl` или текущую библиотеку локализации проекта.
- Структурируй ключи в JSON файлах по модулям/страницам (например, `categories.createEdit.form.fields.name`).
- При добавлении нового функционала, **сразу** добавляй переводы в файлы локализации (минимум для `ua` локали, если не указано иное).
- Избегай хардкода текста в компонентах.

**Применяй эти правила при генерации, рефакторинге и добавлении нового кода.**
**Главное — поддерживать чистоту слоёв, удобство навигации, безопасность и масштабируемость.**

