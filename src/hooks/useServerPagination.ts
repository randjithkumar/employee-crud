import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { employeeApi } from "../api/employeeApi";

import type { Employee } from "../types/Employee";

import type {
  PageRequest,
  PageResponse,
} from "../types/PageResponse";

import { useDebounce } from "./useDebounce";

export function useServerPagination() {

  const [search, setSearch] = useState("");

  const [params, setParams] =
    useState<Omit<PageRequest, "search">>({
      page: 0,
      size: 10,
      sortBy: "name",
      direction: "asc",
    });

  const [data, setData] =
    useState<PageResponse<Employee> | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [revision, setRevision] = useState(0);

  const debouncedSearch = useDebounce(search, 500);

  const reload = useCallback(() => {
    setRevision(value => value + 1);
  }, []);

  useEffect(() => {

    // Wait until the search value settles.
    if (search !== debouncedSearch) {
      return;
    }

    const controller = new AbortController();

    async function loadPage() {

      setLoading(true);
      setError(null);

      try {

        const response = await employeeApi.getPage(
          {
            ...params,
            search: debouncedSearch,
          },
          controller.signal
        );

        if (controller.signal.aborted) return;

        // Handle a page that no longer exists
        // after an employee is deleted.
        if (
          params.page > 0 &&
          params.page >= response.totalPages
        ) {

          setParams(previous => ({
            ...previous,
            page: Math.max(
              0,
              response.totalPages - 1
            ),
          }));

          return;
        }

        setData(response);

      } catch (error) {

        if (controller.signal.aborted) return;

        setData(null);

        setError(
          error instanceof Error
            ? error.message
            : "Unable to load employees"
        );

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadPage();

    return () => {
      controller.abort();
    };

  }, [
    params,
    search,
    debouncedSearch,
    revision,
  ]);

  function changeSearch(value: string) {

    setSearch(value);

    setParams(previous => ({
      ...previous,
      page: 0,
    }));
  }

  function changePage(page: number) {

    setParams(previous => ({
      ...previous,
      page: Math.max(0, page),
    }));
  }

  function changePageSize(size: number) {

    setParams(previous => ({
      ...previous,
      size,
      page: 0,
    }));
  }

  function changeSort(
    sortBy: PageRequest["sortBy"]
  ) {

    setParams(previous => ({
      ...previous,
      sortBy,
      page: 0,
    }));
  }

  return {
    data,
    loading,
    error,
    search,
    params,
    searching: search !== debouncedSearch,
    changeSearch,
    changePage,
    changePageSize,
    changeSort,
    reload,
  };
}