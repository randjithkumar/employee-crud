
import type { Employee } from "../types/Employee";

import { useAppSelector } from "../store/hooks";

import EmployeeRow from "./EmployeeRow";

interface EmployeeTableProps {
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

export default function EmployeeTable({
  onEdit,
  onDelete
}: EmployeeTableProps) {

  const employees = useAppSelector(
    state => state.employees.employees
  );

  const loading = useAppSelector(
    state => state.employees.loading
  );

  const saving = useAppSelector(
    state => state.employees.saving
  );

  if (loading) {

    return (
      <p role="status" className="loading-message">
        Loading employees...
      </p>
    );
  }

  return (
    <>

      <h2>Employee List ({employees.length})</h2>

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {employees.map(employee => (

              <EmployeeRow
                key={employee.id}
                employee={employee}
                disabled={saving}
                onEdit={onEdit}
                onDelete={onDelete}
              />

            ))}

            {employees.length === 0 && (

              <tr>
                <td colSpan={4}>
                  No employees found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </>
  );
}
