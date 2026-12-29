const express = require("express");
const cors = require("cors");
const employeeRoutes = require("./routes/employeeRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok", message: "API is running" }));
app.use("/api/employees", employeeRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
