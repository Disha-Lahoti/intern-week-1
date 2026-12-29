const model = require("../models/employeeModel");

exports.getAll = (search) => {
  const employees = model.findAll();
  if (!search) return employees;
  const term = search.toLowerCase();
  return employees.filter((employee) =>
    employee.name.toLowerCase().includes(term) ||
    employee.department.toLowerCase().includes(term) ||
    employee.email.toLowerCase().includes(term)
  );
};
exports.getById = (id) => model.findById(Number(id));
exports.create = (data) => model.create(data);
exports.update = (id, data) => model.update(Number(id), data);
exports.remove = (id) => model.remove(Number(id));
