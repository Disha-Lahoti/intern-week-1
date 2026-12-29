import Link from "next/link";
import { notFound } from "next/navigation";
import { getEmployee } from "@/lib/api";
import EmployeeActions from "@/components/EmployeeActions";

export default async function EmployeeDetailsPage({ params }: { params: { id: string } }) {
  let employee;
  try { employee = await getEmployee(params.id); } catch { notFound(); }
  if (!employee) notFound();
  return <main className="container">
    <div className="header"><div><h1>{employee.name}</h1><p className="muted">Employee #{employee.id}</p></div><Link href="/employees" className="button secondary">Back to employees</Link></div>
    <section className="panel detail-grid">
      <p><strong>Email</strong><br/>{employee.email}</p><p><strong>Department</strong><br/>{employee.department}</p>
      <p><strong>Role</strong><br/>{employee.role}</p><p><strong>Salary</strong><br/>₹{employee.salary.toLocaleString("en-IN")}</p>
    </section>
    <EmployeeActions employee={employee} />
  </main>;
}
