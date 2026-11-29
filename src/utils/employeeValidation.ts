
import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

export type FormErrors = Partial<
  Record<keyof EmployeeFormData, string>
>;

export function validateEmployee(
  data: EmployeeFormData,
  employees: Employee[],
  editingId?: string
): FormErrors {

  const errors: FormErrors = {};

  const name = data.name.trim();
  const email = data.email.trim();
  const department = data.department.trim();

  // Name validation
  if (!name) {
    errors.name = "Employee name is required";
  } else if (name.length < 3) {
    errors.name = "Minimum 3 characters required";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(email)) {
    errors.email = "Invalid email address";
  } else {

    const duplicate = employees.some(
      employee =>
        employee.email.trim().toLowerCase() ===
          email.toLowerCase() &&
        employee.id !== editingId
    );

    if (duplicate) {
      errors.email = "Email already exists";
    }
  }

  // Department validation
  if (!department) {
    errors.department = "Department is required";
  } else if (department.length < 2) {
    errors.department = "Minimum 2 characters required";
  }

  return errors;
}