interface SimpleEmployee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

const employees: SimpleEmployee[] = [
  { id: 1, name: "Aarav", department: "Engineering", salary: 55000 },
  { id: 2, name: "Diya", department: "HR", salary: 45000 },
  { id: 3, name: "Kabir", department: "Engineering", salary: 62000 }
];

const employeeNames: string[] = employees.map((employee) => employee.name);
const engineeringEmployees = employees.filter(
  (employee) => employee.department === "Engineering"
);
const totalSalary = employees.reduce(
  (total, employee) => total + employee.salary,
  0
);

console.log("Names:", employeeNames);
console.log("Engineering employees:", engineeringEmployees);
console.log("Total salary:", totalSalary);
