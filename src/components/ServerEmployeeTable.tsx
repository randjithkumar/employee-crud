import type { Employee } from "../types/Employee";

import { useAuth } from "../auth/AuthContext";
import { useServerPagination }
  from "../hooks/useServerPagination";

import EmployeeRow from "./EmployeeRow";
import Pagination from "./Pagination";

interface ServerEmployeeTableProps {
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => Promise<void>;
  saving?: boolean;
}

export default function ServerEmployeeTable({
  onEdit,
  onDelete,
  saving = false,
}: ServerEmployeeTableProps) {

  const { hasRole } = useAuth();
  const isAdmin = hasRole("ADMIN");

  const {
    data,
    loading,
    error,
    search,
    params,
    searching,
    changeSearch,
    changePage,
    changePageSize,
    changeSort,
    reload,
  } = useServerPagination();

  async function handleDelete(id: string) {

    if (!isAdmin) return;

    try {
      await onDelete(id);
    } finally {
      reload();
    }
  }

  return (
    <section>

      <h2>Employee List — Server Pagination</h2>

      <div className="employee-toolbar">

        <div className="employee-search">

          <label htmlFor="server-search">
            Search Employees
          </label>

          <input
            id="server-search"
            type="search"
            value={search}
            onChange={event =>
              changeSearch(event.target.value)
            }
          />

        </div>

        <div className="employee-sort">

          <label htmlFor="server-sort">
            Sort By
          </label>

          <select
            id="server-sort"
            value={params.sortBy}
            onChange={event =>
              changeSort(
                event.target.value as
                  "name" | "email" | "department"
              )
            }
          >
            <option value="name">Name</option>
            <option value="email">Email</option>

            <option value="department">
              Department
            </option>
          </select>

        </div>

      </div>

      {error && (
        <div className="api-error" role="alert">

          <p>{error}</p>

          <button
            type="button"
            onClick={reload}
          >
            Retry
          </button>

        </div>
      )}

      {searching || loading ? (

        <p role="status">Loading employees...</p>

      ) : data && (

        <>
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

                {data.content.map(employee => (

                  <EmployeeRow
                    key={employee.id}
                    employee={employee}
                    disabled={saving}
                    onEdit={onEdit}
                    onDelete={id => {
                      void handleDelete(id).catch(
                        error => console.error(error)
                      );
                    }}
                  />

                ))}

                {data.content.length === 0 && (
                  <tr>
                    <td colSpan={isAdmin ? 4 : 3}>
                      No employees found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

          <Pagination
            currentPage={data.page + 1}
            totalPages={data.totalPages}
            totalItems={data.totalElements}
            pageSize={data.size}
            onPageChange={page =>
              changePage(page - 1)
            }
            onPageSizeChange={changePageSize}
          />
        </>
      )}

    </section>
  );
}
