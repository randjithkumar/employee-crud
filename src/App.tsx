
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
    addEmployee,
    updateEmployee,
    deleteEmployee
  } = useEmployees();

  const [editingEmployee, setEditingEmployee] =
    useState<Employee | null>(null);

  function handleSubmit(data: EmployeeFormData) {

    if (editingEmployee) {
      updateEmployee(editingEmployee.id, data);
    } else {
      addEmployee(data);
    }

    setEditingEmployee(null);
  }

  function handleEdit(employee: Employee) {
    setEditingEmployee(employee);
  }

  function handleDelete(id: string) {

    if (!window.confirm("Delete this employee?")) {
      return;
    }

    deleteEmployee(id);

    if (editingEmployee?.id === id) {
      setEditingEmployee(null);
    }
  }

  function handleCancel() {
    setEditingEmployee(null);
  }

  return (
    <main className="container">

      <h1>Employee Management</h1>

      <EmployeeForm
        key={editingEmployee?.id ?? "new"}
        employee={editingEmployee}
        employees={employees}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />

      <EmployeeTable
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </main>
  );
}
