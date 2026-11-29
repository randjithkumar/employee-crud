
import type { FormEvent } from "react";

import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

import { useEmployeeForm } from "../hooks/useEmployeeForm";

import FormInput from "./FormInput";

interface EmployeeFormProps {
  employee: Employee | null;
  employees: Employee[];
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
}

export default function EmployeeForm({
  employee,
  employees,
  onSubmit,
  onCancel
}: EmployeeFormProps) {

  const {
    values,
    handleChange,
    handleBlur,
    getError,
    validate,
    resetForm
  } = useEmployeeForm(employee, employees);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      department: values.department.trim()
    });

    resetForm();
  }

  return (
    <form onSubmit={handleSubmit} noValidate>

      <FormInput
        label="Employee Name"
        name="name"
        value={values.name}
        error={getError("name")}
        required
        onChange={value =>
          handleChange("name", value)
        }
        onBlur={() => handleBlur("name")}
      />

      <FormInput
        label="Email"
        name="email"
        type="email"
        value={values.email}
        error={getError("email")}
        required
        onChange={value =>
          handleChange("email", value)
        }
        onBlur={() => handleBlur("email")}
      />

      <FormInput
        label="Department"
        name="department"
        value={values.department}
        error={getError("department")}
        required
        onChange={value =>
          handleChange("department", value)
        }
        onBlur={() => handleBlur("department")}
      />

      <button type="submit">
        {employee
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

    </form>
  );
}
