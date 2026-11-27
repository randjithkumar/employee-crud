import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import "./App.css";

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
}

export default function App() { // Start of Component
  const [employees, setEmployees] = useState<Employee[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("employees") ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch { return []; }
  });

  // State Management
  const [name, setName] = useState("John");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    console.log("Employee value updated in the localStorage!");
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    console.log("Component mounted");
  }, []);

  useEffect(() => {
    console.log("Employee records changed", employees);
  }, [employees]);

  useEffect(() => {
    console.log("Employee name changed", name);
  }, [name]);

  function resetForm() {
    setName(""); setEmail(""); setDepartment(""); setEditingId(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = { name: name.trim(), email: email.trim(), department: department.trim() };
    if (!values.name || !values.email || !values.department) return;
    if (editingId !== null) {
      setEmployees(previous => previous.map(e => e.id === editingId ? { ...e, ...values } : e));
    } else {
      const employee = { id: crypto.randomUUID(), ...values };
      setEmployees(previous => [...previous, employee]);
    }
    resetForm();
  }

  function handleEdit(employee: Employee) {
    setEditingId(employee.id);
    setName(employee.name);
    setEmail(employee.email);
    setDepartment(employee.department);
  }

  function handleDelete(id: string) {
    if (!window.confirm("Delete this employee?")) return;
    setEmployees(previous => previous.filter(e => e.id !== id));
    if (editingId === id) resetForm();
  }
  // onChange= is the change event tag to trigger the set Method function
  return (
    <main className="container">
      <h1>Employee Management</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Employee name</label>
        <input id="name" value={name} onChange={e => setName(e.target.value)} required />
        // Dynamic change of data is visible.
        <p>Current employee name: {name}</p>

        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label htmlFor="department">Department</label>
        <input id="department" value={department} onChange={e => setDepartment(e.target.value)} required />
        <button type="submit">{editingId !== null ? "Update Employee" : "Add Employee"}</button>
        {editingId !== null && <button type="button" className="cancel" onClick={resetForm}>Cancel</button>}
      </form>
      <h2>Employee List ({employees.length})</h2>
      <div className="table-wrapper"><table>
        <thead><tr><th>Name</th><th>Email</th><th>Department</th><th>Actions</th></tr></thead>
        <tbody>
          {employees.map(employee => <tr key={employee.id}>
            <td>{employee.name}</td><td>{employee.email}</td><td>{employee.department}</td>
            <td><button className="edit" onClick={() => handleEdit(employee)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(employee.id)}>Delete</button></td>
          </tr>)}
          {employees.length === 0 && <tr><td colSpan={4}>No employees found.</td></tr>}
        </tbody>
      </table></div>
    </main>
  );
}
