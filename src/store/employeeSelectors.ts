
import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "./store";

export const selectEmployees = (state: RootState) =>
  state.employees.employees;

export const selectEmployeeLoading = (state: RootState) =>
  state.employees.loading;

export const selectEmployeeSaving = (state: RootState) =>
  state.employees.saving;

export const selectEmployeeError = (state: RootState) =>
  state.employees.error;

export const selectTotalEmployees = createSelector(
  [selectEmployees],
  employees => employees.length
);

export const selectDepartments = createSelector(
  [selectEmployees],
  employees => {

    console.count("Department selector recomputed");

    return Array.from(
      new Set(
        employees.map(employee => employee.department)
      )
    ).sort((first, second) =>
      first.localeCompare(second)
    );
  }
);

export const selectTotalDepartments = createSelector(
  [selectDepartments],
  departments => departments.length
);



export const selectEmployeeStatistics = createSelector(
  [selectTotalEmployees, selectTotalDepartments],
  (totalEmployees, totalDepartments) => {

    console.count("Statistics selector recomputed");

    return {
      totalEmployees,
      totalDepartments,
    };
  }
);

console.log("Department calculations:", selectDepartments.recomputations());

console.log("Statistics calculations:", selectEmployeeStatistics.recomputations());

export const selectDepartmentBreakdown = createSelector(
  [selectEmployees],
  employees => {

    const counts = new Map<string, number>();

    employees.forEach(employee => {
      const department = employee.department;

      counts.set(
        department,
        (counts.get(department) ?? 0) + 1
      );
    });

    return Array.from(
      counts,
      ([department, count]) => ({
        department,
        count,
      })
    ).sort((first, second) =>
      first.department.localeCompare(second.department)
    );
  }
);
