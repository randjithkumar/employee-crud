
import { useState, useEffect } from "react";

import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

const STORAGE_KEY = "employees";

export function useEmployees() {

  // Initialize state from Local Storage (Lazy state initialization)
  const [employees, setEmployees] =
    useState<Employee[]>(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem(STORAGE_KEY) ?? "[]"
        );

        return Array.isArray(saved) ? saved : [];

      } catch {
        return [];
      }
    });

  // Synchronize state with Local Storage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(employees)
    );
  }, [employees]);

  // CREATE
  function addEmployee(data: EmployeeFormData): void {

    const newEmployee: Employee = {
      id: crypto.randomUUID(),
      ...data
    };

    // Immutable state updates
    setEmployees(previous => [
      ...previous,
      newEmployee
    ]);
  }

  // READ
  function getEmployeeById(
    id: string
  ): Employee | undefined {

    return employees.find(
      employee => employee.id === id
    );
  }

  // UPDATE
  function updateEmployee(
    id: string,
    data: EmployeeFormData
  ): void {

    setEmployees(previous =>
      previous.map(employee =>
        employee.id === id
          ? { ...employee, ...data }
          : employee
      )
    );
  }

  // DELETE
  function deleteEmployee(id: string): void {

    setEmployees(previous =>
      previous.filter(
        employee => employee.id !== id
      )
    );
  }

  // Public interface of the custom hook
  return {
    employees,
    addEmployee,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
  };
}
