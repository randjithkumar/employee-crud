
import { useState, useEffect } from "react";

import type {
  Employee,
  EmployeeFormData
} from "./types/Employee";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeSummary from "./components/EmployeeSummary";
import ThemeToggle from "./components/ThemeToggle";

import { useEmployees } from "./hooks/useEmployees";
import { useTheme } from "./context/ThemeContext";

import "./App.css";

export default function App() {

  const { theme } = useTheme();

  const {
    employees,
    loading,
    saving,
    error,
    loadEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee
  } = useEmployees();

  const [editingEmployee, setEditingEmployee] =
    useState<Employee | null>(null);

  const [success, setSuccess] =
    useState<string | null>(null);

  // Load initial employee data
  useEffect(() => {

    const request = loadEmployees();

    return () => {
      request.abort();
    };

  }, [loadEmployees]);

  async function handleSubmit(
    data: EmployeeFormData
  ): Promise<void> {

    setSuccess(null);

    if (editingEmployee) {

      await updateEmployee(
        editingEmployee.id,
        data
      );

      setSuccess("Employee updated successfully");

    } else {

      await addEmployee(data);

      setSuccess("Employee created successfully");
    }

    setEditingEmployee(null);
  }

  function handleEdit(employee: Employee) {

    setSuccess(null);
    setEditingEmployee(employee);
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

      if (editingEmployee?.id === id) {
        setEditingEmployee(null);
      }

      setSuccess("Employee deleted successfully");

    } catch {

      // Error is maintained in Redux Store.
    }
  }

  function handleCancel() {

    setEditingEmployee(null);
  }

  return (
    <div className={`app-shell ${theme}`}>

      <main className="container">

        <header className="app-header">

          <h1>Employee Management</h1>

          <ThemeToggle />

        </header>

        <EmployeeSummary />

        {error && (

          <div className="api-error" role="alert">

            <p>{error}</p>

            <button
              disabled={loading || saving}
              onClick={() => {
                setSuccess(null);
                void loadEmployees();
              }}
            >
              Reload Employees
            </button>

          </div>
        )}

        {success && !error && (

          <div className="api-success" role="status">
            {success}
          </div>
        )}

        <EmployeeForm
          key={editingEmployee?.id ?? "new"}
          employee={editingEmployee}
          employees={employees}
          saving={saving || loading}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />

        <EmployeeTable
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

      </main>

    </div>
  );
}
