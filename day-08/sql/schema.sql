CREATE DATABASE IF NOT EXISTS facility_management;
USE facility_management;

CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE departments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE employees (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    department_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    salary DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_employees_department
        FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE facilities (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    location VARCHAR(150) NOT NULL,
    status ENUM('good', 'needs_attention', 'poor') NOT NULL DEFAULT 'good',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inspections (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    facility_id BIGINT UNSIGNED NOT NULL,
    inspected_by BIGINT UNSIGNED NULL,
    inspection_date DATE NOT NULL,
    cleanliness_score DECIMAL(5,2) NOT NULL,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_inspections_facility
        FOREIGN KEY (facility_id) REFERENCES facilities(id),
    CONSTRAINT fk_inspections_user
        FOREIGN KEY (inspected_by) REFERENCES users(id)
);

CREATE TABLE complaints (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    facility_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NULL,
    description TEXT NOT NULL,
    status ENUM('open', 'in_progress', 'resolved') NOT NULL DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_complaints_facility
        FOREIGN KEY (facility_id) REFERENCES facilities(id),
    CONSTRAINT fk_complaints_user
        FOREIGN KEY (user_id) REFERENCES users(id)
);

INSERT INTO users (name, email, password) VALUES
('Aarav Sharma', 'aarav@example.com', 'demo-hash'),
('Diya Patil', 'diya@example.com', 'demo-hash');

INSERT INTO departments (name) VALUES
('Engineering'), ('Human Resources'), ('Operations');

INSERT INTO employees (department_id, name, email, salary) VALUES
(1, 'Rohan Kulkarni', 'rohan@example.com', 65000),
(1, 'Meera Joshi', 'meera@example.com', 72000),
(2, 'Kabir Shah', 'kabir@example.com', 52000),
(3, 'Anaya Deshmukh', 'anaya@example.com', 48000);

INSERT INTO facilities (name, location, status) VALUES
('Main Office', 'Nagpur', 'good'),
('Training Centre', 'Pune', 'needs_attention'),
('Warehouse', 'Nashik', 'poor');

INSERT INTO inspections (facility_id, inspected_by, inspection_date, cleanliness_score, notes) VALUES
(1, 1, '2026-12-01', 92, 'Clean and maintained'),
(2, 2, '2026-12-05', 68, 'Washrooms need attention'),
(3, 1, '2026-12-10', 42, 'Waste disposal issue');

INSERT INTO complaints (facility_id, user_id, description, status) VALUES
(2, 1, 'Washroom cleanliness needs improvement', 'open'),
(3, 2, 'Waste collection is delayed', 'in_progress'),
(3, 1, 'Damaged lighting near storage area', 'resolved');

CREATE INDEX idx_employees_department_id ON employees(department_id);
CREATE INDEX idx_inspections_facility_date ON inspections(facility_id, inspection_date);
CREATE INDEX idx_complaints_facility_status ON complaints(facility_id, status);
