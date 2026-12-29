export type EmployeeStatus = "Active" | "On Leave" | "Inactive";

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joiningDate: string;
  status: EmployeeStatus;
}

export type EmployeeInput = Omit<Employee, "id">;

export type SortField = "name" | "salary" | "joiningDate";
export type SortDirection = "asc" | "desc";
