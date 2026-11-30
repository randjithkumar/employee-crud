
import { useNavigate } from "react-router-dom";

import type {
  EmployeeFormData
} from "../types/Employee";

import EmployeeForm from "../components/EmployeeForm";

import { useEmployees } from "../hooks/useEmployees";

export default function EmployeeCreatePage() {

  const navigate = useNavigate();

  const {
    employees,
    loading,
    saving,
    addEmployee
  } = useEmployees();

  async function handleSubmit(
    data: EmployeeFormData
  ): Promise<void> {

    await addEmployee(data);

    navigate("/employees", {

      replace: true,

      state: {
        message: "Employee created successfully"
      }
    });
  }

  function handleCancel() {

    navigate("/employees");
  }

  return (
    <section>

      <h1>Create Employee</h1>

      <EmployeeForm
        employee={null}
        employees={employees}
        saving={loading || saving}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />

      <button
        type="button"
        className="back-button"
        disabled={saving}
        onClick={handleCancel}
      >
        Back to Employees
      </button>

    </section>
  );
}
