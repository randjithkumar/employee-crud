
import { useState } from "react";

import type {
  Employee,
  EmployeeFormData
} from "./types/Employee";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import { useEmployees } from "./hooks/useEmployees";

import "./App.css";

export default function App() {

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

  async function handleSubmit(
    data: EmployeeFormData
  ): Promise<void> {

    setSuccess(null);

    if (editingEmployee) {

      await updateEmployee(editingEmployee.id, data);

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

    if (saving || loading) {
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

      // The custom hook exposes the error.
    }
  }

  function handleCancel() {

    setEditingEmployee(null);
  }

  return (
    <main className="container">

      <h1>Employee Management</h1>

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
        employees={employees}
        loading={loading}
        saving={saving}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </main>
  );
}
