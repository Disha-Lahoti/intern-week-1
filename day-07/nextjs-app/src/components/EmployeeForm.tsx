"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createEmployee, updateEmployee, type Employee } from "@/lib/api";

type Props = { employee?: Employee };
export default function EmployeeForm({ employee }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setBusy(true);
    const form = new FormData(event.currentTarget);
    const data = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      department: String(form.get("department") || "").trim(),
      role: String(form.get("role") || "").trim(),
      salary: Number(form.get("salary"))
    };
    if (!data.name || !data.email || !data.department || !data.role || !Number.isFinite(data.salary) || data.salary < 0) {
      setError("Please complete all fields and enter a valid non-negative salary."); setBusy(false); return;
    }
    try {
      if (employee) await updateEmployee(String(employee.id), data);
      else await createEmployee(data);
      router.push("/employees"); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong"); }
    finally { setBusy(false); }
  }
  return <form className="panel" style={{marginTop:22}} onSubmit={handleSubmit}>
    <div className="form-grid">
      <label>Full name<input name="name" defaultValue={employee?.name} required /></label>
      <label>Email<input name="email" type="email" defaultValue={employee?.email} required /></label>
      <label>Department<input name="department" defaultValue={employee?.department} required /></label>
      <label>Role<input name="role" defaultValue={employee?.role} required /></label>
      <label>Salary (₹)<input name="salary" type="number" min="0" step="1" defaultValue={employee?.salary} required /></label>
    </div>
    {error && <p className="error">{error}</p>}
    <button className="button" disabled={busy}>{busy ? "Saving..." : employee ? "Save changes" : "Create employee"}</button>
  </form>;
}
