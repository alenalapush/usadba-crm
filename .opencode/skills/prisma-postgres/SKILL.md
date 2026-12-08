---
name: Prisma and PostgreSQL
description: Соглашения по схеме Prisma, миграциям, ограничениям целостности, индексам и SQL-представлениям для отчётов.
---

# Prisma и PostgreSQL

## Соглашения схемы

- Модели — `PascalCase`, поля — `camelCase`.
- В БД — `snake_case` через `@map` и `@@map`.
- Первичный ключ — `id String @id @default(uuid())`.
- Время — `createdAt`, `updatedAt` в каждой таблице.
- Мягкое удаление — `deletedAt DateTime?`, физическое запрещено.
- Деньги — `Int` (копейки), не `Float` и не `Decimal` без причины.

## Миграции

- Только `prisma migrate dev` в разработке.
- Одна миграция — одно логическое изменение.
- Каждая миграция проверяется на откат.
- Деструктивные операции (drop, delete) — только с подтверждением.

## Целостность

Пересечения броней — на уровне БД:

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE bookings ADD CONSTRAINT no_overlap
EXCLUDE USING gist (
  unit_id WITH =,
  daterange(check_in, check_out, '[)') WITH &&
) WHERE (status IN ('confirmed', 'checked_in'));
```

Дополнительно:

- `CHECK (check_out > check_in)`;
- `CHECK (amount >= 0)` для платежей и расходов;
- внешние ключи с осмысленным `onDelete` (`Restrict` по умолчанию).

## Индексы

- Внешние ключи индексируются всегда.
- Частые фильтры: `bookings(check_in, check_out)`, `bookings(status)`.
- Не плодить индексы «на всякий случай».

## Отчёты

Тяжёлые агрегаты — в SQL-представлениях, а не в JS:

- `v_revenue_by_month`;
- `v_expense_by_category`;
- `v_unit_occupancy`.

Prisma читает view через `$queryRaw` с типизированным результатом.

## Seed

- Идемпотентен: повторный запуск не дублирует данные.
- Достаточно для демо: 3 домика, 20 гостей, 30 броней, платежи и расходы.

## Производительность

- Не допускать N+1: `include`/`select` осознанно.
- `select` только нужных полей в списках.
- Пагинация обязательна для всех списков.
