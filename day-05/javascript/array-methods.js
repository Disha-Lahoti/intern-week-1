
console.log("===== JAVASCRIPT ARRAY METHODS =====");

const employees = [
    { id: 1, name: "Rahul", department: "IT", salary: 40000 },
    { id: 2, name: "Priya", department: "HR", salary: 35000 },
    { id: 3, name: "Amit", department: "IT", salary: 50000 },
    { id: 4, name: "Sneha", department: "Finance", salary: 45000 },
    { id: 5, name: "Rohan", department: "Sales", salary: 30000 }
];

// map - Get employee names
const names = employees.map(employee => employee.name);

console.log("\nEmployee Names:");
console.log(names);

// filter - Find IT employees
const itEmployees = employees.filter(
    employee => employee.department === "IT"
);

console.log("\nIT Employees:");
console.log(itEmployees);

// reduce - Calculate total salary
const totalSalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
);

console.log("\nTotal Salary:", totalSalary);

// find - Find employee by ID
const employee = employees.find(
    employee => employee.id === 3
);

console.log("\nEmployee with ID 3:");
console.log(employee);

// some - Check if any salary is above 45000
const highSalaryExists = employees.some(
    employee => employee.salary > 45000
);

console.log("\nSalary above 45000 exists:", highSalaryExists);

// every - Check if all salaries are above 25000
const allHaveSalary = employees.every(
    employee => employee.salary > 25000
);

console.log("\nAll salaries above 25000:", allHaveSalary);

// sort - Sort by salary
const sortedEmployees = [...employees].sort(
    (a, b) => a.salary - b.salary
);

console.log("\nEmployees sorted by salary:");
console.log(sortedEmployees);
