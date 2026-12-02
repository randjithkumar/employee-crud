
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import type { ReactNode } from "react";

import keycloak, {
  initializeKeycloak
} from "./keycloak";

interface AuthContextType {

  initialized: boolean;

  authenticated: boolean;

  username: string | undefined;

  roles: string[];

  error: string | null;

  login: () => Promise<void>;

  logout: () => Promise<void>;

  hasRole: (role: string) => boolean;
}

const AuthContext =
  createContext<AuthContextType | undefined>(
    undefined
  );

export function AuthProvider({
  children
}: {
  children: ReactNode;
}) {

  const [initialized, setInitialized] =
    useState(false);

  const [authenticated, setAuthenticated] =
    useState(false);

  const [username, setUsername] =
    useState<string>();

  const [roles, setRoles] =
    useState<string[]>([]);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {

    let active = true;

    function synchronizeAuth() {

      if (!active) return;

      setAuthenticated(
        Boolean(keycloak.authenticated)
      );

      setUsername(
        keycloak.tokenParsed?.preferred_username
      );

      setRoles(
        keycloak.realmAccess?.roles ?? []
      );

      console.log("Authenticated:", keycloak.authenticated);

      console.log("Realm roles:", keycloak.realmAccess?.roles);

      console.log("Token roles:", keycloak.tokenParsed?.realm_access?.roles);

      console.log("JWT Audience:", keycloak.tokenParsed?.aud);

      console.log("JWT Issuer:", keycloak.tokenParsed?.iss);

      console.log("JWT Authorized Party:", keycloak.tokenParsed?.azp);
    }

    function handleSessionFailure() {

      keycloak.clearToken();

      synchronizeAuth();
    }

    keycloak.onAuthSuccess = synchronizeAuth;

    keycloak.onAuthLogout = synchronizeAuth;

    keycloak.onAuthRefreshSuccess =
      synchronizeAuth;

    keycloak.onAuthRefreshError =
      handleSessionFailure;

    keycloak.onTokenExpired = () => {

      void keycloak.updateToken(30)

        .then(synchronizeAuth)

        .catch(handleSessionFailure);
    };

    initializeKeycloak()

      .then(() => {

        if (!active) return;

        synchronizeAuth();

        setInitialized(true);
      })

      .catch(() => {

        if (!active) return;

        setError(
          "Unable to initialize authentication"
        );

        setInitialized(true);
      });

    return () => {

      active = false;

      keycloak.onAuthSuccess = undefined;

      keycloak.onAuthLogout = undefined;

      keycloak.onAuthRefreshSuccess = undefined;

      keycloak.onAuthRefreshError = undefined;

      keycloak.onTokenExpired = undefined;
    };

  }, []);

  async function login() {

    await keycloak.login({

      redirectUri: window.location.origin + "/"
    });
  }

  async function logout() {

    await keycloak.logout({

      redirectUri: window.location.origin + "/"
    });
  }

  function hasRole(role: string) {

    return authenticated && roles.includes(role);
  }

  return (
    <AuthContext.Provider
      value={{
        initialized,
        authenticated,
        username,
        roles,
        error,
        login,
        logout,
        hasRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {

    throw new Error(
      "useAuth requires AuthProvider"
    );
  }

  return context;
}
