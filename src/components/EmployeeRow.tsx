
import { memo } from "react";
import type { Employee } from "../types/Employee";
import { useAuth } from "../auth/AuthContext";

interface EmployeeRowProps {
  employee: Employee;
  disabled?: boolean;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

function EmployeeRow({
  employee,
  disabled = false,
  onEdit,
  onDelete,
}: EmployeeRowProps) {

  const { hasRole } = useAuth();
  const isAdmin = hasRole("ADMIN");

  console.count(`EmployeeRow render: ${employee.name}`);

  return (
    <tr>
      <td>{employee.name}</td>
      <td>{employee.email}</td>
      <td>{employee.department}</td>

      {isAdmin && (
        <td>
          <button
            type="button"
            className="edit"
            disabled={disabled}
            onClick={() => onEdit(employee)}
          >
            Edit
          </button>

          <button
            type="button"
            className="delete"
            disabled={disabled}
            onClick={() => onDelete(employee.id)}
          >
            Delete
          </button>
        </td>
      )}
    </tr>
  );
}

export default memo(EmployeeRow);
