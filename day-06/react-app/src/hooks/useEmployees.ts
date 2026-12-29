import { useCallback, useEffect, useState } from "react";
import {
  createEmployee,
  deleteEmployee as deleteEmployeeRequest,
  getEmployees,
  updateEmployee
} from "../services/employeeService";
import type { Employee, EmployeeInput } from "../types/employee";

export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const loadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load employees.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEmployees();
  }, [loadEmployees]);

  async function addEmployee(data: EmployeeInput): Promise<void> {
    const created = await createEmployee(data);
    setEmployees((current) => [...current, created]);
  }

  async function editEmployee(id: number, data: EmployeeInput): Promise<void> {
    const updated = await updateEmployee(id, data);
    setEmployees((current) =>
      current.map((employee) => employee.id === id ? updated : employee)
    );
  }

  async function removeEmployee(id: number): Promise<void> {
    await deleteEmployeeRequest(id);
    setEmployees((current) => current.filter((employee) => employee.id !== id));
  }

  return {
    employees,
    loading,
    error,
    reload: loadEmployees,
    addEmployee,
    editEmployee,
    removeEmployee
  };
}
