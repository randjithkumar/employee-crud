
import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import type {
  Employee,
  EmployeeFormData
} from "../types/Employee";

import {
  employeeApi,
  ApiError
} from "../api/employeeApi";

interface EmployeeState {
  employees: Employee[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

interface EmployeeApiError {
  status: number;
  message: string;
  errors?: Record<string, string>;
}

const initialState: EmployeeState = {
  employees: [],
  loading: true,
  saving: false,
  error: null
};

function toApiError(
  error: unknown
): EmployeeApiError {

  if (error instanceof ApiError) {

    return {
      status: error.status,
      message: error.message,
      errors: error.errors
    };
  }

  return {
    status: 0,
    message: error instanceof Error
      ? error.message
      : "Unexpected error occurred"
  };
}

// READ ALL
export const fetchEmployees = createAsyncThunk<
  Employee[],
  void,
  { rejectValue: EmployeeApiError }
>(
  "employees/fetchAll",

  async (_, { rejectWithValue, signal }) => {

    try {

      return await employeeApi.getAll(signal);

    } catch (error) {

      return rejectWithValue(toApiError(error));
    }
  }
);

// CREATE
export const createEmployee = createAsyncThunk<
  Employee,
  EmployeeFormData,
  { rejectValue: EmployeeApiError }
>(
  "employees/create",

  async (data, { rejectWithValue }) => {

    try {

      return await employeeApi.create(data);

    } catch (error) {

      return rejectWithValue(toApiError(error));
    }
  }
);

// UPDATE
export const updateEmployee = createAsyncThunk<
  Employee,
  { id: string; data: EmployeeFormData },
  { rejectValue: EmployeeApiError }
>(
  "employees/update",

  async ({ id, data }, { rejectWithValue }) => {

    try {

      return await employeeApi.update(id, data);

    } catch (error) {

      return rejectWithValue(toApiError(error));
    }
  }
);

// DELETE
export const deleteEmployee = createAsyncThunk<
  string,
  string,
  { rejectValue: EmployeeApiError }
>(
  "employees/delete",

  async (id, { rejectWithValue }) => {

    try {

      await employeeApi.remove(id);

      return id;

    } catch (error) {

      return rejectWithValue(toApiError(error));
    }
  }
);

const employeeSlice = createSlice({

  name: "employees",

  initialState,

  reducers: {

    clearError(state) {
      state.error = null;
    },

    resetEmployees() {

      return {
        employees: [],
        loading: true,
        saving: false,
        error: null
      };
    }
  },

  extraReducers: builder => {

    builder

      // READ
      .addCase(fetchEmployees.pending, state => {

        state.loading = true;
        state.error = null;
      })

      .addCase(fetchEmployees.fulfilled,
        (state, action) => {

          state.loading = false;
          state.employees = action.payload;
        }
      )

      .addCase(fetchEmployees.rejected,
        (state, action) => {

          state.loading = false;

          if (!action.meta.aborted) {

            state.error =
              action.payload?.message ??
              action.error.message ??
              "Unable to load employees";
          }
        }
      )

      // CREATE
      .addCase(createEmployee.pending, state => {

        state.saving = true;
        state.error = null;
      })

      .addCase(createEmployee.fulfilled,
        (state, action) => {

          state.saving = false;
          state.employees.push(action.payload);
        }
      )

      .addCase(createEmployee.rejected,
        (state, action) => {

          state.saving = false;

          state.error =
            action.payload?.message ??
            action.error.message ??
            "Unable to create employee";
        }
      )

      // UPDATE
      .addCase(updateEmployee.pending, state => {

        state.saving = true;
        state.error = null;
      })

      .addCase(updateEmployee.fulfilled,
        (state, action) => {

          state.saving = false;

          const index = state.employees.findIndex(
            employee =>
              employee.id === action.payload.id
          );

          if (index !== -1) {

            state.employees[index] = action.payload;
          }
        }
      )

      .addCase(updateEmployee.rejected,
        (state, action) => {

          state.saving = false;

          state.error =
            action.payload?.message ??
            action.error.message ??
            "Unable to update employee";
        }
      )

      // DELETE
      .addCase(deleteEmployee.pending, state => {

        state.saving = true;
        state.error = null;
      })

      .addCase(deleteEmployee.fulfilled,
        (state, action) => {

          state.saving = false;

          state.employees =
            state.employees.filter(
              employee =>
                employee.id !== action.payload
            );
        }
      )

      .addCase(deleteEmployee.rejected,
        (state, action) => {

          state.saving = false;

          state.error =
            action.payload?.message ??
            action.error.message ??
            "Unable to delete employee";
        }
      );
  }
});

export const { clearError, resetEmployees } = employeeSlice.actions;

export default employeeSlice.reducer;
