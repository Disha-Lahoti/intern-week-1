import Link from "next/link";
import { getEmployees } from "@/lib/api";

export default async function HomePage() {
  let employees = [];
  let error = "";
  try { employees = await getEmployees(); }
  catch { error = "Could not connect to the API. Start the Node API on port 4000."; }
  const average = employees.length ? Math.round(employees.reduce((sum, e) => sum + e.salary, 0) / employees.length) : 0;
  const departments = new Set(employees.map((e) => e.department)).size;

  return <main className="container">
    <div className="header"><div><h1>Employee Dashboard</h1><p className="muted">Manage your team from one place.</p></div>
      <Link className="button" href="/employees/create">+ Add employee</Link></div>
    {error && <p className="error">{error}</p>}
    <section className="cards">
      <div className="card"><span className="muted">Total employees</span><div className="metric">{employees.length}</div></div>
      <div className="card"><span className="muted">Average salary</span><div className="metric">₹{average.toLocaleString("en-IN")}</div></div>
      <div className="card"><span className="muted">Departments</span><div className="metric">{departments}</div></div>
    </section>
    <section className="panel"><div className="header"><h2>Recent employees</h2><Link href="/employees" className="button secondary">View all</Link></div>
      {employees.slice(0, 5).map((e) => <p key={e.id}>{e.name} — {e.role} <span className="muted">({e.department})</span></p>)}
      {!employees.length && !error && <p className="muted">No employees found.</p>}
    </section>
  </main>;
}
