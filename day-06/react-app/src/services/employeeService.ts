import type { Employee, EmployeeInput } from "../types/employee";

const API_URL = "http://localhost:3001/employees";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

export async function getEmployees(): Promise<Employee[]> {
  const response = await fetch(API_URL);
  return handleResponse<Employee[]>(response);
}

export async function createEmployee(data: EmployeeInput): Promise<Employee> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return handleResponse<Employee>(response);
}

export async function updateEmployee(
  id: number,
  data: EmployeeInput
): Promise<Employee> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data })
  });
  return handleResponse<Employee>(response);
}

export async function deleteEmployee(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!response.ok) {
    throw new Error(`Unable to delete employee: ${response.status}`);
  }
}
