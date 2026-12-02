
import { memo } from "react";

import { useAppSelector } from "../store/hooks";

import {
  selectDepartmentBreakdown,
  selectTotalEmployees,
} from "../store/employeeSelectors";

function DepartmentBreakdown() {

  const departments = useAppSelector(
    selectDepartmentBreakdown
  );

  const totalEmployees = useAppSelector(
    selectTotalEmployees
  );

  return (
    <section className="department-breakdown">
      <h2>Department Breakdown</h2>

      {departments.length === 0 && (
        <p>No employees available.</p>
      )}

      {departments.map(({ department, count }) => {

        const percentage = totalEmployees === 0
          ? 0
          : Math.round(
              (count / totalEmployees) * 100
            );

        return (
          <div
            key={department}
            className="department-item"
          >
            <div className="department-label">
              <span>{department}</span>
              <span>
                {count} ({percentage}%)
              </span>
            </div>

            <progress
              value={count}
              max={totalEmployees || 1}
              aria-label={`${department} employee count`}
            />
          </div>
        );
      })}
    </section>
  );
}

export default memo(DepartmentBreakdown);
