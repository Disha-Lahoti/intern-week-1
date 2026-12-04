
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const dataFile = path.join(__dirname, "employees.json");

// Read employees from JSON file
function readEmployees() {
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

// Save employees to JSON file
function saveEmployees(employees) {
    fs.writeFileSync(
        dataFile,
        JSON.stringify(employees, null, 4)
    );
}

// Send JSON response
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

// Read request body
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;

            if (body.length > 1000000) {
                reject(new Error("Request body too large"));
                req.destroy();
            }
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body || "{}"));
            } catch (error) {
                reject(new Error("Invalid JSON data"));
            }
        });

        req.on("error", reject);
    });
}

// Validate employee details
function validateEmployee(employee) {
    return (
        typeof employee.name === "string" &&
        employee.name.trim() !== "" &&

        typeof employee.email === "string" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email) &&

        typeof employee.department === "string" &&
        employee.department.trim() !== "" &&

        Number.isFinite(employee.salary) &&
        employee.salary >= 0
    );
}

// Create HTTP server
const server = http.createServer(async (req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    try {

        // GET - Display all employees
        if (pathname === "/api/employees" && req.method === "GET") {

            return sendJSON(res, 200, readEmployees());
        }

        // POST - Add new employee
        if (pathname === "/api/employees" && req.method === "POST") {

            const newEmployee = await readBody(req);

            if (!validateEmployee(newEmployee)) {
                return sendJSON(res, 400, {
                    message: "Please enter valid employee details"
                });
            }

            const employees = readEmployees();

            const emailExists = employees.some(employee =>
                employee.email.toLowerCase() ===
                newEmployee.email.trim().toLowerCase()
            );

            if (emailExists) {
                return sendJSON(res, 409, {
                    message: "Email already exists"
                });
            }

            const employee = {
                id: employees.length
                    ? Math.max(...employees.map(emp => emp.id)) + 1
                    : 1,

                name: newEmployee.name.trim(),
                email: newEmployee.email.trim(),
                department: newEmployee.department.trim(),
                salary: newEmployee.salary
            };

            employees.push(employee);

            saveEmployees(employees);

            return sendJSON(res, 201, {
                message: "Employee added successfully",
                employee
            });
        }

        // Routes containing employee ID
        if (pathname.startsWith("/api/employees/")) {

            const id = Number(pathname.split("/").pop());

            if (!Number.isInteger(id) || id <= 0) {
                return sendJSON(res, 400, {
                    message: "Invalid employee ID"
                });
            }

            const employees = readEmployees();

            const employeeIndex = employees.findIndex(
                employee => employee.id === id
            );

            // GET - Display employee details
            if (req.method === "GET") {

                if (employeeIndex === -1) {
                    return sendJSON(res, 404, {
                        message: "Employee not found"
                    });
                }

                return sendJSON(res, 200, employees[employeeIndex]);
            }

            // PUT - Update employee
            if (req.method === "PUT") {

                if (employeeIndex === -1) {
                    return sendJSON(res, 404, {
                        message: "Employee not found"
                    });
                }

                const updatedEmployee = await readBody(req);

                if (!validateEmployee(updatedEmployee)) {
                    return sendJSON(res, 400, {
                        message: "Please enter valid employee details"
                    });
                }

                const emailExists = employees.some(employee =>
                    employee.id !== id &&
                    employee.email.toLowerCase() ===
                    updatedEmployee.email.trim().toLowerCase()
                );

                if (emailExists) {
                    return sendJSON(res, 409, {
                        message: "Email already exists"
                    });
                }

                employees[employeeIndex] = {
                    id: id,
                    name: updatedEmployee.name.trim(),
                    email: updatedEmployee.email.trim(),
                    department: updatedEmployee.department.trim(),
                    salary: updatedEmployee.salary
                };

                saveEmployees(employees);

                return sendJSON(res, 200, {
                    message: "Employee updated successfully",
                    employee: employees[employeeIndex]
                });
            }

            // DELETE - Remove employee
            if (req.method === "DELETE") {

                if (employeeIndex === -1) {
                    return sendJSON(res, 404, {
                        message: "Employee not found"
                    });
                }

                const deletedEmployee = employees.splice(
                    employeeIndex, 1
                )[0];

                saveEmployees(employees);

                return sendJSON(res, 200, {
                    message: "Employee deleted successfully",
                    employee: deletedEmployee
                });
            }

            return sendJSON(res, 405, {
                message: "Method not allowed"
            });
        }

        // Serve frontend files
        const allowedFiles = [
            "index.html",
            "style.css",
            "app.js"
        ];

        const fileName = pathname === "/"
            ? "index.html"
            : pathname.slice(1);

        if (!allowedFiles.includes(fileName) || req.method !== "GET") {
            return sendJSON(res, 404, {
                message: "File not found"
            });
        }

        const filePath = path.join(__dirname, fileName);

        const contentTypes = {
            ".html": "text/html",
            ".css": "text/css",
            ".js": "text/javascript"
        };

        fs.readFile(filePath, (error, content) => {

            if (error) {
                return sendJSON(res, 404, {
                    message: "File not found"
                });
            }

            res.writeHead(200, {
                "Content-Type": contentTypes[path.extname(filePath)]
            });

            res.end(content);
        });

    } catch (error) {

        if (!res.headersSent) {
            sendJSON(res, 500, {
                message: error.message || "Internal server error"
            });
        }
    }
});

// Start server
server.listen(PORT, () => {
    console.log(`Employee Dashboard running at http://localhost:${PORT}`);
});
