const service = require("../services/employeeService");

exports.getEmployees = (req, res, next) => {
  try {
    res.json(service.getAll(req.query.search || ""));
  } catch (error) { next(error); }
};

exports.getEmployeeById = (req, res, next) => {
  try {
    const employee = service.getById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) { next(error); }
};

exports.createEmployee = (req, res, next) => {
  try {
    const employee = service.create(req.body);
    res.status(201).json(employee);
  } catch (error) { next(error); }
};

exports.updateEmployee = (req, res, next) => {
  try {
    const employee = service.update(req.params.id, req.body);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) { next(error); }
};

exports.deleteEmployee = (req, res, next) => {
  try {
    const deleted = service.remove(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted successfully" });
  } catch (error) { next(error); }
};
