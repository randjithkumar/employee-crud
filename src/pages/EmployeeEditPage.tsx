
import {
  useParams,
  useNavigate,
  Link
} from "react-router-dom";

import type {
  EmployeeFormData
} from "../types/Employee";

import EmployeeForm from "../components/EmployeeForm";

import { useEmployees } from "../hooks/useEmployees";

export default function EmployeeEditPage() {

  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const {
    employees,
    loading,
    saving,
    error,
    getEmployeeById,
    updateEmployee
  } = useEmployees();

  const employee = id
    ? getEmployeeById(id)
    : undefined;

  async function handleSubmit(
    data: EmployeeFormData
  ): Promise<void> {

    if (!id) {
      throw new Error("Employee ID is missing");
    }

    await updateEmployee(id, data);

    navigate("/employees", {

      replace: true,

      state: {
        message: "Employee updated successfully"
      }
    });
  }

  function handleCancel() {

    navigate("/employees");
  }

  if (loading) {

    return (
      <p role="status">
        Loading employee details...
      </p>
    );
  }

  if (!employee && error) {

    return (
      <section>

        <h1>Unable to Load Employee</h1>

        <p>
          Reload the employee records and try again.
        </p>

        <Link to="/employees">
          Back to Employees
        </Link>

      </section>
    );
  }

  if (!employee) {

    return (
      <section className="not-found">

        <h1>Employee Not Found</h1>

        <p>
          The requested employee does not exist.
        </p>

        <Link
          to="/employees"
          className="route-button"
        >
          Back to Employees
        </Link>

      </section>
    );
  }

  return (
    <section>

      <h1>Edit Employee</h1>

      <EmployeeForm
        key={employee.id}
        employee={employee}
        employees={employees}
        saving={saving}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />

    </section>
  );
}
