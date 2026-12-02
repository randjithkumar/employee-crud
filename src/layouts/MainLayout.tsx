
import { useEffect } from "react";

import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";

import { useAuth } from "../auth/AuthContext";

import { useTheme } from "../context/ThemeContext";

import { useEmployees } from "../hooks/useEmployees";

import { Suspense } from "react";

import PageLoader from "../components/PageLoader";

import ErrorBoundary from "../components/ErrorBoundary";

export default function MainLayout() {

  const { theme } = useTheme();

  const { hasRole } = useAuth();

  const canRead =
    hasRole("ADMIN") || hasRole("VIEWER");

  const {
    error,
    loading,
    saving,
    loadEmployees
  } = useEmployees();

  useEffect(() => {

    if (!canRead) return;

    const request = loadEmployees();

    return () => {
      request.abort();
    };

  }, [canRead, loadEmployees]);

  return (

    <div className={`app-shell ${theme}`}>

      <Navbar />

      <main className="container">

        {canRead && error && (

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

        <ErrorBoundary>
          <Suspense
            fallback={
              <PageLoader message="Loading page..." />
            }
          >
            <Outlet />
          </Suspense>
        </ErrorBoundary>

      </main>

      <footer className="app-footer">
        Employee Management System
      </footer>

    </div>
  );
}
