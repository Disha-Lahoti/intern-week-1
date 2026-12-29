"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Employee } from "@/lib/api";
import { deleteEmployee } from "@/lib/api";

export default function EmployeeActions({ employee }: { employee: Employee }) {
  const router = useRouter();
  const [error, setError] = useState("");
  async function handleDelete() {
    if (!window.confirm(`Delete ${employee.name}?`)) return;
    try { await deleteEmployee(String(employee.id)); router.push("/employees"); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "Delete failed"); }
  }
  return <div style={{marginTop:20}} className="actions">
    <Link className="button" href={`/employees/${employee.id}/edit`}>Edit employee</Link>
    <button className="button danger" onClick={handleDelete}>Delete employee</button>
    {error && <p className="error">{error}</p>}
  </div>;
}
