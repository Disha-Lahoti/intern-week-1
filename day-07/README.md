# Day 7 — Next.js + Node.js

This folder contains the Day 7 deliverables from the internship training document:

- `nextjs-app/` — Next.js App Router employee dashboard.
- `node-api/` — Express REST API with routes, controllers, services, models, middleware and utils.

## Requirements
- Node.js 20.9+ (Node 22 is suitable)
- npm

## 1. Start the Express API

```powershell
cd node-api
npm install
npm run dev
```

API runs at `http://localhost:4000`.
Health check: `http://localhost:4000/api/health`
Employees: `http://localhost:4000/api/employees`

The API uses an in-memory data store for easy local practice. Data resets when the API restarts.

## 2. Start the Next.js app

Open a second terminal:

```powershell
cd nextjs-app
npm install
```

Copy `.env.example` to `.env.local` (or create `.env.local`) and keep:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Then run:

```powershell
npm run dev
```

Open `http://localhost:3000`.

Start the API before using the Next.js app.

## Routes in the Next.js app
- `/` — employee dashboard
- `/employees` — employee list with search
- `/employees/create` — create employee
- `/employees/[id]` — employee details and edit/delete actions

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | List employees; optional `?search=` |
| GET | `/api/employees/:id` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

## Notes
- This is a learning implementation, not production authentication.
- Validation and centralized error handling are included.
- API data is held in memory; replace the model with a database in a later exercise.
