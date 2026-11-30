
import { NavLink } from "react-router-dom";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {

  return (
    <header className="navbar">

      <div className="navbar-brand">
        Employee Management
      </div>

      <nav
        className="navbar-links"
        aria-label="Main navigation"
      >

        <NavLink to="/" end>
          Dashboard
        </NavLink>

        <NavLink to="/employees" end>
          Employees
        </NavLink>

        <NavLink to="/employees/new">
          Add Employee
        </NavLink>

      </nav>

      <ThemeToggle />

    </header>
  );
}
