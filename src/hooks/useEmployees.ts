
import {
  useState,
  useEffect,
  useCallback
} from "react";

import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

import { employeeApi } from "../api/employeeApi";

function getErrorMessage(error: unknown): string {

  return error instanceof Error
    ? error.message
    : "An unexpected error occurred";
}

export function useEmployees() {

  const [employees, setEmployees] =
    useState<Employee[]>([]);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  // READ ALL
  const loadEmployees = useCallback(
    async (signal?: AbortSignal) => {

      setLoading(true);
      setError(null);

      try {

        const data = await employeeApi.getAll(signal);

        if (!signal?.aborted) {
          setEmployees(data);
        }

      } catch (error) {

        if (!signal?.aborted) {
          setError(getErrorMessage(error));
        }

      } finally {

        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  // Load records on component mount
  useEffect(() => {

    const controller = new AbortController();

    void loadEmployees(controller.signal);

    return () => controller.abort();

  }, [loadEmployees]);

  // CREATE
  async function addEmployee(
    data: EmployeeFormData
  ): Promise<void> {

    setSaving(true);
    setError(null);

    try {

      const employee = await employeeApi.create(data);

      setEmployees(previous => [
        ...previous,
        employee
      ]);

    } catch (error) {

      setError(getErrorMessage(error));
      throw error;

    } finally {

      setSaving(false);
    }
  }

  // UPDATE
  async function updateEmployee(
    id: string,
    data: EmployeeFormData
  ): Promise<void> {

    setSaving(true);
    setError(null);

    try {

      const updated = await employeeApi.update(id, data);

      setEmployees(previous =>
        previous.map(employee =>
          employee.id === id
            ? updated
            : employee
        )
      );

    } catch (error) {

      setError(getErrorMessage(error));
      throw error;

    } finally {

      setSaving(false);
    }
  }

  // DELETE
  async function deleteEmployee(
    id: string
  ): Promise<void> {

    setSaving(true);
    setError(null);

    try {

      await employeeApi.remove(id);

      setEmployees(previous =>
        previous.filter(employee => employee.id !== id)
      );

    } catch (error) {

      setError(getErrorMessage(error));
      throw error;

    } finally {

      setSaving(false);
    }
  }

  function getEmployeeById(id: string) {

    return employees.find(
      employee => employee.id === id
    );
  }

  return {
    employees,
    loading,
    saving,
    error,
    loadEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployeeById
  };
}
