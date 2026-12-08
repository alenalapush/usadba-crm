---
name: FSD Architecture
description: Слои, слайсы, сегменты и правила импортов Feature-Sliced Design для фронтенда. Использовать при создании любого слайса или ревью фронтенда.
---

# Feature-Sliced Design

## Слои (импорт только вниз)

```text
app → pages → widgets → features → entities → shared
```

Из `shared` нельзя импортировать ничего выше. Из `entities` — ничего из
`features` и выше.

## Слайсы проекта

| Слой       | Слайсы                                                                                       |
| ---------- | -------------------------------------------------------------------------------------------- |
| `app`      | провайдеры, роутер, глобальные стили                                                         |
| `pages`    | login, dashboard, guests, bookings, calendar, finance, reports                               |
| `widgets`  | app-shell, booking-calendar, guests-table, finance-summary, revenue-chart                    |
| `features` | login-by-password, create-booking, cancel-booking, add-payment, add-expense, filter-bookings |
| `entities` | user, guest, unit, booking, payment, expense                                                 |
| `shared`   | ui, api, lib, config                                                                         |

## Слайс

- Папка с обязательным `index.ts` — публичный API.
- Импорт снаружи — только через `index.ts`, не вглубь.
- Сегменты: `ui/`, `model/`, `api/`, `lib/`, `config/`.

```text
features/create-booking/
├── ui/CreateBookingForm.tsx
├── model/useCreateBooking.ts
├── api/create-booking.ts
└── index.ts
```

## Запреты

- Кросс-импорты между слайсами одного слоя.
- Импорт «вверх» по слоям.
- Бизнес-логика в `ui/`.
- `fetch` в компонентах: только `shared/api`.
- `processes/` — не использовать (устарел в FSD 2.1).

## Два разных shared

- `packages/contracts` — Zod и DTO для api + web.
- `apps/web/src/shared` — FSD-слой (ui, api, lib, config).

Не путать и не смешивать.

## Проверка

Границы слоёв проверяются линтером (`eslint-plugin-boundaries`).
Нарушение = BLOCK на ревью.
