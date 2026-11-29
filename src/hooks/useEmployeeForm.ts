
import { useState } from "react";

import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

import {
  validateEmployee
} from "../utils/employeeValidation";

import type {
  FormErrors
} from "../utils/employeeValidation";

type FormField = keyof EmployeeFormData;

const EMPTY_FORM: EmployeeFormData = {
  name: "",
  email: "",
  department: ""
};

export function useEmployeeForm(
  employee: Employee | null,
  employees: Employee[]
) {

  const [values, setValues] =
    useState<EmployeeFormData>(() =>
      employee
        ? {
            name: employee.name,
            email: employee.email,
            department: employee.department
          }
        : { ...EMPTY_FORM }
    );

  const [touched, setTouched] =
    useState<Partial<Record<FormField, boolean>>>({});

  const [submitted, setSubmitted] = useState(false);

  // Derive validation errors from current state
  const errors: FormErrors = validateEmployee(
    values,
    employees,
    employee?.id
  );

  function handleChange(
    field: FormField,
    value: string
  ): void {

    setValues(previous => ({
      ...previous,
      [field]: value
    }));
  }

  function handleBlur(field: FormField): void {

    setTouched(previous => ({
      ...previous,
      [field]: true
    }));
  }

  function getError(
    field: FormField
  ): string | undefined {

    return touched[field] || submitted
      ? errors[field]
      : undefined;
  }

  function validate(): boolean {

    setSubmitted(true);

    return Object.keys(errors).length === 0;
  }

  function resetForm(): void {

    setValues({ ...EMPTY_FORM });
    setTouched({});
    setSubmitted(false);
  }

  return {
    values,
    errors,
    handleChange,
    handleBlur,
    getError,
    validate,
    resetForm
  };
}