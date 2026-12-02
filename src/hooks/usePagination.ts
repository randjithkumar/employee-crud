import { useMemo, useState } from "react";

export function usePagination<T>(
  items: T[],
  initialPageSize: number = 10
) {

  const [page, setPage] = useState(1);

  const [pageSize, setPageSize] = useState(
    Math.max(1, Math.floor(initialPageSize))
  );

  const totalItems = items.length;

  const totalPages = Math.ceil(
    totalItems / pageSize
  );

  const currentPage = Math.min(
    Math.max(1, page),
    Math.max(1, totalPages)
  );

  const paginatedItems = useMemo(() => {

    const start = (currentPage - 1) * pageSize;

    return items.slice(start, start + pageSize);

  }, [items, currentPage, pageSize]);

  // const result = useMemo(
  //   () => performCalculation(),
  //   [dependencies]
  // );

  function goToPage(nextPage: number) {

    setPage(
      Math.min(
        Math.max(1, nextPage),
        Math.max(1, totalPages)
      )
    );
  }

  function changePageSize(size: number) {

    if (!Number.isInteger(size) || size < 1) {
      return;
    }

    setPageSize(size);
    setPage(1);
  }

  function resetPage() {
    setPage(1);
  }

  return {
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    paginatedItems,
    goToPage,
    changePageSize,
    resetPage,
  };
}