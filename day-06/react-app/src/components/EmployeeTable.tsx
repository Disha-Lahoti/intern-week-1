import type { Employee, SortDirection, SortField } from "../types/employee";

interface EmployeeTableProps {
  employees: Employee[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

export default function EmployeeTable({
  employees, sortField, sortDirection, onSort, onView, onEdit, onDelete
}: EmployeeTableProps) {
  function sortLabel(field: SortField): string {
    return sortField === field ? (sortDirection === "asc" ? " ↑" : " ↓") : "";
  }

  if (employees.length === 0) {
    return <div className="empty-state"><h3>No employees found</h3><p>Try changing your search or department filter.</p></div>;
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th><button className="table-sort" onClick={() => onSort("name")}>Employee{sortLabel("name")}</button></th>
            <th>Department</th>
            <th>Role</th>
            <th><button className="table-sort" onClick={() => onSort("salary")}>Salary{sortLabel("salary")}</button></th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>
                <div className="employee-cell">
                  <span className="avatar">{employee.name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</span>
                  <span><strong>{employee.name}</strong><small>{employee.email}</small></span>
                </div>
              </td>
              <td>{employee.department}</td>
              <td>{employee.role}</td>
              <td>₹{employee.salary.toLocaleString("en-IN")}</td>
              <td><span className={`status status-${employee.status.toLowerCase().replace(" ", "-")}`}>{employee.status}</span></td>
              <td>
                <div className="action-group">
                  <button className="text-action" onClick={() => onView(employee)}>View</button>
                  <button className="text-action" onClick={() => onEdit(employee)}>Edit</button>
                  <button className="text-action danger-text" onClick={() => onDelete(employee)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
