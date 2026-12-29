import { useMemo, useState } from "react";
import EmployeeDetails from "../components/EmployeeDetails";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import StatCard from "../components/StatCard";
import { useEmployees } from "../hooks/useEmployees";
import type { Employee, SortDirection, SortField } from "../types/employee";

export default function Dashboard() {
  const { employees, loading, error, reload, addEmployee, editEmployee, removeEmployee } = useEmployees();
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [formOpen, setFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const departments = useMemo(
    () => Array.from(new Set(employees.map((employee) => employee.department))).sort(),
    [employees]
  );

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();
    return employees
      .filter((employee) => {
        const matchesSearch =
          employee.name.toLowerCase().includes(query) ||
          employee.email.toLowerCase().includes(query) ||
          employee.role.toLowerCase().includes(query);
        const matchesDepartment =
          department === "All departments" || employee.department === department;
        return matchesSearch && matchesDepartment;
      })
      .sort((a, b) => {
        let comparison = 0;
        if (sortField === "salary") comparison = a.salary - b.salary;
        else if (sortField === "joiningDate") comparison = a.joiningDate.localeCompare(b.joiningDate);
        else comparison = a.name.localeCompare(b.name);
        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [employees, search, department, sortField, sortDirection]);

  const averageSalary = employees.length
    ? employees.reduce((sum, employee) => sum + employee.salary, 0) / employees.length
    : 0;

  function handleSort(field: SortField) {
    if (field === sortField) {
      setSortDirection((current) => current === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  }

  function openAddForm() {
    setEditingEmployee(null);
    setFormOpen(true);
  }

  function openEditForm(employee: Employee) {
    setEditingEmployee(employee);
    setFormOpen(true);
  }

  async function handleFormSubmit(data: Parameters<typeof addEmployee>[0]) {
    if (editingEmployee) await editEmployee(editingEmployee.id, data);
    else await addEmployee(data);
  }

  async function handleDelete(employee: Employee) {
    const confirmed = window.confirm(`Delete ${employee.name}? This action cannot be undone.`);
    if (!confirmed) return;
    try {
      await removeEmployee(employee.id);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : "Could not delete employee.");
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="PeopleDesk home">
          <span className="brand-mark">P</span>
          <span>PeopleDesk</span>
        </a>
        <div className="topbar-right">
          <span className="topbar-caption">PEOPLE OPERATIONS</span>
          <span className="user-avatar">AD</span>
        </div>
      </header>

      <section className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">OVERVIEW / EMPLOYEES</p>
            <h1>Employee dashboard</h1>
            <p className="page-subtitle">Manage your people, teams and employee records.</p>
          </div>
          <button className="button button-primary" onClick={openAddForm}>＋ Add employee</button>
        </div>

        {error && (
          <div className="error-banner" role="alert">
            <span>{error} Make sure the JSON Server is running on port 3001.</span>
            <button className="text-action" onClick={() => void reload()}>Retry</button>
          </div>
        )}

        <section className="stats-grid" aria-label="Employee statistics">
          <StatCard label="Total employees" value={employees.length} helper="People in your organisation" />
          <StatCard label="Average monthly salary" value={`₹${Math.round(averageSalary).toLocaleString("en-IN")}`} helper="Across all employees" />
          <StatCard label="Departments" value={departments.length} helper="Active departments represented" />
          <StatCard label="Active employees" value={employees.filter((employee) => employee.status === "Active").length} helper="Currently active team members" />
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>All employees</h2>
              <p>Search, filter and manage employee records.</p>
            </div>
            <span className="record-count">{filteredEmployees.length} records</span>
          </div>

          <div className="toolbar">
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name, email or role..."
                aria-label="Search employees"
              />
            </label>
            <select
              className="filter-select"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              aria-label="Filter by department"
            >
              <option>All departments</option>
              {departments.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select
              className="filter-select"
              value={sortField}
              onChange={(event) => setSortField(event.target.value as SortField)}
              aria-label="Sort employees by"
            >
              <option value="name">Sort: Name</option>
              <option value="salary">Sort: Salary</option>
              <option value="joiningDate">Sort: Joining date</option>
            </select>
          </div>

          {loading ? (
            <div className="loading-state">Loading employees...</div>
          ) : (
            <EmployeeTable
              employees={filteredEmployees}
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
              onView={setSelectedEmployee}
              onEdit={openEditForm}
              onDelete={(employee) => void handleDelete(employee)}
            />
          )}
        </section>
        <footer className="footer">PeopleDesk · Day 6 TypeScript + React practical assignment</footer>
      </section>

      {formOpen && (
        <EmployeeForm
          initialEmployee={editingEmployee}
          onSubmit={handleFormSubmit}
          onCancel={() => setFormOpen(false)}
        />
      )}
      {selectedEmployee && (
        <EmployeeDetails employee={selectedEmployee} onClose={() => setSelectedEmployee(null)} />
      )}
    </main>
  );
}
