import { useEffect, useState, type FormEvent } from "react";
import type { Employee, EmployeeInput, EmployeeStatus } from "../types/employee";

interface EmployeeFormProps {
  initialEmployee: Employee | null;
  onSubmit: (data: EmployeeInput) => Promise<void>;
  onCancel: () => void;
}

const emptyForm: EmployeeInput = {
  name: "",
  email: "",
  department: "Engineering",
  role: "",
  salary: 0,
  joiningDate: new Date().toISOString().slice(0, 10),
  status: "Active"
};

const departments = ["Engineering", "Human Resources", "Finance", "Marketing", "Operations"];

export default function EmployeeForm({
  initialEmployee,
  onSubmit,
  onCancel
}: EmployeeFormProps) {
  const [form, setForm] = useState<EmployeeInput>(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialEmployee) {
      const { id: _id, ...employeeData } = initialEmployee;
      setForm(employeeData);
    } else {
      setForm(emptyForm);
    }
    setError("");
  }, [initialEmployee]);

  function updateField<K extends keyof EmployeeInput>(
    field: K,
    value: EmployeeInput[K]
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.role.trim()) {
      setError("Name, email and role are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!Number.isFinite(form.salary) || form.salary <= 0) {
      setError("Salary must be greater than zero.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      await onSubmit(form);
      onCancel();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save employee.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">EMPLOYEE RECORD</p>
            <h2 id="form-title">{initialEmployee ? "Edit employee" : "Add employee"}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onCancel} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} className="employee-form">
          <label>
            Full name
            <input value={form.name} onChange={(e) => updateField("name", e.target.value)} placeholder="e.g. Priya Kulkarni" />
          </label>
          <label>
            Email address
            <input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="name@example.com" />
          </label>
          <div className="form-grid">
            <label>
              Department
              <select value={form.department} onChange={(e) => updateField("department", e.target.value)}>
                {departments.map((department) => <option key={department}>{department}</option>)}
              </select>
            </label>
            <label>
              Job title
              <input value={form.role} onChange={(e) => updateField("role", e.target.value)} placeholder="e.g. UI Developer" />
            </label>
          </div>
          <div className="form-grid">
            <label>
              Monthly salary (₹)
              <input type="number" min="1" value={form.salary || ""} onChange={(e) => updateField("salary", Number(e.target.value))} />
            </label>
            <label>
              Joining date
              <input type="date" value={form.joiningDate} onChange={(e) => updateField("joiningDate", e.target.value)} />
            </label>
          </div>
          <label>
            Status
            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value as EmployeeStatus)}
            >
              <option>Active</option>
              <option>On Leave</option>
              <option>Inactive</option>
            </select>
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">
            <button className="button button-secondary" type="button" onClick={onCancel}>Cancel</button>
            <button className="button button-primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : initialEmployee ? "Save changes" : "Add employee"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
