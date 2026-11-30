
import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  "http://localhost:8080/api";

const EMPLOYEE_URL = `${BASE_URL}/employees`;

interface ApiErrorResponse {
  message?: string;
  detail?: string;
  errors?: Record<string, string>;
}

export class ApiError extends Error {

  constructor(
    public readonly status: number,
    message: string,
    public readonly errors?: Record<string, string>
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {

  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, {
    ...options,
    headers
  });

  if (!response.ok) {

    const error: ApiErrorResponse =
      await response.json().catch(() => ({}));

    throw new ApiError(
      response.status,
      error.message ??
      error.detail ??
      `Request failed: HTTP ${response.status}`,
      error.errors
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return await response.json() as T;
}

export const employeeApi = {

  getAll(signal?: AbortSignal): Promise<Employee[]> {

    return request<Employee[]>(EMPLOYEE_URL, {
      signal
    });
  },

  getById(id: string): Promise<Employee> {

    return request<Employee>(
      `${EMPLOYEE_URL}/${encodeURIComponent(id)}`
    );
  },

  create(data: EmployeeFormData): Promise<Employee> {

    return request<Employee>(EMPLOYEE_URL, {
      method: "POST",
      body: JSON.stringify(data)
    });
  },

  update(
    id: string,
    data: EmployeeFormData
  ): Promise<Employee> {

    return request<Employee>(
      `${EMPLOYEE_URL}/${encodeURIComponent(id)}`,
      {
        method: "PUT",
        body: JSON.stringify(data)
      }
    );
  },

  remove(id: string): Promise<void> {

    return request<void>(
      `${EMPLOYEE_URL}/${encodeURIComponent(id)}`,
      {
        method: "DELETE"
      }
    );
  }
};
