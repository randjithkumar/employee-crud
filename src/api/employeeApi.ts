
import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

import keycloak, {
  getAccessToken
} from "../auth/keycloak";

import type {
  PageRequest,
  PageResponse,
} from "../types/PageResponse";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  "http://localhost:8080/api";

export class ApiError extends Error {

  constructor(

    public status: number,

    message: string,

    public errors?: Record<string, string>

  ) {

    super(message);

    this.name = "ApiError";
  }
}

interface ErrorResponse {

  message?: string;

  detail?: string;

  errors?: Record<string, string>;
}

async function request<T>(

  path: string,

  options: RequestInit = {}

): Promise<T> {

  let token: string;

  try {

    token = await getAccessToken();

  } catch {

    keycloak.clearToken();

    throw new ApiError(
      401,
      "Session expired. Please sign in again."
    );
  }

  const headers = new Headers(options.headers);

  headers.set(
    "Authorization",
    `Bearer ${token}`
  );

  headers.set(
    "Accept",
    "application/json"
  );

  if (options.body) {

    headers.set(
      "Content-Type",
      "application/json"
    );
  }

  const response = await fetch(

    `${API_BASE_URL}${path}`,

    {
      ...options,
      headers
    }
  );

  if (!response.ok) {

    let body: ErrorResponse = {};

    try {

      body = await response.json();

    } catch {

      // Response may not contain JSON.
    }

    if (response.status === 401) {

      keycloak.clearToken();

      throw new ApiError(
        401,
        "Authentication expired or invalid"
      );
    }

    if (response.status === 403) {

      throw new ApiError(
        403,
        "You do not have permission"
      );
    }

    throw new ApiError(

      response.status,

      body.message ??
      body.detail ??
      `Request failed: ${response.status}`,

      body.errors
    );
  }

  if (response.status === 204) {

    return undefined as T;
  }

  return await response.json() as T;
}

export const employeeApi = {

  getAll(signal?: AbortSignal) {

    return request<Employee[]>(
      "/employees",
      { signal }
    );
  },

  getById(id: string) {

    return request<Employee>(
      `/employees/${encodeURIComponent(id)}`
    );
  },

  getPage(
    params: PageRequest,
    signal?: AbortSignal
  ): Promise<PageResponse<Employee>> {

    const query = new URLSearchParams({
      page: String(params.page),
      size: String(params.size),
      search: params.search,
      sortBy: params.sortBy,
      direction: params.direction,
    });

    return request<PageResponse<Employee>>(
      `/employees/page?${query.toString()}`,
      {
        method: "GET",
        signal,
      }
    );
  },

  create(data: EmployeeFormData) {

    return request<Employee>(
      "/employees",
      {
        method: "POST",
        body: JSON.stringify(data)
      }
    );
  },

  update(
    id: string,
    data: EmployeeFormData
  ) {

    return request<Employee>(
      `/employees/${encodeURIComponent(id)}`,
      {
        method: "PUT",
        body: JSON.stringify(data)
      }
    );
  },

  remove(id: string) {

    return request<void>(
      `/employees/${encodeURIComponent(id)}`,
      {
        method: "DELETE"
      }
    );
  }

  

};
