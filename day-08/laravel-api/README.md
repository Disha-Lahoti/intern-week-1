# Laravel API starter files

These are source files to add to a fresh Laravel application. This folder is not a complete Laravel installation.

## Setup

From `D:\intern-week-1\day-08`, create a Laravel project:

```powershell
composer create-project laravel/laravel laravel-project
cd laravel-project
php artisan install:api
```

Set the MySQL connection in `.env`, create the `facility_management` database, then copy this starter's `app` folder and `routes/api.php` into the new project. Copy the migration files into `database/migrations`.

Run:

```powershell
php artisan migrate
php artisan serve
```

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/facilities` | List facilities |
| POST | `/api/facilities` | Create facility |
| GET | `/api/facilities/{id}` | Show facility |
| PUT/PATCH | `/api/facilities/{id}` | Update facility |
| DELETE | `/api/facilities/{id}` | Delete facility |
| GET | `/api/inspections` | List inspections |
| POST | `/api/inspections` | Create inspection |
| GET | `/api/complaints` | List complaints |
| POST | `/api/complaints` | Create complaint |

Example facility JSON:

```json
{
  "name": "Library",
  "location": "Nagpur",
  "status": "good"
}
```

Use Postman, Thunder Client, or curl to test the endpoints.
