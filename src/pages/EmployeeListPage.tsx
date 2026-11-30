
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { useState } from "react";

import type { Employee } from "../types/Employee";

import EmployeeTable from "../components/EmployeeTable";

import { useEmployees } from "../hooks/useEmployees";

export default function EmployeeListPage() {

  const navigate = useNavigate();

  const location = useLocation();

  const {
    loading,
    saving,
    error,
    deleteEmployee
  } = useEmployees();

  const [success, setSuccess] =
    useState<string | null>(
      location.state?.message ?? null
    );

  function handleEdit(employee: Employee) {

    navigate(
      `/employees/${employee.id}/edit`
    );
  }

  async function handleDelete(id: string) {

    if (loading || saving) {
      return;
    }

    if (!window.confirm("Delete this employee?")) {
      return;
    }

    setSuccess(null);

    try {

      await deleteEmployee(id);

      setSuccess(
        "Employee deleted successfully"
      );

    } catch {

      // Redux exposes the API error.
    }
  }

  return (
    <section>

      <div className="page-header">

        <h1>Employees</h1>

        <Link
          to="/employees/new"
          className="route-button"
        >
          Add Employee
        </Link>

      </div>

      {success && !error && (

        <div className="api-success" role="status">
          {success}
        </div>

      )}

      <EmployeeTable
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </section>
  );
}
