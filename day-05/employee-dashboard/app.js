
const API_URL = "/api/employees";

let employees = [];

// Reusable API request function
async function apiRequest(url, options = {}) {

    const response = await fetch(url, {
        ...options,

        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}

// GET - Load all employees
async function loadEmployees() {

    try {

        employees = await apiRequest(API_URL);

        displayEmployees();
        updateStatistics();

    } catch (error) {
        alert(error.message);
    }
}

// Display employees
function displayEmployees() {

    const table = document.getElementById("employeeTable");

    table.replaceChildren();

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const department = document
        .getElementById("departmentFilter")
        .value;

    const sortOption = document
        .getElementById("sortOption")
        .value;

    // Search and filter
    let filteredEmployees = employees.filter(employee => {

        const matchesSearch =
            employee.name.toLowerCase().includes(searchText) ||
            employee.email.toLowerCase().includes(searchText) ||
            employee.department.toLowerCase().includes(searchText);

        const matchesDepartment =
            department === "" ||
            employee.department === department;

        return matchesSearch && matchesDepartment;
    });

    // Sort employees
    if (sortOption === "name") {

        filteredEmployees.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    } else if (sortOption === "salaryLow") {

        filteredEmployees.sort((a, b) =>
            a.salary - b.salary
        );

    } else if (sortOption === "salaryHigh") {

        filteredEmployees.sort((a, b) =>
            b.salary - a.salary
        );
    }

    // Create employee rows
    filteredEmployees.forEach(employee => {

        const row = document.createElement("tr");

        const values = [
            employee.id,
            employee.name,
            employee.email,
            employee.department,
            `₹${employee.salary.toLocaleString("en-IN")}`
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        // Action buttons
        const actionCell = document.createElement("td");

        const actionButtons = document.createElement("div");

        actionButtons.className = "action-buttons";

        // View button
        const viewButton = document.createElement("button");

        viewButton.textContent = "View";
        viewButton.className = "view-btn";

        viewButton.addEventListener("click", () => {
            viewEmployee(employee.id);
        });

        // Edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editEmployee(employee.id);
        });

        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteEmployee(employee.id);
        });

        actionButtons.append(
            viewButton,
            editButton,
            deleteButton
        );

        actionCell.appendChild(actionButtons);

        row.appendChild(actionCell);

        table.appendChild(row);
    });

    // If no employees are found
    if (filteredEmployees.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No employees found.";

        row.appendChild(cell);

        table.appendChild(row);
    }
}

// Update dashboard statistics
function updateStatistics() {

    document.getElementById("totalEmployees").textContent =
        employees.length;

    const departments = new Set(
        employees.map(employee => employee.department)
    );

    document.getElementById("totalDepartments").textContent =
        departments.size;
}

// GET - View employee details
async function viewEmployee(id) {

    try {

        const employee = await apiRequest(`${API_URL}/${id}`);

        const details = document.getElementById("employeeDetails");

        details.replaceChildren();

        const fields = [
            ["Employee ID", employee.id],
            ["Name", employee.name],
            ["Email", employee.email],
            ["Department", employee.department],
            [
                "Salary",
                `₹${employee.salary.toLocaleString("en-IN")}`
            ]
        ];

        fields.forEach(([label, value]) => {

            const paragraph = document.createElement("p");

            const strong = document.createElement("strong");

            strong.textContent = `${label}: `;

            paragraph.append(
                strong,
                document.createTextNode(String(value))
            );

            details.appendChild(paragraph);
        });

        document.getElementById("detailsSection").hidden = false;

    } catch (error) {
        alert(error.message);
    }
}

// Open add employee form
function openAddForm() {

    document.getElementById("employeeForm").reset();

    document.getElementById("employeeId").value = "";

    document.getElementById("formTitle").textContent =
        "Add Employee";

    document.getElementById("formSection").hidden = false;
}

// Open edit employee form
function editEmployee(id) {

    const employee = employees.find(
        employee => employee.id === id
    );

    if (!employee) return;

    document.getElementById("employeeId").value = employee.id;

    document.getElementById("name").value = employee.name;

    document.getElementById("email").value = employee.email;

    document.getElementById("department").value =
        employee.department;

    document.getElementById("salary").value = employee.salary;

    document.getElementById("formTitle").textContent =
        "Edit Employee";

    document.getElementById("formSection").hidden = false;
}

// POST and PUT - Save employee
async function saveEmployee(event) {

    event.preventDefault();

    const id = document.getElementById("employeeId").value;

    const employee = {
        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        department: document.getElementById("department").value,

        salary: Number(document.getElementById("salary").value)
    };

    try {

        if (id) {

            // PUT - Update employee
            await apiRequest(`${API_URL}/${id}`, {
                method: "PUT",
                body: JSON.stringify(employee)
            });

            alert("Employee updated successfully!");

        } else {

            // POST - Add employee
            await apiRequest(API_URL, {
                method: "POST",
                body: JSON.stringify(employee)
            });

            alert("Employee added successfully!");
        }

        document.getElementById("employeeForm").reset();

        document.getElementById("formSection").hidden = true;

        await loadEmployees();

    } catch (error) {
        alert(error.message);
    }
}

// DELETE - Delete employee
async function deleteEmployee(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmation) return;

    try {

        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        alert("Employee deleted successfully!");

        await loadEmployees();

    } catch (error) {
        alert(error.message);
    }
}

// Event listeners
document.getElementById("searchInput")
    .addEventListener("input", displayEmployees);

document.getElementById("departmentFilter")
    .addEventListener("change", displayEmployees);

document.getElementById("sortOption")
    .addEventListener("change", displayEmployees);

document.getElementById("addEmployeeBtn")
    .addEventListener("click", openAddForm);

document.getElementById("employeeForm")
    .addEventListener("submit", saveEmployee);

document.getElementById("cancelBtn")
    .addEventListener("click", () => {

        document.getElementById("formSection").hidden = true;

    });

document.getElementById("closeDetailsBtn")
    .addEventListener("click", () => {

        document.getElementById("detailsSection").hidden = true;

    });

// Load employees when the page opens
loadEmployees();
