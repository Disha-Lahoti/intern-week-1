import type { Employee } from "../types/employee";

interface EmployeeDetailsProps {
  employee: Employee;
  onClose: () => void;
}

export default function EmployeeDetails({ employee, onClose }: EmployeeDetailsProps) {
  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal details-modal" role="dialog" aria-modal="true" aria-labelledby="details-title">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">EMPLOYEE PROFILE</p>
            <h2 id="details-title">{employee.name}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="profile-avatar">{employee.name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</div>
        <dl className="details-list">
          <div><dt>Employee ID</dt><dd>EMP-{employee.id}</dd></div>
          <div><dt>Email</dt><dd>{employee.email}</dd></div>
          <div><dt>Department</dt><dd>{employee.department}</dd></div>
          <div><dt>Role</dt><dd>{employee.role}</dd></div>
          <div><dt>Monthly salary</dt><dd>₹{employee.salary.toLocaleString("en-IN")}</dd></div>
          <div><dt>Joining date</dt><dd>{new Date(`${employee.joiningDate}T00:00:00`).toLocaleDateString("en-IN")}</dd></div>
          <div><dt>Status</dt><dd><span className={`status status-${employee.status.toLowerCase().replace(" ", "-")}`}>{employee.status}</span></dd></div>
        </dl>
        <button className="button button-primary full-button" onClick={onClose}>Close details</button>
      </section>
    </div>
  );
}
