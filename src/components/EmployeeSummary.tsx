
import { useAppSelector } from "../store/hooks";

import {
  selectEmployeeStatistics,
} from "../store/employeeSelectors";

export default function EmployeeSummary() {

  const employees = useAppSelector(
    state => state.employees.employees
  );

  const loading = useAppSelector(
    state => state.employees.loading
  );

  // const totalEmployees = employees.length;

  const { totalEmployees, totalDepartments } = useAppSelector(selectEmployeeStatistics);

  // const totalDepartments = new Set(
  //   employees.map(employee =>
  //     employee.department.trim().toLowerCase()
  //   )
  // ).size;

  return (
    <section className="employee-summary">

      <div className="summary-card">
        <span>Total Employees</span>
        <strong>
          {loading ? "..." : totalEmployees}
        </strong>
      </div>

      <div className="summary-card">
        <span>Total Departments</span>
        <strong>
          {loading ? "..." : totalDepartments}
        </strong>
      </div>

    </section>
  );
}
