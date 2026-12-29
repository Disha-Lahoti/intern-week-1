const express = require("express");
const controller = require("../controllers/employeeController");
const validateEmployee = require("../middleware/validateEmployee");

const router = express.Router();
router.get("/", controller.getEmployees);
router.get("/:id", controller.getEmployeeById);
router.post("/", validateEmployee, controller.createEmployee);
router.put("/:id", validateEmployee, controller.updateEmployee);
router.delete("/:id", controller.deleteEmployee);

module.exports = router;
