# Day 6 — TypeScript + React

This submission contains:
- TypeScript practice exercises covering the Day 6 topics.
- A React + TypeScript Employee Management Dashboard.
- A small JSON Server REST API for employee data.

## Requirements
- Node.js 18 or later
- npm
- VS Code (recommended)

## Run the TypeScript exercises
Open a terminal in `day-06/typescript` and run:

```bash
npm install
npm run exercise
```

Each exercise file can also be run individually, for example:

```bash
npx tsx 01-basics.ts
```

## Run the React dashboard and API
Open a terminal in `day-06/react-app` and run:

```bash
npm install
npm run dev:all
```

Then open:
- React application: http://localhost:5173
- Employee API: http://localhost:3001/employees

If you prefer two terminals:
1. `npm run server`
2. `npm run dev`

## Features
- Dashboard metrics: employee count, average salary, department count.
- Employee listing, search, department filter and sorting.
- Employee details.
- Add, edit and delete employees.
- Form validation.
- REST API integration through JSON Server.
- Loading and error states.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/employees` | List employees |
| GET | `/employees/:id` | Get one employee |
| POST | `/employees` | Add employee |
| PUT | `/employees/:id` | Update employee |
| DELETE | `/employees/:id` | Delete employee |

## Notes
The API uses `db.json` as a local development database. It is intended for this training assignment, not production use.
