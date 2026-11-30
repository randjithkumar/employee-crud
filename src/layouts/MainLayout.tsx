
import { useEffect } from "react";

import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";

import { useTheme } from "../context/ThemeContext";

import { useEmployees } from "../hooks/useEmployees";

export default function MainLayout() {

  const { theme } = useTheme();

  const {
    error,
    loading,
    saving,
    loadEmployees
  } = useEmployees();

  useEffect(() => {

    const request = loadEmployees();

    return () => {
      request.abort();
    };

  }, [loadEmployees]);

  return (
    <div className={`app-shell ${theme}`}>

      <Navbar />

      <main className="container">

        {error && (

          <div className="api-error" role="alert">

            <p>{error}</p>

            <button
              disabled={loading || saving}
              onClick={() => {
                void loadEmployees();
              }}
            >
              Reload Employees
            </button>

          </div>
        )}

        <Outlet />

      </main>

      <footer className="app-footer">
        Employee Management System
      </footer>

    </div>
  );
}
