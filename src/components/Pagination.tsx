
interface PaginationProps {

  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;

  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export default function Pagination({

  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,

}: PaginationProps) {

  const start = totalItems === 0
    ? 0
    : (currentPage - 1) * pageSize + 1;

  const end = Math.min(
    currentPage * pageSize,
    totalItems
  );

  return (
    <nav
      className="pagination"
      aria-label="Employee pagination"
    >

      <span>
        Showing {start}–{end} of {totalItems}
      </span>

      <div className="pagination-controls">

        <label htmlFor="page-size">
          Rows per page
        </label>

        <select
          id="page-size"
          value={pageSize}
          onChange={event =>
            onPageSizeChange(
              Number(event.target.value)
            )
          }
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>

        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(1)}
        >
          First
        </button>

        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() =>
            onPageChange(currentPage - 1)
          }
        >
          Previous
        </button>

        <span aria-live="polite">
          Page {totalPages === 0 ? 0 : currentPage}
          {" "}of {totalPages}
        </span>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() =>
            onPageChange(currentPage + 1)
          }
        >
          Next
        </button>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(totalPages)}
        >
          Last
        </button>

      </div>
    </nav>
  );
}