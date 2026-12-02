
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { useEffect, useRef, useState } from "react";

import type { Employee } from "../types/Employee";

import EmployeeTable from "../components/EmployeeTable";

import { useEmployees } from "../hooks/useEmployees";

import { useAuth } from "../auth/AuthContext";

import { useCallback } from "react";

import ServerEmployeeTable from "../components/ServerEmployeeTable";

import PerformanceProfiler from "../components/PerformanceProfiler";

export default function EmployeeListPage() {
// throw new Error("Testing React Error Boundary");
  const { hasRole } = useAuth();
  const isAdmin = hasRole("ADMIN");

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

  const [serverMode, setServerMode] = useState(false);

  const handleEdit = useCallback(
    (employee: Employee) => {
      if (!isAdmin) return;
        navigate(`/employees/${employee.id}/edit`);
    },
    [isAdmin, navigate]
  );

  const handleDelete = useCallback(
  async (id: string) => {
    if (!isAdmin) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      await deleteEmployee(id);
    } catch (error) {
      console.error("Employee deletion failed", error);
    }
  },
  [isAdmin, deleteEmployee]
);

  const [counter, setCounter] = useState(0);

  const previousHandler = useRef(handleEdit);

  useEffect(() => {
    console.log(
      "Same function reference:",
      previousHandler.current === handleEdit
    );

    previousHandler.current = handleEdit;
  }, [handleEdit, counter]);

 /* async function handleDelete(id: string) {

    if (!isAdmin || loading || saving) {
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
  }*/

  return (
    <section>

      <div className="page-header">

        <h1>Employees</h1>

        {isAdmin && (
          <Link
          to="/employees/new"
          className="route-button"
        >
          Add Employee
        </Link>
        )}

      </div>

      {success && !error && (

        <div className="api-success" role="status">
          {success}
        </div>

      )}

      <button type="button" onClick={() => setServerMode(previous => !previous) }>
        Switch to {serverMode ? "Client" : "Server"}
        {" "}Pagination
      </button>

      {serverMode ? ( <ServerEmployeeTable onEdit={handleEdit} onDelete={handleDelete} saving={saving} /> ) : (
        <PerformanceProfiler id="EmployeeTable">
          <EmployeeTable
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        </PerformanceProfiler>
      )}

      <button
        type="button"
        onClick={() => setCounter(value => value + 1)}
      >
        Test Render: {counter}
      </button>

    </section>
  );

  console.count("EmployeeListPage render");
}