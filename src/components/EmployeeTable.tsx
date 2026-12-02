
import { memo, useMemo, useState } from "react";

import type { Employee } from "../types/Employee";
import { useAuth } from "../auth/AuthContext";
import { useAppSelector } from "../store/hooks";

import { useDebounce } from "../hooks/useDebounce";
import { usePagination } from "../hooks/usePagination";

import EmployeeRow from "./EmployeeRow";
import Pagination from "./Pagination";

interface EmployeeTableProps {
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

type SortField = "name" | "department";

function EmployeeTable({
  onEdit,
  onDelete,
}: EmployeeTableProps) {

  const { hasRole } = useAuth();
  const isAdmin = hasRole("ADMIN");

  const employees = useAppSelector(
    state => state.employees.employees
  );

  const loading = useAppSelector(
    state => state.employees.loading
  );

  const saving = useAppSelector(
    state => state.employees.saving
  );

  const [search, setSearch] = useState("");

  const [sortField, setSortField] =
    useState<SortField>("name");

  const debouncedSearch = useDebounce(
    search,
    500
  );

  const filteredEmployees = useMemo(() => {

    const query = debouncedSearch
      .trim()
      .toLowerCase();

    return employees
      .filter(employee =>
        employee.name.toLowerCase().includes(query) ||
        employee.email.toLowerCase().includes(query) ||
        employee.department.toLowerCase().includes(query)
      )
      .sort((first, second) =>
        first[sortField].localeCompare(
          second[sortField]
        )
      );

  }, [employees, debouncedSearch, sortField]);

  const {
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    paginatedItems,
    goToPage,
    changePageSize,
    resetPage,
  } = usePagination(filteredEmployees, 10);

  if (loading) {
    return (
      <p className="loading-message" role="status">
        Loading employees...
      </p>
    );
  }

  return (
    <>
      <h2>Employee List ({employees.length})</h2>

      <div className="employee-toolbar">

        <div className="employee-search">

          <label htmlFor="employee-search">
            Search Employees
          </label>

          <input
            id="employee-search"
            type="search"
            value={search}
            placeholder="Name, email or department"
            onChange={event => {
              setSearch(event.target.value);
              resetPage();
            }}
          />

        </div>

        <div className="employee-sort">

          <label htmlFor="employee-sort">
            Sort By
          </label>

          <select
            id="employee-sort"
            value={sortField}
            onChange={event => {
              setSortField(
                event.target.value as SortField
              );
              resetPage();
            }}
          >
            <option value="name">Name</option>

            <option value="department">
              Department
            </option>
          </select>

        </div>

      </div>

      {search !== debouncedSearch && (
        <p role="status">Searching...</p>
      )}

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Department</th>

              {isAdmin && (
                <th scope="col">Actions</th>
              )}
            </tr>
          </thead>

          <tbody>

            {paginatedItems.map(employee => (
              <EmployeeRow
                key={employee.id}
                employee={employee}
                disabled={saving}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}

            {paginatedItems.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 4 : 3}>
                  No matching employees found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={goToPage}
        onPageSizeChange={changePageSize}
      />

    </>
  );
}

export default memo(EmployeeTable);
