// An interface describes the shape of an object.
interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
  phone?: string; // Optional property
}

// A type alias can represent unions and other custom types.
type Department = "Engineering" | "HR" | "Finance" | "Marketing";
type EmployeeStatus = "Active" | "On Leave" | "Inactive";

const employee: Employee = {
  id: 101,
  name: "Maya Shah",
  email: "maya@example.com",
  department: "Engineering",
  salary: 65000
};

const department: Department = "Engineering";
const status: EmployeeStatus = "Active";

console.log(employee, department, status);
