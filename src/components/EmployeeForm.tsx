import { useState } from "react";
import type { FormEvent } from "react";
import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

interface EmployeeFormProps {
  employee: Employee | null;
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
}

export default function EmployeeForm({
  employee,
  onSubmit,
  onCancel
}: EmployeeFormProps) {

  const [name, setName] = useState(employee?.name ?? "");
  const [email, setEmail] = useState(employee?.email ?? "");
  const [department, setDepartment] =
    useState(employee?.department ?? "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = {
      name: name.trim(),
      email: email.trim(),
      department: department.trim()
    };

    if (!data.name || !data.email || !data.department) {
      return;
    }

    onSubmit(data);

    setName("");
    setEmail("");
    setDepartment("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <label htmlFor="name">Employee Name</label>
      <input
        id="name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />

      <label htmlFor="department">Department</label>
      <input
        id="department"
        value={department}
        onChange={e => setDepartment(e.target.value)}
        required
      />

      <button type="submit">
        {employee ? "Update Employee" : "Add Employee"}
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