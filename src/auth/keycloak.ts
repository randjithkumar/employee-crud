
import Keycloak from "keycloak-js";

const keycloak = new Keycloak({

  url: import.meta.env.VITE_KEYCLOAK_URL,

  realm: import.meta.env.VITE_KEYCLOAK_REALM,

  clientId:
    import.meta.env.VITE_KEYCLOAK_CLIENT_ID
});

let initialization:
  Promise<boolean> | undefined;

export function initializeKeycloak() {

  if (!initialization) {

    initialization = keycloak.init({

      onLoad: "check-sso",

      flow: "standard",

      pkceMethod: "S256",

      checkLoginIframe: false
    });
  }

  return initialization;
}

export async function getAccessToken():
  Promise<string> {

  if (!keycloak.authenticated) {

    throw new Error(
      "Authentication required"
    );
  }

  await keycloak.updateToken(30);

  if (!keycloak.token) {

    throw new Error(
      "Access token unavailable"
    );
  }

  return keycloak.token;
}

export default keycloak;
