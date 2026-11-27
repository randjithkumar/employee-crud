
import { useState, useEffect } from "react";

import type {
  Employee,
  EmployeeFormData
} from "./types/Employee";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";

import "./App.css";

export default function App() {

  const [employees, setEmployees] =
    useState<Employee[]>(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("employees") ?? "[]"
        );

        return Array.isArray(saved) ? saved : [];
      } catch {
        return [];
      }
    });

  const [editingEmployee, setEditingEmployee] =
    useState<Employee | null>(null);

  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );
  }, [employees]);

  function handleSubmit(data: EmployeeFormData) {

    if (editingEmployee) {

      setEmployees(previous =>
        previous.map(employee =>
          employee.id === editingEmployee.id
            ? { ...employee, ...data }
            : employee
        )
      );

    } else {

      const newEmployee: Employee = {
        id: crypto.randomUUID(),
        ...data
      };

      setEmployees(previous => [
        ...previous,
        newEmployee
      ]);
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

    setEmployees(previous =>
      previous.filter(employee => employee.id !== id)
    );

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
