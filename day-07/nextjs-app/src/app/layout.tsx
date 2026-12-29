import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Employee Management",
  description: "Day 7 Next.js employee dashboard"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <nav className="nav">
      <strong>EmployeeHub</strong>
      <div className="nav-links">
        <Link href="/">Dashboard</Link>
        <Link href="/employees">Employees</Link>
        <Link href="/employees/create">Add Employee</Link>
      </div>
    </nav>
    {children}
  </body></html>;
}
