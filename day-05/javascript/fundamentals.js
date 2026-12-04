
console.log("===== JAVASCRIPT FUNDAMENTALS =====");

// let and const
let employeeName = "Disha";
const company = "ABC Technologies";

console.log("Employee:", employeeName);
console.log("Company:", company);

// Data types
let age = 22;
let salary = 35000;
let isActive = true;
let skills = ["JavaScript", "Python", "SQL"];
let employee = {
    id: 101,
    name: "Rahul",
    department: "IT"
};

console.log("\nData Types:");
console.log(typeof employeeName);
console.log(typeof age);
console.log(typeof isActive);
console.log(Array.isArray(skills));
console.log(typeof employee);

// Normal function
function calculateSalary(basicSalary, bonus) {
    return basicSalary + bonus;
}

console.log("\nTotal Salary:", calculateSalary(30000, 5000));

// Arrow function
const greet = (name) => {
    return `Welcome ${name}!`;
};

console.log(greet(employeeName));

// Arrays
let departments = ["IT", "HR", "Finance", "Sales"];

console.log("\nDepartments:");
console.log(departments);

// Objects
let employeeDetails = {
    id: 102,
    name: "Priya",
    department: "HR",
    salary: 40000
};

console.log("\nEmployee Details:");
console.log(employeeDetails);

// Destructuring
const { id, name, department } = employeeDetails;

console.log("\nDestructuring:");
console.log(id, name, department);

// Spread operator
let updatedEmployee = {
    ...employeeDetails,
    salary: 45000
};

console.log("\nUpdated Employee:");
console.log(updatedEmployee);

// Rest operator
function calculateTotal(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log("\nTotal:", calculateTotal(1000, 2000, 3000));

// Template literals
console.log(
    `Employee ${name} works in ${department} department.`
);

// Scope
function scopeExample() {
    let message = "Inside function";
    console.log(message);
}

scopeExample();

// Closure
function counter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const increment = counter();

console.log("\nClosure:");
console.log(increment());
console.log(increment());
console.log(increment());
