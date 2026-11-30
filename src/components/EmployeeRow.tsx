
import type { Employee } from "../types/Employee";

interface EmployeeRowProps {
  employee: Employee;
  disabled: boolean;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

export default function EmployeeRow({
  employee,
  disabled,
  onEdit,
  onDelete
}: EmployeeRowProps) {

  return (
    <tr>

      <td>{employee.name}</td>
      <td>{employee.email}</td>
      <td>{employee.department}</td>

      <td>

        <button
          className="edit"
          disabled={disabled}
          onClick={() => onEdit(employee)}
        >
          Edit
        </button>

        <button
          className="delete"
          disabled={disabled}
          onClick={() => onDelete(employee.id)}
        >
          Delete
        </button>

      </td>

    </tr>
  );
}
