
import {
  Routes,
  Route
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import DashboardPage from "./pages/DashboardPage";

import EmployeeListPage  from './pages/EmployeeListPage';

import EmployeeCreatePage from "./pages/EmployeeCreatePage";

import EmployeeEditPage from "./pages/EmployeeEditPage";

import NotFoundPage from "./pages/NotFoundPage";

import "./App.css";

export default function App() {

  return (
    <Routes>

      <Route
        path="/"
        element={<MainLayout />}
      >

        <Route
          index
          element={<DashboardPage />}
        />

        <Route
          path="employees"
          element={<EmployeeListPage />}
        />

        <Route
          path="employees/new"
          element={<EmployeeCreatePage />}
        />

        <Route
          path="employees/:id/edit"
          element={<EmployeeEditPage />}
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Route>

    </Routes>
  );
}
