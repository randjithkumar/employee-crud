
import { useState } from "react";
import type { FormEvent } from "react";

import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

import { useEmployeeForm } from "../hooks/useEmployeeForm";
import { ApiError } from "../api/employeeApi";

import FormInput from "./FormInput";

interface EmployeeFormProps {

  employee: Employee | null;
  employees: Employee[];
  saving: boolean;
  onSubmit: (data: EmployeeFormData) => Promise<void>;
  onCancel: () => void;
}

export default function EmployeeForm({
  employee,
  employees,
  saving,
  onSubmit,
  onCancel
}: EmployeeFormProps) {

  const [serverErrors, setServerErrors] =
    useState<Record<string, string>>({});

  const {
    values,
    handleChange,
    handleBlur,
    getError,
    validate,
    resetForm
  } = useEmployeeForm(employee, employees);

  function changeField(
    field: keyof EmployeeFormData,
    value: string
  ) {

    handleChange(field, value);

    setServerErrors(previous => {

      const updated = { ...previous };
      delete updated[field];

      return updated;
    });
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();

    if (saving || !validate()) {
      return;
    }

    setServerErrors({});

    try {

      await onSubmit({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        department: values.department.trim()
      });

      resetForm();

    } catch (error) {

      if (error instanceof ApiError) {

        if (error.errors) {
          setServerErrors(error.errors);
        } else if (
          error.status === 409 &&
          error.message === "Email already exists"
        ) {
          setServerErrors({
            email: error.message
          });
        }
      }

      // Keep entered values when submission fails.
      // App displays the general API error.
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>

      <fieldset disabled={saving}>

        <FormInput
          label="Employee Name"
          name="name"
          value={values.name}
          error={getError("name") ?? serverErrors.name}
          required
          onChange={value => changeField("name", value)}
          onBlur={() => handleBlur("name")}
        />

        <FormInput
          label="Email"
          name="email"
          type="email"
          value={values.email}
          error={getError("email") ?? serverErrors.email}
          required
          onChange={value => changeField("email", value)}
          onBlur={() => handleBlur("email")}
        />

        <FormInput
          label="Department"
          name="department"
          value={values.department}
          error={
            getError("department") ??
            serverErrors.department
          }
          required
          onChange={value =>
            changeField("department", value)
          }
          onBlur={() => handleBlur("department")}
        />

        <button type="submit" disabled={saving}>

          {saving
            ? "Please wait..."
            : employee
              ? "Update Employee"
              : "Add Employee"}

        </button>

        {employee && (
          <button
            type="button"
            className="cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}

      </fieldset>

    </form>
  );
}
