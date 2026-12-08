---
name: TypeScript Strict
description: Правила строгой типизации — запрет any, branded types, вывод из Zod, дискриминированные союзы, обработка ошибок.
---

# TypeScript Strict

## Базовые правила

- `strict: true`, `noUncheckedIndexedAccess: true`.
- `any` запрещён. Для неизвестного входа — `unknown` + проверка.
- `as` — только с комментарием, почему безопасно.
- `!` (non-null assertion) — только там, где инвариант доказан рядом.
- Импорт типов — `import type { X } from '...'`.

## Единственный источник типов

```ts
export const createBookingSchema = z.object({ /* ... */ });
export type CreateBookingInput = z.infer<typeof createBookingSchema>;
```

Тип руками не дублируется. DTO живёт в `packages/contracts`.

## Branded types

Деньги и идентификаторы не должны смешиваться:

```ts
type Kopecks = number & { readonly __brand: 'Kopecks' };
```

Ошибка «рубли вместо копеек» ловится компилятором, а не на защите.

## Состояния — дискриминированный союз

```ts
type BookingState =
  | { status: 'new' }
  | { status: 'confirmed'; confirmedAt: Date }
  | { status: 'cancelled'; reason: string };
```

`switch` по `status` заставляет обработать все ветки.

## Ошибки

- Доменные ошибки — класс `AppError` с `code` и `status`.
- В `catch` — `unknown`, затем проверка `instanceof`.
- Не глотать ошибки пустым `catch {}`.

## Prisma и DTO

`Prisma.BookingCreateInput` и `CreateBookingInput` — разные типы.
Маппинг между ними явный, в одном месте (repository/service).

## Promise

- `no-floating-promises`: каждый промис либо `await`, либо явный `void`.
- Параллельные независимые запросы — `Promise.all`.
