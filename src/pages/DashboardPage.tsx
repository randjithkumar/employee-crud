
import { Link } from "react-router-dom";

import EmployeeSummary from "../components/EmployeeSummary";

import DepartmentBreakdown from "../components/DepartmentBreakdown";

import { useAuth } from "../auth/AuthContext";



export default function DashboardPage() {

  const { hasRole } = useAuth();
  const isAdmin = hasRole("ADMIN");

  return (
    <section>

      <h1>Dashboard</h1>

      <p>
        Welcome to the Employee Management System.
      </p>

      <EmployeeSummary />

      <DepartmentBreakdown />

      <div className="dashboard-actions">

        <Link
          to="/employees"
          className="route-button"
        >
          View Employees
        </Link>

        {isAdmin && (
          <Link
          to="/employees/new"
          className="route-button"
        >
          Add Employee
        </Link>
        )}

      </div>

    </section>
  );
}
