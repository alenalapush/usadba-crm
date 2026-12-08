---
name: Project Conventions
description: Базовые конвенции проекта «Усадьба CRM» — стек, структура, именование, деньги, даты, ошибки и git. Использовать в любой задаче перед написанием кода.
---

# Конвенции проекта

## Стек

TypeScript strict, Node.js + Express, PostgreSQL + Prisma, React + Vite, FSD,
npm workspaces. Отклонения — только через ADR.

## Куда класть файлы

| Что              | Куда                             |
| ---------------- | -------------------------------- |
| Backend-модуль   | `apps/api/src/modules/<module>/` |
| Схема БД         | `apps/api/prisma/schema.prisma`  |
| Общие типы и Zod | `packages/contracts/src/`        |
| Frontend-слайс   | `apps/web/src/<layer>/<slice>/`  |
| Решение          | `docs/adr/NNNN-*.md`             |
| Требование       | `docs/spec/<feature>.md`         |
| Диаграмма        | `UML/NN-*.puml`                  |

В корень новые файлы не класть.

## Именование

- Файлы: `kebab-case.ts`; React-компоненты: `PascalCase.tsx`.
- Переменные и функции: `camelCase`; типы: `PascalCase`.
- БД: таблицы `snake_case`, поля `snake_case`; в Prisma — `@map`/`@@map`.
- Модуль API = доменная сущность: `guests`, `bookings`, `payments`, `expenses`.

## Деньги и даты

- Суммы — целые **копейки**, тип `Kopecks` из `@usadba/contracts`.
- Никаких `float` для денег, никаких `parseFloat` из строки пользователя.
- Даты — ISO 8601; интервалы полуоткрытые `[in, out)`.
- Количество ночей = `differenceInCalendarDays(checkOut, checkIn)`.
- Часовой пояс усадьбы — в конфиге, не «локальный у сервера».

## Ошибки API

```json
{ "error": { "code": "DATES_OVERLAP", "message": "Домик занят на эти даты", "details": {} } }
```

- Код — машиночитаемый `SCREAMING_SNAKE_CASE`.
- Сообщение — для человека, на русском.
- HTTP-статус соответствует коду: 400/401/403/404/409/422.

## Валидация

- Вход валидируется Zod-схемой **до** сервиса.
- Схема живёт в `packages/contracts`, а не в роуте.
- Тип входа = `z.infer<typeof schema>`, руками не дублировать.

## Git

- Conventional Commits на русском: `feat(booking): ...`.
- Один коммит — одна причина.
- Перед коммитом: `npm run typecheck`.
