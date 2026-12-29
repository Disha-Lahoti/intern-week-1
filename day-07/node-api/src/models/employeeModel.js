let employees = [
  { id: 1, name: "Aarav Sharma", email: "aarav@example.com", department: "Engineering", role: "Frontend Developer", salary: 55000 },
  { id: 2, name: "Diya Patel", email: "diya@example.com", department: "Design", role: "UI Designer", salary: 48000 },
  { id: 3, name: "Kabir Mehta", email: "kabir@example.com", department: "Engineering", role: "Backend Developer", salary: 62000 },
  { id: 4, name: "Maya Shah", email: "maya@example.com", department: "HR", role: "HR Executive", salary: 42000 }
];
let nextId = 5;

exports.findAll = () => [...employees];
exports.findById = (id) => employees.find((employee) => employee.id === id);
exports.create = (data) => {
  const employee = { id: nextId++, ...data, salary: Number(data.salary) };
  employees.push(employee);
  return employee;
};
exports.update = (id, data) => {
  const index = employees.findIndex((employee) => employee.id === id);
  if (index === -1) return null;
  employees[index] = { id, ...data, salary: Number(data.salary) };
  return employees[index];
};
exports.remove = (id) => {
  const previousLength = employees.length;
  employees = employees.filter((employee) => employee.id !== id);
  return employees.length !== previousLength;
};
