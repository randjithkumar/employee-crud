
import { useState } from "react";

import { Navigate } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {

  const {
    initialized,
    authenticated,
    login,
    error
  } = useAuth();

  const [loginError, setLoginError] =
    useState<string | null>(null);

  if (!initialized) {

    return <p>Initializing authentication...</p>;
  }

  if (authenticated) {

    return <Navigate to="/" replace />;
  }

  async function handleLogin() {

    try {

      await login();

    } catch {

      setLoginError(
        "Unable to start login"
      );
    }
  }

  return (
    <main className="login-page">

      <section className="login-card">

        <h1>Employee Management</h1>

        <p>
          Sign in using your organization account.
        </p>

        {(error || loginError) && (

          <p role="alert">
            {error || loginError}
          </p>
        )}

        <button
          disabled={Boolean(error)}
          onClick={() => void handleLogin()}
        >
          Sign in with Keycloak
        </button>

      </section>

    </main>
  );
}