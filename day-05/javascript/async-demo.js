
console.log("===== ASYNCHRONOUS JAVASCRIPT =====");

// Callback
function getEmployee(callback) {
    setTimeout(() => {
        const employee = {
            id: 101,
            name: "Rahul",
            department: "IT"
        };

        callback(employee);
    }, 1000);
}

getEmployee((employee) => {
    console.log("\nCallback Result:");
    console.log(employee);
});

// Promise
function getEmployeePromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const employee = {
                id: 102,
                name: "Priya",
                department: "HR"
            };

            resolve(employee);
        }, 1000);
    });
}

getEmployeePromise()
    .then(employee => {
        console.log("\nPromise Result:");
        console.log(employee);
    })
    .catch(error => {
        console.log("Error:", error.message);
    });

// Async and Await
async function displayEmployee() {
    try {
        const employee = await getEmployeePromise();

        console.log("\nAsync/Await Result:");
        console.log(employee);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

displayEmployee();

// Error handling
async function errorExample() {
    try {
        throw new Error("Something went wrong!");
    } catch (error) {
        console.log("\nCaught Error:", error.message);
    }
}

errorExample();

// Event loop demonstration
console.log("\nEvent Loop:");

console.log("1. First");

setTimeout(() => {
    console.log("3. Timeout callback");
}, 0);

Promise.resolve().then(() => {
    console.log("2. Promise callback");
});

console.log("4. Last");
