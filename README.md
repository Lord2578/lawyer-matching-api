# RiseLe Backend

Бекенд для платформи пошуку юристів. Тестове завдання.

## Стек

**NestJS + TypeScript + TypeORM + PostgreSQL**

Вибрав NestJS тому що він змушує думати про архітектуру одразу — модулі, DI, розподіл на Controller/Service/Repository виходить з коробки. TypeScript знайомий по фронту, тому вибір очевидний. TypeORM добре інтегрується з Nest і дає нормальний QueryBuilder для складніших запитів.

## Запуск

### Локально

Потрібен Node.js 18+ і PostgreSQL.

```bash
npm install
cp .env.example .env
# відредагувати .env — вказати свої DB_USER, DB_PASSWORD, DB_NAME

# якщо PostgreSQL встановлений через Homebrew (macOS):
brew services start postgresql@17

# створити базу даних (один раз)
# замість $(whoami) підставиться твій macOS юзер (напр. vitaliibodnar)
psql -U $(whoami) -d postgres -c "CREATE DATABASE risele;"

# запустити сервер (таблиці створяться автоматично)
npm run start:dev

# заповнити тестовими даними
npm run seed
```

### Docker

```bash
docker-compose up -d
docker exec risele_api npm run seed
```

API: `http://localhost:3000`
Swagger: `http://localhost:3000/api/docs`

## Міграції

В dev режимі таблиці створюються автоматично (`synchronize: true`).
Для production:

```bash
npm run migration:run
```

## Тести

```bash
npm run test
npm run test:cov
```

## Ендпоінти

### POST /api/match-lawyers

Підбір юристів за брифом.

```json
{
  "category_id": 1,
  "city": "Київ",
  "urgency": "high",
  "brief_text": "..."
}
```

Юристи з потрібного міста йдуть першими, далі сортування за рейтингом. Повертає max 5.

### POST /api/leads

```json
{
  "client_id": 10,
  "lawyer_id": 1,
  "brief_data": { ... }
}
```

### PATCH /api/leads/:id/status

```json
{ "status": "accepted" }
```

Статус міняється тільки з `new` → `accepted/declined`. Якщо лід вже не `new` — повертає 422.
При `accepted` — створюється запис у `chats`.

## Структура БД

```
categories — юридичні категорії
lawyers — юристи (місто, рейтинг)
lawyer_categories — M2M зв'язок
leads — заявки (client_id, lawyer_id, brief_data, status)
chats — створюється коли юрист приймає заявку
```

## Тестові дані

Після `npm run seed` в БД буде 15 юристів і 6 категорій.

Категорії:
- 1 — Сімейне право
- 2 — Кримінальне право
- 3 — Корпоративне право
- 4 — Нерухомість
- 5 — Трудове право
- 6 — Інтелектуальна власність
