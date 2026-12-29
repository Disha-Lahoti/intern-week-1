const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
    cache: "no-store"
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || "Request failed");
  }
  return response.json();
}

export const getEmployees = (search = "") =>
  request<Employee[]>(`/employees${search ? `?search=${encodeURIComponent(search)}` : ""}`);
export const getEmployee = (id: string) => request<Employee>(`/employees/${id}`);
export const createEmployee = (data: Omit<Employee, "id">) =>
  request<Employee>("/employees", { method: "POST", body: JSON.stringify(data) });
export const updateEmployee = (id: string, data: Omit<Employee, "id">) =>
  request<Employee>(`/employees/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteEmployee = (id: string) =>
  request<{ message: string }>(`/employees/${id}`, { method: "DELETE" });
