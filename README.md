# Day 05 – JavaScript

## Objective
Learn modern JavaScript, asynchronous programming and APIs. Build an Employee Dashboard that uses JSON data and REST API operations.

## Technologies Used
- HTML
- CSS
- JavaScript (ES6+)
- Node.js
- HTTP
- JSON
- REST APIs

## 1. JavaScript Fundamentals

Practised the following concepts:
- let and const
- Data types
- Functions and arrow functions
- Arrays and objects
- Destructuring
- Spread and rest operators
- Template literals
- Scope and closures
- Hoisting

## 2. JavaScript Array Methods

Implemented and practised:
- map()
- filter()
- reduce()
- find()
- some()
- every()
- sort()

## 3. Asynchronous JavaScript

Practised:
- Callbacks
- Promises
- async/await
- Event loop
- Error handling

## 4. Employee Dashboard

Developed an Employee Management Dashboard using HTML, CSS, JavaScript and Node.js.

### Features
- Display all employees
- Search employees by name, email or department
- Filter employees by department
- Sort employees by name and salary
- View employee details
- Add new employees
- Edit employee information
- Delete employee records

## 5. REST API Operations

The application uses the following HTTP methods:

| Method | Operation |
|---|---|
| GET | Retrieve employee records |
| POST | Add a new employee |
| PUT | Update employee details |
| DELETE | Delete employee records |

## 6. Project Structure

```text
day-05/
│
├── javascript/
│   ├── fundamentals.js
│   ├── array-methods.js
│   └── async-demo.js
│
├── employee-dashboard/
│   ├── server.js
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── employees.json
│
└── README.md
```

## 7. How to Run

### Step 1: Run JavaScript Practice Files

Open the terminal inside the javascript folder.

```bash
node fundamentals.js
node array-methods.js
node async-demo.js
```

### Step 2: Start the Employee Dashboard

Navigate to the employee-dashboard folder.

```bash
cd employee-dashboard
```

Start the Node.js server.

```bash
node server.js
```

### Step 3: Open the Dashboard

Open the following URL in your browser:

http://localhost:3000

## 8. Data Storage

Employee records are stored in `employees.json`.

The application reads and updates this JSON file through the Node.js backend.

## Conclusion

Successfully practised modern JavaScript concepts, array methods, asynchronous programming and REST API integration by developing an Employee Dashboard with employee management operations.
