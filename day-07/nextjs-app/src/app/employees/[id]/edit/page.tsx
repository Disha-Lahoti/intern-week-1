import { notFound } from "next/navigation";
import EmployeeForm from "@/components/EmployeeForm";
import { getEmployee } from "@/lib/api";

export default async function EditEmployeePage({ params }: { params: { id: string } }) {
  let employee;
  try { employee = await getEmployee(params.id); } catch { notFound(); }
  if (!employee) notFound();
  return <main className="container"><h1>Edit employee</h1><p className="muted">Update employee information.</p><EmployeeForm employee={employee} /></main>;
}
