
import {
  Navigate,
  Outlet
} from "react-router-dom";

import { useAuth } from "./AuthContext";

interface RoleGuardProps {

  roles: string[];
}

export default function RoleGuard({
  roles
}: RoleGuardProps) {

  const { hasRole } = useAuth();

  const authorized = roles.some(
    role => hasRole(role)
  );

  if (!authorized) {

    return (
      <Navigate
        to="/forbidden"
        replace
      />
    );
  }

  return <Outlet />;
}
