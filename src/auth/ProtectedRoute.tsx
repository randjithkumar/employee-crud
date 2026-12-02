
import {
  Navigate,
  Outlet
} from "react-router-dom";

import { useAuth } from "./AuthContext";

export default function ProtectedRoute() {

  const {
    initialized,
    authenticated,
    error
  } = useAuth();

  if (!initialized) {

    return (
      <p role="status">
        Initializing authentication...
      </p>
    );
  }

  if (error) {

    return (
      <p role="alert">{error}</p>
    );
  }

  if (!authenticated) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return <Outlet />;
}
