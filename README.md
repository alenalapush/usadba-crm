# Усадьба CRM

Дипломный проект: **CRM и бизнес-учёт для агроусадьбы**.

Система закрывает два контура:

- **CRM** — гости, домики, бронирования, календарь загрузки, платежи.
- **Учёт** — расходы, услуги, отчёты о выручке и прибыли.

## Статус

Каркас репозитория. Реализация модулей — по этапам из `docs/backlog.md`.

## Стек

| Слой               | Технология                  |
| ------------------ | --------------------------- |
| Язык               | TypeScript (strict)         |
| Backend            | Node.js + Express           |
| БД                 | PostgreSQL + Prisma         |
| Frontend           | React + Vite                |
| Архитектура фронта | Feature-Sliced Design (FSD) |
| Репозиторий        | npm workspaces (монорепо)   |
| Тесты              | Vitest + Playwright         |
| Инфраструктура     | Docker Compose              |

## Структура

```text
usadba-crm/
├── .opencode/          # агенты и скиллы AI-first разработки
│   ├── agents/         # роли субагентов
│   └── skills/         # инструкции и чек-листы
├── apps/
│   ├── api/            # Node.js + Express (появится на этапе 1)
│   └── web/            # React + FSD (появится на этапе 1)
├── packages/
│   └── contracts/      # Zod-схемы и типы, общие для api и web
├── docs/
│   ├── adr/            # архитектурные решения
│   ├── spec/           # требования и user stories
│   ├── testing/        # тест-планы (материал для записки)
│   ├── retro/          # кайдзен-итоги итераций
│   ├── backlog.md      # очередь задач и отложенное (later)
│   ├── tech-debt.md    # реестр технического долга
│   └── metrics.md      # метрики процесса
├── UML/                # PlantUML-диаграммы
└── AGENTS.md           # правила для агентов и людей
```

## Быстрый старт

```bash
npm install
npm run typecheck
```

## Редактор

Настройки и рекомендованные расширения — в `.vscode/` (VS Code предложит
установить их при открытии проекта). Форматирование — Prettier
(`.prettierrc.json`), формат при сохранении включён.

## Документация

- [AGENTS.md](AGENTS.md) — правила проекта, принципы и Definition of Done.
- [docs/adr/0001-stack.md](docs/adr/0001-stack.md) — обоснование стека.
- [docs/backlog.md](docs/backlog.md) — план работ и границы MVP.

## Принципы

**KISS · DRY · YAGNI · Kaizen** — см. скиллы в `.opencode/skills/`.
