# Database design

Database: `facility_management`

## Tables and relationships

- `departments` 1 → many `employees`
- `facilities` 1 → many `inspections`
- `facilities` 1 → many `complaints`
- `users` 1 → many `inspections` (optional inspector)
- `users` 1 → many `complaints` (optional complainant)

## Keys

Every table has an auto-incrementing primary key named `id`. Foreign keys connect related records and prevent orphaned references.

## Indexes

Indexes are added to frequently filtered/joined columns:
- `employees.department_id`
- `inspections(facility_id, inspection_date)`
- `complaints(facility_id, status)`

## Note

The sample `users.password` values in `schema.sql` are placeholders for SQL practice only. Never store plain-text passwords in a real application; use Laravel's password hashing.
