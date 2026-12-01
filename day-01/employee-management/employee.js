const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let employees = [];

function showMenu() {
    console.log("\n===== EMPLOYEE MANAGEMENT SYSTEM =====");
    console.log("1. Add Employee");
    console.log("2. Update Employee");
    console.log("3. Delete Employee");
    console.log("4. Search Employee");
    console.log("5. Display All Employees");
    console.log("6. Highest Salary");
    console.log("7. Average Salary");
    console.log("8. Department Filter");
    console.log("9. Exit");

    rl.question("Enter your choice: ", function(choice) {
        if (choice === "1") {
            addEmployee();
        } else if (choice === "2") {
            updateEmployee();
        } else if (choice === "3") {
            deleteEmployee();
        } else if (choice === "4") {
            searchEmployee();
        } else if (choice === "5") {
            displayEmployees();
        } else if (choice === "6") {
            highestSalary();
        } else if (choice === "7") {
            averageSalary();
        } else if (choice === "8") {
            filterDepartment();
        } else if (choice === "9") {
            console.log("Thank you for using the system!");
            rl.close();
        } else {
            console.log("Invalid choice. Try again.");
            showMenu();
        }
    });
}

function addEmployee() {
    rl.question("Enter employee ID: ", function(id) {
        if (employees.some(emp => emp.id === id)) {
            console.log("Employee ID already exists.");
            return showMenu();
        }

        rl.question("Enter employee name: ", function(name) {
            rl.question("Enter department: ", function(department) {
                rl.question("Enter salary: ", function(salary) {
                    let employee = {
                        id: id,
                        name: name,
                        department: department,
                        salary: Number(salary)
                    };

                    if (name.trim() === "" || department.trim() === "" ||
                        salary.trim() === "" || !Number.isFinite(Number(salary)) ||
                        Number(salary) < 0) {
                        console.log("Please enter valid employee details.");
                        return showMenu();
                    }

                    employees.push(employee);

                    console.log("Employee added successfully!");
                    showMenu();
                });
            });
        });
    });
}

function updateEmployee() {
    rl.question("Enter employee ID to update: ", function(id) {
        let employee = employees.find(emp => emp.id === id);

        if (employee) {
            rl.question("Enter new name: ", function(name) {
                rl.question("Enter new department: ", function(department) {
                    rl.question("Enter new salary: ", function(salary) {
                        if (name.trim() === "" || department.trim() === "" ||
                            salary.trim() === "" || !Number.isFinite(Number(salary)) ||
                            Number(salary) < 0) {
                            console.log("Please enter valid details.");
                            return showMenu();
                        }

                        employee.name = name;
                        employee.department = department;
                        employee.salary = Number(salary);

                        console.log("Employee updated successfully!");
                        showMenu();
                    });
                });
            });
        } else {
            console.log("Employee not found.");
            showMenu();
        }
    });
}

function deleteEmployee() {
    rl.question("Enter employee ID to delete: ", function(id) {
        let oldLength = employees.length;

        employees = employees.filter(emp => emp.id !== id);

        if (employees.length < oldLength) {
            console.log("Employee deleted successfully!");
        } else {
            console.log("Employee not found.");
        }

        showMenu();
    });
}

function searchEmployee() {
    rl.question("Enter employee ID to search: ", function(id) {
        let employee = employees.find(emp => emp.id === id);

        if (employee) {
            console.log(employee);
        } else {
            console.log("Employee not found.");
        }

        showMenu();
    });
}

function displayEmployees() {
    if (employees.length === 0) {
        console.log("No employees available.");
    } else {
        console.log("\nEmployee List:");

        for (let i = 0; i < employees.length; i++) {
            console.log(employees[i]);
        }
    }

    showMenu();
}

function highestSalary() {
    if (employees.length === 0) {
        console.log("No employee records available.");
    } else {
        let highest = employees[0];

        for (let i = 1; i < employees.length; i++) {
            if (employees[i].salary > highest.salary) {
                highest = employees[i];
            }
        }

        console.log("Employee with highest salary:");
        console.log(highest);
    }

    showMenu();
}

function averageSalary() {
    if (employees.length === 0) {
        console.log("No employee records available.");
    } else {
        let total = 0;

        for (let i = 0; i < employees.length; i++) {
            total = total + employees[i].salary;
        }

        let average = total / employees.length;

        console.log("Average Salary:", average);
    }

    showMenu();
}

function filterDepartment() {
    rl.question("Enter department name: ", function(department) {
        let result = employees.filter(function(emp) {
            return emp.department.toLowerCase() === department.toLowerCase();
        });

        if (result.length === 0) {
            console.log("No employees found in this department.");
        } else {
            console.log("Employees in", department, "department:");
            console.log(result);
        }

        showMenu();
    });
}

showMenu();