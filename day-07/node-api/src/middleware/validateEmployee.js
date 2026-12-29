module.exports = (req, res, next) => {
  const { name, email, department, role, salary } = req.body;
  const errors = [];
  if (!name || !name.trim()) errors.push("Name is required");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("A valid email is required");
  if (!department || !department.trim()) errors.push("Department is required");
  if (!role || !role.trim()) errors.push("Role is required");
  if (salary === undefined || salary === "" || !Number.isFinite(Number(salary)) || Number(salary) < 0) {
    errors.push("Salary must be a non-negative number");
  }
  if (errors.length) return res.status(400).json({ message: "Validation failed", errors });
  next();
};
