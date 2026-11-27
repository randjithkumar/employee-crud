
export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
}

export type EmployeeFormData = Omit<Employee, "id">;
