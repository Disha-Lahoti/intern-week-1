interface StaffMember {
  name: string;
  salary: number;
}

// Typed parameters and return value.
function calculateAnnualSalary(monthlySalary: number): number {
  return monthlySalary * 12;
}

// Optional parameter.
function greetEmployee(name: string, role?: string): string {
  return role ? `Hello ${name}, ${role}!` : `Hello ${name}!`;
}

// Union type parameter.
function formatEmployeeId(id: number | string): string {
  return `EMP-${id}`;
}

// Arrow function with types.
const giveRaise = (employee: StaffMember, amount: number): StaffMember => ({
  ...employee,
  salary: employee.salary + amount
});

const staff: StaffMember = { name: "Rohan", salary: 50000 };

console.log(calculateAnnualSalary(staff.salary));
console.log(greetEmployee("Rohan", "Developer"));
console.log(formatEmployeeId(101));
console.log(giveRaise(staff, 5000));
