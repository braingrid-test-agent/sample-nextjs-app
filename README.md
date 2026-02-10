# Task Tracker

A sample Next.js + TypeScript task tracking application.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5.7
- **Validation:** Zod
- **Testing:** Vitest

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── health/route.ts    # Health check endpoint
│   │   └── tasks/route.ts     # Tasks CRUD API
│   ├── dashboard/page.tsx     # Task dashboard (client component)
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Landing page
├── components/
│   ├── create-task-form.tsx   # New task form
│   └── task-card.tsx          # Task display card
├── lib/
│   ├── task-store.ts          # In-memory task storage
│   └── utils.ts               # Utility functions
├── types/
│   └── task.ts                # Task types + Zod schemas
└── __tests__/
    └── utils.test.ts          # Unit tests
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | List tasks (filterable by status/priority) |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks?id=TASK-1` | Update a task |
| DELETE | `/api/tasks?id=TASK-1` | Delete a task |

## Testing

```bash
npm test          # Run tests
npm run test:watch # Watch mode
```

## License

MIT
