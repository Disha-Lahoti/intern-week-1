# Day 8 — Database + Laravel

This starter project contains the SQL exercises, database design, and Laravel API source files for the Day 8 assignment.

## Folder structure

```text
day-08/
├── sql/
│   ├── schema.sql
│   └── queries.sql
├── database/
│   └── README.md
├── laravel-api/
│   ├── README.md
│   ├── routes/
│   │   └── api.php
│   ├── app/
│   │   ├── Models/
│   │   │   ├── Facility.php
│   │   │   ├── Inspection.php
│   │   │   └── Complaint.php
│   │   └── Http/
│   │       └── Controllers/Api/
│   │           ├── FacilityController.php
│   │           ├── InspectionController.php
│   │           └── ComplaintController.php
│   └── database/
│       └── migrations/
│           ├── create_facilities_table.php
│           ├── create_inspections_table.php
│           └── create_complaints_table.php
└── README.md
```

## Requirements

- MySQL Server / MySQL Workbench
- PHP and Composer
- Laravel
- VS Code

The `laravel-api` folder contains source files to copy into a fresh Laravel application. It is not a complete Laravel installation by itself.

## SQL setup

1. Open MySQL Workbench.
2. Open `sql/schema.sql` and execute it.
3. Open `sql/queries.sql` and run the queries after the schema script.
4. Read `database/README.md` for the relationships.

## Laravel setup

Open PowerShell in `day-08` and run:

```powershell
composer create-project laravel/laravel laravel-project
cd laravel-project
php artisan install:api
```

Configure the database values in `laravel-project/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=facility_management
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
```

Copy the contents of this starter's `laravel-api/app` and `laravel-api/routes/api.php` into the matching locations in `laravel-project`. Copy the three migration files into `laravel-project/database/migrations/`.

If your Laravel version already has API routes configured, do not run `install:api` again.

Then run:

```powershell
php artisan migrate
php artisan serve
```

Test the API at `http://127.0.0.1:8000/api`.

See `laravel-api/README.md` for endpoint examples.

## Important

- SQL schema and Laravel migrations are two alternative ways to create the core tables. For the Laravel API exercise, use migrations to create the Laravel database tables. Do not execute both against the same already-created tables.
- The Laravel API examples use basic validation and Eloquent relationships. Authentication is not enabled in this starter; it is a learning topic for Day 8.
- Update this README with screenshots, issues faced, solutions, and final test results as you complete the tasks.
