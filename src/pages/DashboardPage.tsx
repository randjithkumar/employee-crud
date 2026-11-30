
import { Link } from "react-router-dom";

import EmployeeSummary from "../components/EmployeeSummary";

export default function DashboardPage() {

  return (
    <section>

      <h1>Dashboard</h1>

      <p>
        Welcome to the Employee Management System.
      </p>

      <EmployeeSummary />

      <div className="dashboard-actions">

        <Link
          to="/employees"
          className="route-button"
        >
          View Employees
        </Link>

        <Link
          to="/employees/new"
          className="route-button"
        >
          Add Employee
        </Link>

      </div>

    </section>
  );
}
