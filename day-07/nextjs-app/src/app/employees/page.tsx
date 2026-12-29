import Link from "next/link";
import { getEmployees } from "@/lib/api";

export default async function EmployeesPage({ searchParams }: { searchParams: { search?: string } }) {
  const search = searchParams.search || "";
  let employees = [];
  let error = "";
  try { employees = await getEmployees(search); }
  catch { error = "Unable to load employees. Check that the Node API is running."; }

  return <main className="container">
    <div className="header"><div><h1>Employees</h1><p className="muted">Search and view employee records.</p></div>
      <Link className="button" href="/employees/create">+ Add employee</Link></div>
    <form className="panel" action="/employees"><label>Search employees<input name="search" defaultValue={search} placeholder="Search by name, email or department" /></label><button className="button">Search</button></form>
    {error && <p className="error">{error}</p>}
    <div className="table-wrap" style={{marginTop:20}}><table><thead><tr><th>Name</th><th>Department</th><th>Role</th><th>Salary</th><th>Action</th></tr></thead>
      <tbody>{employees.map((e) => <tr key={e.id}><td>{e.name}<br/><small className="muted">{e.email}</small></td><td>{e.department}</td><td>{e.role}</td><td>₹{e.salary.toLocaleString("en-IN")}</td><td><Link className="button secondary" href={`/employees/${e.id}`}>Details</Link></td></tr>)}</tbody>
    </table></div>
    {!employees.length && !error && <p className="muted">No matching employees.</p>}
  </main>;
}
