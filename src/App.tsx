
import { lazy, Suspense } from "react";

import {
  Routes,
  Route,
} from "react-router-dom";

import ProtectedRoute from "./auth/ProtectedRoute";
import RoleGuard from "./auth/RoleGuard";

import MainLayout from "./layouts/MainLayout";
import PageLoader from "./components/PageLoader";

import "./App.css";

// Lazy-loaded page components

const DashboardPage = lazy(
  () => import("./pages/DashboardPage")
);

const EmployeeListPage = lazy(
  () => import("./pages/EmployeeListPage")
);

const EmployeeCreatePage = lazy(
  () => import("./pages/EmployeeCreatePage")
);

const EmployeeEditPage = lazy(
  () => import("./pages/EmployeeEditPage")
);

const LoginPage = lazy(
  () => import("./pages/LoginPage")
);

const ForbiddenPage = lazy(
  () => import("./pages/ForbiddenPage")
);

const NotFoundPage = lazy(
  () => import("./pages/NotFoundPage")
);

export default function App() {

  return (

    <Routes>

      {/* Public route */}

      <Route
        path="/login"
        element={
          <Suspense fallback={<PageLoader />}>
            <LoginPage />
          </Suspense>
        }
      />

      {/* Authenticated routes */}

      <Route element={<ProtectedRoute />}>

        <Route
          path="/"
          element={<MainLayout />}
        >

          <Route
            path="forbidden"
            element={<ForbiddenPage />}
          />

          {/* ADMIN and VIEWER */}

          <Route
            element={
              <RoleGuard
                roles={["ADMIN", "VIEWER"]}
              />
            }
          >

            <Route
              index
              element={<DashboardPage />}
            />

            <Route
              path="employees"
              element={<EmployeeListPage />}
            />

          </Route>

          {/* ADMIN only */}

          <Route
            element={
              <RoleGuard roles={["ADMIN"]} />
            }
          >

            <Route
              path="employees/new"
              element={<EmployeeCreatePage />}
            />

            <Route
              path="employees/:id/edit"
              element={<EmployeeEditPage />}
            />

          </Route>

        </Route>

      </Route>

      <Route
        path="*"
        element={
          <Suspense fallback={<PageLoader />}>
            <NotFoundPage />
          </Suspense>
        }
      />

    </Routes>
  );
}