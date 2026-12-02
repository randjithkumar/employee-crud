
import { useCallback } from "react";

import type {
  EmployeeFormData
} from "../types/Employee";

import {
  useAppDispatch,
  useAppSelector
} from "../store/hooks";

import {
  fetchEmployees,
  createEmployee,
  updateEmployee as updateEmployeeAction,
  deleteEmployee as deleteEmployeeAction
} from "../store/employeeSlice";

import { ApiError } from "../api/employeeApi";

function convertError(error: unknown): Error {

  if (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number" &&
    "message" in error &&
    typeof error.message === "string"
  ) {

    const apiError = error as {
      status: number;
      message: string;
      errors?: Record<string, string>;
    };

    return new ApiError(
      apiError.status,
      apiError.message,
      apiError.errors
    );
  }

  return error instanceof Error
    ? error
    : new Error("Unexpected request error");
}

export function useEmployees() {

  const dispatch = useAppDispatch();

  const employees = useAppSelector(
    state => state.employees.employees
  );

  const loading = useAppSelector(
    state => state.employees.loading
  );

  const saving = useAppSelector(
    state => state.employees.saving
  );

  const error = useAppSelector(
    state => state.employees.error
  );

  const loadEmployees = useCallback(() => {

    return dispatch(fetchEmployees());

  }, [dispatch]);

  async function addEmployee(
    data: EmployeeFormData
  ): Promise<void> {

    try {

      await dispatch(
        createEmployee(data)
      ).unwrap();

    } catch (error) {

      throw convertError(error);
    }
  }

  async function updateEmployee(
    id: string,
    data: EmployeeFormData
  ): Promise<void> {

    try {

      await dispatch(
        updateEmployeeAction({ id, data })
      ).unwrap();

    } catch (error) {

      throw convertError(error);
    }
  }

  /*async function deleteEmployee(
    id: string
  ): Promise<void> {

    try {

      await dispatch(
        deleteEmployeeAction(id)
      ).unwrap();

    } catch (error) {

      throw convertError(error);
    }
  }*/

  const deleteEmployee = useCallback(
    async (id: string) => {
      await dispatch(deleteEmployeeAction(id)).unwrap();
    },
    [dispatch]
  );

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