USE facility_management;

-- 1. Display all employees
SELECT * FROM employees;

-- 2. Employees in each department
SELECT d.name AS department, e.name AS employee, e.salary
FROM employees e
JOIN departments d ON d.id = e.department_id
ORDER BY d.name, e.name;

-- 3. Average salary by department (GROUP BY)
SELECT d.name AS department, AVG(e.salary) AS average_salary
FROM departments d
LEFT JOIN employees e ON e.department_id = d.id
GROUP BY d.id, d.name;

-- 4. Departments whose average salary is above 55000 (HAVING)
SELECT d.name AS department, AVG(e.salary) AS average_salary
FROM departments d
JOIN employees e ON e.department_id = d.id
GROUP BY d.id, d.name
HAVING AVG(e.salary) > 55000;

-- 5. Highest-paid employee
SELECT name, salary
FROM employees
WHERE salary = (SELECT MAX(salary) FROM employees);

-- 6. Facilities in poor condition
SELECT * FROM facilities
WHERE status = 'poor'
ORDER BY name;

-- 7. Complaint count for each facility
SELECT f.name AS facility, COUNT(c.id) AS complaint_count
FROM facilities f
LEFT JOIN complaints c ON c.facility_id = f.id
GROUP BY f.id, f.name
ORDER BY complaint_count DESC;

-- 8. Inspection history for each facility
SELECT f.name AS facility, i.inspection_date, i.cleanliness_score, i.notes
FROM inspections i
JOIN facilities f ON f.id = i.facility_id
ORDER BY f.name, i.inspection_date DESC;

-- 9. Employees earning above the overall average (subquery)
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- 10. Filter and sort example
SELECT name, salary
FROM employees
WHERE salary >= 50000
ORDER BY salary DESC;

-- 11. Transaction example: transfer an employee to another department
START TRANSACTION;
UPDATE employees SET department_id = 3 WHERE id = 2;
-- Check the result before choosing COMMIT or ROLLBACK.
SELECT * FROM employees WHERE id = 2;
ROLLBACK;
