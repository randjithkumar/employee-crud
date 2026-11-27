import type { Employee } from "../types/Employee";

interface EmployeeRowProps {
  employee: Employee;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

export default function EmployeeRow({
  employee,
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
          onClick={() => onEdit(employee)}
        >
          Edit
        </button>

        <button
          className="delete"
          onClick={() => onDelete(employee.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
