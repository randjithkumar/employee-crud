
import { NavLink } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {

  const {
    username,
    hasRole,
    logout
  } = useAuth();

  const isAdmin = hasRole("ADMIN");

  const canRead =
    isAdmin || hasRole("VIEWER");

  return (
    <header className="navbar">

      <div className="navbar-brand">
        Employee Management
      </div>

      <nav
        className="navbar-links"
        aria-label="Main navigation"
      >

        {canRead && (

          <>

            <NavLink to="/" end>
              Dashboard
            </NavLink>

            <NavLink to="/employees" end>
              Employees
            </NavLink>

          </>
        )}

        {isAdmin && (

          <NavLink to="/employees/new">
            Add Employee
          </NavLink>
        )}

      </nav>

      <div className="user-menu">

        <span>{username}</span>

        <span className="user-role">

          {isAdmin
            ? "ADMIN"
            : hasRole("VIEWER")
              ? "VIEWER"
              : "NO ACCESS"}

        </span>

        <ThemeToggle />

        <button
          type="button"
          onClick={() => {

            void logout().catch(() => {

              window.alert(
                "Logout failed. Please retry."
              );
            });
          }}
        >
          Logout
        </button>

      </div>

    </header>
  );
}
